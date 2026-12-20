# Prázdná tabulka už něco umí

V knihovně si nejdřív určíš, co bude na každé kartičce. Teprve potom
vyplníš první knihu. **CREATE TABLE (vytvoř tabulku)** připraví pravidla
pro všechny budoucí řádky.

```sql
CREATE TABLE kniha (
    titul TEXT NOT NULL,
    pocet_stran INTEGER
);
```

Za názvem sloupce je typ. Čárka odděluje sloupce, za posledním není.
**NOT NULL (povinná hodnota)** brání chybějícímu údaji.
Bez něj může být počet stran neznámý.

| Zápis | Co víš |
|---|---|
| `NULL` | Hodnotu neznáš nebo chybí. |
| `0` | Znáš přesný počet: nula. |
| `''` | Máš text, který nemá žádný znak. |
| `FALSE` | Znáš odpověď: ne. |

`NOT NULL` nezakazuje prázdný text. Text `'NULL'` jsou čtyři písmena.
Ani jedno není chybějící hodnota.

## Jak poznáš, že se vytvoření povedlo?

Příkaz spusť jen jednou. V panelu PostgreSQL u připojení k zoo obnov seznam
(**Refresh**). Pod databází otevři **Schemas** (skupiny tabulek) → **public**
→ **Tables** (tabulky). Rozbal svou tabulku a prohlédni **Columns** (sloupce).

Pro kontrolu můžeš vypsat i prázdnou tabulku. Hvězdička znamená všechny sloupce:

```sql
SELECT * FROM kniha;
```

Ukázky s knihou jen čti. V zoo spouštěj svoje příkazy.
Pokud tabulka už existuje, nejdřív prohlédni její sloupce. Nemaž ji.

[Vytvoření tabulky](https://www.postgresql.org/docs/current/tutorial-table.html)
