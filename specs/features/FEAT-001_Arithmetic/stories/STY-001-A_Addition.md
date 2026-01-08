---
Parent Feature: FEAT-001
---

# Story: Perform Addition

**ID**: `STY-001-A`

## Description
As a user, I want to add two numbers together so that I can calculate a total.

## Technical Details (Domain Model)
- User enters `CalculatorState.currentInput`.
- User presses `+` (sets `CalculatorState.operator` to `'+'`).
- User enters second number.
- User presses `=` (triggers calculation).

## Acceptance Criteria
1.  **Given** the display shows "5"
2.  **When** I press "+"
3.  **And** I press "3"
4.  **And** I press "="
5.  **Then** the display should show "8"

## Verification Steps
1.  Open Calculator.
2.  Click "5".
3.  Click "+".
4.  Click "3".
5.  Click "=".
6.  Verify display reads "8".
