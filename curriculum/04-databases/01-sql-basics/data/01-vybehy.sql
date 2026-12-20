-- Úkol 06. Jen mentoring-zoo. Nejprve vlož sama Rezervu s id 10.
-- ON CONFLICT (při shodě klíče) DO NOTHING (vynech řádek) zachová tvou práci.
INSERT INTO vybeh (id, nazev, rozloha_m2, venkovni) VALUES
    (1, 'Savana', 5000, TRUE),
    (2, 'Prales', 2500, TRUE),
    (3, 'Akvárium', 800, FALSE),
    (4, 'Skály', 1200, TRUE),
    (5, 'Jezero', 3000, TRUE),
    (6, 'Pavilon plazů', 600, FALSE),
    (7, 'Voliéra', 950, TRUE),
    (8, 'Louka', 3500, TRUE),
    (9, 'Poušť', 1100, FALSE),
    (10, 'Rezerva', 400, TRUE)
ON CONFLICT (id) DO NOTHING;
