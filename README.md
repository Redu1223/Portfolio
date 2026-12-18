# Personal Portfolio Website: Rediet Wale

Individual assignment for **Internet Programming I (INSY3061)**, Department of Information Systems, Kombolcha Institute of Technology, Wollo University.

- **Student:** Rediet Wale
- **ID:** 0537/17
- **GitHub repository:** https://github.com/your-username/portfolio  <!-- replace with your link -->

## About the project

A responsive personal website for a UI/UX designer and software developer. It presents my background, skills, projects, education, achievements, career goals, and contact details. It is built with HTML5, CSS3, JavaScript, and the **Bootstrap 5** framework.

## Technologies used

| Technology | Use |
|---|---|
| HTML5 | Semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) |
| CSS3 | Custom green and rose theme, CSS variables for light and dark mode, custom components (skill dots, photo frame, education cards) |
| JavaScript (ES6) | All interactions listed below |
| Bootstrap 5.3 (CDN) | Grid, navbar, cards, nav pills, floating-label forms, and offcanvas panels. Loaded from jsDelivr, so an internet connection is needed. `css/style.css` customizes it. |
| Google Fonts | Syne (headings) and DM Sans (text), with system-font fallbacks |

## Features

- Sections: Home, About, Skills, Projects, Education, Goals, Contact
- Bootstrap navbar with a mobile menu and scrollspy that highlights the current section
- Dark/light mode saved in `localStorage`
- Greeting that changes with the time of day
- Skills shown as three-step level dots, grouped by Programming, Data and tools, and Design
- Project filter (All, Web, Desktop) with Bootstrap nav pills
- Project details in sliding Bootstrap offcanvas panels
- "Copy number" button for the phone number
- Contact form with HTML input types and JavaScript validation, clear error messages, and a live character counter
- Back-to-top button
- Accessibility: skip link, labels on all inputs, `alt` text, visible keyboard focus, `aria` attributes, reduced-motion support

## Folder structure

```
Rediet_Portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/rediet.jpg
├── docs/Rediet_Portfolio_Report.docx
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox) while connected to the internet, because Bootstrap loads from a CDN.
3. No installation or server is needed.

## Notes

- The contact form is a front-end demo. It validates the input but sends nothing because there is no back end.
- Placeholders to replace: the email address and the GitHub link.

## Testing

Test with browser Developer Tools (F12) at desktop and phone widths, and validate the HTML with the W3C Markup Validator.
