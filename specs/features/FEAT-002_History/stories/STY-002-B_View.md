---
Parent Feature: FEAT-002
---

# Story: View History List

**ID**: `STY-002-B`

## Description
As a user, I want to see a list of my past calculations.

## Technical Details
- UI component to render `CalculatorState.history`.
- Should show the expression (e.g., "5 + 3") and the result (e.g., "8").
- Reverse chronological order (newest top).

## Acceptance Criteria
1.  **Given** I have a history of "5 + 5 = 10"
2.  **When** I view the history panel
3.  **Then** I should see "5 + 5" and "10".

## Verification Steps
1.  Perform a calculation.
2.  Look at the History Panel (or toggle it open).
3.  Verify the calculation is listed.
