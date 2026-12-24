CREATE INDEX IF NOT EXISTS idx_submissions_original_class ON submissions(original_class);
CREATE INDEX IF NOT EXISTS idx_submissions_submitted_at ON submissions(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_class_submitted ON submissions(class_name, submitted_at DESC);
