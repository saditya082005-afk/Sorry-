# Sorry, Pari 🌸

A premium, romantic apology website — pink & lavender glassmorphism,
floating hearts/petals/sparkles, a password gate, an animated
envelope + letter, a memory timeline, a photo gallery, interactive
gift boxes, and a final "Will You Forgive Me, Princess?" page.

Pure HTML / CSS / JS — no build step, no dependencies. Ready for
GitHub Pages as-is.

## Files

```
index.html      → loading screen, password gate, home page, gift boxes
memories.html   → timeline of memories
gallery.html    → photo gallery with lightbox (your real photos)
letter.html     → animated envelope + handwritten letter
forgive.html    → final Yes / I Need More Time page
style.css       → all styling (shared across pages)
script.js       → all behavior (shared across pages)
assets/photos/  → your 10 real photos
assets/audio/   → music.mp3 ("Tumse Behtar")
assets/icons/   → favicon
```

## What's already personalized

- **Photos** — all 10 of your uploads are in `assets/photos/` and
  wired into `gallery.html`:

  | File | Used for |
  |---|---|
  | photo1.jpg  | baby photo (Aditya) |
  | photo2.jpg  | Pari's childhood bike photo (2008) |
  | photo3.png  | Pari selfie |
  | photo4.jpg  | Pari selfie |
  | photo5.jpg  | Pari selfie (auto-rotated upright) |
  | photo6.jpg  | Pari selfie |
  | photo7.jpg  | Pari selfie |
  | photo8.jpg  | Pari selfie |
  | photo9.jpg  | Pari selfie (auto-rotated upright) |
  | photo10.png | couple photo |

  Edit captions any time in `gallery.html` (`data-caption` attributes
  and the small text under each photo).

- **Music** — "Tumse Behtar" is already at `assets/audio/music.mp3`
  and linked from every page's speaker button (top-right of the nav).

- **Password** — still `2008`. Change it in `script.js`:
  ```js
  const SITE_PASSWORD = "2008";
  ```

## Still to do

- **The letter** (`letter.html`) still has placeholder text — swap
  in your real, personal letter to Pari inside the
  `<article class="letter-full">` block.

## Deploy to GitHub Pages

1. Create a new GitHub repository and push all these files to the
   root of the `main` branch (keep the folder structure as-is).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to
   "Deploy from a branch," branch `main`, folder `/ (root)`.
4. Save — GitHub will give you a URL like
   `https://yourusername.github.io/your-repo-name/`.
5. Open it, enter the password, and share the link with Pari 💗

## Notes

- The password unlock is stored in `sessionStorage`, so it's
  remembered while the tab is open but will ask again in a new
  session — good enough for a personal gift, not real security.
- All animations respect `prefers-reduced-motion` for accessibility.
- Everything is responsive down to small phone screens.
- The music file is ~4.2MB — fine for GitHub Pages, just know it
  adds to load time on slow connections.
