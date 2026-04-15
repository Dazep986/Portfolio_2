## Portfolio V02

[![fr](https://img.shields.io/badge/lang-fr-red.svg)](https://github.com/Dazep986/Portfolio_2/blob/public_main/README.fr.md)

![Portfolio picture](https://github.com/Dazep986/Portfolio_2/blob/public_main/assets/Portfolio.jpeg)

[![See the site](https://img.shields.io/badge/[_View_website_]-grey?style=flat-square)](https://allanpinot.kesug.com/)

Experimental interactive portfolio built as a data-driven rendering system using Vue 3 and p5.js.
Custom rendering system, JSON-driven architecture, and handcrafted translation system.

## Tech stack

- Vue 3
- p5.js
- TailwindCSS
- TypeScript
- Pinia
- Vue Router V4

## Libraries :

- [P5.js](https://github.com/processing/p5.js)
- [Poline](https://github.com/meodai/poline)
- [Color-convert](https://github.com/Qix-/color-convert)
- [EmailJS](https://www.npmjs.com/package/@emailjs/browser)

## Key technical decisions

- Data-driven architecture
- Custom JSON project architecture
- Handcrafted translation system
- EmailJS contact form with honeypot
- Fully static architecture (no backend)
- Path generation for image serving
- Data-driven color palette generation

## Project setup

_This project requires Vue 3._

### Run the following to retrieve the project's dependencies :

```
npm install
```

### Compile and hot reload for development

```
npm run dev
```

## Technical choices

### Translation system

Custom lightweight localization system designed to integrate directly with the project data structure.

I primarily thought about using an i18n library. But since I have to manage projects that are registered in a JSON file, I decided it would be easier to manage all the translations in this same file rather than using keys everywhere in the project. I decided to build my own little translation system to better suit the project structure I wanted.

### Contact Form

The contact form sends me a direct e-mail, so I can notice faster.
The choice of the EmailJS library was to make it simpler to put in place than a more complex tech stack which would require a backend for the secret key.

I added a "honeypot" to prevent spamming from bots for now, considering adding a captcha verification if the traffic gets more important.

### Project data structure

I decided to go with a static **JSON-based structure** for my **projects data**. I built pre-made **components** to put in the project's window (like tags, description, images, links) and a **content object** which can accept _HTML ready-to-render_ or a _link_ to a project's specific component. The choice of the components in the content page is to make it easier to write logic, re-use components through projects, see syntax, and use the dev tools like Tailwind / Prettier or ESLint to build the project page. I wanted a flexible architecture to adapt to each project's needs.

### No backend

The last portfolio I did had a PHP backend with a page to add projects, an authentication system and admin access to see the messages.

**So why not this one?**

I wanted the portfolio to be flexible for the project data. I write them directly in JSON, which makes it easy to translate and frees me from modifying a whole architecture just to add a data type. Prioritizing maintainability, fast iteration, and simple deployment. So I can adjust it in the future easily to add new project structures.
