John Murphy (20085781)

Title: (Whether) Weather (Web assignment 2)

Live site: https://whether-weather-john.netlify.app

Repo: https://github.com/johnmurphycbs/whether-weather


What is it:

This is a weather site that shows the weather for 4 cities, Berlin, Dublin, Rome and Oslo. You can see all the cities on the dashboard and then go into each one for more detail. The weather is all hardcoded so its sample data and not live weather.


Dashboard (index.njk):

This is the main page and it has a card for each city with todays weather, max temp and max wind. Each card has a button that brings you to the page for that city. (Release 1)


City pages (berlin.njk, dublin.njk, rome.njk, oslo.njk):

These pages show todays weather with the max temp and max wind (POC 1), the temperature and wind for the current hour (POC 2) and a table for the next 7 days (POC 3). There is also a button to go back to the dashboard.


Preferences page (preferences.njk):

The user can tick their favourite cities here and save them. The favourites then get a star on the dashboard. (Release 2)


Warnings page (warnings.njk):

This page gives the weather warnings for the week, like the wind warning for Dublin, with a link to the city it is about. (Release 3)


How to run it:

You need Node.js installed. Then run these two in the project folder:

    npm install
    npm start

Then open http://localhost:8080


How its built:

* The site is built with Eleventy, Nunjucks and Bulma.
* All the pages use the one layout (layout.njk), and the nav, header and footer are partials in the _includes folder.
* There is 2 components so I wasn't repeating the same HTML. One is the city card on the dashboard and the other is the today and current hour boxes on the city pages.
* The menu uses the Eleventy Navigation plugin. In assignment 1 I left the page your on out of the menu, but the feedback was that this was confusing, so now every page stays in and the current one is highlighted.
* The favourites are saved with localStorage, the JavaScript for that is in the js folder.
* It works on a phone also, using the Bulma navbar burger from the lab.
* The Navigation plugin and localStorage were the independent learning parts.


Sources:

* I used Lab 10 (Dotify Templates) for the layout, partials, components and the navbar script.
* The Eleventy docs (11ty.dev) for the Navigation plugin.
* Bulma (bulma.io) for the styling.
* The icons are from Font Awesome (fontawesome.com), the free ones.
