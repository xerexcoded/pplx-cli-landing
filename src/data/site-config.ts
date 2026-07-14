export const siteConfig = {
  title: "pplx-cli",
  description: "A multi-provider AI CLI for local RAG, Markdown knowledge graphs, and the models you choose.",
  url: "https://xerexcoded.github.io/pplx-cli-landing",
  githubUrl: "https://github.com/xerexcoded/pplx-cli",
  author: {
    name: "pplx-cli Team",
    github: "https://github.com/xerexcoded"
  }
};

export const navItems = [
  { label: "Providers", href: "#providers" },
  { label: "LLM Wiki", href: "#wiki" },
  { label: "Local RAG", href: "#rag" },
  { label: "Quickstart", href: "#quickstart" },
  { label: "GitHub", href: "https://github.com/xerexcoded/pplx-cli", external: true }
];

export const providers = [
  {
    id: "perplexity",
    name: "Perplexity",
    description: "Sonar models with the familiar aliases for fast answers, reasoning, and deep research.",
    defaultModel: "sonar",
    modelBehavior: "Use small, large, or huge",
  },
  {
    id: "nvidia",
    name: "NVIDIA NIM",
    description: "Route requests to NVIDIA-hosted models while keeping the same concise CLI workflow.",
    defaultModel: "meta/llama-3.3-70b-instruct",
    modelBehavior: "Pass a native NVIDIA model ID",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    description: "Reach a broad model catalog through one provider, including the default free route.",
    defaultModel: "openrouter/free",
    modelBehavior: "Pass any OpenRouter model slug",
  },
];

export const features = [
  {
    icon: "Zap",
    title: "10x Faster Search",
    description: "Lightning-fast semantic search through thousands of documents in under 100ms. Experience unprecedented speed with our optimized RAG implementation.",
    highlight: true
  },
  {
    icon: "Brain",
    title: "Advanced RAG Capabilities",
    description: "Powered by BGE embeddings and sqlite-vec for superior semantic understanding. Get more relevant results with hybrid search technology.",
    highlight: true
  },
  {
    icon: "Shield",
    title: "Completely Local",
    description: "Your data never leaves your machine. Enjoy full privacy and security with local processing and storage of all your documents."
  },
  {
    icon: "Rocket",
    title: "Production Ready",
    description: "Battle-tested architecture designed for enterprise use. Reliable, scalable, and optimized for high-performance workflows."
  },
  {
    icon: "Database",
    title: "Smart Document Management",
    description: "Intelligent indexing and retrieval system that learns from your usage patterns. Supports multiple file formats and automatic content extraction."
  },
  {
    icon: "Terminal",
    title: "Developer Friendly",
    description: "Intuitive CLI interface with powerful commands. Easy integration into existing workflows with comprehensive documentation and examples."
  },
  {
    icon: "Layers",
    title: "Hybrid Search Technology",
    description: "Combines semantic and keyword search for optimal results. Get the best of both worlds with our advanced ranking algorithms."
  },
  {
    icon: "Gauge",
    title: "Real-time Performance",
    description: "Monitor search performance with built-in metrics. Optimize your queries and track system performance in real-time."
  },
  {
    icon: "Workflow",
    title: "Seamless Migration",
    description: "Non-destructive upgrade path from existing search solutions. Migrate your data safely with zero downtime and full compatibility."
  }
];

// Performance metrics for RAG Showcase section
export const performanceMetrics = [
  {
    id: "search-speed",
    label: "Search Speed",
    value: 100,
    unit: "ms",
    description: "Average search time across 10,000+ documents",
    icon: "Zap",
    highlight: true
  },
  {
    id: "documents",
    label: "Documents Indexed",
    value: 10000,
    unit: "+",
    description: "Scalable document processing capacity",
    icon: "FileText",
    highlight: false
  },
  {
    id: "accuracy",
    label: "Search Accuracy",
    value: 95,
    unit: "%",
    description: "Semantic relevance with BGE embeddings",
    icon: "Target",
    highlight: false
  },
  {
    id: "memory",
    label: "Memory Usage",
    value: 512,
    unit: "MB",
    description: "Efficient local processing footprint",
    icon: "HardDrive",
    highlight: false
  }
];

// Technical features for RAG Showcase section
export const technicalFeatures = [
  {
    id: "bge-embeddings",
    title: "BGE Embeddings",
    description: "State-of-the-art BAAI General Embedding model for superior semantic understanding and multilingual support.",
    icon: "Brain",
    category: "AI/ML"
  },
  {
    id: "sqlite-vec",
    title: "sqlite-vec Storage",
    description: "High-performance vector database built on SQLite for fast similarity search and efficient storage.",
    icon: "Database",
    category: "Storage"
  },
  {
    id: "hybrid-search",
    title: "Hybrid Search",
    description: "Combines semantic vector search with traditional keyword matching for optimal result relevance.",
    icon: "Search",
    category: "Search"
  },
  {
    id: "local-processing",
    title: "Local Processing",
    description: "Complete privacy with all processing happening locally - no data ever leaves your machine.",
    icon: "Shield",
    category: "Privacy"
  }
];

// RAG vs Traditional Search comparison
export const searchComparison = {
  traditional: {
    title: "Traditional Search",
    features: [
      "Keyword-based matching",
      "Limited context understanding",
      "Exact phrase requirements",
      "Poor handling of synonyms",
      "No semantic relationships"
    ],
    performance: {
      speed: "Fast",
      accuracy: "Limited",
      scalability: "Good"
    }
  },
  rag: {
    title: "RAG-Powered Search",
    features: [
      "Semantic understanding",
      "Context-aware results",
      "Natural language queries",
      "Synonym and concept matching",
      "Relationship discovery"
    ],
    performance: {
      speed: "Ultra-fast",
      accuracy: "Superior",
      scalability: "Excellent"
    }
  }
};

