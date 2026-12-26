# A little letter

## Run on your Mac (Node 20+)
    npm install
    npm run dev        # http://localhost:3000

## Your files (exact names, lowercase)
- `public/images/dishi.jpg`
- `public/audio/background.mp3` ("They Call This Love", a copy you obtained legally)

## GitHub
Create a **Private** repository (the letter has a phone number), then:

    git init && git add . && git commit -m "letter"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/dishi-letter.git
    git push -u origin main

## Vercel
1. vercel.com > Add New > Project > import the repo.
2. Deploy.

Anyone with the site link can open it, including the photo and phone number.

## Notes
- iPhone ignores volume fades (play, pause and mute work).
- No analytics or messaging. Fonts load from Google Fonts.
