# Roadmap (plán cesty)

Jeden task (úkol) po druhém. Pořadí je jen návrh: můžeš přeskočit dopředu nebo se vrátit.
Task je hotový, když je v commitu a `node task.js` vypíše, co říká jeho comment `má vypsat`.
TypeScript task (`task.ts`): `node task.ts` vypíše `má vypsat` a `npx tsc` nevypíše nic.
React task (`task.tsx`): stránka ukáže `stránka má ukázat`, console (konzole) v browseru (prohlížeči)
je bez varování (F12) a `npx tsc` nevypíše nic.
React task s řádkem `po …` (`po kliku`, `po napsání`): udělej to na stránce. Má ukázat, co řádek říká.
Next task: stránky ukážou, co říkají jejich comments, a `npm run build` projde bez chyby.
SQL task: v commitu je tvůj `task.sql` s odpověďmi a pozorováním podle „Hotovo, když“.
Od úkolu 02 v něm nech i svoje dotazy. Na konci přidej vlastní `SUMMARY.md`.
Predict (předpověz) tasky `má vypsat` nemají: tam musí mít každý řádek tvůj tip.
Git tasky v onboardingu ho nemají taky. Hotovo: odpovědi jsou v commitu
a příkaz z řádku `Hotovo, když` ukáže, co má.

## Level 0: Onboarding (začátek)

