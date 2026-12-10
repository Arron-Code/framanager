INSERT INTO orders (id, location, items, total_cents, status, created_at) VALUES
  (1045, 'Tisch 9', '3× Menü · 1× Wein', 11240, 'Serviert', now() - interval '24 minutes'),
  (1046, 'Abholung', '2× Pizza · 1× Tiramisu', 4200, 'Neu', now() - interval '18 minutes'),
  (1047, 'Tisch 4', '1× Risotto · 2× Wasser', 3850, 'Bereit', now() - interval '12 minutes'),
  (1048, 'Tisch 12', '2× Pasta · 1× Burrata', 5480, 'In Zubereitung', now() - interval '8 minutes');
SELECT setval(pg_get_serial_sequence('orders', 'id'), 1048);

INSERT INTO stock_items (name, quantity, unit, max_quantity, min_quantity) VALUES
  ('Burrata', 4, 'Stk.', 22, 10),
  ('San-Marzano Tomaten', 6, 'kg', 21, 10),
  ('Olivenöl Extra Vergine', 3, 'l', 9, 4);

INSERT INTO staff (name, initials, status) VALUES
  ('Lena Koch', 'LK', 'Im Dienst'), ('Marco Bianchi', 'MB', 'Im Dienst'),
  ('Anna Schmidt', 'AS', 'Im Dienst'), ('Jonas Fischer', 'JF', 'Im Dienst'),
  ('Nora Weber', 'NW', 'Im Dienst'), ('Team 1', 'T1', 'Im Dienst'),
  ('Team 2', 'T2', 'Im Dienst'), ('Team 3', 'T3', 'Im Dienst'),
  ('Team 4', 'T4', 'Im Dienst'), ('Team 5', 'T5', 'Im Dienst'),
  ('Team 6', 'T6', 'Im Dienst'), ('Team 7', 'T7', 'Im Dienst'),
  ('Pause 1', 'P1', 'Pause'), ('Pause 2', 'P2', 'Pause');

INSERT INTO tasks (label, due_time, done) VALUES
  ('Mittagsabrechnung prüfen', '14:30', true),
  ('Lieferung Frischemarkt', '15:15', false),
  ('Team-Briefing', '16:45', false);
