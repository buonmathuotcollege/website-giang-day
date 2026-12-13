# Học liệu bài giảng dạng MDX (`src/content/lessons/`)

Thư mục này lưu trữ các bài giảng mới viết bằng định dạng `.mdx` (ưu tiên cho 7 môn học mới theo Thông tư 55: `TCTH09–TCTH16`), chạy song song hoàn toàn tương thích với 46 bài giảng hiện có trong `src/data/`.

> **Lưu ý:** Collection `lessons` trong `src/content.config.ts` chỉ quét mẫu `**/*.mdx`, nên file `README.md` này không bị nạp nhầm vào collection.

---

## 1. Quy ước đặt tên thư mục & file

```text
src/content/lessons/
└── <courseSlug>/
    ├── <lessonSlug>.mdx
    └── ...
```

- `<courseSlug>` và `<lessonSlug>` **phải khớp chính xác** với `course.slug` và `chapter.slug` đã khai báo trong `src/data/courses.ts`.
- Khi tồn tại file `.mdx` có `status: published` khớp cặp `(courseSlug, lessonSlug)`, trang `src/pages/courses/[courseSlug]/[lessonSlug].astro` sẽ tự động render nội dung từ MDX thay cho luồng dữ liệu cũ.
- Các bài không có file `.mdx` (46 bài giảng hiện tại) giữ nguyên 100% luồng render từ `src/data/`.

---

## 2. Khuôn mẫu Frontmatter chuẩn

```mdx
---
courseSlug: "ten-mon-hoc"
lessonSlug: "bai-01-ten-bai"
order: 1
title: "Tiêu đề ngắn gọn của bài học"
summary: "Tóm tắt 1–2 câu trọng tâm kiến thức học sinh nắm được sau bài này."
estimatedMinutes: 30
objectives:
  - "Mục tiêu thực hành 1"
  - "Mục tiêu thực hành 2"
proTip: "Kinh nghiệm thực chiến ngắn gọn giúp thao tác nhanh và chính xác."
pitfalls:
  - "Lỗi thường gặp 1 cần tránh khi thực hành tại phòng máy"
  - "Lỗi thường gặp 2"
status: "draft"
---

## 1. Khởi động & Dễ hiểu như…

Viết ngắn gọn 2–3 dòng mỗi đoạn, dùng ví von đời thường phù hợp học sinh hệ Trung cấp 9+3.

## 2. Các bước thực hành trên Windows 10

1. Thao tác bước 1 (ghi rõ đường dẫn menu/nút lệnh).
2. Thao tác bước 2.
```

---

## 3. Bảng trường Schema (Zod — `src/content.config.ts`)

| Trường | Kiểu dữ liệu | Bắt buộc | Mặc định | Ghi chú |
| :--- | :--- | :---: | :--- | :--- |
| `courseSlug` | `string` | Có | — | Khớp `course.slug` trong `src/data/courses.ts` |
| `lessonSlug` | `string` | Có | — | Khớp `chapter.slug` trong `src/data/courses.ts` |
| `order` | `number` (nguyên dương) | Có | — | Thứ tự bài học trong môn |
| `title` | `string` | Có | — | Tên bài học |
| `summary` | `string` | Có | — | Mô tả ngắn hiển thị ở phần mở đầu bài |
| `estimatedMinutes` | `number` (nguyên dương) | Không | `30` | Thời lượng ước tính (phút) |
| `objectives` | `string[]` | Không | `[]` | Danh sách mục tiêu đạt được |
| `proTip` | `string` | Không | — | Mẹo thực hành / kinh nghiệm thực chiến |
| `pitfalls` | `string[]` | Không | `[]` | Các lỗi phổ biến cần tránh (gộp tối đa 3 ý vào hộp Lưu ý) |
| `status` | `'published' \| 'draft'` | Không | `'published'` | Chỉ bài `published` được nạp vào trang bài học |

---

## 4. Quy chuẩn nội dung bắt buộc (`AGENTS.md` & `DESIGN.md`)