// Installation steps for the Installation Guide section
export const installationSteps = [
  {
    step: 1,
    title: "Install via PyPI",
    description: "Install pplx-cli using Python's package manager for the easiest setup experience.",
    command: "pip install pplx-cli",
    type: "primary" as const
  },
  {
    step: 2,
    title: "Alternative: Install from Source",
    description: "For the latest features or development, install directly from the GitHub repository.",
    command: "pip install git+https://github.com/xerexcoded/pplx-cli.git",
    type: "alternative" as const
  },
  {
    step: 3,
    title: "Verify Installation",
    description: "Confirm that pplx-cli is installed correctly and check the version.",
    command: "perplexity --version",
    type: "verification" as const
  },
  {
    step: 4,
    title: "Initialize Your Workspace",
    description: "Set up your first workspace and configure your Perplexity API key.",
    command: "perplexity init my-workspace",
    type: "setup" as const
  },
  {
    step: 5,
    title: "Add Documents",
    description: "Start indexing your documents for lightning-fast RAG-powered search.",
    command: "perplexity add documents/ --recursive",
    type: "setup" as const
  },
  {
    step: 6,
    title: "Your First Search",
    description: "Experience the power of semantic search with your first query.",
    command: 'perplexity search "machine learning concepts"',
    type: "usage" as const
  }
];

// Quick start commands for copy-paste convenience
export const quickStartCommands = {
  install: "pip install pplx-cli",
  setup: [
    "perplexity init my-workspace",
    "perplexity add documents/ --recursive",
    'perplexity search "your first query"'
  ],
  migration: [
    "perplexity migrate --from elasticsearch",
    "perplexity reindex --optimize",
    "perplexity search --verify"
  ]
};

// Code examples for different user types
export const codeExamples = [
  {
    id: "developers",
    label: "Developers",
    title: "Developer Workflows",
    description: "Integrate pplx-cli into your development workflow for instant code documentation search and API reference lookup.",
    examples: [
      {
        title: "Search Code Documentation",
        description: "Find relevant code examples and documentation instantly",
        code: `# Search through your codebase documentation
perplexity rag "React hooks best practices"

# Search API documentation
perplexity rag "Python asyncio examples" --model large

# Search with specific file types
perplexity rag "database migration patterns" --filter "*.md,*.py"`,
        language: "bash"
      },
      {
        title: "Debug and Troubleshoot",
        description: "Quickly find solutions to common development issues",
        code: `# Find error solutions in your knowledge base
perplexity rag "TypeError: Cannot read property" --topic debugging

# Search for configuration examples
perplexity rag "Docker compose postgres setup"

# Find code patterns and examples
perplexity rag "authentication middleware Express.js"`,
        language: "bash"
      },
      {
        title: "Code Review and Learning",
        description: "Learn from existing code and documentation",
        code: `# Review code patterns
perplexity rag "clean code principles" --model large

# Find implementation examples
perplexity rag "unit testing best practices Python"

# Search architectural decisions
perplexity rag "microservices vs monolith trade-offs"`,
        language: "bash"
      }
    ]
  },
  {
    id: "researchers",
    label: "Researchers",
    title: "Research Workflows",
    description: "Accelerate your research with semantic search through academic papers, notes, and research documentation.",
    examples: [
      {
        title: "Literature Review",
        description: "Search through research papers and academic content",
        code: `# Search academic papers and research notes
perplexity rag "machine learning interpretability methods"

# Find related research with semantic search
perplexity rag "neural network optimization techniques" --model huge

# Search by research topic
perplexity rag "climate change impact models" --topic research`,
        language: "bash"
      },
      {
        title: "Data Analysis Queries",
        description: "Find relevant analysis methods and statistical approaches",
        code: `# Search for statistical methods
perplexity rag "time series analysis techniques"

# Find data visualization approaches
perplexity rag "correlation analysis visualization Python"

# Search methodology documentation
perplexity rag "experimental design best practices"`,
        language: "bash"
      },
      {
        title: "Citation and Reference Management",
        description: "Quickly locate sources and reference materials",
        code: `# Find specific papers and citations
perplexity rag "transformer architecture attention mechanism"

# Search by author or publication
perplexity rag "Vaswani et al attention is all you need"

# Export search results for citations
perplexity export-chat <conversation-id> --format markdown -o references.md`,
        language: "bash"
      }
    ]
  },
  {
    id: "knowledge-workers",
    label: "Knowledge Workers",
    title: "Knowledge Management",
    description: "Transform your personal knowledge base into a powerful search engine for meeting notes, documents, and project information.",
    examples: [
      {
        title: "Meeting Notes and Documentation",
        description: "Search through meeting notes and project documentation",
        code: `# Search meeting notes and decisions
perplexity rag "Q3 budget planning decisions"

# Find project documentation
perplexity rag "user authentication requirements" --topic project

# Search across all documents
perplexity rag "client feedback on new features"`,
        language: "bash"
      },
      {
        title: "Process and Procedure Lookup",
        description: "Quickly find standard operating procedures and workflows",
        code: `# Find process documentation
perplexity rag "employee onboarding checklist"

# Search for procedures
perplexity rag "expense report submission process"

# Find policy information
perplexity rag "remote work guidelines"`,
        language: "bash"
      },
      {
        title: "Knowledge Base Management",
        description: "Organize and search your personal knowledge repository",
        code: `# Add new documents to knowledge base
perplexity add documents/quarterly-reports/ --recursive

# Search with conversation context
perplexity ask "What were the key takeaways from last quarter?" --topic business

# Export knowledge for sharing
perplexity export-all --format excel -o team-knowledge.xlsx`,
        language: "bash"
      }
    ]
  }
];
