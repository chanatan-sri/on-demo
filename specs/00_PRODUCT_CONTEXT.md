# Product Context

## Vision
**Basic Calculator** is a simple, elegant, and responsive web-based calculator. It aims to provide essential arithmetic operations with a focus on clean design and immediate usability.

**Core Philosophy:**
- **Simplicity**: No complex scientific functions, just the daily essentials.
- **Responsiveness**: Works perfectly on desktop and mobile.
- **Clarity**: Large, readable display and distinct buttons.

---

## Architecture & Tech Stack

### Frontend Core
- **Framework**: HTML5, CSS3, Vanilla JavaScript (or React if preferred for scalability, but Vanilla is suitable for "Basic").
  - *Decision*: We will use **Vanilla JS + HTML + CSS** for maximum speed and simplicity, unless otherwise specified.
- **Styling**: CSS (Flexbox/Grid).

---

## Project Structure

```text
src/
├── index.html          # Main entry point
├── styles/
│   └── main.css        # Global styles
├── scripts/
│   ├── app.js          # App logic
│   └── calculator.js   # Domain logic (Calculator class)
└── assets/             # Icons, etc.
```

---

## Coding Standards

### 1. Clean Code
- **Separation of Concerns**: UI logic separated from calculation logic.
- **Semantic HTML**: Use `<button>` for buttons, output for display.

### 2. Documentation "Spec-Driven Development"
- **Golden Rule**: Code must implement the Spec.
