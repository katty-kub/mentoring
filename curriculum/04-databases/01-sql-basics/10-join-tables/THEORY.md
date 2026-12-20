# Jak dostat název výběhu ke zvířeti

U knihy vidíš číslo oddělení 7. Na druhém seznamu hledáš oddělení,
jehož vlastní číslo je 7. Nesrovnáváš číslo knihy s číslem oddělení.

**JOIN (spojení tabulek)** takové dvojice vyhledá za tebe.
Za **ON** popíšeš, podle čeho k sobě řádky patří.

```sql
SELECT kniha.titul, oddeleni.nazev
FROM kniha
JOIN oddeleni ON kniha.oddeleni_id = oddeleni.id;
```

Tečka odděluje název tabulky od názvu sloupce.
Samotné `id` nestačí, pokud ho mají obě tabulky.
`JOIN` tady znamená **INNER JOIN (vnitřní spojení)**:
bez odpovídající dvojice není řádek ve výsledku.

Spojení ti nic nepřipisuje do původních tabulek. Je to výsledek jednoho dotazu.
Cizí klíč hlídá uložená data. Dotaz naproti tomu vybírá, co právě vidíš.

[Spojování tabulek](https://www.postgresql.org/docs/current/tutorial-join.html)
