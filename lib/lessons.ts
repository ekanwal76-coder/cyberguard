export const learningTracks = [
  {
    name: "Beginner",
    lessons: [
      {
        title: "Introduction to Cybersecurity",
        content: "Cybersecurity is the practice of protecting devices, accounts, and information from misuse. Start by limiting access to what is needed, keeping software current, and having a recovery plan.",
        activity: "List the accounts and devices you would need to recover first if you lost access today.",
      },
      {
        title: "Password Security",
        content: "Use a unique, long password for every account. A password manager can create and remember them; multi-factor authentication adds another layer if a password is exposed.",
        activity: "Turn on multi-factor authentication for your primary email account.",
      },
      {
        title: "Phishing Awareness",
        content: "Phishing messages use impersonation, urgency, or unexpected requests to prompt unsafe action. Check the sender and destination carefully, and confirm unusual requests through a separate trusted channel.",
        activity: "Inspect a suspicious message without clicking its links or opening attachments.",
      },
      {
        title: "Malware Basics",
        content: "Malware is software designed to perform unwanted actions, such as stealing data or disrupting a device. Reduce exposure by installing updates and software from trusted sources, and avoid unexpected attachments.",
        activity: "Review where your device gets software updates and enable automatic updates when practical.",
      },
      {
        title: "Online Privacy",
        content: "Information shared online can be copied, retained, or combined with other data. Share only what is needed, review audience settings, and be cautious about granting apps access to contacts, location, or files.",
        activity: "Review the audience and app permissions on one social account.",
      },
    ],
  },
  {
    name: "Developer",
    lessons: [
      {
        title: "Web Security Fundamentals",
        content: "Web security includes protecting data in transit, enforcing authorization on the server, and treating all external input as untrusted. HTTPS protects a connection but does not make an application trustworthy by itself.",
        activity: "Trace one sensitive request and identify where it is authenticated, authorized, and validated.",
      },
      {
        title: "Authentication",
        content: "Authentication establishes who a user is. Prefer established identity libraries, secure session handling, and multi-factor options; avoid storing credentials in browser-accessible storage.",
        activity: "Review how your application creates, expires, and revokes sessions.",
      },
      {
        title: "Authorization",
        content: "Authorization determines what an authenticated user may do. Check permissions for every protected action and resource on the server, rather than relying on hidden interface controls.",
        activity: "For each role in a sample app, write down which server actions it is allowed to perform.",
      },
      {
        title: "Secure API Design",
        content: "APIs should validate requests, enforce access controls, limit resource use, and return only necessary data. Design errors to help legitimate clients without disclosing internal details.",
        activity: "Document expected inputs, access rules, and safe error responses for one endpoint.",
      },
      {
        title: "Input Validation",
        content: "Validate data against explicit types, sizes, and allowed values at the trust boundary. Use context-appropriate output encoding and parameterized database operations; validation alone does not replace these controls.",
        activity: "Define a maximum length and allowed format for one user-controlled field.",
      },
      {
        title: "Common Web Vulnerabilities",
        content: "Common risks include injection, broken access control, cross-site scripting, and insecure configuration. Use maintained frameworks safely, apply defense in depth, and test controls at the server boundary.",
        activity: "Choose one route and check how it handles untrusted input and unauthorized access.",
      },
    ],
  },
  {
    name: "Advanced",
    lessons: [
      {
        title: "Threat Modeling",
        content: "Threat modeling makes security assumptions explicit. Map important assets, trust boundaries, likely misuse, and mitigations, then revisit the model when the system changes.",
        activity: "Sketch a data flow for one feature and mark the trust boundaries.",
      },
      {
        title: "Secure Coding",
        content: "Secure coding combines safe APIs, careful secrets handling, least privilege, and code review. Prefer well-supported libraries and make security-relevant assumptions visible and testable.",
        activity: "Review a recent change for secrets, unsafe defaults, and unchecked trust boundaries.",
      },
      {
        title: "Security Testing Fundamentals",
        content: "Security tests should verify controls and expected failure behavior, not just successful use. Combine focused unit tests, integration checks, dependency review, and authorized security testing.",
        activity: "Add a test that proves a protected action rejects a user without permission.",
      },
      {
        title: "Incident Response Basics",
        content: "Incident response starts with preparation: know who to contact, how to preserve relevant evidence, and how to contain impact safely. Follow organizational and legal procedures before taking disruptive action.",
        activity: "Identify the internal contact and escalation path for reporting a suspected incident.",
      },
      {
        title: "Application Security Architecture",
        content: "Security architecture applies least privilege, layered defenses, and explicit trust boundaries across a system. Centralize policy where appropriate and design for monitoring, recovery, and change.",
        activity: "Draw the main components of an application and note which ones can access sensitive data.",
      },
    ],
  },
] as const;
