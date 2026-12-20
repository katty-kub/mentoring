# Jak se zeptat na část tabulky

Chceš vědět, které knihy se vejdou na krátkou cestu. Stránky si potřebuješ
porovnat, ale ve výsledku chceš vidět jen názvy.

```sql
SELECT titul FROM kniha
WHERE pocet_stran < 100
ORDER BY pocet_stran ASC;
```

| Část dotazu | Otázka |
|---|---|
| `SELECT` | Které sloupce ukázat? Více jmen odděl čárkou. |
| `FROM` | Z jaké tabulky? |
| `WHERE` | Které řádky vyhovují podmínce? Podobně jako `filter` v JavaScriptu. |
| `ORDER BY` | Podle čeho řadit? `ASC` vzestupně, `DESC` sestupně. |

Pro všechny řádky vynech podmínku. Bez řazení není pořadí slíbené,
ani když ti dnes vyjde dvakrát stejné. Řazení dotazu nepřerovnává uložená data.

V SQL se na rovnost ptáš jedním `=`. Pro ano/ne můžeš porovnávat s `TRUE`
nebo `FALSE`. Dvě podmínky, které musí platit současně, spojíš přes `AND`.

[Čtení tabulek](https://www.postgresql.org/docs/current/tutorial-select.html)
