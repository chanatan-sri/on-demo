---
Parent Feature: FEAT-002
---

# Story: Record Calculation

**ID**: `STY-002-A`

## Description
As a user, I want the calculator to automatically save my calculations so that I can see them later.

## Technical Details
- When `=` is pressed and a calculation completes successfully:
    1.  Create a `HistoryEntry` object.
    2.  Push it to `CalculatorState.history`.
    3.  Persist to LocalStorage (optional for MVP, but good practice).

## Acceptance Criteria
1.  **Given** I calculate "5 + 5 = 10"
2.  **When** I perform another calculation "2 * 2 = 4"
3.  **Then** the history should contain both entries.

## Verification Steps
1.  Open Calculator.
2.  Perform "1 + 1 =".
3.  Check internal state (or UI if available) to see history count is 1.
