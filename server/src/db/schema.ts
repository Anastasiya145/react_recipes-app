export const schemaSql = `
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS meals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  area TEXT,
  instructions TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  youtube_url TEXT,
  source_url TEXT,
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS meals_category_id_idx ON meals(category_id);
CREATE INDEX IF NOT EXISTS meals_name_idx ON meals(name);

CREATE TABLE IF NOT EXISTS ingredients (
  id TEXT PRIMARY KEY,
  meal_id TEXT NOT NULL REFERENCES meals(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  measure TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  UNIQUE(meal_id, sort_order)
);

CREATE INDEX IF NOT EXISTS ingredients_meal_id_sort_order_idx ON ingredients(meal_id, sort_order);
`;
