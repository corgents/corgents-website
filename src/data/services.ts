// The service catalogue. Used by the landing page and /services.
// Durations are typical ranges: adjust them to how you actually sell.
export type Service = {
  id: string;
  name: string;
  duration: string;
  icon: 'compass' | 'bot' | 'workflow' | 'library' | 'activity';
  summary: string;
  outcome: string;
  forWho: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: 'sprint',
    name: 'AI Opportunity Sprint',
    duration: '2 weeks · fixed scope',
    icon: 'compass',
    summary: 'Find the one agent worth building first, and prove it works on your data before you commit to a build.',
    outcome: 'A ranked opportunity map, a working prototype and a fixed-price build plan.',
    forWho: 'Teams who know AI matters but not where it pays off.',
    deliverables: [
      'Interviews with the people doing the work today',
      'Process and stack audit: where time and money leak',
      'Opportunities ranked by value, effort and risk',
      'A working prototype of the top use case on your own data',
      'Fixed-price build plan you can take to us or anyone else',
    ],
  },
  {
    id: 'agent-build',
    name: 'Product Agent Build',
    duration: '4–8 weeks',
    icon: 'bot',
    summary: 'An agent inside your product that acts as the signed-in user: it reads their data, takes actions and answers from your docs.',
    outcome: 'An agent your customers use, shipped to production in your codebase.',
    forWho: 'SaaS and platform teams who want an assistant that does the work, not one that links to help articles.',
    deliverables: [
      'Action design: the tasks the agent may do, and what it must confirm first',
      'Actions written in your repo, on your existing service layer',
      'Auth wired so actions run as the user; tokens never leave your servers',
      'Knowledge base built from your docs, policies and FAQs',
      'Chat widget fitted to your UI, plus an evaluation suite and red-team pass',
    ],
  },
  {
    id: 'automation',
    name: 'Workflow Automation',
    duration: '3–6 weeks',
    icon: 'workflow',
    summary: 'Internal agents for the back office: support triage, order operations, reporting, data entry between systems.',
    outcome: 'Hours of manual work handed to an agent, with a human approving the risky steps.',
    forWho: 'Operations, support and finance teams buried in repetitive work across several tools.',
    deliverables: [
      'Process mapping with the team that owns the work',
      'Agents connected to your internal tools and APIs',
      'Human approval on anything that deletes data or spends money',
      'Execution log of every action the agent takes',
      'Runbook and training for the team taking it over',
    ],
  },
  {
    id: 'knowledge',
    name: 'Knowledge Systems',
    duration: '2–4 weeks',
    icon: 'library',
    summary: 'Turn scattered docs, policies and tribal knowledge into answers your agent and your team can rely on.',
    outcome: 'One source of truth, versioned with your code and kept current automatically.',
    forWho: 'Companies whose answers live in wikis, PDFs and the heads of three senior people.',
    deliverables: [
      'Content audit: what exists, what conflicts, what is missing',
      'Restructured knowledge as Markdown in your repository',
      'CI step that publishes changes to the agent on every deploy',
      'Answer-quality tests on real questions from your team',
    ],
  },
  {
    id: 'run',
    name: 'Run & Improve',
    duration: 'Monthly',
    icon: 'activity',
    summary: 'We keep your agents getting better after launch: new actions, model upgrades, cost tuning and monthly reviews.',
    outcome: 'An agent that keeps up with your business instead of quietly going stale.',
    forWho: 'Any team with an agent in production, whether we built it or not.',
    deliverables: [
      'Monthly review of conversations and the execution log',
      'New actions as your product and processes change',
      'Model upgrades and cost tuning across providers',
      'Priority support from the engineers who built it',
    ],
  },
];
