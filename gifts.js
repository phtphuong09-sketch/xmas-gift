/* =========================================================
   GIFT SETTINGS: this is the only file you need to edit.
   Keep the quotes "..." and the commas exactly as shown.
   ========================================================= */
window.GIFT_CONFIG = {

  passcode: "0000",   // the code they type to get in (letters or numbers, not case-sensitive)
  cover: "VOID",      // the giant word on the front page
  tease: "Can you guess what?",   // the line shown after the code, before the box
  tease2: "Just specially made for you",   // the quieter line under it (use "" for none)

  // FITTING ROOM: after the finale they upload a photo and dress it up with each piece (free, nothing is uploaded).
  // Each piece's cut-out is set with  fit: { img, x, y, w, z }  below. Remove "fit" to leave a piece out.

  to: "you",          // their name
  from: "me",         // your name
  distance: "∞",      // km between you, e.g. "8,914"

  // One block { ... } per present, shown in this order.
  gifts: [
    {
      name: "Rick Owens",                      // brand
      item: "Kiss heel boots",                 // what it is
      note: "Glass heels and a grilled toe. Walk in like you own the dark.",
      photos: ["img/kiss-1.webp", "img/kiss-2.webp", "img/kiss-4.webp", "img/kiss-3.webp", "img/kiss-5.webp"],
      pos: "50% 80%",                           // optional: which part of the photo stays in frame
      fit: { img: "img/fit-boots.webp", x: .5, y: .9, w: .42, z: 2 }
    },
    {
      name: "Rick Owens",
      item: "Deep V sleeveless top",
      note: "Black, long and a little dangerous. Exactly how I picture you.",
      photos: ["img/top-front.webp", "img/top-side.webp"],
      fit: { img: "img/fit-top.webp", x: .5, y: .42, w: .4, z: 3 }
    },
    {
      name: "Rick Owens",
      item: "Drawstring shorts",
      note: "Raw edges, deep black. For the summer days I can't be there.",
      photos: ["img/shorts-front.webp", "img/shorts-back.webp"],
      fit: { img: "img/fit-shorts.webp", x: .5, y: .64, w: .4, z: 1 }
    },
    {
      name: "Rick Owens",
      item: "Diamond cut-out vest",
      note: "Black wool diamonds, open in all the right places. Wear it and think of me.",
      photos: ["img/vest-front.webp", "img/vest-side.webp", "img/vest-back.webp", "img/vest-full.webp"],
      fit: { img: "img/fit-vest.webp", x: .5, y: .36, w: .42, z: 4 }
    },
    {
      name: "Cartier",
      item: "Santos skeleton watch",
      note: "Nothing hidden, every gear in the open. Each second on your wrist is one I'm counting until I see you.",
      photos: ["img/watch-front.webp", "img/watch-wrist.webp", "img/watch-dial.webp", "img/watch-angle.webp", "img/watch-back.webp", "img/watch-side.webp"],
      fit: { img: "img/fit-watch.webp", x: .34, y: .58, w: .07, z: 5 }
    }
  ],

  // The letter, one paragraph per line. It is signed with your name automatically.
  letter: [
    "The distance is long, but it couldn't stop this from reaching you.",
    "Every piece in this box is something I'd hand you myself if I could. Until then, imagine me there when you open it.",
    "Soon."
  ]
};
