# How was today?

A Home Screen widget for iPhone that asks one question a day. You answer with one emoji, and by December 31 your year is a grid of 365 of them.

<img src="images/large-filled-year.png" alt="The Large widget with all 365 days of the year filled with emoji faces, above a row of five default emojis and a three-dots menu key" width="420">

*A mockup of the Large size at the end of a fully logged year.*

Designed by [Lexy Noh](https://www.linkedin.com/in/lexy-noh) and built with Claude, as a Claude Home Screen widget.

## What it does

- **One emoji a day.** Tap one of five defaults (🙂 😢 😡 🥰 🤕), or open the "•••" menu to choose from a few hundred more.
- **The year as a grid.** Each day is a cell. Logged days show their emoji, the rest stay dots, and today is marked in blue.
- **Your own defaults.** The menu's first line shows the five defaults with a pencil to replace them.
- **Three Home Screen sizes.** Large shows the whole year as emojis. Medium shows the year as dots with the past week's emojis. Small shows the day count and a button that steps through your defaults.
- **A background you can set.** A mostly see-through color, with the color and its strength in Edit Widget.

## Make your own

This widget cannot be installed from a link. Claude widgets are private to the person who made them, so each person asks Claude for their own.

1. Check that you have what it needs: the Claude app on an iPhone or iPad with iOS 26.4 or later, and a plan that includes Home Screen widgets (in beta on Pro, Max, and Ultra when this was written).
2. Open [PROMPT.md](PROMPT.md) and copy the prompt.
3. Paste it into a new chat in the Claude app and send it.
4. When Claude finishes, touch and hold your Home Screen, tap Edit, then Add Widget, choose Claude, and pick the widget.

Claude builds each widget fresh, so yours will match this one in behavior and may differ in small details.

## What is in this repository

| Path | What it is |
| --- | --- |
| `PROMPT.md` | The prompt that recreates the widget. |
| `widget/widget.js` | The original widget's code, for reference. It runs only inside the Claude app. |
| `widget/widget.json` | The original widget's manifest. |

## Good to know

- Only today can be logged. A missed day stays a dot.
- The grid restarts on January 1. Earlier entries are kept for about two years and are not shown.
- iOS draws no text smaller than 11 pt, which is why the full year of emojis appears only in the Large size.
- Your emojis are stored in the widget on your device and in your Claude account. Nothing is sent anywhere else.
- Whether your wallpaper shows through the background depends on iOS. For a see-through widget, iOS's own Clear Home Screen style is the reliable route.

## License

[MIT](LICENSE). Use it, change it, and share it; keep the notice.
