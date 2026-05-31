import fs from 'fs';
import path from 'path';

const toolsList = [
  "Cursor", "GitHub Copilot", "Claude Code", "Windsurf", "Tabnine", "Codeium",
  "Bolt.new", "v0 by Vercel", "Lovable", "Replit Agent",
  "Mintlify", "Swimm", "Readme.com AI",
  "CodeRabbit", "Qodo", "Sourcery",
  "Warp AI", "Fig", "Charm",
  "Supabase AI", "PlanetScale AI",
  "Postman AI", "Insomnia AI",
  "Pieces.app", "Continue.dev", "Aider",
  "Devin", "SWE-agent", "OpenHands", "GPT-Engineer"
];

const categoriesMap = {
  "Cursor": "AI IDEs", "GitHub Copilot": "Coding Assistants", "Claude Code": "Coding Assistants",
  "Windsurf": "AI IDEs", "Tabnine": "Coding Assistants", "Codeium": "Coding Assistants",
  "Bolt.new": "UI Builders", "v0 by Vercel": "UI Builders", "Lovable": "UI Builders", "Replit Agent": "AI IDEs",
  "Mintlify": "Documentation", "Swimm": "Documentation", "Readme.com AI": "Documentation",
  "CodeRabbit": "Code Review", "Qodo": "Code Review", "Sourcery": "Code Review",
  "Warp AI": "Terminal", "Fig": "Terminal", "Charm": "Terminal",
  "Supabase AI": "Databases", "PlanetScale AI": "Databases",
  "Postman AI": "API Tools", "Insomnia AI": "API Tools",
  "Pieces.app": "Coding Assistants", "Continue.dev": "Coding Assistants", "Aider": "Terminal",
  "Devin": "AI IDEs", "SWE-agent": "AI IDEs", "OpenHands": "AI IDEs", "GPT-Engineer": "Coding Assistants"
};

const generateData = () => {
  return toolsList.map(name => {
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const category = categoriesMap[name] || "Coding Assistants";
    
    return {
      name,
      slug,
      tagline: `The ultimate ${category.slice(0, -1).toLowerCase()} for modern developers.`,
      description: `${name} is a powerful AI tool designed to supercharge your workflow in the ${category} space. It leverages advanced LLMs to automate tedious tasks, improve code quality, and boost your daily productivity.`,
      category,
      pricing: "Freemium",
      url: `https://${slug}.example.com`,
      tags: ["AI", "Developer Tool", category],
      rating: {
        design: Math.floor(Math.random() * 3) + 7, // 7-9
        features: Math.floor(Math.random() * 2) + 8, // 8-9
        pricing: Math.floor(Math.random() * 4) + 6, // 6-9
        easeOfUse: Math.floor(Math.random() * 3) + 7, // 7-9
        overall: (Math.floor(Math.random() * 2) + 8) + (Math.random() > 0.5 ? 0.5 : 0)
      },
      pros: ["Significantly boosts productivity", "Deep context understanding", "Regular feature updates"],
      cons: ["Can occasionally hallucinate", "Requires internet connection", "Premium features can be pricey"],
      pricingTiers: [
        { name: "Free Tier", price: "$0/mo", features: ["Basic completions", "Community support"] },
        { name: "Pro Tier", price: "$20/mo", features: ["Advanced model access", "Unlimited usage", "Priority support"] }
      ],
      whoIsItFor: "Ideal for individual developers, startups, and enterprise teams looking to accelerate their software development lifecycle using AI.",
      comparison: {
        competitor: "Alternative Tools",
        text: `Compared to its alternatives, ${name} stands out for its deep integration and speed. While other tools might offer broader general knowledge, ${name} is laser-focused on developer workflows.`
      },
      faqs: [
        { question: `Is ${name} free to use?`, answer: "Yes, it offers a generous free tier with core functionalities." },
        { question: `Does ${name} store my code?`, answer: "It depends on the privacy settings you configure. Enterprise tiers usually offer zero-retention policies." },
        { question: `Which LLM does it use?`, answer: "It utilizes a mix of proprietary models and state-of-the-art open models like GPT-4o and Claude 3.5 Sonnet." },
        { question: `Can it work offline?`, answer: "No, an active internet connection is required to communicate with the AI models." },
        { question: `Does it support my preferred language?`, answer: "Yes, it supports all major programming languages including JavaScript, Python, Go, Rust, and more." }
      ]
    };
  });
};

const dirPath = path.join(process.cwd(), 'src', 'data');
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath, { recursive: true });
}

fs.writeFileSync(path.join(dirPath, 'ai-tools.json'), JSON.stringify(generateData(), null, 2));
console.log('Successfully generated src/data/ai-tools.json');
