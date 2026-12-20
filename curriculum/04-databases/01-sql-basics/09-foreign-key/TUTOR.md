# Tutor: Foreign key

Her question: "How does the database keep a reference valid in both directions?"

## Ladder

- "Is 999 a valid number? Is it an existing home?"
- "Which table should the rule check?"
- "What would be left pointing nowhere if the deletion succeeded?"

## Typical mistakes

- Mistakes a syntax or duplicate-key error for the intended rejection. Ask which rule is named.
- Attempts deletion before verifying the rule. Stop; require evidence of the failed reference.
- Runs the whole file. Ask her to isolate each attempt and inspect existing rows first.

## What if

- Could a missing reference pass if the column allowed NULL?

## Tips

- Require a targeted preview of the one parent and its two children.
- Both failures should concern the foreign key. Never suggest cascading deletes.

## Links

- [Foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html)
