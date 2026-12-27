-- Safe to run again: it creates what is missing and upgrades an older table in place.
CREATE TABLE IF NOT EXISTS enquiries (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  type        text NOT NULL,
  brand       text,
  name        text NOT NULL,
  email       text NOT NULL,
  phone       text,
  company     text,
  message     text NOT NULL,
  page        text,
  status      text NOT NULL DEFAULT 'new'
);
ALTER TABLE enquiries
  ADD COLUMN IF NOT EXISTS subject    text,
  ADD COLUMN IF NOT EXISTS location   text,
  ADD COLUMN IF NOT EXISTS timeline   text,
  ADD COLUMN IF NOT EXISTS link       text,
  ADD COLUMN IF NOT EXISTS consent_at timestamptz;
ALTER TABLE enquiries DROP CONSTRAINT IF EXISTS enquiries_type_check;
UPDATE enquiries SET type = 'general' WHERE type = 'enquiry';
ALTER TABLE enquiries ADD CONSTRAINT enquiries_type_check CHECK (type IN ('general', 'partnership', 'company', 'product', 'service', 'career'));
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_brand_idx ON enquiries (brand, created_at DESC);
