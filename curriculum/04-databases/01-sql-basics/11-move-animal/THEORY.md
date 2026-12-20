# Přestěhuj jedno zvíře, ne všechna stejného jména

**UPDATE (změň řádky)** mění existující záznamy.
**SET (nastav)** říká co změnit. **WHERE (kde platí)** říká komu.

```sql
SELECT id, titul FROM kniha WHERE id = 42;
UPDATE kniha SET oddeleni_id = 7 WHERE id = 42 RETURNING id;
```

První příkaz je náhled. Druhý opravdu přestěhuje knihu.
`RETURNING` ukáže, co se změnilo. Bez podmínky by se stěhovala celá knihovna!

1. Napiš nejdřív čtecí dotaz. Spusť jen ten. Přečti si **všechny** nalezené řádky.
2. Pokud počet nebo obsah nesedí, změň podmínku a znovu si zobraz náhled.
3. Teprve až sedí, použij stejnou podmínku pro změnu. Zkontroluj výsledek.

Přesun knihy mění jednu knihu. Přejmenování oddělení je jiná změna:
jeden upravený nápis se ukáže u všech knih, které v tom oddělení jsou.

[Změna řádků](https://www.postgresql.org/docs/current/tutorial-update.html)
