# Tutor: Junction table

Her question: "Why must the pair be unique when neither column is unique alone?"

## Ladder

- "What does one line in yesterday's drawing represent?"
- "Which number repeats for Simba? Which one repeats for Anna?"
- "What identifies a single seat in a cinema?"

## Typical mistakes

- Requires each column to be unique. Ask her to try the second line from Simba.
- Adds only a generated key. Ask what would reject the same assignment twice.
- Checks only one reference. Ask what happens if either endpoint is invented.

## What if

- If you wanted the date when a particular keeper started caring for a particular animal, where would it belong?

## Tips

- Inspect both foreign keys independently of the pair constraint.
- Confirm four original assignments before the bulk insert. A repeated pair must fail without a conflict clause.

## Links

- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
