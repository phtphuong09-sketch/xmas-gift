# VOID

A dark runway-show page. The front page only shows a giant word, the oni mask and a passcode box, so nothing gives away that it's a gift. After the right code, a sealed black box appears on a runway. Each present then "walks" out one at a time under camera flashes, followed by the finale line-up and your letter.

## What's in this folder

```
index.html      the page (you don't need to touch it)
gifts.js        ← YOUR SETTINGS: names, presents, photos, letter
img/            all photos
  oni.webp      the oni mask on the front page (keep this)
```

## Change the presents yourself

Open `gifts.js` in any text editor. On GitHub, click the file, then the pencil icon ✏️.

### Passcode and front-page word
```js
passcode: "0000",   // what they type to get in (letters or numbers, not case-sensitive)
cover: "VOID",      // the giant word on the front page
tease: "Can you guess what?",   // the line shown after the code, before the box
tease2: "Just specially made for you",   // the quieter line under it (use "" for none)
```
Tell them the code privately, for example a date only you two know.

> The passcode hides the surprise from anyone glancing at the page. It is **not** real security: someone who opens the page source or `gifts.js` can read it.

### Change names and distance
`to` is their name. It appears above the box ("For ...") and in the finale.

```js
to: "you",          // their name
from: "me",         // your name
distance: "∞",      // km between you, e.g. "8,914"
```

### Edit a present
Each present is one block in `{ }`:
```js
{
  name: "Rick Owens",
  item: "Kiss heel boots",
  note: "Glass heels and a grilled toe. Walk in like you own the dark.",
  photos: ["img/kiss-1.webp", "img/kiss-2.webp"]
},
```
- `name` is the brand, `item` is what it is, and `note` is your short message under it.
- `photos` is a list of images, separated by commas. With 2 or more photos, the card switches between them.

### Add a new present
1. Put the photo(s) in the `img/` folder. Use simple names with no spaces, like `img/ring-1.jpg`. JPG, PNG and WEBP all work.
2. Copy a whole `{ ... },` block in `gifts.js`, paste it where you want it in the list and change the text and photo names.

### Remove a present
Delete its whole `{ ... },` block.

### Change the order
Move the blocks around. The first block is revealed first.

### Photo cut off?
Add `pos` to that present to choose which part stays in frame:
```js
pos: "50% 80%"   // horizontal% vertical%: "50% 0%" keeps the top, "50% 100%" keeps the bottom
```

### No photo yet?
Use `photos: []` and `art: "belt"` or `art: "shoe"` to show a drawn placeholder.

### The letter
```js
letter: [
  "First paragraph.",
  "Second paragraph."
]
```
It is signed with your `from` name automatically.

### Don't break it ⚠️
- Keep the quotes `"..."` around all text.
- Keep the comma `,` between items and between blocks.
- If you want a quote mark inside your text, write `\"`.
- If the page goes blank after an edit, a comma or quote is usually missing.

## Fitting room (AI try-on)

After the finale there is a **Fitting room →** button. They upload a full-body photo, pick a look and press **Try it on**. About 20 seconds later the AI (FASHN) shows them wearing it. They can switch Before / After and open the image to save it.

To switch it on, paste your FASHN API key into `gifts.js`:
```js
fashnKey: "fa-xxxxxxxx",
fitQuality: "balanced",   // "fast" = 1 credit, "balanced" = 2, "quality" = 3 per try
```
- Get the key at app.fashn.ai → API. Top up credits there, because every try uses some. A failed try costs nothing.
- ⚠️ The key sits in a public file, so anyone who opens `gifts.js` could copy it and use your credits. Only share the link with them, and delete or regenerate the key in FASHN after the gift is opened.
- Want a different photo used for a piece? Add `tryon: "img/your-photo.webp"` to its block. Hide a piece from the fitting room with `tryon: false`.
- The fitting room only works on the online version (GitHub Pages), not when you double-click `index.html`.

## Put it online with GitHub Pages (free)

1. Create a new repository on github.com, e.g. `gift`. Set it to **Public**, because Pages on a free account needs that.
2. Click **Add file → Upload files**, drag in everything from this folder (including the `img` folder) and click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)** and click **Save**.
4. After 1–2 minutes your link appears at the top of that page: `https://YOUR-USERNAME.github.io/gift/`. Send that to them.

Every time you edit `gifts.js` or upload new photos on GitHub, the site updates by itself within a minute or two.

> A public repository means anyone with the link can see the page and photos. The address isn't listed anywhere, but it isn't password-protected.

## Preview on your computer

Double-click `index.html` and it opens in your browser. Everything works offline. Sound starts after the passcode is entered, and the button at the bottom right turns it off.
