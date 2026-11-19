# Legal Notice

## Disclaimer

This software ("EnergoMonitor") is an **unofficial**, **open-source** project developed independently for **educational, portfolio, and personal use purposes**.

## No Affiliation

This project is **NOT**:
- Affiliated with, endorsed by, or sponsored by E-Svitlo, Enera, or any energy distribution company
- An official product or service of any energy provider
- Authorized or approved by any third party whose services it interacts with

## Intellectual Property

- "E-Svitlo", "Enera", "DTEK", "YASNO" and related names are trademarks of their respective owners
- This project does not claim any rights to these trademarks
- Use of these names is purely for identification and compatibility purposes

## Terms of Use

By using this software, you acknowledge and agree that:

1. **Your Responsibility**: You are solely responsible for your use of this software and any consequences thereof.

2. **No Warranty**: The software is provided "AS IS" without warranty of any kind. The authors make no guarantees regarding:
   - Functionality or reliability
   - Accuracy of displayed data
   - Compatibility with E-Svitlo services
   - Continued availability

3. **Account Risk**: Using unofficial clients may violate E-Svitlo's Terms of Service. Your account may be suspended or terminated. The authors are not responsible for any such actions.

4. **Data Accuracy**: Outage schedules are retrieved from third-party sources and may be inaccurate, outdated, or incomplete. Do not rely solely on this software for critical decisions.

5. **No Liability**: In no event shall the authors be liable for any direct, indirect, incidental, special, or consequential damages arising from the use of this software.

## Credentials & Privacy

- Your login credentials are transmitted over HTTPS exclusively to your configured API Worker (self-hosting your own instance is strongly recommended)
- Credentials are encrypted inside stateless tokens using AES-256-GCM (derived via SHA-256 from your `WORKER_SECRET`) and encrypted locally in browser storage via Web Crypto API
- The edge worker strips sensitive personal data (PII) such as full names, street addresses, and EIC codes before returning schedule payloads
- No credentials are persisted to any database or disk; the authors do not collect, store, or have access to your credentials
- You are solely responsible for securing your own deployment and keeping your `WORKER_SECRET` confidential

## Compliance

- This project enforces edge rate limits and response caching to avoid excessive load on upstream portals
- If any rights holder requests removal, this project will be taken down
- Users must comply with all applicable laws and terms of service

## DMCA & Takedown

If you are a rights holder and believe this project infringes on your rights, please contact the repository owner through GitHub Issues. We will respond promptly and take appropriate action.

## Governing Law

This disclaimer is governed by applicable international copyright and software laws.

---

**By using EnergoMonitor, you accept these terms.**

Last updated: November 2026
