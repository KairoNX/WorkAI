import Link from "next/link";

const helpTopics = [
  {
    title: "Getting Started",
    description: "Learn the basics of Work AI",
    items: [
      { name: "Creating your account", href: "#" },
      { name: "Connecting your first app", href: "#" },
      { name: "Setting up your first automation", href: "#" },
      { name: "Understanding AI workers", href: "#" },
    ],
  },
  {
    title: "Integrations",
    description: "Connect your favorite tools",
    items: [
      { name: "Slack integration", href: "#" },
      { name: "Gmail integration", href: "#" },
      { name: "Notion integration", href: "#" },
      { name: "Google Sheets integration", href: "#" },
    ],
  },
  {
    title: "Billing & Account",
    description: "Manage your subscription",
    items: [
      { name: "Upgrading your plan", href: "#" },
      { name: "Managing payment methods", href: "#" },
      { name: "Cancelling subscription", href: "#" },
      { name: "Requesting a refund", href: "/refund" },
    ],
  },
  {
    title: "Troubleshooting",
    description: "Fix common issues",
    items: [
      { name: "Automation not running", href: "#" },
      { name: "Connection errors", href: "#" },
      { name: "Data sync issues", href: "#" },
      { name: "Performance problems", href: "#" },
    ],
  },
];

export default function HelpPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Help Center</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Find answers to common questions and learn how to get the most out of Work AI.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {helpTopics.map((topic) => (
          <div key={topic.title} className="rounded-lg border p-6">
            <h2 className="text-xl font-semibold">{topic.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{topic.description}</p>
            <ul className="mt-4 space-y-2">
              {topic.items.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-400 hover:text-blue-300 hover:underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
        <h2 className="text-xl font-semibold">Still need help?</h2>
        <p className="mt-2 text-muted-foreground">
          Our support team is here to help you 24/7.
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <Link
            href="mailto:support@workai.com"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Email Support
          </Link>
          <Link
            href="#"
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Live Chat
          </Link>
        </div>
      </div>
    </div>
  );
}
