# CyberShield (Phase 1)
Requires a current Node.js LTS.

    npm install
    npm run dev    # http://localhost:3000
    npm test
    npm run build

Done: landing page, themes, password analyzer and generator, phishing lab, checklist, URL lesson, hash generator (progress is saved per browser).
Next: Supabase auth + Row Level Security, dashboard, lessons and quizzes, quiz engine, awareness score, headers, TLS, coding playground, PDF reports, FAQ assistant, reviews, admin, 2FA, Playwright tests, deployment.
Not done yet from the spec: shadcn/ui, Motion, Recharts, legal pages.

## Phase 2 repair status

The application is a Next.js App Router project. It has no database connection, environment database configuration, server-side auth, or PostgreSQL schema in the inspected source. Browser-local features use local storage and do not claim database persistence.

| Area | Status | Notes |
| --- | --- | --- |
| Landing page and navigation | Working | Responsive navbar, theme control, active tools route, mobile drawer |
| Back button | Working | Uses an in-app session history stack with `/tools` or `/` fallbacks |
| Password analyzer | Working | Browser-local analysis, empty input handling, strength feedback |
| Password generator | Working | Web Crypto random selection and length/category validation |
| Phishing lab | Working | Fictional scenarios, answer feedback, browser-local solved progress |
| URL checker | Working | Local parsing, validation, suspicious-pattern education |
| Hash generator | Working | Browser Web Crypto SHA-2 hashing and copy handling |
| Security checklist | Working | Browser-local task progress and completion history in current session |
| Learning Academy | Working | Tracks, 16 lessons, local completion and quiz responses |
| Awareness score | Working | Browser-local estimated formula: 40 lesson + 35 quiz + 25 checklist |
| HTTP header analyzer | Working | Manual pasted-header evaluation; no arbitrary fetching |
| TLS certificate education | Working | Clearly labeled fictional example and validity explanations |
| Secure coding playground | Working | Static insecure/safer comparisons and local knowledge checks |
| FAQ assistant | Working | Local English/Urdu lesson-based FAQ with no AI provider |
| Reviews and feedback | Not implemented | No database or moderation service exists |
| Authentication and authorization | Not implemented | No server-side session, provider, protected routes, or role policy exists |
| PostgreSQL/RLS | Not implemented | No schema or database package exists; no existing records were available to migrate |
| Admin dashboard | Not implemented | Requires server authorization and a persisted admin data model |

Browser-local progress is not account data. It survives refresh in the same browser profile but is not synchronized across devices.
