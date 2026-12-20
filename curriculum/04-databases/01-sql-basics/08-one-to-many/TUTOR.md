# Tutor: One to many

Her question: "Which side holds the reference, and which numbers may repeat?"

## Ladder

- "Draw two animals and an empty enclosure before reading the column list."
- "What changes if another lion arrives?"
- "Which number identifies a lion and which identifies its home?"

## Typical mistakes

- Makes the reference unique. Ask what that would mean for the second lion.
- Stores the word NULL as text or invents a date. Ask which fact the zoo actually knows.

## What if

- Would you need to change the enclosure row when a fourth lion arrives?

## Tips

- Confirm animal IDs 1 and 2, both pointing at enclosure 1.
- Keep the numeric reference separate from the rule that will check it next.

## Links

- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
