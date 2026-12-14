# Security Specification — Sunlife Solar and Roofing Firestore Rules

## 1. Data Invariants

1. **PII Isolation**: `solar_quotes` and `audit_bookings` store homeowner PII (`fullName`, `phone`, `email`, `streetAddress`, `zipCode`). Public/anonymous users may **never** read (`get` or `list`), update, or delete any document in either collection. Only verified administrators (`isAdmin()`) may access stored records.
2. **Strict Schema Enforcement (Anti-Shadow-Field)**: Both `solar_quotes` and `audit_bookings` enforce `hasAll` and `hasOnly` on creation so unknown or injected keys (e.g., `isAdmin: true`, `discountOverride: 99999`) are rejected.
3. **Immutable Creation Metadata & Server Timestamps**: On create, `createdAt` must equal `request.time`, `status` must equal the initial state (`'new'` for quotes, `'requested'` for bookings). On update (admin-only), `createdAt` is immutable and only `status` may change under the action-based branch.
4. **ID Poisoning & Payload Size Guards**: Every single-document operation (`get`, `create`, `update`, `delete`) validates `isValidId(docId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Every string enforces `.size()` bounds; every numeric field enforces realistic domain ranges.
5. **Email Spoofing Guard**: Bootstrapped admin email matching requires `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Shadow Field Injection on Quote Create**: Adding `isVerified: true` alongside valid `solar_quotes` fields -> **PERMISSION_DENIED**.
2. **Pre-Scheduled Status Spoofing on Quote Create**: Setting `status: 'scheduled'` instead of `'new'` -> **PERMISSION_DENIED**.
3. **Forged Timestamp on Quote Create**: Setting `createdAt` to a client `Date` string instead of `request.time` -> **PERMISSION_DENIED**.
4. **Malformed Email Injection**: Setting `email: 'not-an-email'` -> **PERMISSION_DENIED**.
5. **Invalid Phone Injection**: Setting `phone: '<script>alert(1)</script>'` -> **PERMISSION_DENIED**.
6. **Negative Financial Poisoning**: Setting `netInvestment: -50000` or `homeSqFt: 999999` -> **PERMISSION_DENIED**.
7. **ID Poisoning on Create**: Creating `/solar_quotes/` with a 500-char or special-char document ID -> **PERMISSION_DENIED**.
8. **Blanket PII Read (Quote List)**: Unauthenticated or non-admin user executing `list` on `/solar_quotes` -> **PERMISSION_DENIED**.
9. **Blanket PII Read (Booking Get)**: Non-admin signed-in user reading `/audit_bookings/abc123` -> **PERMISSION_DENIED**.
10. **Email Spoofing Attack**: Signed-in user matching admin email string with `email_verified: false` listing `/solar_quotes` -> **PERMISSION_DENIED**.
11. **Notes Denial-of-Wallet Overflow**: Creating an `audit_bookings` doc with a 5,000-character `notes` string -> **PERMISSION_DENIED**.
12. **Self-Assigned Admin Escalation**: Non-admin user creating `/admins/{uid}` with `{ role: 'admin' }` -> **PERMISSION_DENIED**.
