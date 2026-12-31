# The prompt

Paste this into a new chat in the Claude app on your iPhone or iPad. Claude builds your own copy of the widget from it.

---

Make me a Home Screen widget called "How was today?" for my iPhone.

It is a year-in-progress grid where I log one emoji a day for how the day felt, so by December 31 the year is a grid of 365 emojis.

**The grid**

- One cell for each day of the current year, in order, filling row by row.
- A day with an emoji shows the emoji. A past day with none shows a gray dot, a future day a paler dot, and today, until I log it, a blue dot.
- The header shows the title, today's date, and the day count, like "Dec 31 · 365/365".
- Large shows the whole year as emojis. Medium is too small for that, so it shows the year as dots (blue for a logged day) and the past week's emojis in a row labelled "Past week". Small shows the day count and one button that steps through my default emojis for today.

**Logging**

- A row of five default emojis, 🙂 😢 😡 🥰 🤕, followed by a "•••" key. Tapping a default logs it for today. Tapping today's emoji again removes it.
- Only today can be logged.

**The "•••" menu**

- It opens a picker of a few hundred emojis grouped by kind: faces, hearts, animals, weather, food, activities, travel, and objects. Tapping one logs it for today and closes the menu.
- The top line of the first page reads "Default:" followed by my five defaults and a pencil at the end of the line. Tapping the pencil lets me replace each default with any emoji from the menu, then a check closes editing.
- A bottom line shows the kind's name with buttons for previous page, next page, next kind, and close.

**Look**

- A calm white card with dark text, gray dots, and blue as the only accent. No decoration.
- The background is a color that is mostly see-through, about 20% strong. In Edit Widget I can pick the color (Neutral, Gray, Blue, Pink, Green, Yellow, or Purple) and how strong it is.
- In Edit Widget I can also type extra emojis of my own, which appear in the menu as a first group called "Yours".

**Lock Screen**

- Circular: the day of the year in a ring. Rectangular: the title, the day count, and today's emoji.

For reference, the code of the original is in this repository under `widget/`: https://github.com/lexy-noh/how-was-today
