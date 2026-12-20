# Dva klienti, jedna zoo

Otevřeš stejnou databázi z VS Code. Nepřenášíš data na počítač.
Odteď píšeš SQL do souborů v repu a spouštíš ho přímo z nich.

## Najdi připojení

1. V Neonu v projektu **mentoring-zoo** klikni na **Connect** (připojit).
   Vyber větev a databázi z minula. Ponech nabízený compute (výpočetní server)
   a role (databázovou roli) s právem vytvářet tabulky, u nové zoo `neondb_owner`.
2. Vypni **Connection pooling** (sdílení připojení). Pro jeden editor stačí přímé spojení.
   Neon ukáže connection string (připojovací řetězec). Čti ho přímo v dialogu.
   Takhle poznáš části, tohle **není** skutečná adresa:

   `postgresql://ROLE:HESLO@SERVER/DATABAZE?sslmode=require`

3. Ve VS Code otevři **Extensions** (rozšíření, na Macu ⇧⌘X).
   Vyhledej `@id:ms-ossdata.vscode-pgsql` a nainstaluj
   [PostgreSQL od Microsoftu](https://marketplace.visualstudio.com/items?itemName=ms-ossdata.vscode-pgsql).
4. Na postranním panelu klikni na slona PostgreSQL. U **Connections** stiskni **+**
   (Add New Connection). V části **Parameters** vyplň údaje pro zoo.

| Pole | Co znamená | Co zadat |
|---|---|---|
| Server name | Host (adresa serveru) | Část za `@` před `/`, bez čísla portu |
| Authentication Type | Způsob přihlášení | Password |
| User name | Uživatel databáze | ROLE, ne tvůj e-mail |
| Password | Heslo této role | HESLO z Neonu, ne heslo k účtu |
| Database name | Databáze | DATABAZE bez `?` a všeho za ním |
| Connection Name | Tvoje přezdívka spojení | `mentoring-zoo` |

V **Advanced** (pokročilé) zkontroluj **Port** (číslo služby) `5432`.
Pro SSL/TLS (šifrované spojení) zvol SSL root certificate mode **System**
a SSL mode **Verify-Full**. Editor ověří server pomocí certifikátů počítače.

Heslo vlož jen do pole **Password**. **Save Password** ho může uložit
do úložiště hesel počítače. Heslo ani adresu s heslem nedávej do souboru,
chatu ani obrázku. Klikni na **Test Connection**, pak **Save & Connect**.
Zelený ukazatel u zoo znamená, že se editor připojil.

## Spusť jen to, co chceš

1. Otevři [task.sql](task.sql). Nad editorem vyber připojení `mentoring-zoo`.
   Dole na stavové liště ověř databázi z minula. Pokud se volba neukáže,
   nastav jazyk souboru na **SQL** a v nabídce příkazů (⇧⌘P na Macu,
   Ctrl+Shift+P na Windows) vyber **PGSQL: Connect**.
2. Napiš dva dotazy z minula. Označ **jen jeden** včetně středníku.
   Stiskni **Shift+Enter**. V **Results** (výsledky) porovnej odpověď s webem.
3. Přesuň kurzor na druhý dotaz. Stiskni **Ctrl+Shift+Enter** (i na Macu).
   Je to **Execute Current PostgreSQL Statement** (spustit příkaz pod kurzorem).
   Porovnej výsledek.
4. Jen teď, když soubor obsahuje pouze dva čtecí dotazy, zkus **Shift+Enter**
   bez výběru. Prohlédni si obě tabulky výsledků.

**Bez výběru spustí Execute PostgreSQL Query celý soubor.** Později bys mohla
vložit stejná data dvakrát. Před každým spuštěním ověř připojení a výběr.
U nového souboru můžeš muset připojení zvolit znovu.

Nejde to? U chybného hesla porovnej roli a heslo v Connect. U nenalezeného
serveru zkontroluj, že jsi do jeho názvu nevložila celou adresu.
Při chybě certifikátu ověř přesný název serveru a volbu System. Nevypínej šifrování.

[Neon Connect](https://neon.com/docs/connect/connect-from-any-app) ·
[Připojení](https://learn.microsoft.com/en-us/azure/postgresql/development/vs-code-extension/connections) ·
[Spouštění SQL](https://learn.microsoft.com/en-us/azure/postgresql/development/vs-code-extension/query-editor-intellisense)
