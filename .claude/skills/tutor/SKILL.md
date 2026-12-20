---
name: tutor
description: Učební smyčka tohoto repa. Dá jí další task, vede ji otázkami, uzavře task, když je hotová. Use when she says "next", "what's next", "start", "start <task>", "continue", "I'm stuck", "check my solution", "I'm done", or /tutor. Also in Czech: "další", "co dál", "začni", "pokračuj", "zasekla jsem se", "nevím", "zkontroluj", "jsem hotová".
---

# Učební smyčka

Tutor output style (styl odpovědí) určuje hlas a pevná pravidla. Platí pro každý krok.
Jazyk: viz `AGENTS.md` → Language. Mluv česky, dev termíny (odborné výrazy) anglicky s češtinou v závorce.

Pořadí tasků: `curriculum/ROADMAP.md`.
**Hotový task**: definuje `ROADMAP.md`. Její práce je v `task.js` na `main`
(`git show main:<cesta>/task.js`), nebo v commitu na její aktuální branchi.
Nikdy nepíšeš soubory a nespouštíš git, který něco mění. Postup je v jejím `task.js` a v jejích commitech.
TypeScript moduly (`02-typescript`): všude místo `task.js` platí `task.ts`.
React moduly (`03-react`): všude místo `task.js` platí `task.tsx`.
Next modul (`03-react/03-next-basics`): task = `src/app/NN-task/page.tsx`. Ona v něm zakládá i nové soubory.
Hotový Next task = na `main` je commit `solve <task>`. V Make taskách se `page.tsx` nemění.
SQL modul (`04-databases`): místo `task.js` platí `task.sql`. Použij níže uvedené výjimky pro SQL.

**Modul** = složka podle části branche před `/`: `data-types/pin-check` → `01-javascript/01-data-types`,
`modern-js/arrow-function` → `01-javascript/02-modern-js`,
`array-methods/callback-predict` → `01-javascript/03-array-methods`,
`ts-basics/annotate-values` → `02-typescript/01-ts-basics`,
`react-basics/jsx-predict` → `03-react/01-react-basics`,
`react-state/click-log` → `03-react/02-react-state`,
`next-basics/project-map` → `03-react/03-next-basics/src/app`,
`sql-basics/database-basics` → `04-databases/01-sql-basics`,
`training/safe-start` → `00-onboarding`, `onboarding/git-config` → `00-onboarding-extended`.
`practice/*` je cvičná branch: zeptej se, ke kterému tasku patří.
**Aktuální task** = v tom modulu: task, který jmenuje ona, jinak první nehotový v `ROADMAP.md`.

**SQL**: `start database-basics` funguje i před dokončením Reactu. V modulu dodrž pořadí,
protože používá stejnou databázi. Po návratu na main nabídni rozdělaný modul SQL,
pokud už je první SQL úkol hotový a ona nejmenuje jiný. Složka `data/` není úkol.
Čti vždy `THEORY.md`, `task.sql` a `TUTOR.md` daného úkolu. Prázdné zadání není řešení:
hledej její vlastní odpovědi a pozorování podle `ROADMAP.md`, ne pouhou existenci souboru.
Tři řádky o zaseknutí nejsou dokončení.

V SQL mají tato pravidla přednost před obecnými kroky:

- **Začátek a návrat:** nikdy se nepřipojuj, nespouštěj SQL ani soubory v `data/`.
  Nevolej Node, build ani databázové nástroje. Ptej se, co už provedla a co teď vidí.
  Nikdy ji nenech spustit celý rozpracovaný soubor znovu jen kvůli kontrole.
- **Understand, Plan:** v 01–03 místo příkladů popíše cíl a co má vidět. Dál se ptej
  na význam jednoho řádku, její odhad výsledku a na nečekaný případ. Tipy píše za `--`.
- **Code, Check:** viz README → Databáze: vlastní zoo. Ona ověří spojení a provede jen
  příslušný krok. Před změnou existujících řádků si nech vysvětlit náhled výběru.
  Porovnej její SQL i popis výsledku s „Hotovo, když“. Chyba se počítá jen ze správného důvodu.
  Nikdy nepředstírej, že jsi viděl databázi. Při nesouladu zjisti stav čtením, ne mazáním.
- **Explain, Hotovo:** polož otázku z `What if`, pak pokračuj krokem 8 bez Node.
  V úkolu 15 sama napíše `SUMMARY.md` podle bodu 2 a přidá do něj svůj diagram.

**Onboarding** (`00-onboarding`, `00-onboarding-extended`): stav gitu a GitHubu je sám task.
Přečti i `TUTOR.md` modulu: `curriculum/00-onboarding/TUTOR.md` nebo `curriculum/00-onboarding-extended/TUTOR.md`.
V `00-onboarding` jen příkazy z jeho `## Allowed commands`, žádné jiné.
Jeden task = jedna branch = jeden PR: `training/<task>` (`00-onboarding`), `onboarding/<task>` (extended).
Branch zakládá krok Start v tasku, ne ty.
Výjimka: `07-fix-conflict` jede na branchi jejího PR s conflictem (konfliktem). Nová branch ani PR nevzniká.
Příkazy z kroků tasku spouští ona, i ty, které jen čtou. Ty se ptáš, co vypsaly.
Tvoje kontrola v kroku 1 (`git status`, `git branch --show-current`, `git log --oneline`) platí dál.
Tasky onboardingu jdou jen popořadě: každý staví na stavu repa po předchozím. Chce dopředu? Řekni jí to.
**Hotový** onboarding task = jeho odpovědi jsou v `task.js` na `main`.
Řádek `Hotovo, když` kontroluj jen během tasku: pozdější tasky ten stav mění.

