# Proč není číslo jako číslo

**Table (tabulka)** má columns (sloupce) a rows (řádky).
Jeden řádek popisuje jednu věc. Jeden sloupec znamená u všech řádků totéž.
Na rozdíl od volně vyplněného listu v Excelu nemůžeš do sloupce pro datum
připsat „zjistím zítra“. Jeho **data type (datový typ)** platí pro celý sloupec.

| Chci uložit | Typ v PostgreSQL | Příklad hodnoty |
|---|---|---|
| Počet knih | `INTEGER` | `12` |
| Přesnou cenu | `NUMERIC(6,2)` | `149.90` |
| Název nebo kód | `TEXT` | `'007'` |
| Ano, nebo ne | `BOOLEAN` | `TRUE`, `FALSE` |
| Kalendářní den | `DATE` | `DATE '2025-03-02'` |
| Místní datum a čas bez časového pásma | `TIMESTAMP` | `TIMESTAMP '2025-03-02 09:15'` |

U `NUMERIC(6,2)` máš šest číslic celkem, dvě za desetinnou tečkou.
Nejdřív se ptej, **co s hodnotou potřebuješ dělat**. U kódu `007`
jsou nuly důležité. U počtu kusů nemění význam.

## Zkus si hodnotu bez tabulky

```sql
SELECT CAST('007' AS INTEGER);
SELECT CAST('007' AS TEXT);
```

`CAST` zkusí převést hodnotu na zvolený typ. Když to nejde, PostgreSQL
odmítne příkaz a vysvětlí proč. Zkus stejným způsobem své hodnoty z úkolu.
Tyto pokusy nic neukládají. Pro skutečné údaje si tabulku založíš příště.

[Datové typy v PostgreSQL](https://www.postgresql.org/docs/current/datatype.html)
