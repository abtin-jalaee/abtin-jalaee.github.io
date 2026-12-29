# Abtin Jalaee · Portfolio

[View the portfolio](https://abtin-jalaee.github.io/)

This is a static GitHub Pages site. Open the repository folder in VS Code. No package manager or build step is required.

## Make an update

1. Check `git status`. If you have local changes, save them in a commit or stash them before pulling. On a clean `main` branch, run `git pull --ff-only origin main`.
2. Edit the introduction, projects, experience, skills or contact information in `index.html`. Each project includes its own detail text. Styles live in `style.css` and the navigation, project dialogs and canvas artwork live in `script.js`.
3. To update the public résumé, replace `assets/Abtin-Jalaee-Resume.pdf` using exactly that filename. Check the PDF for private information before committing.
4. Preview the site by opening `index.html` in a browser. Test the links, résumé and mobile menu. To serve the site locally with Python, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000/).
5. In VS Code, open **Source Control**, review each change and select **+** beside each intended file. Enter a commit message, choose **Commit**, then choose **… → Push**.

Alternatively, for an update to the HTML and résumé, use the integrated terminal.

```sh
git add index.html assets/Abtin-Jalaee-Resume.pdf
git diff --cached --stat
git commit -m "Update portfolio and public résumé"
git push origin main
```

Check [Actions](https://github.com/abtin-jalaee/abtin-jalaee.github.io/actions) for the publication status and refresh the portfolio after deployment.

## Typography

The self-hosted DM Sans fonts are distributed under the [SIL Open Font License](assets/DM-Sans-LICENSE.txt).
