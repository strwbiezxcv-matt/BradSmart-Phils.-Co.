ALTER TABLE catalog ADD COLUMN kaic230 TEXT;
ALTER TABLE catalog ADD COLUMN kaic380 TEXT;
ALTER TABLE catalog ADD COLUMN kaic400 TEXT;
ALTER TABLE catalog ADD COLUMN kaic440 TEXT;
ALTER TABLE catalog ADD COLUMN kaic480N TEXT;
ALTER TABLE catalog ADD COLUMN kaic600 TEXT;
ALTER TABLE catalog ADD COLUMN busbar_size TEXT;
ALTER TABLE catalog ADD COLUMN origin_series TEXT;
ALTER TABLE catalog ADD COLUMN standard_family TEXT;

CREATE TABLE IF NOT EXISTS catalog_standard_source (
    catalog_id INTEGER PRIMARY KEY REFERENCES catalog(id),
    standard_source_row INTEGER NOT NULL UNIQUE,
    standard_list_price REAL,
    unpriced INTEGER NOT NULL CHECK (unpriced IN (0, 1))
);
