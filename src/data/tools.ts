export interface Tool {
  /** Display name */
  name: string;
  /** One-line description */
  description: string;
  /** GitHub repository URL */
  repo: string;
  /** Short labels shown as pills on the card */
  tags: string[];
}

const org = "https://github.com/obsidian-tools";

export const tools: Tool[] = [
  {
    name: "Automerge History",
    description:
      "Automatic version history for your notes, with per-author attribution, built on Automerge.",
    repo: `${org}/obsidian-automerge`,
    tags: ["History"],
  },
  {
    name: "Comark",
    description:
      "Comark syntax: block and inline components, attributes and spans; components are Preact + htm modules or HTML templates kept in your vault.",
    repo: `${org}/obsidian-comark`,
    tags: ["Markdown"],
  },
  {
    name: "Linear",
    description:
      "Auto-link Linear issues in your notes, with hover cards and a preview panel.",
    repo: `${org}/obsidian-linear`,
    tags: ["Integration"],
  },
  {
    name: "Mentions",
    description: "Notion-style @ mentions for dates, people, and pages.",
    repo: `${org}/obsidian-mentions`,
    tags: ["Editor"],
  },
  {
    name: "Pi Agent",
    description:
      "Chat with a durable Pi agent from a panel in the right sidebar.",
    repo: `${org}/obsidian-pi`,
    tags: ["AI", "Desktop"],
  },
];
