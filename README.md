# Web Development Laboratory Practicals (RU100-01-00002--V2)

* **Student Name:** Vedansh Yadav
* **Roll Number:** RU-26-00571
* **Course:** B.Tech CSE, 1st Year, Section G
* **University:** Rungta International Skills University, Bhilai
* **School:** School of Computer Science and Engineering
* **Subject:** Web Development: HTML, CSS, and JavaScript
* **Email:** vedansh23yadav@gmail.com
* **GitHub Profile:** https://github.com/vedansh-yadav
* **Live Portfolio:** [https://vedansh-yadav.github.io/web-dev-practical-RU-26-00571/Unit-5/](https://vedansh-yadav.github.io/web-dev-practical-RU-26-00571/Unit-5/)

---

## Technologies Used

* **HTML5** – Semantic structure, lists, links, forms, and input validation
* **CSS3** – Box Model, Flexbox, CSS Grid, hover effects, transitions, and responsive media queries
* **JavaScript (ES6)** – Functions, conditionals, event listeners, and DOM manipulation
* **Tools** – Visual Studio Code, Live Server, and Google Chrome

---

## Folder Structure

```text
RU-26-00571/
├── README.md
├── Unit-1/
│   ├── index.html
│   └── Unit-1_Output_Screenshot.png
├── Unit-2/
│   ├── index.html
│   ├── style.css
│   └── Unit-2_Output_Screenshot.png
├── Unit-3/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── student.jpg
│   └── Unit-3_Output_Screenshot.png
├── Unit-4/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Unit-4_Output_Screenshot.png
└── Unit-5/
    ├── index.html
    ├── script.js
    ├── student.json
    ├── css/
    │   └── style.css
    ├── images/
    │   └── student.jpg
    ├── Unit-5_Output_Screenshot1.png
    └── Unit-5_Output_Screenshot2.png
```

---

## List of Practicals

| Unit | Practical Title | Files |
| --- | --- | --- |
| Unit 1 | Basic Personal Profile Webpage (HTML Fundamentals) | `Unit-1/index.html` |
| Unit 2 | Online Event Registration Page – RUVERSE (HTML5) | `Unit-2/index.html`, `Unit-2/style.css` |
| Unit 3 | Responsive Student Information Card (CSS) | `Unit-3/index.html`, `Unit-3/style.css`, `Unit-3/script.js`, `Unit-3/student.jpg` |
| Unit 4 | Interactive Simple Calculator (JavaScript Fundamentals) | `Unit-4/index.html`, `Unit-4/style.css`, `Unit-4/script.js` |
| Unit 5 | Personal Portfolio Website (HTML & CSS) | `Unit-5/index.html`, `Unit-5/script.js`, `Unit-5/student.json`, `Unit-5/css/style.css`, `Unit-5/images/student.jpg` |

---

## Practicals Explanation, Code Summary & Screenshots

### Unit 1: Basic Personal Profile Webpage (HTML)

* **Explanation:** A simple personal profile webpage built using pure HTML, demonstrating proper document structure (`<!DOCTYPE html>`, `<head>`, `<body>`) and section comments.
* **Code Summary:**
  * Displays the student's name using `<h1>` and `<title>` tags.
  * Formats text in the About Me section using `<b>`, `<i>`, and `<u>` tags.
  * Uses an ordered list (`<ol>`) for three educational qualifications and an unordered list (`<ul>`) for technical skills.
  * Includes clickable email (`mailto:`) and GitHub profile (`<a>`) links.

<p align="center">
  <img src="Unit-1/Unit-1_Output_Screenshot.png" alt="Unit 1 Personal Profile Webpage Output" width="750" />
  <br />
  <em>Figure 1: Unit 1 – Basic Personal Profile Webpage</em>
</p>

---

### Unit 2: Online Event Registration Page – RUVERSE (HTML5)

* **Explanation:** An online registration form designed for the college event **RUVERSE** using semantic HTML5 elements and built-in form validation.
* **Code Summary:**
  * Uses `text`, `email`, `tel` (`pattern="[0-9]{10}"`), and `date` input fields.
  * Connects every field with a `<label>` and applies the `required` attribute for validation.
  * Includes a `<fieldset>` with radio buttons for event categories, a terms and conditions checkbox, and Submit/Reset buttons.
  * Styled using an external stylesheet (`style.css`) with a clean card layout and mobile responsiveness via `@media`.

<p align="center">
  <img src="Unit-2/Unit-2_Output_Screenshot.png" alt="Unit 2 RUVERSE Event Registration Output" width="750" />
  <br />
  <em>Figure 2: Unit 2 – RUVERSE Online Event Registration Form</em>
</p>

---

### Unit 3: Responsive Student Information Card (CSS)

* **Explanation:** A responsive information card designed to showcase the student's photograph, name, course details, and skills.
* **Code Summary:**
  * Applies the **CSS Box Model** (`margin`, `padding`, `border`) to both the card container and the photo frame.
  * Uses **Flexbox** (`display: flex`) to align the photo and student details side by side.
  * Adds smooth hover effects using `transform: translateY(-6px)` and `box-shadow`.
  * Uses `@media (max-width: 600px)` to stack the card vertically on smaller screens.

<p align="center">
  <img src="Unit-3/Unit-3_Output_Screenshot.png" alt="Unit 3 Responsive Student Information Card Output" width="750" />
  <br />
  <em>Figure 3: Unit 3 – Responsive Student Information Card</em>
</p>

---

### Unit 4: Interactive Simple Calculator (JavaScript)

* **Explanation:** An interactive web-based calculator that performs basic arithmetic operations (`+`, `−`, `×`, `÷`) on two numbers.
* **Code Summary:**
  * Defines separate functions in `script.js` for each operation (`addNumbers`, `subtractNumbers`, `multiplyNumbers`, `divideNumbers`).
  * Handles empty inputs and division by zero (`b === 0`) using `if/else` conditionals.
  * Uses `addEventListener("click", ...)` to capture button clicks and DOM methods (`textContent`, `classList`) to display the result dynamically.

<p align="center">
  <img src="Unit-4/Unit-4_Output_Screenshot.png" alt="Unit 4 Interactive Simple Calculator Output" width="750" />
  <br />
  <em>Figure 4: Unit 4 – Interactive Simple Calculator</em>
</p>

---

### Unit 5: Personal Portfolio Website (HTML & CSS)

* **Explanation:** A complete personal portfolio website with assets neatly organized into `css/` and `images/` subfolders.
* **Code Summary:**
  * Features a sticky navigation bar and smooth scrolling across **Hero**, **About Me**, **Education**, **Skills**, **Practicals** (links to Units 1–4), and **Contact** sections.
  * Uses **CSS Grid** (`.grid-3` and `.grid-4`) to create structured card layouts.
  * Includes responsive media queries (`820px` and `600px`) for tablet and mobile viewports.

<p align="center">
  <img src="Unit-5/Unit-5_Output_Screenshot1.png" alt="Unit 5 Portfolio Top Sections Output" width="750" />
  <br />
  <em>Figure 5a: Unit 5 – Portfolio Website (Hero, About Me &amp; Education)</em>
</p>

<p align="center">
  <img src="Unit-5/Unit-5_Output_Screenshot2.png" alt="Unit 5 Portfolio Bottom Sections Output" width="750" />
  <br />
  <em>Figure 5b: Unit 5 – Portfolio Website (Skills, Practicals &amp; Contact)</em>
</p>

---

## How to Run Locally

1. Open the `RU-26-00571` folder in **Visual Studio Code**.
2. Navigate to any unit folder (`Unit-1` to `Unit-5`).
3. Open `index.html` directly in a web browser or launch it using the **Live Server** extension.

---

## Key Learning Outcomes

* Understanding core HTML5 document structure, semantic tags, lists, links, and form validation.
* Designing clean and mobile-friendly layouts using the CSS Box Model, Flexbox, Grid, and media queries.
* Adding interactivity, error handling, and dynamic output updates using JavaScript and DOM manipulation.
* Organizing web project files into clean folders (`css/`, `images/`) for better maintainability.

---

*Submitted by **Vedansh Yadav** (`RU-26-00571`) – B.Tech CSE, Section G, Rungta International Skills University, Bhilai.*