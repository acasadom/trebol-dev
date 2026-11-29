# 6. Styles of your own

The last page of the second tutorial made styles of the shop's own with `stylize`: a muted note, a big button.
The designer reads the styles a file defines and offers them in the *Add* menu, beside Trebol's.

## The styles in the file

Write them in the code, between the header and the view:

```text
stylize [
    big: button [size: 'large]
    note: text [role: 'muted]
]
```

The code colours `big` and `note` as it colours Trebol's own styles, and the designer knows them as it knows
those.

## Adding one

Choose the title of the view and click **Add**. At the end of the menu is a new group, **This file**, with every
style the file defines:

![The styles of the file in the Add menu](img/own-style.png)

Click **note**. It goes after the title, chosen: type `Bicycle repairs, done right.` in its **text**. Its
properties are those of the style it is made from: the panel says `note text face`, and its options come in a
section for each.

```trebol-ui
Trebol [title: "Cog & Chain"]

stylize [
    big: button [size: 'large]
    note: text [role: 'muted]
]

view [
    title "Cog & Chain"
    note "Bicycle repairs, done right."
]
```

A style made from one that holds faces, a `panel`, a `row`, a `column`, comes in with an empty block, ready for
the faces you put in it. One made of its own faces, with a `layout:`, comes in with a block only when that layout
says `slot`, where the faces you put in it go; without `slot` it holds just its own.

In the structure such a face is one row, as any other face: the faces of its `layout:` are written in the
`stylize` block, not where you used the style, so they are not shown under it. Only the faces you put in its
`slot` are, and only a style whose layout says `slot` opens to take faces dropped in it. Clicking any part of it in the preview chooses the face itself.

To change what every use of the style shows, change its `layout:`: the structure has a row **style** for each
style of the file with a `layout:`, and under it the faces of that layout, and the preview shows a use of it.
Choose them, change them, move them, add faces into it, as on any screen: what changes is the `stylize` block.
Where the layout says `slot`, the preview shows a text that stands for the faces a use puts there.

## Styles from other files

Styles worth keeping go in a file of their own, so every screen of the shop uses the same ones. Move the
`stylize` block to `styles.trb`, next to the screen, and import it:

```text
Trebol [title: "Cog & Chain"]

import %styles.trb

view [
    title "Cog & Chain"
    note "Bicycle repairs, done right."
]
```

The designer reads what the file imports, and what those files import in turn, as `trebol check` does: their
styles and rules, nothing else. A package works too: `import 'shop-kit` reads the file its `package.json` names
under `"trebol"`. The *Add* menu then has one more group, **Imported**, with the styles that come from them; the
file's own stay in **This file**.

A style from another file is used like any other, but it is changed in its own file. Choose a use of it: its
properties say where it is written, and a style with a `layout:` has an **Edit style** button that opens that file
and chooses the style there, ready to change. Save it, and when you go back to the screen the designer reads it
again. A style that comes from a package says so and has no button: a package is changed where it is made.

![Edit style opens the file of styles with the style chosen](img/edit-style.png)

## A face made a style

A face you have built and want again, on this screen or another, can become a style without writing the
`stylize` block yourself. Choose it, give the style a name in **Style name**, one word such as `hours`, and press
**Save as style**:

![A panel about to become a style](img/save-style.png)

The designer writes the style in `styles.trb`, next to the file, and makes the file if there is none; it adds
`import %styles.trb` to the file if it is not there yet; and the face becomes a use of the style, keeping its
name and the words of its own, such as `middle`. A box, a `panel` or a `row`, stays what it is made from, and
the faces it held become its `layout:`; any other face goes in a `column`. Nothing is written yet: both files
are changed, with ● in **File**, and one *Save* writes them together. Undo takes the face back in the screen's
file; **Discard** on `styles.trb` drops the style, or the whole file when it was new.

![The panel is now a use of hours, and hours is in styles.trb](img/saved-style.png)

A name that is a style already, of Trebol's, of the file or of `styles.trb`, is refused, so no style is written
over. When the file being designed is `styles.trb` itself, the style goes in its own `stylize` block.

## Rules of the file

A file may add words of its own to the dialect with `rule`, as the forms page of the second tutorial does with
`frame-number`. The designer runs the file's rules as it runs its styles, so the faces that use them look as they will,
and the options of a face list them with a box to tick each on or off.

## What's next

The [last page](07-the-code) is about working in the code beside the design: what the designer keeps, the
problems it points out, and saving.
