# Tutor: Join many to many

Her question: "Which records must survive when no match exists, and what does a result row mean?"

## Ladder

- "Trace one assignment using only the two numbers."
- "What extra table owns the other name? What about the enclosure?"
- "At which step does Puk disappear? Which side must be kept for Adam?"

## Typical mistakes

- Uses an inner join after the first left join. Ask her to inspect each intermediate result.
- Filters by an optional birth date. Ask if a keeper can look after an animal of unknown age.
- Removes repeated names. Ask which assignments or namesakes would be lost.

## What if

- One note belongs to two clusters. Does each matching row mean another note?

## Tips

- Compare pair counts and entity counts without introducing aggregation.
- Distinguish the two unassigned records by starting side.

## Links

- [Joined tables](https://www.postgresql.org/docs/current/tutorial-join.html)
