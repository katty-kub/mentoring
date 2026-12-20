# Proč se Simba objeví třikrát?

Když vypisuješ dvojice, jeden výsledek znamená **jedno přidělení**,
ne jedno zvíře. Před spuštěním každého dotazu si řekni, co znamená jeho řádek.

## Tři tabulky po dvou krocích

Kniha může mít více autorů. Spojovací tabulka zná čísla, ale ne jména.
První spojení najde přiřazení, druhé k němu dohledá člověka.

```sql
SELECT kniha.titul, autor.jmeno FROM kniha
JOIN autor_kniha ON autor_kniha.kniha_id = kniha.id
JOIN autor ON autor.id = autor_kniha.autor_id;
```

Zkus si nejdřív přečíst jen první dvě tabulky. Při pokusu bez třetí
vybírej jen sloupce, které už máš k dispozici.

## Co když protějšek chybí?

| Druh spojení | Kniha se dvěma autory | Kniha bez autora |
|---|---|---|
| `INNER JOIN` (vnitřní spojení) | dva řádky | žádný řádek |
| `LEFT JOIN` (levé spojení) | dva řádky | jeden řádek s `NULL` místo autora |

`LEFT JOIN` zachová každý řádek zleva. První levá tabulka je ta za `FROM`.
Při dalším spojení je vlevo dosavadní výsledek. Pokud v dalším kroku vyžaduješ
shodu, můžeš o zachráněnou knihu zase přijít.

Chybějící hodnotu hledáš podmínkou `IS NULL`, nikoliv `= NULL`.
Hledej ji u údaje, který by v existujícím protějšku chybět nesměl.
Neznámý rok vydání knihy přece neznamená, že nemá autora.

[Typy spojení](https://www.postgresql.org/docs/current/tutorial-join.html)
