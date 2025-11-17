import { Course } from '../App';

export const courses: Course[] = [
  {
    id: 'html',
    title: 'HTML Fundamentals',
    description: 'Learn the building blocks of web pages with HTML',
    icon: '📄',
    color: 'bg-orange-100',
    completedLessons: 0,
    lessons: [
      {
        id: 'html-1',
        title: 'Introduction to HTML',
        description: 'What is HTML and why is it important?',
        completed: false,
        content: `HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page using elements and tags.

Key concepts:
• HTML uses tags to define elements
• Tags are enclosed in angle brackets < >
• Most tags come in pairs: opening and closing tags
• HTML documents have a specific structure

HTML is the foundation of all web pages. It provides the basic structure that CSS and JavaScript build upon. Think of HTML as the skeleton of a webpage - it defines what content appears and how it's organized, but doesn't control how it looks (that's CSS's job) or how it behaves (that's JavaScript's job).

Every HTML document starts with a declaration that tells the browser what version of HTML is being used. Modern web pages use HTML5, which is declared with <!DOCTYPE html>.`,
        codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Web Page</title>
</head>
<body>
    <h1>Welcome to HTML!</h1>
    <p>This is my first paragraph.</p>
</body>
</html>`
      },
      {
        id: 'html-2',
        title: 'HTML Structure and Tags',
        description: 'Understanding HTML document structure and common tags',
        completed: false,
        content: `HTML documents have a hierarchical structure with nested elements. Understanding this structure is crucial for creating well-formed web pages.

Basic HTML Structure:
• <!DOCTYPE html> - Document type declaration
• <html> - Root element
• <head> - Contains metadata
• <body> - Contains visible content

Common HTML Tags:
• Headings: <h1> to <h6>
• Paragraphs: <p>
• Links: <a>
• Images: <img>
• Lists: <ul>, <ol>, <li>
• Divisions: <div>
• Spans: <span>

Each tag has a specific purpose and semantic meaning. Using the right tag for the right content helps with accessibility, SEO, and maintainability.`,
        codeExample: `<body>
    <header>
        <h1>My Website</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <h2>Welcome!</h2>
        <p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
        <img src="image.jpg" alt="Description of image">
    </main>
    
    <footer>
        <p>&copy; 2024 My Website</p>
    </footer>
</body>`
      },
      {
        id: 'html-3',
        title: 'HTML Attributes and Forms',
        description: 'Learn about HTML attributes and creating forms',
        completed: false,
        content: `HTML attributes provide additional information about elements. They are specified in the opening tag and usually come in name/value pairs.

Common Attributes:
• id - Unique identifier for an element
• class - CSS class name(s)
• src - Source URL for images, scripts, etc.
• href - URL for links
• alt - Alternative text for images
• title - Tooltip text

HTML Forms:
Forms are used to collect user input. Key form elements include:
• <form> - Container for form elements
• <input> - Various input types (text, email, password, etc.)
• <textarea> - Multi-line text input
• <select> - Dropdown selection
• <button> - Clickable button
• <label> - Labels for form controls

Forms are essential for user interaction and data collection on websites.`,
        codeExample: `<form action="/submit" method="post">
    <div>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required>
    </div>
    
    <div>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
    </div>
    
    <div>
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="4" cols="50"></textarea>
    </div>
    
    <div>
        <label for="country">Country:</label>
        <select id="country" name="country">
            <option value="usa">USA</option>
            <option value="canada">Canada</option>
            <option value="uk">UK</option>
        </select>
    </div>
    
    <button type="submit">Submit</button>
</form>`
      }
    ]
  },
  {
    id: 'css',
    title: 'CSS Styling',
    description: 'Style your web pages with CSS',
    icon: '🎨',
    color: 'bg-blue-100',
    completedLessons: 0,
    lessons: [
      {
        id: 'css-1',
        title: 'Introduction to CSS',
        description: 'What is CSS and how does it work?',
        completed: false,
        content: `CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of HTML documents. It controls how elements are displayed on screen, in print, or in other media.

Key CSS Concepts:
• Selectors - Target HTML elements
• Properties - What aspect to style
• Values - How to style it
• Declarations - Property-value pairs
• Rules - Selectors + declarations

CSS can be applied in three ways:
1. Inline styles (style attribute)
2. Internal styles (<style> tag)
3. External stylesheets (separate .css file)

The "cascading" in CSS refers to how styles are applied when multiple rules target the same element. The browser follows specific rules to determine which styles take precedence.`,
        codeExample: `/* External CSS file */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f4f4f4;
}

h1 {
    color: #333;
    text-align: center;
    margin-bottom: 20px;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.button {
    background-color: #007bff;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.button:hover {
    background-color: #0056b3;
}`
      },
      {
        id: 'css-2',
        title: 'CSS Selectors and Properties',
        description: 'Learn different ways to select and style elements',
        completed: false,
        content: `CSS selectors are patterns used to select HTML elements for styling. Understanding selectors is fundamental to effective CSS.

Types of Selectors:
• Element selectors: h1, p, div
• Class selectors: .my-class
• ID selectors: #my-id
• Attribute selectors: [type="text"]
• Pseudo-classes: :hover, :focus, :first-child
• Pseudo-elements: ::before, ::after

Common CSS Properties:
• Typography: font-family, font-size, font-weight, color
• Layout: margin, padding, width, height, display
• Background: background-color, background-image
• Border: border, border-radius
• Positioning: position, top, left, right, bottom

Combining selectors allows for precise targeting of elements without adding unnecessary classes or IDs to your HTML.`,
        codeExample: `/* Element selector */
p {
    line-height: 1.6;
}

/* Class selector */
.highlight {
    background-color: yellow;
    padding: 5px;
}

/* ID selector */
#header {
    background-color: #333;
    color: white;
}

/* Descendant selector */
.container p {
    margin-bottom: 15px;
}

/* Pseudo-class selector */
a:hover {
    color: red;
    text-decoration: none;
}

/* Attribute selector */
input[type="text"] {
    border: 1px solid #ccc;
    padding: 8px;
    border-radius: 4px;
}

/* Multiple selectors */
h1, h2, h3 {
    font-family: Georgia, serif;
    color: #2c3e50;
}`
      },
      {
        id: 'css-3',
        title: 'CSS Layout and Flexbox',
        description: 'Master CSS layout techniques including Flexbox',
        completed: false,
        content: `CSS layout controls how elements are positioned and arranged on the page. Modern CSS provides powerful layout systems like Flexbox and Grid.

Box Model:
Every HTML element is a rectangular box with:
• Content - The actual content
• Padding - Space inside the element
• Border - Line around the element
• Margin - Space outside the element

Flexbox Layout:
Flexbox is a one-dimensional layout method that helps distribute space and align items in a container.

Key Flexbox Properties:
• display: flex - Makes element a flex container
• flex-direction - Sets main axis direction
• justify-content - Aligns items along main axis
• align-items - Aligns items along cross axis
• flex-wrap - Controls wrapping behavior
• flex-grow/shrink/basis - Controls item flexibility

Flexbox is perfect for creating responsive layouts, centering content, and distributing space evenly.`,
        codeExample: `/* Flexbox container */
.flex-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background-color: #f0f0f0;
}

/* Centering content */
.center-content {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

/* Responsive navigation */
.nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 20px;
}

/* Flexible grid */
.card-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.card {
    flex: 1 1 300px; /* grow, shrink, basis */
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}`
      }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript Programming',
    description: 'Add interactivity with JavaScript',
    icon: '⚡',
    color: 'bg-yellow-100',
    completedLessons: 0,
    lessons: [
      {
        id: 'js-1',
        title: 'JavaScript Basics',
        description: 'Variables, data types, and basic operations',
        completed: false,
        content: `JavaScript is a programming language that adds interactivity to web pages. It's the third pillar of web development alongside HTML and CSS.

JavaScript Fundamentals:
• Variables - Store data values
• Data types - Numbers, strings, booleans, objects, arrays
• Operators - Arithmetic, comparison, logical
• Functions - Reusable blocks of code
• Control flow - if/else, loops

Variables and Data Types:
• let and const for variable declarations
• var (older, avoid in modern code)
• Primitive types: number, string, boolean, undefined, null
• Complex types: object, array, function

JavaScript is dynamically typed, meaning variables can hold different types of data and types are determined at runtime.`,
        codeExample: `// Variables and data types
let name = "John Doe";
const age = 25;
let isStudent = true;
let hobbies = ["reading", "coding", "gaming"];

// Functions
function greetUser(userName) {
    return "Hello, " + userName + "!";
}

// Objects
const person = {
    firstName: "Jane",
    lastName: "Smith",
    age: 30,
    introduce: function() {
        return \`Hi, I'm \${this.firstName} \${this.lastName}\`;
    }
};

// Control flow
if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
}

// Loops
for (let i = 0; i < hobbies.length; i++) {
    console.log(hobbies[i]);
}`
      },
      {
        id: 'js-2',
        title: 'DOM Manipulation',
        description: 'Interact with HTML elements using JavaScript',
        completed: false,
        content: `The Document Object Model (DOM) is a programming interface for HTML documents. It represents the page so that programs can change the document structure, style, and content.

DOM Manipulation Basics:
• Selecting elements: getElementById, querySelector
• Modifying content: innerHTML, textContent
• Changing styles: style property
• Adding/removing classes: classList
• Creating/removing elements: createElement, appendChild, removeChild

Event Handling:
• addEventListener() - Attach event handlers
• Common events: click, mouseover, keypress, load
• Event object - Contains information about the event

DOM manipulation is what makes web pages interactive. It allows JavaScript to respond to user actions and update the page dynamically.`,
        codeExample: `// Selecting elements
const button = document.getElementById('myButton');
const output = document.querySelector('.output');
const items = document.querySelectorAll('.item');

// Modifying content
button.textContent = 'Click me!';
output.innerHTML = '<p>Welcome to JavaScript!</p>';

// Changing styles
button.style.backgroundColor = 'blue';
button.style.color = 'white';

// Adding/removing classes
button.classList.add('active');
button.classList.remove('inactive');
button.classList.toggle('highlighted');

// Event handling
button.addEventListener('click', function() {
    alert('Button clicked!');
});

// Creating new elements
const newDiv = document.createElement('div');
newDiv.textContent = 'New element';
newDiv.classList.add('new-item');
document.body.appendChild(newDiv);

// Form handling
const form = document.querySelector('#myForm');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    console.log(formData.get('username'));
});`
      },
      {
        id: 'js-3',
        title: 'JavaScript Functions and Arrays',
        description: 'Master functions and array methods',
        completed: false,
        content: `Functions are reusable blocks of code that perform specific tasks. Arrays are ordered lists of values. Both are fundamental to JavaScript programming.

Functions:
• Function declarations vs expressions
• Arrow functions (ES6+)
• Parameters and arguments
• Return values
• Scope and closures

Array Methods:
• push/pop - Add/remove from end
• shift/unshift - Add/remove from beginning
• slice/splice - Extract/modify portions
• forEach - Loop through items
• map - Transform items
• filter - Select items based on condition
• reduce - Reduce to single value
• find - Find first matching item

Modern JavaScript provides many built-in array methods that make data manipulation easier and more readable.`,
        codeExample: `// Function declarations
function addNumbers(a, b) {
    return a + b;
}

// Arrow functions
const multiply = (a, b) => a * b;

// Array methods
const numbers = [1, 2, 3, 4, 5];

// forEach - loop through array
numbers.forEach(num => console.log(num));

// map - transform array
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter - select items
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

// reduce - calculate sum
const sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum); // 15

// Working with objects in arrays
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 35 }
];

const names = users.map(user => user.name);
const adults = users.filter(user => user.age >= 30);
const youngUser = users.find(user => user.age < 30);`
      }
    ]
  }
];