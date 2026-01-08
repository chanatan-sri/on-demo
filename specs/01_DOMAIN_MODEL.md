# Domain Model

## Types

### Type: `Operator`
Union type of supported arithmetic operations.
```typescript
type Operator = '+' | '-' | '*' | '/' | '^'; // Added '^' for exponentiation
```

### Interface: `HistoryEntry`
Represents a single past calculation.
```typescript
interface HistoryEntry {
  id: string;        // Unique ID for the entry
  expression: string; // E.g., "5 + 3" or "sqrt(9)"
  result: string;     // E.g., "8"
  timestamp: number;  // Date.now()
}
```

### Interface: `CalculatorState`
Represents the current state of the calculator.
```typescript
interface CalculatorState {
  currentInput: string;       // The number currently being typed
  previousInput: string | null; // The number stored before the operator
  operator: Operator | null;  // The active operator
  history: HistoryEntry[];    // List of past calculations
}
```

### Type: `ButtonTypes`
Categorization of calculator buttons.
```typescript
type ButtonType = 'digit' | 'operator' | 'action' | 'unary'; // Added 'unary' for sqrt
```
