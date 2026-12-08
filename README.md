# (Whether) Weather

Web Development 1 - Assignment 2. A weather website made with Eleventy and Bulma.
All the weather data is made up and hardcoded.

## Pages
- Dashboard (index.njk) - a card for each city with today's weather
- City pages (berlin.njk, dublin.njk, rome.njk, oslo.njk) - today, the current hour and the next 7 days
- Warnings (warnings.njk) - weather warnings for the week (my extra page for Release 3)
- Preferences (preferences.njk) - pick favourite cities, saved with JavaScript and localStorage.
  Favourites show a star on the dashboard.

## How to run
    npm install
    npm start

Then go to http://localhost:8080

## Structure
- `_includes/layout.njk` - the layout for every page
- `_includes/nav.njk`, `header.njk`, `footer.njk` - partials
- `_includes/city-card-component.njk` - the city card used on the dashboard
- `_includes/today-component.njk` - today and current hour boxes used on each city page
- `eleventy.config.js` - adds the eleventy navigation plugin so the current page is highlighted in the menu
- `js/` - JavaScript for the preferences page and the dashboard

## Sources
- Layout, partials, components and the navbar code are based on Lab 10 Dotify Templates (SETU)
- Eleventy navigation plugin: https://www.11ty.dev/docs/plugins/navigation/
- Bulma: https://bulma.io
- Icons: Font Awesome https://fontawesome.com
- AI (Claude) was used to generate code, with permission from the lecturers.
