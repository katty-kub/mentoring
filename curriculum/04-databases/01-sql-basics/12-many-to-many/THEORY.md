# Kdo se o koho stará?

Pro výběh nám stačilo jediné číslo u zvířete. U péče si to nejdřív nakresli:

```mermaid
flowchart LR
    S["Simba"] --- A["Anna"]
    S --- P["Petr"]
    S --- J["Jana"]
    N["Nala"] --- A
```

Zkus obrázek číst z obou stran. Stačilo by jedno číslo chovatele u Simby?
A kdybys místo toho uložila jedno číslo zvířete k Anně?

**Many-to-many (mnoho k mnoha, M:N)** znamená, že na obou stranách
může být víc protějšků. Písmena neříkají, kolik jich právě je. V naší zoo
smí být i nové zvíře bez chovatele nebo chovatel bez přiděleného zvířete.

Představ si čtvrtého chovatele. Pokud potřebuješ další sloupec, tvůj návrh
závisí na dnešním počtu lidí. Pokud opisuješ Simbu, jeho novou hmotnost
budeš muset opravit na více místech.

Dnes eviduj jen lidi. Čáry z obrázku nech na další úkol.
[Pravidlo pro automatické číslování](../06-primary-key/THEORY.md)
