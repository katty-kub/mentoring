# Kam zmizel nový lev?

Recepční přidá lva do seznamu na stránce zoo. Obnoví stránku a lev je pryč.
Kolegyně na jiném počítači ho neviděla vůbec. Proč?

Vzpomeň si na array (pole) v JavaScriptu. Pokud měníš **jen** pole v paměti
otevřené stránky, po novém načtení se kód spustí znovu s původními daty.
Zoo potřebuje jedno místo, kam obě kolegyně ukládají změny a odkud je čtou.

## Co je co

- **Database (databáze)** uchovává údaje. V té naší jsou v tabulkách.
- **Server (server)** přijímá požadavky a vrací výsledky. **PostgreSQL** je program,
  který naše databáze spravuje. Hlídá i pravidla pro to, co se do nich smí uložit.
- **Neon** je služba, která pro tebe PostgreSQL provozuje. Nemusíš ho instalovat.
- **Client (klient)** je nástroj, kterým posíláš požadavky. Zkusíš dva různé.
- **SQL (jazyk pro práci s databází)** je řeč, které PostgreSQL rozumí.
  Query (dotaz) je třeba žádost o seznam obyvatel výběhu.

```mermaid
flowchart LR
    W["Editor v prohlížeči"] -->|SQL| P[("PostgreSQL v Neonu")]
    V["VS Code s rozšířením"] -->|SQL| P
    P -->|výsledek| W
    P -->|výsledek| V
```

## Jeden recept, dvě kuchyně

Soubor `task.sql` připomíná recept. Uložit recept neznamená uvařit oběd.
Uložením souboru měníš text na počítači. Teprve spuštěním pošleš příkaz
vybrané databázi. Některé příkazy čtou, jiné mění data.

Ani návrat ke starší verzi souboru v Gitu nevrací zpět změny v databázi.
Do souboru piš své příkazy a poznámky, nikdy heslo.

Řádek začínající `--` je comment (komentář). PostgreSQL ho neprovede.
Dnes odpovídej jen takovými řádky v [task.sql](task.sql). Nic nespouštěj.