Povinné, hned teď. Git, jak ho potřebuješ v týmu. Tasky dělej popořadě.
Každý task má svou branch a svůj pull request (žádost o sloučení):
[README → Onboarding](../README.md#onboarding-jeden-task--jedna-branch).

1. `00-onboarding/01-first-pull-request`
2. `00-onboarding/02-safe-start`
3. `00-onboarding/03-check-changes`
4. `00-onboarding/04-keep-secrets`
5. `00-onboarding/05-review-fix`
6. `00-onboarding/06-when-git-says-no`
7. Napiš `00-onboarding/SUMMARY.md` (v PR tasku 06): tvůj tahák. Tutor tě provede.
8. `00-onboarding/07-fix-conflict`

Zbytek gitu přijde později: [Po mentoringu](#po-mentoringu-onboarding-extended-volitelné).

## Level 1: JavaScript

### 01 Data types (datové typy)

Tady přijde tvůj první `if` a tvůj první loop (smyčka).

Jedna value (hodnota), bez loopu:

1. `01-javascript/01-data-types/01-print-types`
2. `01-javascript/01-data-types/02-text-to-number`
3. `01-javascript/01-data-types/03-plus-or-minus`
4. `01-javascript/01-data-types/04-text-to-nan`
5. `01-javascript/01-data-types/05-check-nan`
6. `01-javascript/01-data-types/06-isnan-or-number-isnan`
7. `01-javascript/01-data-types/07-number-or-parseint`
8. `01-javascript/01-data-types/08-null-or-undefined`
9. `01-javascript/01-data-types/09-truthy-falsy`
10. `01-javascript/01-data-types/10-trim-greeting`
11. `01-javascript/01-data-types/11-pin-check`
12. `01-javascript/01-data-types/12-fix-the-total`

Lists (seznamy), s loopem:

13. `01-javascript/01-data-types/13-print-all`
14. `01-javascript/01-data-types/14-smallest-number`
15. `01-javascript/01-data-types/15-largest-number`
16. `01-javascript/01-data-types/16-negative-numbers`
17. `01-javascript/01-data-types/17-sum-numbers`
18. `01-javascript/01-data-types/18-sum-text-prices`
19. `01-javascript/01-data-types/19-sort-ascending`
20. `01-javascript/01-data-types/20-sort-descending`
21. `01-javascript/01-data-types/21-sort-big-numbers`
22. `01-javascript/01-data-types/22-only-real-numbers`

Všechno dohromady:

23. `01-javascript/01-data-types/23-capstone`
24. Napiš `01-javascript/01-data-types/SUMMARY.md`: svůj tahák.

### 02 Modern JS (moderní JavaScript)

Arrow functions (šipkové funkce):

1. `01-javascript/02-modern-js/01-arrow-function`

Spread (rozbalení) `...`:

2. `01-javascript/02-modern-js/02-spread-predict`
3. `01-javascript/02-modern-js/03-merge-lists`
4. `01-javascript/02-modern-js/04-copy-bug`
5. `01-javascript/02-modern-js/05-object-spread-predict`
6. `01-javascript/02-modern-js/06-update-object`

Destructuring (rozložení):

7. `01-javascript/02-modern-js/07-destructuring-predict`
8. `01-javascript/02-modern-js/08-destructure-params`

Všechno dohromady:

9. `01-javascript/02-modern-js/09-capstone`
10. Napiš `01-javascript/02-modern-js/SUMMARY.md`: svůj tahák.

### 03 Array methods (metody pole)

Array (pole) je seznam hodnot: `[5, 2, 8]`. Method (metoda) je function (funkce), kterou array už umí.
Tady loop (smyčku) nepíšeš: metodě předáš svou funkci a ona ji zavolá pro každou položku.

Callback (funkce, kterou předáš jiné funkci):

1. `01-javascript/03-array-methods/01-callback-predict`
2. `01-javascript/03-array-methods/02-for-each`

`map`: každou položku změň:

3. `01-javascript/03-array-methods/03-map-predict`
4. `01-javascript/03-array-methods/04-price-labels`
5. `01-javascript/03-array-methods/05-missing-return`

`filter`: některé položky vyber:

6. `01-javascript/03-array-methods/06-filter-predict`
7. `01-javascript/03-array-methods/07-only-cheap`
8. `01-javascript/03-array-methods/08-map-or-filter`

`find`: najdi jednu položku:

9. `01-javascript/03-array-methods/09-find-predict`
10. `01-javascript/03-array-methods/10-find-product`
11. `01-javascript/03-array-methods/11-product-not-found`

`some`, `every`, víc metod za sebou, `reduce`:

12. `01-javascript/03-array-methods/12-some-every-predict`
13. `01-javascript/03-array-methods/13-chain-predict`
14. `01-javascript/03-array-methods/14-cheap-names`
15. `01-javascript/03-array-methods/15-reduce-predict`

Všechno dohromady:

16. `01-javascript/03-array-methods/16-capstone`
17. Napiš `01-javascript/03-array-methods/SUMMARY.md`: svůj tahák.

## Level 2: TypeScript

TypeScript = JavaScript s types (typy). Najde chybu dřív, než kód spustíš.
Jednou, v root (kořeni) repa: `npm install`. V tasku pak `node task.ts` a `npx tsc`.
`npx tsc` nevypíše nic = žádná chyba v types.

### 01 TS basics (základy TypeScriptu)

Types (typy) hodnot:

1. `02-typescript/01-ts-basics/01-annotate-values`
2. `02-typescript/01-ts-basics/02-guess-the-type`
3. `02-typescript/01-ts-basics/03-catch-the-fee`
4. `02-typescript/01-ts-basics/04-typed-list`

Objects (objekty) a chybějící hodnoty:

5. `02-typescript/01-ts-basics/05-book-type`
6. `02-typescript/01-ts-basics/06-optional-field`
7. `02-typescript/01-ts-basics/07-no-phone`

Jedno, nebo druhé:

8. `02-typescript/01-ts-basics/08-id-or-text`
9. `02-typescript/01-ts-basics/09-door-status`

Functions (funkce):

10. `02-typescript/01-ts-basics/10-call-with-number`
11. `02-typescript/01-ts-basics/11-return-type`

Všechno dohromady:

12. `02-typescript/01-ts-basics/12-capstone`
13. Napiš `02-typescript/01-ts-basics/SUMMARY.md`: svůj tahák.

## Level 3: React

React = library (knihovna) na stránky z components (komponent). Běží v browseru.
Jednou: `cd curriculum/03-react`, pak `npm install`. V tasku pak `npm run dev`:
otevři adresu z terminálu a klikni na task. Po uložení se stránka obnoví sama.
`npx tsc` spouštěj taky v `03-react` nebo ve složce tasku.

### 01 React basics (základy Reactu)

JSX a components:

1. `03-react/01-react-basics/01-jsx-predict`
2. `03-react/01-react-basics/02-missing-braces`
3. `03-react/01-react-basics/03-first-component`
4. `03-react/01-react-basics/04-split-component`

Props (vstupy komponenty):

5. `03-react/01-react-basics/05-greeting-prop`
6. `03-react/01-react-basics/06-price-tag`
7. `03-react/01-react-basics/07-price-as-text`
8. `03-react/01-react-basics/08-optional-prop`
9. `03-react/01-react-basics/09-card-children`

Conditions (podmínky):

10. `03-react/01-react-basics/10-sold-out`
11. `03-react/01-react-basics/11-zero-on-page`

Lists (seznamy):

12. `03-react/01-react-basics/12-map-predict`
13. `03-react/01-react-basics/13-render-list`
14. `03-react/01-react-basics/14-duplicate-key`

Všechno dohromady:

15. `03-react/01-react-basics/15-capstone`

Procvičení: DevNotes notebooks (sešity):

16. `03-react/01-react-basics/16-notebook-list`
17. `03-react/01-react-basics/17-notebook-card`
18. `03-react/01-react-basics/18-notebook-type`
19. `03-react/01-react-basics/19-missing-count`
20. `03-react/01-react-basics/20-empty-notebook`
21. `03-react/01-react-basics/21-dashed-card`
22. `03-react/01-react-basics/22-notebook-description`
23. `03-react/01-react-basics/23-cluster-dots`
24. `03-react/01-react-basics/24-cluster-count`
25. `03-react/01-react-basics/25-notebooks-capstone`
26. Napiš `03-react/01-react-basics/SUMMARY.md`: svůj tahák.

### 02 React state (stav komponenty)

State (stav) je paměť komponenty: co si pamatuje mezi kliky. Když se změní, React stránku ukáže znovu.
Klikáš a píšeš na stránce ty. `npm run print` ukáže jen stránku na začátku.

Events (události) a první state:

1. `03-react/02-react-state/01-click-log`
2. `03-react/02-react-state/02-variable-predict`
3. `03-react/02-react-state/03-first-state`
4. `03-react/02-react-state/04-snapshot-predict`
5. `03-react/02-react-state/05-show-note`
6. `03-react/02-react-state/06-two-counters`

Input (políčko pro text) a hodnoty, které jdou spočítat:

7. `03-react/02-react-state/07-name-input`
8. `03-react/02-react-state/08-frozen-input`
9. `03-react/02-react-state/09-stale-length`
10. `03-react/02-react-state/10-search-menu`

Array (pole) a object (objekt) ve state:

11. `03-react/02-react-state/11-add-item`
12. `03-react/02-react-state/12-push-bug`
13. `03-react/02-react-state/13-remove-item`
14. `03-react/02-react-state/14-empty-cart`
15. `03-react/02-react-state/15-toggle-done`

State pro dvě komponenty:

16. `03-react/02-react-state/16-shared-count`

Všechno dohromady:

17. `03-react/02-react-state/17-capstone`
18. Napiš `03-react/02-react-state/SUMMARY.md`: svůj tahák.

### 03 Next basics (základy Next.js)

Začni až po modulu 02 (React state). Do té doby ti ho tutor sám nenabídne.
Next = framework (rámec) nad Reactem: ze složek dělá stránky. Má vlastní aplikaci.
Jednou: `cd curriculum/03-react/03-next-basics`, pak `npm install`. V tasku pak `npm run dev`:
otevři adresu z terminálu a klikni na task. `npx tsc` a `npm run build` spouštěj taky tam.

Routes (cesty) a stránky:

1. `03-react/03-next-basics/src/app/01-project-map`
2. `03-react/03-next-basics/src/app/02-route-predict`
3. `03-react/03-next-basics/src/app/03-about-page`
4. `03-react/03-next-basics/src/app/04-not-a-page`
5. `03-react/03-next-basics/src/app/05-nested-route`

Links (odkazy) a URL (adresa) s parametrem:

6. `03-react/03-next-basics/src/app/06-link-not-a`
7. `03-react/03-next-basics/src/app/07-dynamic-predict`
8. `03-react/03-next-basics/src/app/08-product-detail`
9. `03-react/03-next-basics/src/app/09-not-found`

Layouts (rámy stránek), název v záložce a obrázky:

10. `03-react/03-next-basics/src/app/10-layout-predict`
11. `03-react/03-next-basics/src/app/11-shared-header`
12. `03-react/03-next-basics/src/app/12-page-title`
13. `03-react/03-next-basics/src/app/13-logo-image`

Server a client components:

14. `03-react/03-next-basics/src/app/14-server-or-client`
15. `03-react/03-next-basics/src/app/15-where-is-the-log`
16. `03-react/03-next-basics/src/app/16-like-button`

Všechno dohromady:

17. `03-react/03-next-basics/src/app/17-capstone`
18. Napiš `03-react/03-next-basics/SUMMARY.md`: svůj tahák.

## Level 4: Databases (databáze)

### 01 SQL basics (základy SQL)

Postav si vlastní zoo v PostgreSQL. [Jak pracovat s úkoly](../README.md#databáze-vlastní-zoo).
Tenhle modul můžeš začít samostatně. Uvnitř dodrž pořadí: pokračuješ ve stejné databázi.

Od prvního obrázku po připojení:

1. [04-databases/01-sql-basics/01-database-basics](04-databases/01-sql-basics/01-database-basics/THEORY.md)
2. [04-databases/01-sql-basics/02-first-neon-project](04-databases/01-sql-basics/02-first-neon-project/THEORY.md)
3. [04-databases/01-sql-basics/03-connect-vscode](04-databases/01-sql-basics/03-connect-vscode/THEORY.md)

Sloupce, klíče a čtení dat:

4. [04-databases/01-sql-basics/04-column-types](04-databases/01-sql-basics/04-column-types/THEORY.md)
5. [04-databases/01-sql-basics/05-first-table](04-databases/01-sql-basics/05-first-table/THEORY.md)
6. [04-databases/01-sql-basics/06-primary-key](04-databases/01-sql-basics/06-primary-key/THEORY.md)
7. [04-databases/01-sql-basics/07-select-rows](04-databases/01-sql-basics/07-select-rows/THEORY.md)

Výběhy a zvířata (1:N):

8. [04-databases/01-sql-basics/08-one-to-many](04-databases/01-sql-basics/08-one-to-many/THEORY.md)
9. [04-databases/01-sql-basics/09-foreign-key](04-databases/01-sql-basics/09-foreign-key/THEORY.md)
10. [04-databases/01-sql-basics/10-join-tables](04-databases/01-sql-basics/10-join-tables/THEORY.md)
11. [04-databases/01-sql-basics/11-move-animal](04-databases/01-sql-basics/11-move-animal/THEORY.md)

Chovatelé a zvířata (M:N):

12. [04-databases/01-sql-basics/12-many-to-many](04-databases/01-sql-basics/12-many-to-many/THEORY.md)
13. [04-databases/01-sql-basics/13-junction-table](04-databases/01-sql-basics/13-junction-table/THEORY.md)
14. [04-databases/01-sql-basics/14-join-many-to-many](04-databases/01-sql-basics/14-join-many-to-many/THEORY.md)

Všechno dohromady:

15. [04-databases/01-sql-basics/15-zoo-capstone](04-databases/01-sql-basics/15-zoo-capstone/THEORY.md)
16. Napiš `04-databases/01-sql-basics/SUMMARY.md`: svůj tahák s obrázkem vztahů.

## Co přijde dál

Další tasky připravuje tvůj mentor.

## Po mentoringu: Onboarding extended (volitelné)

Volitelné. Vrať se k tomu, až mentoring skončí. Tutor ti to sám nenabídne: napiš **start git-config**.

Git na tomhle repu, doopravdy. Opravíš, co je v něm špatně. Hlavně se naučíš opravit, co se rozbije.
Navazuje na `01-first-pull-request`. Tasky dělej popořadě: každý staví na stavu repa po tom předchozím.
Každý task má svou branch a svůj PR: [README → Onboarding extended](../README.md#onboarding-extended-jeden-task--jedna-branch).

Než začneš, přečti si [`COMMANDS.md`](00-onboarding-extended/COMMANDS.md):
všechny příkazy, které tu procvičíš, co dělají a jak moc je v práci potřebuješ.

Každodenní práce:

1. `00-onboarding-extended/01-git-config`
2. `00-onboarding-extended/02-commit-strategy`
3. `00-onboarding-extended/03-squash-merge`
4. `00-onboarding-extended/04-stage-and-diff`
5. `00-onboarding-extended/05-ignore-files`
6. `00-onboarding-extended/06-branches`
7. `00-onboarding-extended/07-fetch-and-pull`

Konflikty a záchrana:

8. `00-onboarding-extended/08-merge-conflict`
9. `00-onboarding-extended/09-rebase-on-main`
10. `00-onboarding-extended/10-reset-modes`
11. `00-onboarding-extended/11-reflog`
12. `00-onboarding-extended/12-tidy-commits`

Historie a `main`:

13. `00-onboarding-extended/13-clean-history`
14. `00-onboarding-extended/14-bad-merge`
15. `00-onboarding-extended/15-protect-main`
16. `00-onboarding-extended/16-revert-merge`
17. Napiš `00-onboarding-extended/SUMMARY.md`: tvůj tahák „Když se něco rozbije“. Tutor tě provede.

## Task types (typy tasků)

Každý modul vede od čtení kódu k tomu, že ho napíšeš sama.

| Type | Co děláš |
|---|---|
| **Guided** (s návodem) | jdeš podle kroků v onboardingu nebo při nastavení Neonu a VS Code |
| **Predict** (předpověz) | čteš kód, napíšeš, co vypíše, spustíš ho, vysvětlíš překvapení |
| **Modify** (uprav) | změníš funkční kód, aby dělal něco nového |
| **Parsons** (poskládej) | seřadíš zamíchané řádky. Jeden řádek tam nepatří |
| **Make** (vytvoř) | napíšeš kód podle zadání na jeden řádek |
| **Fix-the-bug** (oprav chybu) | přečteš bug report (hlášení chyby), najdeš příčinu, opravíš ji |
| **Rescue** (záchrana) | rozbiješ to podle kroků, opravíš to sama, bez kroků |
| **Capstone** (závěrečný task) | jeden task, který použije celý modul |

## Čti dál

Docs (dokumentace) jsou anglicky. Pomůže ti překladač v prohlížeči.

- JavaScript: [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [javascript.info](https://javascript.info)
- TypeScript: [the TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- React: [react.dev/learn](https://react.dev/learn)
- Git: [Pro Git book](https://git-scm.com/book/en/v2) · [GitHub: about pull requests](https://docs.github.com/en/pull-requests)
- Commit messages (popisy commitů): [COMMITS.md](../COMMITS.md)
