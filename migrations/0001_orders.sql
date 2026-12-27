CREATE TABLE orders (
  number     INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id TEXT    NOT NULL UNIQUE,          -- made by the buyer's browser, so a repeated send never makes two orders
  at         INTEGER NOT NULL,                 -- milliseconds since 1970
  status     TEXT    NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'sent', 'done', 'cancelled')),
  lang       TEXT    NOT NULL,
  name       TEXT    NOT NULL,
  phone      TEXT    NOT NULL,
  city       TEXT,
  address    TEXT,
  payment    TEXT    NOT NULL,
  lines      TEXT    NOT NULL,                 -- JSON, with the names and prices of that day
  plants     INTEGER,
  fee        INTEGER,                          -- NULL: the farm has to name it
  total      INTEGER
);
CREATE INDEX orders_status ON orders (status, number);

-- The first real order gets number 1001.
INSERT INTO orders (number, request_id, at, lang, name, phone, payment, lines) VALUES (1000, '-', 0, 'en', '-', '-', '-', '[]');
DELETE FROM orders;

-- Kept by the triggers below. The orders page asks for these every 30 seconds, and the free plan counts every row read.
CREATE TABLE order_counts (status TEXT PRIMARY KEY, n INTEGER NOT NULL);
INSERT INTO order_counts VALUES ('new', 0), ('confirmed', 0), ('sent', 0), ('done', 0), ('cancelled', 0);
CREATE TRIGGER orders_added AFTER INSERT ON orders BEGIN
  UPDATE order_counts SET n = n + 1 WHERE status = NEW.status;
END;
CREATE TRIGGER orders_moved AFTER UPDATE OF status ON orders WHEN OLD.status <> NEW.status BEGIN
  UPDATE order_counts SET n = n - 1 WHERE status = OLD.status;
  UPDATE order_counts SET n = n + 1 WHERE status = NEW.status;
END;
CREATE TRIGGER orders_removed AFTER DELETE ON orders BEGIN
  UPDATE order_counts SET n = n - 1 WHERE status = OLD.status;
END;

CREATE TABLE attempts (id TEXT PRIMARY KEY, n INTEGER NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX attempts_expires ON attempts (expires);

CREATE TABLE sessions (id TEXT PRIMARY KEY, expires INTEGER NOT NULL);
CREATE INDEX sessions_expires ON sessions (expires);
