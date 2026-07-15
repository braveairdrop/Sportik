-- Remove Russia-specific defaults from marketplace and products tables

ALTER TABLE marketplace_listings
  ALTER COLUMN currency SET DEFAULT 'USD',
  ALTER COLUMN country DROP DEFAULT;

ALTER TABLE marketplace_listings
  ALTER COLUMN country SET DEFAULT NULL;

ALTER TABLE products
  ALTER COLUMN currency SET DEFAULT 'USD';
