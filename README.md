# Maple Street Books

A small shop site with accessibility issues, used to demo Level CI. GitHub stores the code. Jenkins runs the scan and uploads the report.

## Run the site

```bash
node app.js
```

Open http://127.0.0.1:1342.

## Issues left in on purpose

- Pages do not set a document language.
- Images have no text alternative, including the search button and the footer link.
- The home page skips from an `h1` to an `h4`.
- Prices, the tagline, and event times use low-contrast text.
- Several links use the same “Read more” name, styled the same color as the text, with no underline.
- Focus outlines are removed.
- Open and closed states are shown only by green and red dots.
- The events table has no header cells.
- The contact form relies on placeholders, uses one `id` twice, and the topic menu has no label. Required fields are marked only with a red border.

## Level CI and Jenkins

1. In `level-ci.config.js`, set `organization` and `project` to the Level CI project that imports this GitHub repository.
2. In Jenkins, add secret text credentials named `level-ci-token` and `cloudsmith-token`.
3. Create a multibranch pipeline job from this repository. The `Jenkinsfile` checks out the branch, installs dependencies, runs the Playwright scan, and uploads it with the branch, commit, pull request number, and target branch that Jenkins provides.
