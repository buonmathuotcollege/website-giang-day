// ============================================================================
// Client-side Learning Progress Manager (localStorage)
// ============================================================================

export interface CourseProgressEntry {
  completed: string[];
  lastVisitedSlug?: string;
  lastVisitedTitle?: string;
  updatedAt: number;
}

export interface LearningProgressStore {
  version: 2;
  courses: Record<string, CourseProgressEntry>;
  checklists: Record<string, Record<number, boolean>>;
}

const STORAGE_KEY = 'cntt_learning_progress_v2';

function readStore(): LearningProgressStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 2, courses: {}, checklists: {} };
    const parsed = JSON.parse(raw) as Partial<LearningProgressStore>;
    return {
      version: 2,
      courses: parsed && typeof parsed.courses === 'object' && parsed.courses ? parsed.courses : {},
      checklists: parsed && typeof parsed.checklists === 'object' && parsed.checklists ? parsed.checklists : {},
    };
  } catch {
    return { version: 2, courses: {}, checklists: {} };
  }
}

function writeStore(store: LearningProgressStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent('learning-progress-updated', { detail: store }));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export const LearningProgress = {
  isCompleted(courseSlug: string, lessonSlug: string): boolean {
    const store = readStore();
    const entry = store.courses[courseSlug];
    return Boolean(entry && Array.isArray(entry.completed) && entry.completed.includes(lessonSlug));
  },

  toggleCompleted(courseSlug: string, lessonSlug: string): boolean {
    const store = readStore();
    const existing = store.courses[courseSlug] || { completed: [], updatedAt: Date.now() };
    const set = new Set(Array.isArray(existing.completed) ? existing.completed : []);
    let nowDone = false;
    if (set.has(lessonSlug)) {
      set.delete(lessonSlug);
      nowDone = false;
    } else {
      set.add(lessonSlug);
      nowDone = true;
    }
    store.courses[courseSlug] = {
      ...existing,
      completed: Array.from(set),
      updatedAt: Date.now(),
    };
    writeStore(store);
    return nowDone;
  },

  markCompleted(courseSlug: string, lessonSlug: string): void {
    const store = readStore();
    const existing = store.courses[courseSlug] || { completed: [], updatedAt: Date.now() };
    const set = new Set(Array.isArray(existing.completed) ? existing.completed : []);
    set.add(lessonSlug);
    store.courses[courseSlug] = {
      ...existing,
      completed: Array.from(set),
      updatedAt: Date.now(),
    };
    writeStore(store);
  },

  markVisited(courseSlug: string, lessonSlug: string, lessonTitle: string): void {
    const store = readStore();
    const existing = store.courses[courseSlug] || { completed: [], updatedAt: Date.now() };
    store.courses[courseSlug] = {
      ...existing,
      lastVisitedSlug: lessonSlug,
      lastVisitedTitle: lessonTitle,
      updatedAt: Date.now(),
    };
    writeStore(store);
  },

  getCourseStats(courseSlug: string, totalChapters: number) {
    const store = readStore();
    const entry = store.courses[courseSlug];
    const completedList = entry && Array.isArray(entry.completed) ? entry.completed : [];
    const completedCount = completedList.length;
    const percent = totalChapters > 0 ? Math.min(100, Math.round((completedCount / totalChapters) * 100)) : 0;
    return {
      completedCount,
      completedSlugs: completedList,
      percent,
      lastLessonSlug: entry?.lastVisitedSlug || null,
      lastLessonTitle: entry?.lastVisitedTitle || null,
    };
  },

  getTotalCompletedCount(): number {
    const store = readStore();
    return Object.values(store.courses).reduce((acc, entry) => {
      return acc + (Array.isArray(entry.completed) ? entry.completed.length : 0);
    }, 0);
  },

  getChecklistState(lessonKey: string): Record<number, boolean> {
    const store = readStore();
    return store.checklists[lessonKey] || {};
  },

  saveChecklistState(lessonKey: string, state: Record<number, boolean>): void {
    const store = readStore();
    store.checklists[lessonKey] = state;
    writeStore(store);
  },
};
