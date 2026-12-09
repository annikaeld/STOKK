# STOKK – Stord Tinde- og Klatreklubb

![STOKK homepage](pictures/stokk-screenshot.png)

A website for Stord Tinde- og Klatreklubb, a local climbing club in Stord, Norway.

The project started as my first-year Project Exam at Noroff, where the assignment was to build a blog using content from a headless CMS. I chose to create a website for my local climbing club, giving the project a real purpose beyond the assignment.

The website has since been developed further, with improvements to navigation, responsive design, accessibility and content presentation.

## About the Project

STOKK is a multi-page website built with HTML, CSS and JavaScript, using WordPress as a headless CMS.

Content is created and managed in WordPress and retrieved through the WordPress REST API. This allows the club to update information without modifying the frontend code.

The website includes:

- Information about the club and its climbing facilities
- Opening hours, prices and equipment rental
- News and updates from WordPress
- A homepage carousel displaying recent posts
- Sponsor information
- Contact information and a contact form

## Built With

- HTML5
- CSS3
- JavaScript (ES modules)
- WordPress REST API
- Git and GitHub

## Improvements – December 2026

After completing my frontend studies, I revisited STOKK to improve the user experience and make the code easier to maintain.

### Navigation

The original navigation used a large header and a separate horizontal row for submenus.

I redesigned the navigation to provide:

- A more compact and modern header
- Dropdown menus on desktop
- A responsive mobile menu
- Clearer active-page indicators
- Improved keyboard interaction, including Escape to close menus
- Better separation of HTML structure, styling and JavaScript behaviour

Navigation styles were moved into a dedicated `navigation.css` file.

### Responsive Layout and Content

I reviewed how the website presents information across different screen sizes.

Improvements include:

- Reduced hero image height on the homepage
- Better image sizing on content pages
- More useful information visible without scrolling
- A responsive sponsor logo grid
- Improved spacing and alignment on mobile devices

The goal was to make important information easier to find, particularly for visitors looking for opening hours, directions and prices.

### Footer

The footer was redesigned to create a more balanced layout on both desktop and mobile.

Social media icons were reduced in size and placed horizontally, while the mobile footer now follows a clearer visual hierarchy.

Footer styles were moved into a dedicated `footer.css` file.

### Code Structure and Maintainability

During the redesign, I also cleaned up the existing CSS and separated navigation and footer styling from the general stylesheet.

This reduces the risk of unintended styling conflicts and makes future changes easier to manage.

## Before and After

Screenshots documenting the visual improvements are available in:

- [`Before`](docs/before-after/before/)
- [`After`](docs/before-after/after/)

These show changes to the homepage, navigation, sponsor presentation and footer across desktop and mobile layouts.

## Getting Started

### Requirements

The website requires:

- A web server for the HTML, CSS and JavaScript frontend
- A WordPress installation providing content through the REST API
- Appropriate CORS configuration for communication between the frontend and WordPress

### Running Locally

Clone the repository:

```bash
git clone https://github.com/annikaeld/STOKK.git
```

Open the project in VS Code and run it using a local development server, such as Live Server.

The website fetches its content from a hosted WordPress installation, so an internet connection is required.

## Live Website

[stokk.org](https://stokk.org/)

The live website is hosted separately from GitHub. Changes to the repository are not automatically deployed.

## Project Reflection

Working on STOKK has given me experience with a project that continues beyond its original academic requirements.

Revisiting the website also gave me an opportunity to evaluate earlier technical and design decisions with the knowledge I have gained throughout my frontend studies.

The improvements focused not only on visual design, but also on usability, accessibility and maintainability.

## Repository

[STOKK on GitHub](https://github.com/annikaeld/STOKK)
