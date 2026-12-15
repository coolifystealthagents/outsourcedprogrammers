export const site = {
  domain: 'OutsourcedProgrammers.com',
  slug: 'outsourcedprogrammers',
  brand: 'Outsourced Programmers',
  primary: 'outsourced programmers',
  audience: 'teams hiring outsourced programmers for app, web, QA, and maintenance work',
  angle: 'developer screening, sprint tasks, code review, documentation, and delivery QA',
  style: 'Programmer terminal grid',
  dark: '#030712',
  color: '#22c55e',
  accent: '#60a5fa',
  heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  serviceImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  alt: 'programmers writing code together on monitors',
  badge: 'Code bench',
} as const;

export const services = [
  {
    slug: 'legacy-application-maintenance',
    title: 'Development operations support',
    desc: 'Ongoing programming support for small teams that need backlog cleanup, release notes, ticket updates, and careful code handoffs.',
    buyerProblem: 'The dev backlog keeps growing, but full-time local hiring is too slow for small fixes, QA follow-up, and maintenance work.',
    bestTasks: ['Backlog grooming and ticket cleanup', 'Small bug fixes with clear acceptance rules', 'Release notes, pull request notes, and handoff docs', 'Dependency update tracking for manager review'],
    qualityControls: ['Code-owner review before merge', 'Daily ticket notes with links to commits or pull requests', 'Definition of done for each ticket', 'No production access without written approval'],
    firstWeek: ['Pick 5 to 8 low-risk tickets', 'Share repo setup docs and sample pull requests', 'Create a daily handoff note', 'Review every pull request with the technical owner'],
    faqs: [
      { question: 'Can outsourced programmers own production releases?', answer: 'They can prepare release notes, test fixes, and open pull requests. A company technical owner should approve production releases.' },
      { question: 'What work should start first?', answer: 'Start with small tickets that already have examples, test steps, and a clear reviewer.' },
    ],
    sources: [
      { name: 'DORA research program', url: 'https://dora.dev/research/' },
      { name: 'NIST Secure Software Development Framework', url: 'https://csrc.nist.gov/Projects/ssdf' },
    ],
  },
  {
    slug: 'qa-automation',
    title: 'App support and bug triage',
    desc: 'Developer-backed support for SaaS and web teams that need bugs sorted, repro steps written, and fixes routed to the right owner.',
    buyerProblem: 'Support tickets reach engineering without screenshots, repro steps, browser details, or clear severity. Programmers waste time rebuilding context.',
    bestTasks: ['Bug reproduction and screen capture notes', 'Severity tagging for product or engineering review', 'Support-to-engineering ticket cleanup', 'Simple customer-safe technical replies after approval'],
    qualityControls: ['No customer promise without owner approval', 'Repro template for every bug report', 'Severity labels that match your support policy', 'Escalation path for billing, security, and outage issues'],
    firstWeek: ['Review 10 closed support bugs', 'Write the bug report template', 'Triage tickets in a shared queue', 'Run a short daily review with support and engineering'],
    faqs: [
      { question: 'Is this customer support or programming work?', answer: 'It sits between both. The staff member helps turn messy customer reports into useful engineering tickets.' },
      { question: 'Should they reply directly to customers?', answer: 'Only after you approve the reply rules. Sensitive bugs, outages, refunds, and security issues should stay with your team.' },
    ],
    sources: [
      { name: 'Atlassian incident management guide', url: 'https://www.atlassian.com/incident-management' },
      { name: 'OWASP vulnerability disclosure guidance', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html' },
    ],
  },
  {
    slug: 'legacy-application-maintenance',
    title: 'Code documentation support',
    desc: 'Programming admin support for teams that need setup docs, SOPs, changelog notes, and clearer developer handoffs.',
    buyerProblem: 'Good developers lose time because the same setup, access, and handoff questions get answered again and again.',
    bestTasks: ['README and setup doc cleanup', 'SOPs for common dev tasks', 'Pull request and changelog summaries', 'Internal wiki updates from approved notes'],
    qualityControls: ['Technical owner reviews docs before publishing', 'Docs link back to working commands or tickets', 'Sensitive credentials stay out of docs', 'Old instructions are marked before replacement'],
    firstWeek: ['Audit the README and onboarding notes', 'Fix one setup guide', 'Create a changelog template', 'List missing screenshots or commands for the technical owner'],
    faqs: [
      { question: 'Can a programmer assistant write technical docs?', answer: 'Yes, if the source is real project work and a technical owner checks the final instructions.' },
      { question: 'What docs are safest to outsource first?', answer: 'Start with setup steps, recurring task notes, pull request summaries, and release checklists.' },
    ],
    sources: [
      { name: 'Google technical writing courses', url: 'https://developers.google.com/tech-writing' },
      { name: 'GitHub Docs: About READMEs', url: 'https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes' },
    ],
  },
  {
    slug: 'qa-automation-reporting',
    title: 'QA reporting and release checks',
    desc: 'QA support for outsourced programming teams that need test notes, bug logs, release checks, and manager-ready status reports.',
    buyerProblem: 'A build can look done while bugs, missed edge cases, and unclear release notes sit underneath it.',
    bestTasks: ['Manual QA passes for web and app flows', 'Bug logs with screenshots and repro steps', 'Release checklist updates', 'Daily status notes for project managers'],
    qualityControls: ['Test steps tied to acceptance criteria', 'Screenshots or screen recordings for failed checks', 'Severity labels before engineering review', 'Manager approval before release sign-off'],
    firstWeek: ['Choose one user flow to test', 'Write the pass/fail checklist', 'Log bugs with screenshots', 'Review the QA report before the next release'],
    faqs: [
      { question: 'Can outsourced QA replace engineering review?', answer: 'No. QA can find and document problems. Engineering still owns code decisions and release approval.' },
      { question: 'What should a useful QA report include?', answer: 'It should list the test steps, result, device or browser, screenshots, severity, and the next owner.' },
    ],
    sources: [
      { name: 'ISO/IEC/IEEE 29119 software testing overview', url: 'https://www.iso.org/standard/45142.html' },
      { name: 'NIST Software Quality Group', url: 'https://www.nist.gov/itl/ssd/software-quality-group' },
    ],
  },
] as const;

export const blogPosts: ReadonlyArray<{ slug: string; title: string; excerpt: string; minutes: number; published?: string; image?: string }> = [
  {
    slug: 'hire-offshore-programmers',
    title: 'Hire offshore programmers: a simple guide for small teams',
    excerpt: 'Practical guidance for small companies on hiring offshore programmers to scale development efficiently.',
    minutes: 9,
    published: '2026-12-15',
    image: '/thumbnails/december-15/outsourcedprogrammers-hire-offshore-programmers.png',
  },
];

export type BlogDetail = {
  takeaways: readonly string[];
  readinessRows: readonly { area: string; ready: string; notReady: string }[];
  sections: readonly { id: string; title: string; paragraphs: readonly string[]; bullets?: readonly string[] }[];
  roleBrief: readonly { label: string; text: string }[];
  faqs: readonly { question: string; answer: string }[];
  sources: readonly { name: string; url: string; note: string }[];
  strictNoPricing?: boolean;
  stats?: readonly { value: string; label: string; note: string }[];
  chart?: { title: string; methodsNote: string; bars: readonly { label: string; value: number; display: string }[] };
  graphic?: { title: string; steps: readonly { label: string; note: string }[] };
  expertQuote?: { quote: string; name: string; role: string; sourceUrl: string };
  internalLinks?: readonly { label: string; url: string; note: string }[];
  heroImage?: string;
  banners?: readonly { label: string; title: string; text: string; url: string; cta: string }[];
};

export const blogDetails: Record<string, BlogDetail> = {
  "outsourced-programmers-tasks-to-outsource": {
    "takeaways": [
      "Begin with work that has a clear finish line and a safe rollback.",
      "Keep product decisions, production releases, and security exceptions with your team.",
      "Use a small batch of real tickets to test code quality and communication.",
      "Do not hand off a broken process and expect a programmer to repair the management around it."
    ],
    "readinessRows": [
      {
        "area": "Bug fixes",
        "ready": "Repro steps, expected result, and a named reviewer",
        "notReady": "A screenshot with no context"
      },
      {
        "area": "Maintenance",
        "ready": "Supported versions, test steps, and rollback notes",
        "notReady": "Update everything and see what breaks"
      },
      {
        "area": "Documentation",
        "ready": "Working commands and a technical owner to check them",
        "notReady": "Write docs from memory"
      },
      {
        "area": "QA work",
        "ready": "Named browsers, devices, and pass or fail rules",
        "notReady": "Make sure it works"
      }
    ],
    "sections": [
      {
        "id": "good-first-work",
        "title": "Choose work you can review",
        "paragraphs": [
          "Good first tasks are small enough for your team to check without turning the review into a second project. A contained bug, a setup-script repair, or a manual QA pass can show whether the programmer follows the ticket and explains the result.",
          "Avoid a first assignment that changes several services, customer data, and billing behavior at once. If the work goes wrong, your team should be able to understand the change and roll it back."
        ],
        "bullets": [
          "Small bugs with reliable repro steps",
          "Test repairs tied to an existing feature",
          "README or setup fixes checked against a clean environment",
          "Manual QA with named browsers and expected results"
        ]
      },
      {
        "id": "keep-decisions-local",
        "title": "Keep business and release decisions local",
        "paragraphs": [
          "A programmer can prepare options, but your product owner should decide how the product behaves. Your technical owner should decide what merges and ships. Write those limits into the ticket instead of hoping the worker knows where the line is.",
          "Security findings need their own route. Do not put sensitive details in an ordinary support ticket or ask an outside worker to decide whether a risk is acceptable. Use your security contact and disclosure rules."
        ]
      },
      {
        "id": "score-the-work",
        "title": "Score the handoff, not just the speed",
        "paragraphs": [
          "Review the code, test evidence, questions, and handoff note together. A fast patch is not useful if the next developer cannot understand it or if the programmer quietly skipped a failing test.",
          "After a few tickets, look for repeated cleanup. If your reviewer keeps fixing the same issue, update the brief or stop adding work until the gap is resolved."
        ]
      }
    ],
    "roleBrief": [
      {
        "label": "First task",
        "text": "Complete one low-risk ticket with written acceptance rules."
      },
      {
        "label": "Required evidence",
        "text": "Link the pull request, tests run, screenshots when useful, and any check that could not be completed."
      },
      {
        "label": "Owner decisions",
        "text": "Your team approves product behavior, security exceptions, merges, and releases."
      },
      {
        "label": "Access",
        "text": "Use a named account and only the repository and test tools needed for the task."
      }
    ],
    "faqs": [
      {
        "question": "What programming task is easiest to outsource first?",
        "answer": "Choose a contained task with clear acceptance rules, a safe rollback, and someone on your team who can review the code."
      },
      {
        "question": "Should an outsourced programmer build a new product first?",
        "answer": "Usually not as a test assignment. A new product hides too many decisions. Start with work your team already understands and can review."
      },
      {
        "question": "Can QA be outsourced with programming?",
        "answer": "Yes, but keep the test rules specific. Name the flow, device or browser, expected result, and person who decides whether a release is ready."
      }
    ],
    "sources": [
      {
        "name": "NIST Secure Software Development Framework",
        "url": "https://csrc.nist.gov/Projects/ssdf",
        "note": "Practices for reducing software risk during development."
      },
      {
        "name": "GitHub Docs: reviewing changes in pull requests",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests",
        "note": "Review and approval controls before merge."
      },
      {
        "name": "OWASP vulnerability disclosure guidance",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html",
        "note": "Guidance for receiving and handling vulnerability reports."
      }
    ]
  },
  "outsourced-programmers-provider-questions": {
    "takeaways": [
      "Ask who writes the code, who reviews it, and who can replace the assigned programmer.",
      "Require a plain answer about repository access, secrets, and offboarding.",
      "Use one paid ticket to test the provider's real handoff process.",
      "Put ownership, review, and release rules in the agreement before work starts."
    ],
    "readinessRows": [
      {
        "area": "Screening",
        "ready": "The provider explains the test and who reviews it",
        "notReady": "Every programmer is described as senior"
      },
      {
        "area": "Code review",
        "ready": "Your reviewer can request changes before merge",
        "notReady": "The provider merges its own work without your check"
      },
      {
        "area": "Access",
        "ready": "Named accounts, limited permissions, and an offboarding step",
        "notReady": "Shared passwords or immediate production access"
      },
      {
        "area": "Continuity",
        "ready": "The provider explains handoff and replacement records",
        "notReady": "The code lives only in one worker's head"
      }
    ],
    "sections": [
      {
        "id": "ask-about-screening",
        "title": "Ask how programmers are screened",
        "paragraphs": [
          "Do not stop at years of experience or a list of frameworks. Ask what the candidate had to build, how the work was reviewed, and whether the test resembles your role. A provider should be able to explain the process without exposing another client's code.",
          "Then ask who will actually work on your account. The person in the sales call may not be the programmer who receives your tickets."
        ]
      },
      {
        "id": "ask-about-control",
        "title": "Who controls the repository and release?",
        "paragraphs": [
          "Your company should know where the code is stored, who can approve a pull request, and who can release to production. If the provider uses its own tools, ask how you receive the full history and documentation when the engagement ends.",
          "Get a direct answer about secrets and production access. Named accounts and limited permissions make it easier to see who did what and to remove access later."
        ]
      },
      {
        "id": "ask-about-replacement",
        "title": "What happens when the fit is wrong?",
        "paragraphs": [
          "A replacement promise is not enough. Ask who documents open work, transfers repository context, and checks access when someone leaves. You also need to know whether you pay for overlap and how long your team must wait before work resumes.",
          "Use the answer to judge the operating process, not to collect a reassuring slogan."
        ]
      },
      {
        "id": "run-real-ticket",
        "title": "Test one paid ticket first",
        "paragraphs": [
          "Give the provider one safe ticket with the same review rules you plan to use later. Check the questions, branch hygiene, test notes, and response to review. This shows more than a polished sample project.",
          "Pay for the task and state that it is an evaluation, not a promise of future work."
        ]
      }
    ],
    "roleBrief": [
      {
        "label": "Ask",
        "text": "Who writes, reviews, and approves the work before it reaches our repository?"
      },
      {
        "label": "Ask",
        "text": "How do you create accounts, store secrets, and remove access at the end?"
      },
      {
        "label": "Ask",
        "text": "What records transfer if the assigned programmer changes?"
      },
      {
        "label": "Ask",
        "text": "Can we run one paid ticket using our normal pull request rules?"
      }
    ],
    "faqs": [
      {
        "question": "Should I ask for client references?",
        "answer": "You can, but references do not replace a test of the process. Check how the provider screens, documents, reviews, and hands off your own work."
      },
      {
        "question": "Who should own the code?",
        "answer": "The agreement should state ownership clearly. Your company should also control the repository, access records, and release approval needed to keep using the work."
      },
      {
        "question": "What is a red flag in a provider call?",
        "answer": "Be careful when the provider cannot name the reviewer, avoids access questions, promises every skill at once, or will not explain what happens when a programmer leaves."
      }
    ],
    "sources": [
      {
        "name": "NIST Secure Software Development Framework",
        "url": "https://csrc.nist.gov/Projects/ssdf",
        "note": "A reference for software development and security controls."
      },
      {
        "name": "GitHub Docs: reviewing changes in pull requests",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests",
        "note": "How teams review and approve proposed changes."
      },
      {
        "name": "IRS: Independent contractor defined",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined",
        "note": "A federal overview of control and worker classification."
      }
    ]
  },
  "outsourced-programmers-onboarding-checklist": {
    "takeaways": [
      "Create the account and access limits before the first working session.",
      "Use one small ticket to test setup, review, and handoff.",
      "Keep merges and production releases with a named technical owner.",
      "Write down open questions while the onboarding steps are still fresh."
    ],
    "readinessRows": [
      {
        "area": "Repository",
        "ready": "Named account, branch rules, and reviewer assigned",
        "notReady": "A shared login sent in chat"
      },
      {
        "area": "Local setup",
        "ready": "Current commands and sample environment values",
        "notReady": "An old README nobody has tested"
      },
      {
        "area": "First ticket",
        "ready": "Low risk, clear finish line, and test steps",
        "notReady": "Take a look around the codebase"
      },
      {
        "area": "Handoff",
        "ready": "Ticket, pull request, tests, blocker, and next step",
        "notReady": "A daily message that says work continues"
      }
    ],
    "sections": [
      {
        "id": "prepare-access",
        "title": "Prepare access before day one",
        "paragraphs": [
          "Create a named account for the programmer and grant only what the first task requires. A front-end fix may need the repository, ticket board, approved docs, and a test environment. It does not automatically require production data or cloud billing access.",
          "Record who can add permissions and who removes them. Keep secrets in the approved secrets tool, not in onboarding notes or chat."
        ]
      },
      {
        "id": "test-setup",
        "title": "Test the setup instructions",
        "paragraphs": [
          "Ask the programmer to follow the written setup steps and note each gap. If a command fails, fix the guide while the problem is visible. This turns onboarding into useful documentation work instead of a private troubleshooting call.",
          "Do not ask the new programmer to guess missing environment values. Provide safe examples and a named person who can answer access questions."
        ]
      },
      {
        "id": "run-first-ticket",
        "title": "Run one small ticket through review",
        "paragraphs": [
          "The first ticket should pass through the same branch, pull request, test, and review path you expect later. Keep it small enough that your technical owner can inspect the result closely.",
          "Ask for a short pull request summary, the ticket link, tests run, screenshots when they help, and any risk the programmer could not check."
        ]
      },
      {
        "id": "close-week",
        "title": "Close the week with a real handoff",
        "paragraphs": [
          "At the end of the week, review open work, access, documentation gaps, and repeated questions. Decide whether the next batch can be harder or whether the brief still needs repair.",
          "Keep the review about observable work. Look at tickets, pull requests, test notes, and blockers instead of relying on a vague sense that onboarding went well."
        ]
      }
    ],
    "roleBrief": [
      {
        "label": "Before day one",
        "text": "Create named accounts, confirm the reviewer, and test the setup guide."
      },
      {
        "label": "First ticket",
        "text": "Use one low-risk task with acceptance rules and a safe rollback."
      },
      {
        "label": "Review rule",
        "text": "The company technical owner reviews every pull request and approves releases."
      },
      {
        "label": "End-of-week check",
        "text": "Review open work, access, documentation gaps, and the next task batch."
      }
    ],
    "faqs": [
      {
        "question": "Should an outsourced programmer get production access in the first week?",
        "answer": "Not by default. Start with the repository and test tools needed for the first ticket. Add access only when the work requires it and an owner approves it."
      },
      {
        "question": "What should the first onboarding ticket be?",
        "answer": "Choose a useful, low-risk task with clear test steps, a safe rollback, and enough context for the programmer to ask good questions."
      },
      {
        "question": "How often should the team check in during week one?",
        "answer": "Use a short daily handoff tied to the active ticket. Add a live call when a blocker needs discussion rather than scheduling meetings by habit."
      }
    ],
    "sources": [
      {
        "name": "NIST Secure Software Development Framework",
        "url": "https://csrc.nist.gov/Projects/ssdf",
        "note": "Practices for managing software development risk."
      },
      {
        "name": "GitHub Docs: about pull request reviews",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews",
        "note": "How comments, approvals, and requested changes work."
      },
      {
        "name": "Google technical writing courses",
        "url": "https://developers.google.com/tech-writing",
        "note": "Practical guidance for clear technical instructions."
      }
    ]
  },
  "hire-offshore-programmers": {
    "takeaways": [
      "Offshore programmers work from another country as contractors or a partner team.",
      "Set clear scope, pay terms, and code ownership in writing first.",
      "Test one small paid ticket before you give wider access.",
      "Keep review, merge, and release control with your own team."
    ],
    "readinessRows": [
      {
        "area": "Screening",
        "ready": "The candidate shows real code and clear notes",
        "notReady": "A resume full of buzzwords only"
      },
      {
        "area": "Scope",
        "ready": "One small task has a finish line",
        "notReady": "A vague plan to build everything"
      },
      {
        "area": "Access",
        "ready": "Named accounts with limited rights",
        "notReady": "Shared passwords or full admin keys"
      },
      {
        "area": "Ownership",
        "ready": "A written deal names who owns the code",
        "notReady": "A chat promise with no signature"
      }
    ],
    "sections": [
      {
        "id": "understanding-offshore-programmer-hiring",
        "title": "Understanding Offshore Programmer Hiring",
        "paragraphs": [
          "Offshore programming means you pay a developer in another country to build or fix software. You can hire one person or a small team. The work still serves your own product plan.",
          "Offshore hiring is not the same as opening a new office. You agree on a job, a rate, and a finish line. Then the programmer works from their own home or office.",
          "Most small firms use one of two models. In a staff support model, the programmer joins your daily work. In a project model, you pay for a set result.",
          "Teams often look at offshore hiring for cost efficiency and access to more skills. You can compare rates and find people with the stack you use. Still, check quality and time zones with the same care."
        ]
      },
      {
        "id": "benefits-and-risks-of-hiring-offshore-developers",
        "title": "Benefits and Risks of Hiring Offshore Developers",
        "paragraphs": [
          "The first gain is a wider talent pool. Hiring at home can take months for a niche skill. Offshore hiring can open more choices.",
          "The second gain is cost control. You can set a budget that fits a small firm. A lower rate only helps when the work is good.",
          "The third gain is a team that can change size. You can add one helper for a busy month. You can also shrink the team when the work slows.",
          "The risks are real too. Time zones can slow down a quick question. Language gaps can turn a small task into a long loop.",
          "A weak contract can leave code ownership unclear. Loose access can put private data at risk. A cheap team with no review can cost more in rework.",
          "You can lower these risks with a clear plan. Start small, write the rules down, and check the work. The next section shows a simple path."
        ]
      },
      {
        "id": "steps-to-find-and-hire-offshore-programmers",
        "title": "Steps to Find and Hire Offshore Programmers",
        "paragraphs": [
          "A calm search starts with one clear role. Do not write a long wish list. Write the first task and the skill it needs.",
          "Good hiring looks at how a person thinks. Ask them to explain a bug they fixed. A clear answer matters more than a long list of tools.",
          "The paid test should look like your real work. You can set a two-day limit for one small ticket. That is a sample plan, not a rule from any firm.",
          "Check the test like a normal pull request. Read the code, the test notes, and the questions. Pay for the task even if you do not hire them."
        ],
        "bullets": [
          "Step 1: Write a one-page role brief. Name the stack, the first task, and the finish line.",
          "Step 2: Pick a model and a budget. Choose one contractor or a team, then set a fair range.",
          "Step 3: Screen with proof of work. Ask for a code sample, a pull request, or a short call.",
          "Step 4: Run one paid test ticket. Give a small safe task and check the code and notes.",
          "Step 5: Check references and time zone fit. Ask when they work and how they share news.",
          "Step 6: Sign a written deal and start small. Set a review rule and a first-month plan."
        ]
      },
      {
        "id": "legal-and-contractual-considerations",
        "title": "Legal and Contractual Considerations",
        "paragraphs": [
          "Put the deal in writing before work starts. Name the scope, dates, pay, and code ownership. Do not rely on chat messages alone.",
          "Tax rules depend on the facts of your case. The IRS says a contractor controls the result of the work, not each step. Read the IRS guide on [independent contractor status](https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined) and ask a tax advisor.",
          "For a foreign worker, the IRS says a foreign person can give [Form W-8BEN](https://www.irs.gov/forms-pubs/about-form-w-8ben) to the payer when asked. Keep tax forms with the signed contract. Check local rules in the worker's country too.",
          "Code ownership needs its own clause. The U.S. Copyright Office says a work made for hire can cover an employee's work. It can also cover some ordered works with a signed deal. An offshore contractor may not fit that rule by default. See [Circular 30](https://www.copyright.gov/circs/circ30.pdf) and add a written copyright assignment.",
          "Add a privacy clause and a data rule. Name who can see private files and customer data. Keep secrets in a safe tool, not in email or chat."
        ]
      },
      {
        "id": "tips-for-managing-offshore-development-teams",
        "title": "Tips for Managing Offshore Development Teams",
        "paragraphs": [
          "Use one shared board and one daily note. Ask for three short lines: done, next, and blockers. A short note beats a long meeting.",
          "Keep each task small and clear. One ticket should have one owner and one reviewer. Set the finish line before work begins.",
          "Review every change before merge. The GitHub guide on [reviewing changes in pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews) explains how comments and approvals work. Your own team should keep merge and release control.",
          "Limit access from day one. Give named accounts and only the tools the task needs. The NIST [Secure Software Development Framework](https://csrc.nist.gov/Projects/ssdf) lists practices that help teams reduce software risk.",
          "Plan a short shared hour each day for questions. That hour can solve what a day of messages cannot. Write down decisions in the shared board.",
          "When Next.js work grows past a test ticket, use [Next.js development support](https://outsourcedprogrammers.com/services/nextjs-development) for a steady service handoff. Keep the same review and access rules as the team grows.",
          "At the end of a contract, remove access and collect the docs. Ask the programmer to list open tasks and known risks. A clean handoff protects the next hire too."
        ]
      }
    ],
    "roleBrief": [
      {
        "label": "First task",
        "text": "One small ticket with a clear finish line and one reviewer."
      },
      {
        "label": "Review rule",
        "text": "Your team reviews each pull request and approves each release."
      },
      {
        "label": "Access",
        "text": "Named accounts with only the tools and data the task needs."
      },
      {
        "label": "Ownership",
        "text": "A signed contract with a copyright assignment and privacy terms."
      }
    ],
    "faqs": [
      {
        "question": "Can offshore programmers work in my time zone?",
        "answer": "Some can, and some cannot. Ask when they work and pick a shared overlap hour. Write that hour into the deal."
      },
      {
        "question": "How do I check their code quality?",
        "answer": "Give one paid test ticket. Read the code, tests, and notes before you give more work."
      },
      {
        "question": "Is offshore hiring always cheaper?",
        "answer": "No. A low rate can hide rework and delay. Compare the full cost of a finished task."
      },
      {
        "question": "Who owns the code they write?",
        "answer": "It depends on the contract. Add a written copyright assignment so your firm owns the work."
      },
      {
        "question": "What if a deadline slips?",
        "answer": "Ask what blocked the task and fix the cause. A late small task is a warning you can act on early."
      },
      {
        "question": "Can I start with one short project?",
        "answer": "Yes. One small project is a safe first step. Expand only after the work and notes pass review."
      }
    ],
    "sources": [
      {
        "name": "Internal Revenue Service: Independent contractor defined",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined",
        "note": "Explains who counts as an independent contractor."
      },
      {
        "name": "Internal Revenue Service: About Form W-8BEN",
        "url": "https://www.irs.gov/forms-pubs/about-form-w-8ben",
        "note": "Explains the form a foreign person gives to a payer when asked."
      },
      {
        "name": "U.S. Copyright Office: Circular 30, Works Made for Hire",
        "url": "https://www.copyright.gov/circs/circ30.pdf",
        "note": "Explains work made for hire rules."
      },
      {
        "name": "NIST: Secure Software Development Framework",
        "url": "https://csrc.nist.gov/Projects/ssdf",
        "note": "Lists practices that reduce software risk."
      },
      {
        "name": "GitHub Docs: Reviewing changes in pull requests",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews",
        "note": "Explains how review comments and approvals work."
      }
    ],
    "heroImage": "/thumbnails/december-15/outsourcedprogrammers-hire-offshore-programmers.png"
  }
};

export const staffingOffer = {
  included: [
    'Turn backlog examples into a role with a clear first ticket and review owner',
    'Match the programmer to the codebase, schedule, and kind of work you need',
    'Set repository, test, merge, release, and offboarding rules before access is granted',
    'Plan the first week around setup, a small pull request, and a written handoff',
  ],
} as const;

export const leadQuestions = [
  'Which tickets or maintenance work should move first?',
  'What stack, repository, ticket board, and test tools will the programmer use?',
  'Who reviews pull requests and who approves a production release?',
  'Which systems or decisions must stay with your team?',
  'What should the daily handoff include?',
] as const;

export const staffingFitNote = 'The right setup depends on the work, codebase, review time, access limits, and release rules. Share those details so the first role is based on real tickets rather than a broad developer wish list.';


