# Honey Grace B. Latcha: portfolio

My personal portfolio, built with React, TypeScript and Vite.

## Put it online with GitHub Pages

1. On GitHub, create a **public** repository named `portfolio` and tick **Add a README file**.
2. Open **Settings**, then **Pages**. Under **Source**, choose **GitHub Actions**.
3. Go back to the **Code** tab. Choose **Add file**, then **Upload files**.
4. Open this folder on your computer, select everything inside it (including `.github`), and drag it onto the page. Choose **Commit changes**.
5. Open the **Actions** tab and wait for the green check, about a minute.

The site is then live at https://honeygracelatcha.github.io/portfolio/

If the run is red, open it and choose **Re-run all jobs** after checking step 2.
If nothing appears in Actions, the `.github` folder was not uploaded. Upload it again.

## Change the text

All text, links and dates are in `src/data.ts`. Edit it on GitHub with the pencil icon and commit.
The site updates itself.

## Run it on your computer

Install Node.js 22 or newer, then:

    npm install
    npm run dev

## How it is organized

- `src/data.ts`: the content
- `src/SkillCircle.tsx`: the photo circle that opens to show skills
- `src/App.tsx`: the page sections
- `src/styles.css`: the colors and layout, with light and dark palettes at the top
