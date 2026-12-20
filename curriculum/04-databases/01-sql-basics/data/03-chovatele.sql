-- Úkol 12. Jen mentoring-zoo. Všechna jména a data jsou cvičná.
INSERT INTO chovatel (id, jmeno, datum_nastupu) VALUES
    (1, 'Anna', '2018-03-01'),
    (2, 'Petr', '2019-08-15'),
    (3, 'Jana', '2016-09-01'),
    (4, 'Tomáš', '2020-06-08'),
    (5, 'Eliška', '2014-04-04'),
    (6, 'Marek', '2024-01-08'),
    (7, 'Lucie', '2022-10-17'),
    (8, 'David', '2017-05-01'),
    (9, 'Tereza', '2021-08-01'),
    (10, 'Martin', '2019-12-01'),
    (11, 'Zuzana', '2020-07-14'),
    (12, 'Adam', '2025-03-10')
ON CONFLICT (id) DO NOTHING;
