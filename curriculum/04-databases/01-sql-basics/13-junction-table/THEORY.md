# Jeden řádek za každou čáru

Z minula máš nakreslená zvířata, chovatele a čáry mezi nimi.
Zvířata i lidi už ukládáš. Co kdyby i **jedna čára** byla jeden řádek?

**Junction table (spojovací tabulka)** obsahuje odkazy na obě strany.
V našem modulu skládáme název z názvů obou tabulek podle abecedy.
Proto `chovatel_zvire`, ne `zvire_chovatel`. Je to naše dohoda, ne příkaz SQL.

```mermaid
erDiagram
    chovatel ||--o{ chovatel_zvire : "má přidělení"
    zvire ||--o{ chovatel_zvire : "má přidělení"
```

Tak vzniknou dvě vazby 1:N. Každý řádek uprostřed patří právě jednomu
chovateli a právě jednomu zvířeti. Bez čáry nemusíš zakládat žádný řádek.

## Co musí být jedinečné?

Uvažuj sedadla v kině. Číslo 5 může existovat v různých řadách.
Řada A smí mít hodně sedadel. **Místo A5** ale v jednom sále existuje jen jednou.

**Composite primary key (složený primární klíč)** označuje řádek
kombinací hodnot. V definici tabulky patří za sloupce, oddělený čárkou:
`PRIMARY KEY (rada, cislo)`. Je to jeden klíč, ne dva samostatné.
Vazba v zoo nepotřebuje vlastní automatické `id`.

Každý odkaz musí zároveň mířit na existující řádek. Krátký zápis u sloupce
vypadá například takto: `oddeleni_id INTEGER REFERENCES oddeleni(id)`.
Zopakuj si [cizí klíče](../09-foreign-key/THEORY.md).

[Vícesloupcové klíče](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS)
