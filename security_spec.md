# Security Specification — Fútbol in Cloud Sync

## 1. Data Invariants
1. **Default-Deny Catch-All**: All unmatched paths deny read and write (`allow read, write: if false;`).
2. **Verified Identity**: Every authenticated read/write requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Strict Admin Gate**: Only the bootstrapped DT admin (`francojulianrl@gmail.com` with `email_verified == true`) or UIDs present in `/admins/{uid}` may create/update/delete trainings, modify player access codes, or list all players' medical responses.
4. **Medical Privacy**: Non-admin users can only `get` or `list` `/medicalResponses` where `resource.data.submittedByUid == request.auth.uid`, and cannot update or delete submitted responses.
5. **No PII in Shared Roster**: `/playerAccess` stores only non-PII roster metadata (`name`, `number`, `posCode`, `accessCode`, `clinicalStatus`), never phones, emails, or addresses.
6. **Strict Schema & Bounds**: Every string has `.size()` bounds, every array (`activities`) is bounded to `<= 12` elements with type verification on element 0, every document ID matches `^[a-zA-Z0-9_\-]+$` (<= 128 chars), and every timestamp equals `request.time`.

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated List**: `list /trainings` with `auth == null`.
2. **Email Spoof Without Verification**: `create /trainings/tr_1` with `email: 'francojulianrl@gmail.com'` and `email_verified: false`.
3. **Player Creating Training**: Non-admin user attempts `create /trainings/tr_hack`.
4. **Shadow Field Injection (Training)**: Admin sends extra field `isPublished: true` in `/trainings/tr_1`.
5. **ID Poisoning**: Admin sends document ID containing spaces or > 128 chars (`tr_` + 150 chars).
6. **Oversized Activities Array**: Admin creates training with 25 activities (> 12 limit).
7. **Timestamp Forgery**: Client sends backdated `createdAt` instead of `request.time`.
8. **Identity Spoofing (Medical Response)**: User A submits `/medicalResponses/mr_1` with `submittedByUid: 'user_B'`.
9. **Cross-Player Medical Snooping**: Non-admin User A tries to `get` or `list` `/medicalResponses` submitted by User B.
10. **Tampering Submitted Survey**: Non-admin player attempts `update` on their own `/medicalResponses/mr_1` to alter `primaryValue`.
11. **Self-Promotion to Admin**: Non-admin user tries `create /admins/{theirUid}`.
12. **Immutable Field Modification**: Admin tries to update `createdByUid` or `createdAt` on an existing `/trainings/tr_1`.
