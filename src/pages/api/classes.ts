import type { APIRoute } from 'astro';
import { checkAdminAuth } from '../../lib/auth';
import {
  getCorsHeaders,
  jsonResponse,
  getClientIp,
  getRuntimeEnv,
  writeAuditLog,
} from '../../lib/apiCore';

export const prerender = false;

const METHODS = 'GET, POST, PUT, DELETE, OPTIONS';

const DEFAULT_CLASSES = [
  {
    id: 'cls_03tha8',
    class_code: '03THA8',
    class_name: 'EHL Tin học ứng dụng 03THA8',
    academic_year: '2024-2026',
    is_composite: 0,
    class_pin: '',
    student_count: 0,
  },
  {
    id: 'cls_03tha9',
    class_code: '03THA9',
    class_name: 'EHL Tin học ứng dụng 03THA9',
    academic_year: '2024-2026',
    is_composite: 0,
    class_pin: '',
    student_count: 0,
  },
  {
    id: 'cls_04tha3',
    class_code: '04THA3',
    class_name: 'EHL Tin học ứng dụng 04THA3',
    academic_year: '2025-2027',
    is_composite: 0,
    class_pin: '',
    student_count: 0,
  },
];

(globalThis as any).MEM_CLASSES = (globalThis as any).MEM_CLASSES || [...DEFAULT_CLASSES];
(globalThis as any).MEM_STUDENTS = (globalThis as any).MEM_STUDENTS || [];

// Đảm bảo tương thích ngược một lần duy nhất trên isolate nếu D1 cũ chưa có cột class_pin
async function ensureClassPinColumnOnce(db: any) {
  if (!db || (globalThis as any)._classPinColEnsured) return;
  try {
    await db.prepare("ALTER TABLE classes ADD COLUMN class_pin TEXT DEFAULT ''").run();
  } catch {
    // Cột đã có sẵn từ schema/migration
  }
  (globalThis as any)._classPinColEnsured = true;
}

/**
 * Ẩn mã PIN ca thi thực tế khỏi response công cộng; chỉ trả về cờ `has_pin` cho học sinh
 * và trả đầy đủ `class_pin` cho Giảng viên đã xác thực.
 */
function sanitizeClassRow(row: any, isAdmin: boolean) {
  const hasPin = Boolean(String(row?.class_pin || '').trim());
  if (isAdmin) {
    return { ...row, has_pin: hasPin };
  }
  const { class_pin, ...rest } = row || {};
  return { ...rest, has_pin: hasPin };
}

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

