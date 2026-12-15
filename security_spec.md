# Security Specification & Hardened Firestore Audit

## 1. Data Invariants
1. Every `UserProfile` at `/users/{userId}` can only be read, created, or updated by `request.auth.uid == userId` with `email_verified == true`. No listing of `/users`.
2. Every `Question` at `/questions/{questionId}` strictly belongs to `ownerId == request.auth.uid`. `ownerId` and `createdAt` are immutable on update; `createdAt` and `updatedAt` must equal `request.time` on create; `updatedAt == request.time` on update.
3. Every `Exam` at `/exams/{examId}` strictly belongs to `ownerId == request.auth.uid`. `createdAt` must equal `request.time`. Exams are immutable archival snapshots once saved (create + read + delete only, or no partial mutations).
4. Every `ExamItem` at `/exams/{examId}/items/{itemId}` strictly requires the parent `/exams/{examId}` to exist (via `getAfter` on create to enforce atomic batch creation, and `get` on read/delete) and belong to `request.auth.uid`, with `item.examId == examId` and `item.ownerId == request.auth.uid`.
5. All document IDs (`userId`, `questionId`, `examId`, `itemId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars.
6. All string fields enforce explicit `.size()` bounds matching `firebase-blueprint.json` (`enunciado` 5..2000, `disciplina` 2..80, `justificativa` <= 1000, `escola`/`turma` 2..160, etc.).
7. `alternativas` is strictly bounded to 4 or 5 string items, with elements `0..3` (and `4` when size is 5) explicitly type-checked and length-bounded (`1..500`), and `correta` constrained to `0 <= correta < alternativas.size()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated read/list on `/questions`**: `request.auth == null` -> DENIED.
2. **Unverified email write on `/questions`**: `request.auth.token.email_verified == false` -> DENIED.
3. **Cross-tenant question creation (Identity Spoofing)**: `ownerId: "victim_uid"` while signed in as `"attacker_uid"` -> DENIED.
4. **Cross-tenant list query without owner filter**: `list /questions` without `where('ownerId', '==', auth.uid)` -> DENIED by `resource.data.ownerId == request.auth.uid`.
5. **Shadow field injection on create**: `/questions/q1` with extra `isOfficial: true` -> DENIED by `keys().hasOnly(...)`.
6. **Timestamp spoofing on create**: `createdAt: Timestamp(2020-01-01)` instead of `request.time` -> DENIED.
7. **Immutable ownerId hijack on update**: updating `ownerId` or `createdAt` on an owned question -> DENIED by `affectedKeys().hasOnly(...)` and equality check.
8. **Resource exhaustion / 1MB string poisoning**: `enunciado` with 2500 chars or document ID > 128 chars or containing `/` -> DENIED.
9. **Array type/bounds poisoning on `alternativas`**: `alternativas: ["A", 123, "C", "D"]` or `alternativas: ["A"]` (size 1) or `correta: 9` -> DENIED.
10. **Orphaned ExamItem write (Sync Vulnerability)**: creating `/exams/fake_exam/items/item1` when `/exams/fake_exam` does not exist in the same batch -> DENIED by `getAfter(...)`.
11. **Cross-tenant PII read on `/users/{victimId}`**: signed in user reading another user's profile -> DENIED.
12. **Blanket wildcard fallthrough**: attempting to write to `/admins/me` or `/roles/admin` -> DENIED by global default-deny rule.
