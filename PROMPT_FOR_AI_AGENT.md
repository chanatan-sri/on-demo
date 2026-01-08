# PROMPT FOR AI AGENT

**ROLE**: Senior Frontend Developer
**GOAL**: Implement the "Basic Calculator" web application.

---

## 1. INSTRUCTIONS
You are to build a functional web application using **Vanilla JavaScript, HTML5, and CSS3**. You must strictly adhere to the following specifications ("Docs-as-Code").

**Workflow:**
1.  **Scaffold**: Set up the file structure as defined in the Product Context.
2.  **Model**: Implement the Types/Classes defined in the Domain Model.
3.  **Implement**: Build features one by one, following the Acceptance Criteria.
4.  **Verify**: Ensure all Verification Steps for each story pass.

---

## 2. CONTEXT & ARCHITECTURE

### 00_PRODUCT_CONTEXT.md
```markdown
# Product Context

## Vision
**Basic Calculator** is a simple, elegant, and responsive web-based calculator. It aims to provide essential arithmetic operations with a focus on clean design and immediate usability.

**Core Philosophy:**
- **Simplicity**: No complex scientific functions, just the daily essentials.
- **Responsiveness**: Works perfectly on desktop and mobile.
- **Clarity**: Large, readable display and distinct buttons.

## Architecture & Tech Stack
- **Framework**: HTML5, CSS3, Vanilla JavaScript.
- **Styling**: CSS (Flexbox/Grid).

## Project Structure
src/
├── index.html          # Main entry point
├── styles/
│   └── main.css        # Global styles
├── scripts/
│   ├── app.js          # App logic
│   └── calculator.js   # Domain logic (Calculator class)
└── assets/             # Icons, etc.
```

### 01_DOMAIN_MODEL.md
```typescript
type Operator = '+' | '-' | '*' | '/' | '^';

interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

interface CalculatorState {
  currentInput: string;
  previousInput: string | null;
  operator: Operator | null;
  history: HistoryEntry[];
}
```

---

## 3. FEATURE SPECIFICATIONS

### FEAT-001: Basic Arithmetic
**Scope**: Input of numbers, decimals, chaining operations.

#### STY-001-A: Perform Addition
**Description**: As a user, I want to add two numbers.
**Acceptance Criteria**:
1. Given display shows "5"
2. When I press "+" -> "3" -> "="
3. Then display shows "8"

---

### FEAT-002: Calculation History
**Scope**: Recording and viewing past calculations.

#### STY-002-A: Record Calculation
**Description**: Automatically save calculations.
**Technical Details**:
- When `=` is pressed, create a `HistoryEntry` and push to state.

#### STY-002-B: View History List
**Description**: View a list of past calculations.
**Acceptance Criteria**:
- Show expression ("5 + 3") and result ("8").
- Reverse chronological order.

---

### FEAT-003: Advanced Math
**Scope**: Square Root and Exponentiation.

#### STY-003-A: Square Root
**Description**: Calculate square root immediately.
**Acceptance Criteria**:
1. Given display shows "9"
2. When I press "√"
3. Then display shows "3"

#### STY-003-B: Exponentiation
**Description**: Calculate x to the power of y.
**Acceptance Criteria**:
1. Given display shows "2"
2. When I press "^" -> "3" -> "="
3. Then display shows "8"
```
