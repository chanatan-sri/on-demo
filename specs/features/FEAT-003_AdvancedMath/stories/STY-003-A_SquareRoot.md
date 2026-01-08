---
Parent Feature: FEAT-003
---

# Story: Square Root

**ID**: `STY-003-A`

## Description
As a user, I want to calculate the square root of a number.

## Technical Details
- **Unary Operation**: Acts immediately on `currentInput`.
- Formula: `Math.sqrt(parseFloat(currentInput))`
- **Error Handling**: If input is negative, display "Error" (or "NaN").

## Acceptance Criteria
1.  **Given** the display shows "9"
2.  **When** I press "√"
3.  **Then** the display should immediately show "3".

## Verification Steps
1.  Enter "16".
2.  Press "√".
3.  Verify display is "4".
4.  Enter "2".
5.  Press "√".
6.  Verify display is approx "1.414".
