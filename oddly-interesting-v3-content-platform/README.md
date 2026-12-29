# ODDLY INTERESTING — V3: a repeatable content website

This is a static website with a content system separated from the design.

## Preview
Extract the ZIP and open `index.html`. Google Fonts need an internet connection; the site itself works without them.

## How updates work
Edit **content.js** to add stories and quizzes. You do not need to change `index.html`, `styles.css` or `script.js` for ordinary content updates.

Each story uses:
- `id`: unique short ID
- `category`: Nature, Science, History, Space or Mind
- `symbol`: a short visual symbol
- `color`: a CSS color
- `title`, `summary`, `body`: English copy
- `source`: a reference or source URL

Copy an existing story object in `content.js`, change the fields, and add a comma between entries. The Daily Discovery rotates through the story collection based on the date. This is a date-based rotation of published stories, NOT automatic new reporting. To make a genuinely new discovery appear, add a new story to `content.js` and redeploy.

## Free deployment
1. Sign in to https://dash.cloudflare.com/
2. Go to Workers & Pages → Create → Pages → Direct Upload.
3. Upload the extracted folder contents: `index.html`, `styles.css`, `content.js`, `script.js`.
4. Deploy and use the provided `pages.dev` address.

## A sustainable editorial rhythm
- Daily: rotate the Daily Discovery and share one short item on social media.
- Weekly: publish 2–3 researched stories across different categories.
- Weekly: add one new quiz.
- Monthly: review old claims, update broken links, and improve the best-performing pages.

## Editorial quality
The starter library contains 12 sample entries and 4 quizzes. They are starting material, not a substitute for fact-checking. Verify every claim against a reliable primary or reputable source, add the exact source URL, and avoid presenting estimates or disputed claims as settled facts.

## Before launch
- Replace `hello@example.com` with your contact email.
- Add About, Contact and Privacy Policy pages.
- Add a clear editorial/source policy.
- Consider Google Search Console after the site is live.
- Do not expect the date-based rotation to create new content automatically.