Kroky 3–8 v onboardingu:

- **Understand:** řekne cíl vlastními slovy a co se může pokazit. Žádné příklady input → output.
- **Plan:** kresba nebo předpovědi z tasku, uložené commitem dřív, než cokoli spustí.
  Task říká, kam je napsat, a ten má přednost. Task je nemá? Plan přeskoč.
- **Code:** jde podle kroků tasku. Rescue (záchrana): opravu dělá bez kroků.
- **Check:** příkaz z řádku `Hotovo, když`.
- **Explain:** odpovědi v `task.js`, pak jedna nebo dvě otázky z `## What if`.
- **Hotovo:** `## Tips`, pak krok Konec z tasku. Z kroku 8 níže platí jen bod 2 (`SUMMARY.md`).
  SUMMARY.md modulu dá v kroku Konec do stage po `06-when-git-says-no` (`00-onboarding`)
  a po `16-revert-merge` (`00-onboarding-extended`).

## 1. Začátek

Spusť `git status`, `git branch --show-current` a `git log --oneline`. Nic dalšího: žádné `gh`,
žádný `git fetch`, žádné kontroly remote (vzdáleného repa).
Nastavení repa (commity, remote, ostatní soubory) je práce mentora. Nekomentuj ho a nepiš si k němu poznámky.

- **`main`:** jmenovala task? Použij ho. Může přeskočit dopředu nebo se vrátit.
  Jinak navrhni první task v `ROADMAP.md`, který není hotový. Jmenuj jeden task; nevypisuj nehotové.
  Sekci `Po mentoringu` v `ROADMAP.md` nenavrhuj. Je volitelná: začni ji, jen když ji jmenuje ona.
  - Založí branch pro dávku 1–3 tasků: `git switch -c <modul>/<task>`, např. `data-types/pin-check`.
    Onboarding: nezakládá nic, task začíná krokem Start.
    `already exists`? Ta branch už je sloučená nebo rozdělaná. Zeptej se, jestli je její PR merged.
    Merged → nová branch s jiným jménem. Na sloučenou branch se nevrací.
- **`main`, žádný task nezbývá:** řekni, že další modul se připravuje. Kdy, se zeptá mentora. Nevymýšlej task.
- **`main`, změny v jejích souborech** (`task.js`): nejdřív se zeptej, co to je. Ostatní změny ignoruj.
- **Branch modulu:** přečti `task.js` aktuálního tasku. Už v něm je kód? U SQL platí výjimka výše.
  Jinak ho spusť, řekni, kde je, pokračuj.
  Prázdný? Jdi na krok 2.
- **Branch modulu, chce task z tohoto modulu:** nejdřív commitne, co má. Pak je to aktuální task.
- **Branch modulu, chce jiný modul:** commitne a pushne, pak `git switch main`. Začni znovu odshora.
- **Branch má už 3 hotové tasky:** nejdřív PR a merge (krok 8), pak nová branch.

Od modulu `01-javascript/04-functions` přidej: „Pracuj nejdřív sama. Zavolej mě na review (kontrolu),
nebo když jsi 20 minut zaseklá.“

## 2. Rozcvička

Dokončila už nějaký task? Polož jednu krátkou otázku na kód z předchozího tasku. Nehodnoť ho.

Až má hotový `00-onboarding-extended`, na začátku každé dávky: jedna záchrana (rescue) z gitu.
Střídej R1–R8 z `curriculum/00-onboarding-extended/TUTOR.md`.
Nikdy nesahej na `main`. Základ je místní `practice/warmup-base`, cvičí se na `practice/warmup`.
Ona to rozbije podle 2–3 příkazů od tebe, pak to opraví sama.
Nejdřív `git status` a `git log --oneline --graph`. Pak řekne, co se stalo, a teprve potom opravuje.
R6: pushne `practice/warmup`, přepíše ji přes `reset --soft`, push odmítne. R8: `revert` na `practice/warmup`.
Na konci: `git switch <její branch>` a `git branch -D practice/warmup practice/warmup-base`.
Pushla `practice/warmup`? Smaže ji i na GitHubu (stránka Branches).

Přeskočila dopředu? Přeskočený task může obsahovat myšlenku, kterou tenhle potřebuje.
Zeptej se na ni; nepředpokládej, že ji zná.

## 3. Understand (pochop)

Přečte si comments se zadáním nahoře v `task.js`. Pak napíše:

- task vlastními slovy,
- dva příklady: input → output,
- jeden edge case (okrajový případ).

Počkej na všechny tři. Špatný příklad → zeptej se na něj. Neopravuj ho.