- **Hệ điều hành phòng máy:** Chuẩn hóa 100% thao tác theo **Windows 10** (không dùng giao diện Windows 11).
- **Cấu hình thực tế:** Bám sát phần cứng phòng lab (Intel H510, RAM 8GB DDR4, SSD SATA/NVMe, VGA GT 730).
- **Thuật ngữ chuyên nghiệp:** Dùng chuẩn KTV (`Nhóm KTV`, `KTV 1/2/3`, `Kinh nghiệm thực chiến`), không dùng tiếng lóng bình dân và không nêu tên trường cụ thể.
- **Trải nghiệm Mobile (`360px–390px`):** Đoạn văn ngắn 2–3 dòng; bảng Markdown tự động cuộn ngang nhờ `.prose table`; ảnh minh họa ưu tiên `.webp` và không đặt chữ đè lên ảnh.

---

## 5. Bộ Component MDX chuẩn "Mắt thấy – Tay làm"

Trong các file `.mdx` đặt tại `src/content/lessons/<courseSlug>/<lessonSlug>.mdx`, import trực tiếp 4 component chuẩn dưới đây:

```mdx
import PokaYokeStop from '../../../components/mdx/PokaYokeStop.astro';
import StepChecklist from '../../../components/mdx/StepChecklist.astro';
import LabImage from '../../../components/mdx/LabImage.astro';
import CopyCodeBlock from '../../../components/ui/CopyCodeBlock.astro';
```

### 5.1. `PokaYokeStop` — Hộp điểm dừng an toàn
Hỗ trợ 2 mức `level="warning"` (mặc định) và `level="danger"`, kèm nhãn `checkpoint` tùy chọn:

```mdx
<PokaYokeStop checkpoint="Điểm dừng 1" title="Ngắt nguồn 220V trước khi mở nắp thùng máy" level="danger">
  Rút hoàn toàn dây nguồn AC và chờ 30 giây để tụ nguồn xả hết điện trước khi chạm vào bo mạch chủ H510.
</PokaYokeStop>
```

### 5.2. `StepChecklist` — Danh sách bước thực hành (lưu `localStorage`)
Tự động lưu tiến độ theo khóa `cntt_checklist_<storageKey>` và có nút đặt lại:

```mdx
<StepChecklist
  storageKey="tcth09-bai-01-thuc-hanh"
  title="Kiểm tra nhanh trước khi nộp bài"
  steps={[
    "Tạo thư mục bài làm tại ổ đĩa D:\\ThucHanh",
    "Chạy thử lệnh kiểm tra và chụp kết quả",
    "Lưu file đúng định dạng trước khi đóng phần mềm"
  ]}
/>
```

### 5.3. `LabImage` — Ảnh kỹ thuật chống CLS & phóng to Lightbox
Luôn đặt chú thích bên dưới ảnh và kích hoạt `ImageLightboxModal` khi bấm vào ảnh hoặc nút Phóng to:

```mdx
<LabImage
  src="/images/ol-01/guide-fpanel-diagram.webp"
  alt="Sơ đồ chân cắm F-Panel trên bo mạch chủ"
  caption="Quan sát đúng vị trí chân Power SW và Reset SW trước khi cắm dây"
  width={1200}
  height={675}
/>
```

### 5.4. `CopyCodeBlock` — Khối mã nguồn / lệnh / công thức có nút Sao chép
Hỗ trợ các `badge`: `'Excel' | 'CMD Win 10' | 'Cisco IOS' | 'Linux CLI' | 'Cấu hình' | 'HTML/CSS' | 'JavaScript' | 'SQL' | 'Python' | 'Phím tắt'`:

```mdx
<CopyCodeBlock
  badge="SQL"
  title="Truy vấn danh sách học sinh lớp 10A"
  code={`SELECT MaHS, HoTen, DiemTB\nFROM HocSinh\nWHERE Lop = '10A';`}
  note="Chạy lệnh trên cửa sổ Query trong phần mềm quản trị CSDL."
/>
```
