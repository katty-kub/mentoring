# Číslo ještě není odkaz

Číslo 999 se do sloupce typu `INTEGER` vejde. Ale máme výběh 999?
Název končící na `_id` je jen vodítko pro člověka. Server z něj nic neodvodí.

**Foreign key (cizí klíč)** říká, ve kterém sloupci jiné tabulky musí
odkazovaná hodnota existovat. Tady například knihy odkazují na oddělení:

```sql
ALTER TABLE kniha ADD FOREIGN KEY (oddeleni_id)
REFERENCES oddeleni(id);
```

PostgreSQL zkontroluje i dosavadní řádky. Pokud některá kniha odkazuje
na neexistující oddělení, pravidlo nepřidá. Najdi příčinu, nevypínej kontrolu.

Tomu, že odkazy vedou na existující řádky, říkáme **referential integrity
(referenční integrita)**. Povinnost odkaz vyplnit pořád hlídá `NOT NULL`.
Bez něj by mohl být jednoduchý cizí klíč i `NULL`.

## Opatrně s pokusem o smazání

`DELETE FROM kniha WHERE id = 42;` odstraňuje vybraný řádek.
Bez `WHERE` by vymazal všechny řádky tabulky. Předem ověř stejnou podmínku
pomocí `SELECT`. S výchozím chováním cizího klíče nemůžeš odstranit oddělení,
na které ještě odkazují knihy.

[Pravidla pro cizí klíče](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)