// 1. GET CLASSES OR STUDENTS
export const GET: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const url = new URL(request.url);
  const classId = url.searchParams.get('id');
  const classCode = url.searchParams.get('code');
  const action = url.searchParams.get('action');
  const isAdmin = await checkAdminAuth(request, env);

  if (env?.DB) {
    try {
      await ensureClassPinColumnOnce(env.DB);

      if (action === 'all_students') {
        if (!isAdmin) {
          return jsonResponse(
            request,
            { ok: false, error: 'Yêu cầu quyền Giảng viên để truy xuất danh sách toàn bộ học sinh!' },
            401,
            METHODS
          );
        }
        const query = `
          SELECT s.id, s.class_id, s.student_number, s.student_code, s.full_name, s.date_of_birth, s.gender, s.original_class, c.class_name, c.class_code, c.is_composite
          FROM students s
          JOIN classes c ON s.class_id = c.id
          WHERE c.is_active = 1
          ORDER BY s.student_code ASC, s.full_name ASC
          LIMIT 500
        `;
        const allStudents = await env.DB.prepare(query).all();
        return jsonResponse(
          request,
          { ok: true, data: allStudents.results || [], from_d1: true },
          200,
          METHODS
        );
      }

      if (classId || classCode) {
        let targetId = classId;
        if (!targetId && classCode) {
          const cls = await env.DB.prepare(
            'SELECT id FROM classes WHERE UPPER(class_code) = UPPER(?) OR id = ? OR UPPER(class_name) = UPPER(?)'
          )
            .bind(classCode, classCode, classCode)
            .first();
          if (cls) targetId = cls.id;
        }

        if (targetId) {
          // Bảo vệ dữ liệu cá nhân (PII): không trả ngày sinh, SĐT, MSHS cho client công cộng chưa đăng nhập
          const query = isAdmin
            ? `SELECT id, class_id, student_number, student_code, full_name, date_of_birth, gender, phone, status, original_class, created_at
               FROM students
               WHERE class_id = ?
               ORDER BY student_number ASC, student_code ASC, full_name ASC`
            : `SELECT id, class_id, student_number, full_name, original_class
               FROM students
               WHERE class_id = ?
               ORDER BY student_number ASC, full_name ASC`;

          const students = await env.DB.prepare(query).bind(targetId).all();
          return jsonResponse(
            request,
            {
              ok: true,
              data: students.results || [],
              is_admin: isAdmin,
              from_d1: true,
            },
            200,
            METHODS
          );
        }

        return jsonResponse(request, { ok: true, data: [], from_d1: true }, 200, METHODS);
      }

      const query = `
        SELECT c.*, COUNT(s.id) AS student_count
        FROM classes c
        LEFT JOIN students s ON c.id = s.class_id
        WHERE c.is_active = 1
        GROUP BY c.id
        ORDER BY c.is_composite DESC, c.class_name ASC
      `;
      const classes = await env.DB.prepare(query).all();
      const hasD1Rows = Array.isArray(classes.results) && classes.results.length > 0;
      const rawList = hasD1Rows ? classes.results : (globalThis as any).MEM_CLASSES;
      const list = rawList.map((c: any) => sanitizeClassRow(c, isAdmin));
      return jsonResponse(request, { ok: true, data: list, from_d1: hasD1Rows }, 200, METHODS);
    } catch (err) {
      console.error('[GET /api/classes] D1 Query Error:', err);
    }
  }

  // Memory fallback khi D1 chưa kết nối
  const memClasses: any[] = (globalThis as any).MEM_CLASSES || [];
  const memStudents: any[] = (globalThis as any).MEM_STUDENTS || [];

  if (action === 'all_students') {
    if (!isAdmin) {
      return jsonResponse(
        request,
        { ok: false, error: 'Yêu cầu quyền Giảng viên để truy xuất danh sách học sinh!' },
        401,
        METHODS
      );
    }
    return jsonResponse(request, { ok: true, data: memStudents, from_d1: false }, 200, METHODS);
  }

  if (classId || classCode) {
    const targetCode = (classCode || '').toUpperCase();
    const cleanTarget = (classCode || classId || '').toLowerCase().replace(/[^a-z0-9]/g, '');

    const matchedClass = memClasses.find(
      (c: any) =>
        (classId && c.id === classId) ||
        (classCode &&
          ((c.class_code && c.class_code.toUpperCase() === targetCode) ||
            (c.id && c.id.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanTarget) ||
            (c.class_name && c.class_name.toUpperCase() === targetCode)))
    );
    const targetId = matchedClass ? matchedClass.id : classId || null;
    const list = targetId ? memStudents.filter((s: any) => s.class_id === targetId) : [];

    const sanitizedList = list.map((s: any) => {
      if (isAdmin) return s;
      return {
        id: s.id,
        class_id: s.class_id,
        student_number: s.student_number,
        full_name: s.full_name,
        original_class: s.original_class,
      };
    });

    return jsonResponse(
      request,
      { ok: true, data: sanitizedList, from_d1: false, is_admin: isAdmin },
      200,
      METHODS
    );
  }

  const result = memClasses.map((c: any) =>
    sanitizeClassRow(
      {
        ...c,
        student_count: memStudents.filter((s: any) => s.class_id === c.id).length,
      },
      isAdmin
    )
  );

  return jsonResponse(request, { ok: true, data: result, from_d1: false }, 200, METHODS);
};

