# Data model
[TypeScript source](../lib/types.ts) defines Profile (overdueNow and reportChecked booleans plus seven numeric fields), Loan (principal, oldRate, newRate, years), Scenario (optional card, pause and time booleans) and Action (id, effort, gain and optional amount). These live in memory.

[Storage](../lib/storage.ts) owns the only key, `scorecoach.history.v1`. JSON encodes newest-first Snapshot[] with up to six {date:number,index:number} entries in Unix milliseconds and integer points from 0 to 100. Invalid reads surface a warning. Deletion removes this key.

## Proposed PostgreSQL schema only
```sql
CREATE TABLE users (id uuid PRIMARY KEY, consent_at timestamptz, revoked_at timestamptz);
CREATE TABLE profiles (id uuid PRIMARY KEY, owner uuid REFERENCES users ON DELETE CASCADE, encrypted_inputs bytea);
CREATE TABLE snapshots (id uuid PRIMARY KEY, profile uuid REFERENCES profiles ON DELETE CASCADE, saved_at timestamptz, points int CHECK(points BETWEEN 0 AND 100));
CREATE TABLE actions (snapshot uuid REFERENCES snapshots ON DELETE CASCADE, rule text, completed_at timestamptz, PRIMARY KEY(snapshot,rule));
```
