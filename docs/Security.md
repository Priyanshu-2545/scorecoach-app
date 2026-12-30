# Security scope
The app sends no personal form data off-device. Hosting still receives ordinary HTTP requests. No keys, secrets, analytics or server data handlers are required. Never put inputs in URLs, logs or telemetry.

Treat number fields and localStorage as untrusted. Check range, finite values, steps and snapshot shape. Render text via React. Same-origin scripts and shared browsers can read localStorage. Store only points and time, offer deletion and avoid sensitive real data.

Use CSP frame-ancestors and X-Frame-Options against embedding, nosniff against MIME confusion, no-referrer and restrictive device permissions. These controls do not prevent every script injection. See [OWASP Secure Headers](https://owasp.org/www-project-secure-headers/).

Before real data, obtain privacy and legal review for applicable DPDP Act obligations. Design explicit consent and withdrawal, authenticated access, encryption in transit and at rest with key management, retention and verified deletion including backups, incident handling and partner review. This demo makes no compliance claim.
