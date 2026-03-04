# FreelanceFlow — Shared Package

Shared TypeScript types and utility functions consumed by both `apps/web` and `apps/api`.

## Contents

- `src/types/` — Shared entity types (User, Transaction, Invoice, etc.) and API response shapes
- `src/utils/` — Pure utility functions (currency formatting, tax estimation, etc.)

## Usage

Import directly using the `shared` workspace alias:

```ts
import { Transaction, formatCurrency } from 'shared'
```