// 2. POST CREATE CLASS, MERGE CLASSES, IMPORT, OR SAVE STUDENT (Yêu cầu quyền Giảng viên)
export const POST: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);

  if (!(await checkAdminAuth(request, env))) {
    return jsonResponse(
      request,
      { ok: false, error: 'Yêu cầu quyền Giảng viên để thực hiện thao tác quản lý lớp học!' },
      401,
      METHODS
    );
  }

  try {
    const body = (await request.json()) as Record<string, any>;
    const action = body.action || 'create_class';

    if (env?.DB) {
      await ensureClassPinColumnOnce(env.DB);
    }

    // ACTION 0: ĐỒNG BỘ DANH SÁCH LỚP TỪ CLIENT LÊN WORKER MEMORY
    if (action === 'sync_classes') {
      const incomingClasses = body.classes || [];
      if (Array.isArray(incomingClasses) && incomingClasses.length > 0) {
        (globalThis as any).MEM_CLASSES = incomingClasses;
      }
      return jsonResponse(request, { ok: true, count: incomingClasses.length }, 200, METHODS);
    }

    // ACTION A: GHÉP LỚP TỰ ĐỘNG (MERGE CLASSES)
    if (action === 'merge_classes') {
      const compCode = String(body.composite_code || '').trim().toUpperCase().slice(0, 40);
      const compName = String(body.composite_name || '').trim().slice(0, 120);
      const academicYear = String(body.academic_year || '2026-2027').trim().slice(0, 20);
      const classPin = String(body.class_pin || '').trim().slice(0, 20);
      const sourceClassIds = body.source_class_ids || [];

      if (!compCode || !compName) {
        return jsonResponse(
          request,
          { ok: false, error: 'Vui lòng nhập đầy đủ Mã lớp ghép và Tên lớp ghép' },
          400,
          METHODS
        );
      }

      if (!Array.isArray(sourceClassIds) || sourceClassIds.length === 0) {
        return jsonResponse(
          request,
          { ok: false, error: 'Vui lòng chọn ít nhất 1 lớp nguồn để ghép' },
          400,
          METHODS
        );
      }

      const compClassId = String(
        body.id || `cls_ghep_${compCode.toLowerCase().replace(/[^a-z0-9]/g, '_')}`
      ).trim();

      if (env?.DB) {
        const placeholders = sourceClassIds.map(() => '?').join(',');
        const sourceClassesRes = await env.DB.prepare(
          `SELECT id, class_code, class_name FROM classes WHERE id IN (${placeholders})`
        )
          .bind(...sourceClassIds)
          .all();
        const sourceClassMap: Record<string, string> = {};
        (sourceClassesRes.results || []).forEach((sc: any) => {
          sourceClassMap[sc.id] = sc.class_code;
        });

        const sourceStudents = await env.DB.prepare(
          `SELECT * FROM students WHERE class_id IN (${placeholders}) ORDER BY class_id ASC, student_number ASC, full_name ASC`
        )
          .bind(...sourceClassIds)
          .all();
        const studentsList = sourceStudents.results || [];

        if (studentsList.length === 0) {
          return jsonResponse(
            request,
            { ok: false, error: 'Các lớp đã chọn chưa có học sinh nào để ghép' },
            400,
            METHODS
          );
        }

        const sourceClassesStr = JSON.stringify(Object.values(sourceClassMap));
        await env.DB.prepare(
          `INSERT INTO classes (id, class_code, class_name, academic_year, is_composite, source_classes, class_pin, is_active)
           VALUES (?, ?, ?, ?, 1, ?, ?, 1)`
        )
          .bind(compClassId, compCode, compName, academicYear, sourceClassesStr, classPin)
          .run();

        const insertStatements = studentsList.map((stu: any, idx: number) => {
          const newStuId = `stu_ghep_${crypto.randomUUID()}`;
          const origClass = stu.original_class || sourceClassMap[stu.class_id] || 'Gốc';

          return env.DB.prepare(
            `INSERT INTO students (id, class_id, student_number, student_code, full_name, date_of_birth, gender, phone, status, original_class)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            newStuId,
            compClassId,
            idx + 1,
            stu.student_code || '',
            stu.full_name,
            stu.date_of_birth || '',
            stu.gender || 'Nam',
            stu.phone || '',
            stu.status || 'Đang học',
            origClass
          );
        });

        for (let i = 0; i < insertStatements.length; i += 100) {
          await env.DB.batch(insertStatements.slice(i, i + 100));
        }
        await writeAuditLog(
          env.DB,
          'CLASS_MERGE',
          `Tạo lớp ghép ${compCode} (${insertStatements.length} học sinh)`,
          clientIp
        );

        return jsonResponse(
          request,
          {
            ok: true,
            message: `Đã tạo lớp ghép "${compName}" với ${insertStatements.length} học sinh!`,
            data: { id: compClassId, class_code: compCode, count: insertStatements.length },
          },
          200,
          METHODS
        );
      }

      const sourceStudents = (globalThis as any).MEM_STUDENTS.filter((s: any) =>
        sourceClassIds.includes(s.class_id)
      );
      const newClass = {
        id: compClassId,
        class_code: compCode,
        class_name: compName,
        academic_year: academicYear,
        is_composite: 1,
        class_pin: classPin,
        student_count: sourceStudents.length,
      };
      (globalThis as any).MEM_CLASSES.unshift(newClass);

      sourceStudents.forEach((stu: any, idx: number) => {
        (globalThis as any).MEM_STUDENTS.push({
          ...stu,
          id: `stu_ghep_${crypto.randomUUID()}`,
          class_id: compClassId,
          student_number: idx + 1,
          original_class: stu.original_class || stu.class_code || 'Gốc',
        });
      });

      return jsonResponse(
        request,
        {
          ok: true,
          message: `Đã tạo lớp ghép "${compName}" với ${sourceStudents.length} học sinh!`,
          data: newClass,
        },
        200,
        METHODS
      );
    }

    // ACTION B: NHẬP DANH SÁCH HỌC SINH TỪ EXCEL
    if (action === 'import_students') {
      const classId = String(body.class_id || '').trim();
      const classCode = String(body.class_code || '').trim();
      const studentList = body.students || [];

      if (!classId && !classCode) {
        return jsonResponse(
          request,
          { ok: false, error: 'Thiếu class_id hoặc class_code của lớp học' },
          400,
          METHODS
        );
      }

      if (!Array.isArray(studentList) || studentList.length === 0) {
        return jsonResponse(
          request,
          { ok: false, error: 'Danh sách học sinh trống' },
          400,
          METHODS
        );
      }

      if (studentList.length > 300) {
        return jsonResponse(
          request,
          { ok: false, error: 'Mỗi lần nhập tối đa 300 học sinh. Vui lòng chia nhỏ danh sách!' },
          400,
          METHODS
        );
      }

      if (env?.DB) {
        const targetClass = await env.DB.prepare(
          'SELECT id, class_code, is_composite FROM classes WHERE id = ? OR class_code = ?'
        )
          .bind(classId, classCode)
          .first();
        const defaultOriginal = targetClass ? targetClass.class_code : classCode || classId;
        const realClassId = targetClass ? targetClass.id : classId;

        if (body.overwrite) {
          await env.DB.prepare('DELETE FROM students WHERE class_id = ?').bind(realClassId).run();
        }

        const statements = studentList.map((stu: any, idx: number) => {
          const stuId = `stu_${crypto.randomUUID()}`;
          const origClass = String(stu.original_class || defaultOriginal).trim();
          return env.DB.prepare(
            `INSERT INTO students (id, class_id, student_number, student_code, full_name, date_of_birth, gender, phone, status, original_class)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            stuId,
            realClassId,
            Number(stu.student_number || idx + 1),
            String(stu.student_code || '').trim(),
            String(stu.full_name || '').trim(),
            String(stu.date_of_birth || '').trim(),
            String(stu.gender || 'Nam').trim(),
            String(stu.phone || '').trim(),
            String(stu.status || 'Đang học').trim(),
            origClass
          );
        });

        for (let i = 0; i < statements.length; i += 100) {
          await env.DB.batch(statements.slice(i, i + 100));
        }
        await writeAuditLog(
          env.DB,
          'STUDENT_IMPORT',
          `Nạp ${statements.length} học sinh vào lớp ${defaultOriginal}`,
          clientIp
        );

        return jsonResponse(
          request,
          {
            ok: true,
            message: `Đã nạp thành công ${statements.length} học sinh chuẩn hóa vào lớp!`,
            count: statements.length,
          },
          200,
          METHODS
        );
      }

      if (body.overwrite) {
        (globalThis as any).MEM_STUDENTS = (globalThis as any).MEM_STUDENTS.filter(
          (s: any) => s.class_id !== classId && s.class_code !== classCode
        );
      }
      studentList.forEach((stu: any, idx: number) => {
        (globalThis as any).MEM_STUDENTS.push({
          id: stu.id || `stu_${crypto.randomUUID()}`,
          class_id: classId,
          class_code: classCode,
          student_number: idx + 1,
          student_code: stu.student_code || '',
          full_name: stu.full_name || '',
          date_of_birth: stu.date_of_birth || '',
          gender: stu.gender || 'Nam',
          phone: stu.phone || '',
          status: stu.status || 'Đang học',
          original_class: stu.original_class || classCode || 'Gốc',
        });
      });

      return jsonResponse(
        request,
        {
          ok: true,
          message: `Đã nạp thành công ${studentList.length} học sinh vào bộ nhớ!`,
          count: studentList.length,
        },
        200,
        METHODS
      );
    }

    // ACTION C: THÊM HOẶC CẬP NHẬT 1 HỌC SINH ĐƠN LẺ
    if (action === 'save_student') {
      const studentId = body.id;
      const classId = String(body.class_id || '').trim();
      const stuNum = Number(body.student_number || 1);
      const stuCode = String(body.student_code || '').trim();
      const fullName = String(body.full_name || '').trim();
      const dob = String(body.date_of_birth || '').trim();
      const gender = String(body.gender || 'Nam').trim();
      const phone = String(body.phone || '').trim();
      const status = String(body.status || 'Đang học').trim();
      const origClass = String(body.original_class || '').trim();

      if (!fullName) {
        return jsonResponse(
          request,
          { ok: false, error: 'Họ và tên học sinh không được để trống' },
          400,
          METHODS
        );
      }

      if (env?.DB) {
        if (studentId) {
          await env.DB.prepare(
            `UPDATE students
             SET student_number = ?, student_code = ?, full_name = ?, date_of_birth = ?, gender = ?, phone = ?, status = ?, original_class = ?
             WHERE id = ?`
          )
            .bind(stuNum, stuCode, fullName, dob, gender, phone, status, origClass, studentId)
            .run();
        } else {
          const newStuId = `stu_${crypto.randomUUID()}`;
          await env.DB.prepare(
            `INSERT INTO students (id, class_id, student_number, student_code, full_name, date_of_birth, gender, phone, status, original_class)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(newStuId, classId, stuNum, stuCode, fullName, dob, gender, phone, status, origClass)
            .run();
        }
        await writeAuditLog(
          env.DB,
          studentId ? 'STUDENT_UPDATE' : 'STUDENT_CREATE',
          `${studentId ? 'Cập nhật' : 'Thêm mới'} học sinh ${fullName} (lớp ${classId})`,
          clientIp
        );
      } else if (studentId) {
        const found = (globalThis as any).MEM_STUDENTS.find((s: any) => s.id === studentId);
        if (found) {
          Object.assign(found, {
            student_number: stuNum,
            student_code: stuCode,
            full_name: fullName,
            date_of_birth: dob,
            gender,
            phone,
            status,
            original_class: origClass,
          });
        }
      } else {
        (globalThis as any).MEM_STUDENTS.push({
          id: `stu_${crypto.randomUUID()}`,
          class_id: classId,
          student_number: stuNum,
          student_code: stuCode,
          full_name: fullName,
          date_of_birth: dob,
          gender,
          phone,
          status,
          original_class: origClass,
        });
      }

      return jsonResponse(
        request,
        {
          ok: true,
          message: studentId
            ? 'Cập nhật hồ sơ học sinh thành công!'
            : 'Thêm học sinh mới thành công!',
        },
        200,
        METHODS
      );
    }

    // ACTION C2: CẬP NHẬT MÃ PIN CA THI CHO LỚP HỌC
    if (action === 'update_class_pin') {
      const targetClassId = String(body.id || body.class_id || '').trim();
      const newPin = String(body.class_pin || '').trim().slice(0, 20);
      if (!targetClassId) {
        return jsonResponse(
          request,
          { ok: false, error: 'Thiếu mã lớp học cần cập nhật PIN' },
          400,
          METHODS
        );
      }
      if (env?.DB) {
        await env.DB.prepare('UPDATE classes SET class_pin = ? WHERE id = ?')
          .bind(newPin, targetClassId)
          .run();
        await writeAuditLog(
          env.DB,
          'CLASS_PIN_UPDATE',
          `Cập nhật mã PIN ca thi cho lớp ${targetClassId} (hasPin=${Boolean(newPin)})`,
          clientIp
        );
      }
      const memCls = ((globalThis as any).MEM_CLASSES || []).find(
        (c: any) => c.id === targetClassId
      );
      if (memCls) memCls.class_pin = newPin;

      return jsonResponse(
        request,
        {
          ok: true,
          message: newPin
            ? 'Đã cập nhật Mã PIN Ca thi cho lớp!'
            : 'Đã xóa Mã PIN Ca thi của lớp!',
        },
        200,
        METHODS
      );
    }

    // ACTION D: TẠO LỚP HỌC MỚI
    const classCode = String(body.class_code || '').trim().toUpperCase().slice(0, 40);
    const className = String(body.class_name || '').trim().slice(0, 120);
    const academicYear = String(body.academic_year || '2026-2027').trim().slice(0, 20);
    const isComposite = Number(body.is_composite || 0) ? 1 : 0;
    const classPin = String(body.class_pin || '').trim().slice(0, 20);

    if (!classCode || !className) {
      return jsonResponse(
        request,
        { ok: false, error: 'Vui lòng nhập đầy đủ Mã lớp và Tên lớp' },
        400,
        METHODS
      );
    }

    const classId = String(
      body.id ||
        `${isComposite ? 'cls_ghep_' : 'cls_'}${classCode
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '_')}`
    ).trim();

    if (env?.DB) {
      await env.DB.prepare(
        'INSERT INTO classes (id, class_code, class_name, academic_year, is_composite, class_pin, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)'
      )
        .bind(classId, classCode, className, academicYear, isComposite, classPin)
        .run();
      await writeAuditLog(
        env.DB,
        'CLASS_CREATE',
        `Tạo lớp mới ${classCode} - ${className}`,
        clientIp
      );
    } else {
      (globalThis as any).MEM_CLASSES.unshift({
        id: classId,
        class_code: classCode,
        class_name: className,
        academic_year: academicYear,
        is_composite: isComposite,
        class_pin: classPin,
        student_count: 0,
      });
    }

    return jsonResponse(
      request,
      {
        ok: true,
        message: `Tạo ${isComposite ? 'lớp ghép' : 'lớp học'} mới thành công!`,
        data: {
          id: classId,
          class_code: classCode,
          class_name: className,
          academic_year: academicYear,
          is_composite: isComposite,
          has_pin: Boolean(classPin),
          class_pin: classPin,
        },
      },
      200,
      METHODS
    );
  } catch (e: any) {
    console.error('[POST /api/classes] Internal Error:', e);
    const isUniqueErr = String(e?.message || '').includes('UNIQUE');
    return jsonResponse(
      request,
      {
        ok: false,
        error: isUniqueErr
          ? 'Mã lớp này đã tồn tại trên hệ thống, vui lòng chọn mã khác!'
          : 'Không thể xử lý thao tác lớp học lúc này. Vui lòng thử lại!',
      },
      isUniqueErr ? 409 : 500,
      METHODS
    );
  }
};

// 3. DELETE CLASS OR STUDENT (Yêu cầu quyền Giảng viên)
export const DELETE: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);

  if (!(await checkAdminAuth(request, env))) {
    return jsonResponse(
      request,
      { ok: false, error: 'Yêu cầu quyền Giảng viên để xóa dữ liệu!' },
      401,
      METHODS
    );
  }

  const url = new URL(request.url);
  const classId = url.searchParams.get('id');
  const studentId = url.searchParams.get('student_id');

  try {
    if (studentId) {
      if (env?.DB) {
        await env.DB.prepare('DELETE FROM students WHERE id = ?').bind(studentId).run();
        await writeAuditLog(env.DB, 'STUDENT_DELETE', `Xóa học sinh id=${studentId}`, clientIp);
      } else {
        (globalThis as any).MEM_STUDENTS = (globalThis as any).MEM_STUDENTS.filter(
          (s: any) => s.id !== studentId
        );
      }
      return jsonResponse(
        request,
        { ok: true, message: 'Đã xóa học sinh khỏi danh sách' },
        200,
        METHODS
      );
    }

    if (classId) {
      if (env?.DB) {
        await env.DB.batch([
          env.DB.prepare('DELETE FROM students WHERE class_id = ?').bind(classId),
          env.DB.prepare('DELETE FROM classes WHERE id = ?').bind(classId),
        ]);
        await writeAuditLog(env.DB, 'CLASS_DELETE', `Xóa lớp học id=${classId}`, clientIp);
      } else {
        (globalThis as any).MEM_STUDENTS = (globalThis as any).MEM_STUDENTS.filter(
          (s: any) => s.class_id !== classId
        );
        (globalThis as any).MEM_CLASSES = (globalThis as any).MEM_CLASSES.filter(
          (c: any) => c.id !== classId
        );
      }
      return jsonResponse(
        request,
        { ok: true, message: 'Đã xóa lớp học thành công' },
        200,
        METHODS
      );
    }

    return jsonResponse(
      request,
      { ok: false, error: 'Thiếu id hoặc student_id để xóa' },
      400,
      METHODS
    );
  } catch (e) {
    console.error('[DELETE /api/classes] Internal Error:', e);
    return jsonResponse(
      request,
      { ok: false, error: 'Không thể xóa dữ liệu vào lúc này.' },
      500,
      METHODS
    );
  }
};
