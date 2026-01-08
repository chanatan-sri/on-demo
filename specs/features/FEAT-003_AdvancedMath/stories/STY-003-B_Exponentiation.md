---
Parent Feature: FEAT-003
---

# Story: Exponentiation (Power)

**ID**: `STY-003-B`

## Description
As a user, I want to calculate a number raised to the power of another number (x^y).

## Technical Details
- **Binary Operation**: Treated like `+` or `-`.
- Operator Symbol: `^` (internal), UI might show `x^y`.
- Formula: `Math.pow(base, exponent)`

## Acceptance Criteria
1.  **Given** the display shows "2"
2.  **When** I press "^"
3.  **And** I press "3"
4.  **And** I press "="
5.  **Then** the display should show "8".

## Verification Steps
1.  Enter "5".
2.  Press "^".
3.  Enter "2".
4.  Press "=".
5.  Verify display is "25".
