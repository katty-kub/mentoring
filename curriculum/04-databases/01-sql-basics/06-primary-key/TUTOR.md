# Tutor: Primary key

Her question: "Who supplies a new ID, and who rejects an existing one?"

## Ladder

- "Could two books have the same title?"
- "What happens if you supply the number yourself?"
- "Which rule did the second insert break? Read the error."

## Typical mistakes

- Adds a plain integer or starts generation at one. Ask which IDs the data files reserve.
- Tests an omitted ID twice. Ask whether both requests supplied the same number.
- Assumes the prepared file added ten more rows. Ask which key was already present.

## What if

- Could a keeper and an enclosure both have ID 10?

## Tips

- Confirm the manual attempt before she opens the file.
- The prepared insert skips occupied IDs. It never repairs an incorrect row.

## Links

- [Identity columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
- [Inserting rows](https://www.postgresql.org/docs/current/tutorial-populate.html)
