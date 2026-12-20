# Kam patří číslo výběhu?

Na papír si nakresli jeden výběh se dvěma lvy a jeden prázdný.
Kam dopíšeš třetího lva? Co kdyby jich bylo dvacet?

**One-to-many (jeden k mnoha, 1:N)** tu znamená dvě různá pravidla:

- Výběh může být prázdný nebo v něm může bydlet více zvířat.
- V naší zoo má každé zvíře právě jeden současný výběh. Historii stěhování nevedeme.

```mermaid
flowchart LR
    S["Savana · 1"] --- A["Simba"]
    S --- B["Nala"]
    R["Rezerva · 10"]
```

Sloupce `zvire1`, `zvire2` by tě nutily měnit tabulku s každým dalším lvem.
V textu „Simba, Nala“ bys zase musela hledat, kde končí jedno jméno a začíná další.
Ani název výběhu nechceš opisovat u každého lva. Co by udělalo přejmenování?

**Na straně N** je pro každý záznam místo na jedno číslo ze strany 1.
Podobně víc knih může odkazovat na stejné oddělení knihovny.
Číslo knihy rozlišuje knihy, číslo oddělení je naopak může spojovat.

Při vkládání napiš datum jako `DATE '2020-04-15'`. Neznámé datum zapiš jako
`NULL` bez apostrofů. Pro hmotnost v kilogramech používej desetinnou tečku.

Nejdřív sama popiš, které číslo se u lvů smí opakovat. Pak otevři [task.sql](task.sql).
Zatím jde jen o čísla. Příště naučíš databázi, co mají znamenat.

[Číslování z úkolu 06](../06-primary-key/THEORY.md)
