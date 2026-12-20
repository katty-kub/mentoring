# První dotaz v Neonu

Dnes potřebuješ jen prohlížeč. Vlastní SQL zatím vymýšlet nemusíš.

## Kam příkaz pošleš?

**Project (projekt)** je oddělené prostředí. Zoo bude mít vlastní projekt.
V něm máš **branch (větev)** s vlastní verzí dat. Uvnitř vybereš
**database (databázi)**, v níž později založíš tabulky.

```mermaid
flowchart LR
    A["Projekt mentoring-zoo"] --> B["Větev production"] --> C[("Databáze neondb")]
```

Je to jako město, ulice a dům. Ve dvou městech může být stejná adresa.
Samotné jméno databáze ti proto nepotvrdí projekt.
Přepnutím větve v Gitu se v Neonu nic nepřepne.

## Založ si cvičnou zoo

1. Otevři [Neon Console](https://console.neon.tech/). Přihlas se svým účtem.
   Nemáš ho? Zvol **Sign up** (registrace) a dokonči přihlášení.
2. V seznamu projektů hledej `mentoring-zoo`. Jestli už máš svoji cvičnou zoo,
   otevři ji. **Neotvírej DevNotes.** Jinak zvol **New Project** (nový projekt).
   Při první registraci se může formulář otevřít sám.
3. Do **Project name** napiš `mentoring-zoo`. Zvol blízký **Region** (oblast),
   třeba Frankfurt. Stačí výchozí PostgreSQL, další služby nepotřebuješ.
   Použij bezplatnou možnost. Potvrď **Create project** (vytvořit projekt).
4. Vlevo otevři **SQL Editor**. Zkontroluj projekt, větev a databázi.
   U nového projektu z webu čekej `mentoring-zoo → production → neondb`.
   Název `production` tady patří **jen cvičné zoo**.
   Pokud se názvy liší, ověř je v přehledu své zoo. Nic nepřejmenovávej.
5. Otevři prázdnou kartu editoru. Ukázkové příkazy z úvodní stránky nespouštěj.

## Spusť první dva dotazy

Do prázdného editoru vlož jen první řádek a klikni na **Run** (spustit).

```sql
SELECT 'Hello Katy!' AS pozdrav;
```

Dole se má ukázat jeden sloupec `pozdrav` a v něm `Hello Katy!`.
`SELECT` tady vrací hodnotu, apostrofy ohraničují text a `AS` pojmenuje sloupec.
Středník odděluje příkazy. Žádná tabulka zatím nevznikla.

Nahraď řádek druhým dotazem a znovu klikni na **Run**.

```sql
SELECT current_database();
```

Tentokrát odpovídá server názvem právě otevřené databáze.
Zapiš oba dotazy a své pozorování do [task.sql](task.sql).
Příště si stejné místo otevřeš z počítače.

[Založení projektu](https://neon.com/docs/manage/projects) ·
[SQL Editor](https://neon.com/docs/get-started/query-with-neon-sql-editor)
