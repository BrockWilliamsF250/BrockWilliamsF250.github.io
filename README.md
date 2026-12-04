# Brock Williams — E-Portfolio

A Quarto website for Brock Williams, styled after [Sam Brown’s portfolio](https://sambrown1244.github.io/). It features facility layout and heatmap analysis for the RenewIT Recovery Center scenario, plus the Chicago Cubs pitching optimization project completed with Sam Brown.

## Pages

- `index.qmd`: Home and both featured projects.
- `projects.qmd`: Projects, generated from both posts with a custom listing template.
- `resume.qmd`: Confirmed contact information, course project experience, and project methods.
- `posts/cubs-pitching/index.qmd`: Complete Cubs case study, interactive charts, and personal reflection.
- `posts/facility-layout/index.qmd`: Facility layout case study and interactive comparison of the three revised heatmaps.
- `assets/facility.js`: Concept selector, source-backed comparison values, and floor allocations.
- `assets/facility/`: Optimized heatmaps and original-resolution PNGs.
- `assets/cubs-charts.js`: Original project chart code and datasets.
- `assets/brock-williams-profile.png`: Brock's supplied profile photo, displayed on the homepage.
- `docs/`: Rendered website committed for GitHub Pages.

The site includes only confirmed information and Brock's supplied profile photo. A degree, graduation date, employment history, and downloadable résumé can be added when Brock supplies them.

## Build and preview

Install [Quarto](https://quarto.org/docs/get-started/) or use the Quarto bundled with RStudio. Run these commands from this folder:

```powershell
quarto render
quarto preview
```

On this computer, the bundled executable is available at:

```powershell
& 'C:\Program Files\RStudio\resources\app\bin\quarto\bin\quarto.exe' render
& 'C:\Program Files\RStudio\resources\app\bin\quarto\bin\quarto.exe' preview
```

The project configuration writes the rendered site to `docs/`. Edit the `.qmd`, CSS, or JavaScript sources, then render again before committing.

## GitHub Pages

Use the repository `BrockWilliamsF250/BrockWilliamsF250.github.io` for the account’s main portfolio address. Commit the source files and rendered `docs/` directory to `main`.

In the repository, select **Settings → Pages → Deploy from a branch**, choose **main** and **/docs**, and save. GitHub Pages then publishes the rendered site at [BrockWilliamsF250.github.io](https://BrockWilliamsF250.github.io/).

The empty `.nojekyll` file disables extra Jekyll processing. Re-render and push changes to update the portfolio. See the [Quarto GitHub Pages guide](https://quarto.org/docs/publishing/github-pages.html) for the `docs/` publishing workflow.

## Contact and attribution

- Brock Williams: [bmw064@uark.edu](mailto:bmw064@uark.edu)
- GitHub: [BrockWilliamsF250](https://github.com/BrockWilliamsF250)
- Cubs project teammate: Sam Brown
- Project description, results, and chart data: [original shared project page](https://sambrown1244.github.io/cubs-pitching.html)

The Cubs chart data and team results are reproduced from the shared project. The facility case study uses the revised layout report and workbook, with the team’s final briefing supplying the recommendation context. Facility travel results are calculated centroid load-distance comparisons; heatmaps are relative planning screens. Neither case study claims realized operating or construction outcomes.