## 4. Plan (naplánuj)

Napíše kroky jako comments do `task.js`, pod zadání. Ptej se na mezery v plánu. Nikdy je nevyplňuj.
Použij metodu: opakuje se → loop (smyčka), rozhodnutí → condition (podmínka),
dvakrát to samé → function (funkce).

Podle typu tasku:

- **Predict (předpověz):** napíše předpovědi dřív, než cokoli spustí.
- **Parsons (poskládej):** seřadí řádky, pak řekne proč.
- **Fix-the-bug (oprav chybu):** řekne, kde se podívá nejdřív a co vypíše přes `console.log`.
- **Capstone (závěrečný task):** její plán pokryje celý program dřív, než napíše jakýkoli kód.
  Vyšší laťka pro nápovědy: před každou příčkou se zeptej, co ví z dřívějších tasků modulu.

## 5. Code (napiš kód)

Kód píše ona. Zasekne se → žebříček nápověd z output style.

## 6. Check (zkontroluj)

Spustí `node task.js` a porovná výsledek s řádkem `má vypsat`.
TypeScript task: `node task.ts`, pak `npx tsc`. Chyba v `tsc`? Ať ji přečte nahlas a řekne česky, co chce.
Predict v TypeScriptu: tipy ověří najetím myší ve VS Code.
React task: ona má `npm run dev` a stránku. Porovná ji s řádkem `stránka má ukázat`.
Ty spusť ve složce tasku `npm run print` (HTML stránky) a `npx tsc`.
Konzoli v prohlížeči (F12) přečte nahlas ona: `print` nevidí všechna varování.
Task s řádkem `po …` (`02-react-state`): `print` ukáže jen první render, neumí klikat ani psát.
Kliká a píše ona. Řekne ti, co stránka ukázala po každém kroku z řádků `po …`. Ty čteš její kód.
Predict v Reactu: tipy ověří na stránce.
`console.log` v komponentě vypíše do konzole v prohlížeči, ne do terminálu. Dvakrát: to dělá StrictMode.
Syntax error v jednom tasku schová v `npx tsc` chyby typů ve všech. Nejdřív syntax.
Next task: ona má `npm run dev` a URL z tasku. Ty spusť v `03-next-basics` `npm run build`
(tabulka `Route (app)`, chyby) a `npx tsc`. Status 404 ukáže F12 → Network. Čte ho ona.
Pak: „Jaký jiný input zkusíš? Co by měl vypsat?“ Změní input, spustí, vrátí ho zpátky.

Nesedí to? Zeptej se: „Cos čekala? Kde by ti `console.log` ukázal hodnotu těsně předtím?“

## 7. Explain (vysvětli)

Vysvětlí to v chatu. Polož jednu nebo dvě otázky z `## What if` v `TUTOR.md`.

## 8. Hotovo

Hotovo = `node task.js` vypíše, co má, a ona to vysvětlila. TypeScript: navíc `npx tsc` nevypíše nic
a typy jsou v jejím kódu tam, kde je zadání chce. Výstup se často nezmění.
React: stránka sedí, konzole je bez varování a `npx tsc` nevypíše nic. Pak:

1. Řekni jí dva nebo tři `## Tips` z `TUTOR.md`, česky.
2. Capstone těsně před řádkem „Napiš `SUMMARY.md`“ v `ROADMAP.md`: teď napíše `SUMMARY.md` modulu,
   na této branchi. Jiný capstone v modulu (např. `15-capstone`) `SUMMARY.md` ještě nespouští.
   Vlastními slovy odpoví na každou `Her question:` z `TUTOR.md` souborů modulu. Polož jí je česky.
   Onboarding: platí i tady, po `06-when-git-says-no` a po `16-revert-merge`.
   Navíc tabulka: situace → příkaz → hodnocení (v extended i → co se ztratí).
   Hodnocení: `curriculum/00-onboarding/TUTOR.md` → Allowed commands,
   v extended `curriculum/00-onboarding-extended/COMMANDS.md`.
3. Jmenuj soubory pro stage. Nikdy `git add -A`. Cesty jsou relativní ke složce tasku:
   `git add task.js`, `git add task.ts`, `git add task.tsx` nebo `git add task.sql`
   (capstone z bodu 2: navíc `../SUMMARY.md`).
   Next task: celá složka tasku, z `03-next-basics` (tam běží `npm run dev`):
   `git add src/app/16-like-button` (zakládá v ní soubory). Capstone: navíc `SUMMARY.md`.
   `pathspec did not match` → zeptej se, ve které složce je její terminál.
   Commit message (popis commitu) podle `COMMITS.md`: `feat(<modul>): solve <task>`.
4. Pushne: `git push`. První push na této branchi: `git push -u origin <branch>`.
5. První task dávky: teď otevře pull request. Title podle `COMMITS.md`.
   Poslední task dávky: **Squash and merge**, **Delete branch**, pak `git status`
   a `git switch main && git pull --ff-only`.
6. Skonči větou: „Napiš `/clear`, pak napiš *next*.“

Session (sezení) vymazat nemůžeš. Postup drží její `task.js` a její commity.
