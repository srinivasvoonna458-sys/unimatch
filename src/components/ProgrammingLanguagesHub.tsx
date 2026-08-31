import React, { useState } from 'react';
import {
  Code,
  Terminal,
  Cpu,
  Globe,
  Smartphone,
  Shield,
  Zap,
  Sparkles,
  Plus,
  Check,
  TrendingUp,
  ArrowRight,
  Search,
  BookOpen,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { Opportunity, StudentSkill, SkillProficiency } from '../types';

export interface ProgrammingLanguageInfo {
  id: string;
  name: string;
  category: string;
  tagline: string;
  badgeColor: string;
  accentBg: string;
  borderColor: string;
  demandScore: number;
  paradigms: string[];
  topFrameworks: string[];
  keyUseCases: string[];
  salaryTier: string;
  atsKeywords: string[];
  quickSnippet: string;
}

export const PROGRAMMING_LANGUAGES: ProgrammingLanguageInfo[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'AI / Data / Backend',
    tagline: 'The #1 language for AI, Machine Learning, Data Engineering, and rapid backend microservices.',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentBg: 'from-emerald-500/10 to-teal-500/10',
    borderColor: 'hover:border-emerald-400',
    demandScore: 98,
    paradigms: ['Multi-paradigm', 'Object-Oriented', 'Functional'],
    topFrameworks: ['FastAPI', 'PyTorch', 'TensorFlow', 'Django', 'LangChain', 'Pandas'],
    keyUseCases: ['Generative AI & LLMs', 'Data Science', 'Automation & Scripting', 'Backend APIs'],
    salaryTier: '₹12 LPA - ₹35 LPA',
    atsKeywords: ['Python 3.12', 'FastAPI', 'PyTorch', 'AsyncIO', 'Celery', 'NumPy', 'Scikit-learn'],
    quickSnippet: `async def generate_response(prompt: str) -> dict:\n    return {"model": "gemini-2.5", "status": "completed"}`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Full-Stack & Web',
    tagline: 'Static typing for modern enterprise scale web applications and cloud services.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    accentBg: 'from-blue-500/10 to-indigo-500/10',
    borderColor: 'hover:border-blue-400',
    demandScore: 95,
    paradigms: ['Typed JavaScript', 'Functional', 'Object-Oriented'],
    topFrameworks: ['React', 'Next.js', 'Node.js', 'Express', 'NestJS', 'Tailwind CSS'],
    keyUseCases: ['Modern Web Apps', 'Full-Stack Platforms', 'Design Systems', 'Micro-frontends'],
    salaryTier: '₹10 LPA - ₹32 LPA',
    atsKeywords: ['TypeScript 5.x', 'React Server Components', 'Next.js 15', 'Generics', 'Node.js'],
    quickSnippet: `interface Match<T> { score: number; item: T; }\nconst rank = <T>(res: Match<T>[]): T[] => res.map(r => r.item);`
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web & Runtime',
    tagline: 'The universal runtime of the global web, browsers, Node.js, and serverless compute.',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    accentBg: 'from-amber-500/10 to-orange-500/10',
    borderColor: 'hover:border-amber-400',
    demandScore: 94,
    paradigms: ['Event-driven', 'Functional', 'Prototype-based'],
    topFrameworks: ['React', 'Vue.js', 'Express', 'Svelte', 'Bun', 'Deno'],
    keyUseCases: ['Interactive Web Apps', 'Browser Extensions', 'Real-time WebSockets'],
    salaryTier: '₹8 LPA - ₹28 LPA',
    atsKeywords: ['ES2024', 'Async/Await', 'DOM Manipulation', 'Event Loop', 'Web APIs'],
    quickSnippet: `const fetchOpp = async (id) => await fetch(\`/api/opp/\${id}\`).then(r => r.json());`
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'Systems & High-Perf',
    tagline: 'Memory safety without garbage collection. The powerhouse of modern operating systems, WASM, and crypto.',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
    accentBg: 'from-orange-500/10 to-red-500/10',
    borderColor: 'hover:border-orange-400',
    demandScore: 88,
    paradigms: ['Memory-safe Systems', 'Concurrent', 'Functional'],
    topFrameworks: ['Tokio', 'Axum', 'Actix-web', 'WebAssembly', 'Anchor', 'Tauri'],
    keyUseCases: ['Ultra Low-Latency Infra', 'Blockchain & Web3', 'WASM Runtimes', 'Operating Systems'],
    salaryTier: '₹18 LPA - ₹48 LPA',
    atsKeywords: ['Rust', 'Borrow Checker', 'Tokio Async', 'Zero-Cost Abstractions', 'WASM'],
    quickSnippet: `async fn serve() -> Result<(), Box<dyn std::error::Error>> {\n    println!("Zero latency server running");\n    Ok(())\n}`
  },
  {
    id: 'go',
    name: 'Go (Golang)',
    category: 'Cloud-Native & Distributed',
    tagline: 'Google-engineered language powering Kubernetes, Docker, microservices, and distributed cloud backends.',
    badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    accentBg: 'from-cyan-500/10 to-blue-500/10',
    borderColor: 'hover:border-cyan-400',
    demandScore: 90,
    paradigms: ['Concurrent', 'Imperative', 'Structural'],
    topFrameworks: ['Gin', 'Fiber', 'gRPC', 'Kubernetes Client', 'Docker Engine'],
    keyUseCases: ['Kubernetes Operators', 'Cloud Infrastructure', 'Microservices', 'Distributed Databases'],
    salaryTier: '₹14 LPA - ₹40 LPA',
    atsKeywords: ['Golang', 'Goroutines', 'Channels', 'gRPC', 'Docker', 'Kubernetes', 'K8s CRDs'],
    quickSnippet: `go func(task string) {\n    fmt.Printf("Worker executing: %s\\n", task)\n}("ProcessTelemetricStream")`
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Enterprise & Backend',
    tagline: 'The bedrock of global banking, enterprise platforms, Big Data processing, and high-concurrency microservices.',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    accentBg: 'from-rose-500/10 to-red-500/10',
    borderColor: 'hover:border-rose-400',
    demandScore: 92,
    paradigms: ['Object-Oriented', 'Structured', 'Concurrent'],
    topFrameworks: ['Spring Boot 3', 'Quarkus', 'Hibernate', 'Apache Kafka', 'Maven'],
    keyUseCases: ['FinTech Backends', 'Enterprise Microservices', 'Distributed Data Pipelines'],
    salaryTier: '₹10 LPA - ₹34 LPA',
    atsKeywords: ['Java 21', 'Spring Boot 3', 'Virtual Threads', 'Hibernate', 'JPA', 'Microservices'],
    quickSnippet: `@RestController\npublic class MatchController {\n  @GetMapping("/match")\n  public MatchResult getScore() { return new MatchResult(95); }\n}`
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'High Performance & Engines',
    tagline: 'The gold standard for game engines (Unreal), competitive programming, quantitative finance, and robotics.',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accentBg: 'from-indigo-500/10 to-purple-500/10',
    borderColor: 'hover:border-indigo-400',
    demandScore: 89,
    paradigms: ['Procedural', 'Object-Oriented', 'Generic (Templates)'],
    topFrameworks: ['Unreal Engine 5', 'Boost', 'OpenGL/Vulkan', 'CUDA', 'OpenMP'],
    keyUseCases: ['AAA Game Development', 'Autonomous Vehicles', 'High Frequency Trading (HFT)', 'Simulations'],
    salaryTier: '₹16 LPA - ₹50 LPA',
    atsKeywords: ['C++20', 'STL', 'Pointers & Smart Pointers', 'CUDA', 'Unreal Engine 5', 'Multi-threading'],
    quickSnippet: `std::vector<int> stream = {10, 20, 30};\nstd::for_each(stream.begin(), stream.end(), [](int val) { std::cout << val << "\\n"; });`
  },
  {
    id: 'c',
    name: 'C',
    category: 'Embedded & Operating Systems',
    tagline: 'The mother of modern computing. Bare-metal memory control, Linux kernel development, and IoT microcontrollers.',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
    accentBg: 'from-slate-500/10 to-zinc-500/10',
    borderColor: 'hover:border-slate-500',
    demandScore: 80,
    paradigms: ['Procedural', 'Imperative', 'Low-level'],
    topFrameworks: ['FreeRTOS', 'Linux Kernel', 'POSIX', 'CMSIS', 'ESP-IDF'],
    keyUseCases: ['Microcontroller Drivers', 'Operating Systems', 'Automotive ECUs', 'Firmware'],
    salaryTier: '₹8 LPA - ₹26 LPA',
    atsKeywords: ['Embedded C', 'FreeRTOS', 'Pointers & Registers', 'I2C/SPI/UART', 'ARM Cortex'],
    quickSnippet: `void setup_uart(uint32_t baud) {\n    UART0->BAUD = baud;\n    UART0->CTRL |= (1 << 0); // Enable\n}`
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Mobile & Multiplatform',
    tagline: 'Modern, concise, safe language officially recommended by Google for modern Android development.',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    accentBg: 'from-purple-500/10 to-indigo-500/10',
    borderColor: 'hover:border-purple-400',
    demandScore: 85,
    paradigms: ['Multi-paradigm', 'Functional', 'Object-Oriented'],
    topFrameworks: ['Jetpack Compose', 'Kotlin Multiplatform (KMP)', 'Ktor', 'Coroutines'],
    keyUseCases: ['Native Android Apps', 'Cross-platform Mobile', 'Modern Backend Microservices'],
    salaryTier: '₹10 LPA - ₹30 LPA',
    atsKeywords: ['Kotlin', 'Jetpack Compose', 'Coroutines & Flow', 'KMP', 'Android SDK'],
    quickSnippet: `@Composable\nfun OpportunityView(title: String) {\n    Text(text = title, style = MaterialTheme.typography.titleLarge)\n}`
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'Apple iOS & Ecosystem',
    tagline: 'Fast, secure, expressive language built by Apple for iOS, macOS, watchOS, and visionOS.',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    accentBg: 'from-rose-500/10 to-orange-500/10',
    borderColor: 'hover:border-rose-400',
    demandScore: 82,
    paradigms: ['Protocol-oriented', 'Functional', 'Object-Oriented'],
    topFrameworks: ['SwiftUI', 'CoreData', 'Combine', 'ARKit', 'CoreML', 'VisionOS SDK'],
    keyUseCases: ['iOS Apps', 'Apple Vision Pro Apps', 'Mac Software', 'Swift on Server'],
    salaryTier: '₹12 LPA - ₹36 LPA',
    atsKeywords: ['Swift 5.9', 'SwiftUI', 'CoreML', 'ARKit', 'Combine', 'Async/Await Swift'],
    quickSnippet: `struct ContentView: View {\n    var body: some View {\n        Text("UniMatch iOS").font(.headline)\n    }\n}`
  },
  {
    id: 'csharp',
    name: 'C# (.NET)',
    category: 'Enterprise & Game Dev',
    tagline: 'Microsoft flagship language powering enterprise cloud APIs, Azure, and Unity 3D spatial simulations.',
    badgeColor: 'bg-violet-50 text-violet-700 border-violet-200',
    accentBg: 'from-violet-500/10 to-purple-500/10',
    borderColor: 'hover:border-violet-400',
    demandScore: 84,
    paradigms: ['Object-Oriented', 'Functional', 'Component-oriented'],
    topFrameworks: ['.NET 8', 'ASP.NET Core', 'Entity Framework Core', 'Unity 3D', 'Blazor'],
    keyUseCases: ['Unity Game Dev', 'Enterprise SaaS', 'Azure Cloud Services', 'Desktop Software'],
    salaryTier: '₹10 LPA - ₹30 LPA',
    atsKeywords: ['C# 12', '.NET 8', 'ASP.NET Core', 'Unity Engine', 'Entity Framework', 'LINQ'],
    quickSnippet: `app.MapGet("/api/skills", async (SkillDb db) => await db.Skills.ToListAsync());`
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Cross-Platform UI',
    tagline: 'Client-optimized programming language for building high-fidelity Flutter apps on mobile, desktop, and web.',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    accentBg: 'from-sky-500/10 to-blue-500/10',
    borderColor: 'hover:border-sky-400',
    demandScore: 78,
    paradigms: ['Object-Oriented', 'Class-based', 'Sound null-safety'],
    topFrameworks: ['Flutter', 'Riverpod', 'Bloc', 'Dio', 'Firebase Flutter'],
    keyUseCases: ['Universal Mobile Apps', 'Desktop Utilities', 'Interactive UI Prototypes'],
    salaryTier: '₹8 LPA - ₹25 LPA',
    atsKeywords: ['Dart 3', 'Flutter Framework', 'Riverpod', 'State Management', 'Null Safety'],
    quickSnippet: `Widget build(BuildContext context) => Scaffold(body: Center(child: Text("UniMatch Flutter")));`
  },
  {
    id: 'solidity',
    name: 'Solidity',
    category: 'Web3 & Smart Contracts',
    tagline: 'Ethereum smart contract language powering decentralized finance (DeFi), NFTs, and blockchain protocols.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    accentBg: 'from-emerald-600/10 to-teal-600/10',
    borderColor: 'hover:border-emerald-500',
    demandScore: 80,
    paradigms: ['Contract-oriented', 'Static-typed', 'EVM-targeted'],
    topFrameworks: ['Hardhat', 'Foundry', 'OpenZeppelin', 'Ethers.js', 'Wagmi'],
    keyUseCases: ['DeFi Protocols', 'Decentralized Identity', 'Smart Contract Auditing', 'NFT Standards'],
    salaryTier: '₹16 LPA - ₹55 LPA',
    atsKeywords: ['Solidity 0.8.x', 'EVM Bytecode', 'OpenZeppelin', 'Hardhat', 'Foundry', 'Reentrancy Guard'],
    quickSnippet: `function transfer(address to, uint256 amount) public returns (bool) {\n    _balances[msg.sender] -= amount;\n    _balances[to] += amount;\n    return true;\n}`
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database & Data Storage',
    tagline: 'The universal declarative language for data retrieval, relational modeling, and enterprise analytics.',
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-300',
    accentBg: 'from-blue-600/10 to-indigo-600/10',
    borderColor: 'hover:border-blue-500',
    demandScore: 96,
    paradigms: ['Declarative', 'Relational', 'Set-based'],
    topFrameworks: ['PostgreSQL', 'MySQL', 'TimescaleDB', 'Snowflake', 'BigQuery'],
    keyUseCases: ['Complex Analytics', 'Data Warehousing', 'Query Optimization', 'Database Administration'],
    salaryTier: '₹8 LPA - ₹28 LPA',
    atsKeywords: ['PostgreSQL', 'Window Functions', 'Query Optimization', 'Database Indexing', 'CTEs'],
    quickSnippet: `SELECT student_id, AVG(match_score) as rank\nFROM applications GROUP BY student_id HAVING COUNT(*) > 3;`
  },
  {
    id: 'bash',
    name: 'Shell / Bash',
    category: 'DevOps & Automation',
    tagline: 'The foundational glue of Linux servers, continuous integration (CI/CD), and cloud automation.',
    badgeColor: 'bg-zinc-100 text-zinc-800 border-zinc-300',
    accentBg: 'from-zinc-500/10 to-slate-500/10',
    borderColor: 'hover:border-zinc-500',
    demandScore: 86,
    paradigms: ['Command-line', 'Scripting', 'Pipeline'],
    topFrameworks: ['POSIX Bash', 'Zsh', 'GitHub Actions', 'Docker Entrypoints', 'Cron'],
    keyUseCases: ['DevOps Automation', 'CI/CD Pipelines', 'Server Deployment', 'Data Parsing'],
    salaryTier: '₹10 LPA - ₹30 LPA',
    atsKeywords: ['Bash Scripting', 'POSIX', 'grep/sed/awk', 'CI/CD Pipelines', 'Linux Automation'],
    quickSnippet: `for service in $(cat services.txt); do\n    systemctl status "\$service" || systemctl restart "\$service"\ndone`
  },
  {
    id: 'scala',
    name: 'Scala',
    category: 'Big Data & Functional',
    tagline: 'High-throughput functional programming language powering Apache Spark, Databricks, and stream pipelines.',
    badgeColor: 'bg-red-50 text-red-700 border-red-200',
    accentBg: 'from-red-500/10 to-rose-500/10',
    borderColor: 'hover:border-red-400',
    demandScore: 75,
    paradigms: ['Functional', 'Object-Oriented', 'Static-typed'],
    topFrameworks: ['Apache Spark', 'Akka', 'ZIO', 'Cats Effect', 'Kafka Streams'],
    keyUseCases: ['Big Data Processing', 'Distributed Streams', 'High-concurrency Microservices'],
    salaryTier: '₹15 LPA - ₹42 LPA',
    atsKeywords: ['Scala 3', 'Apache Spark', 'ZIO', 'Functional Data Pipelines', 'Akka'],
    quickSnippet: `val summary = df.groupBy("category").agg(avg("match_score").as("mean_match"))`
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Web & SaaS',
    tagline: 'Modern PHP 8 powers 75%+ of the web with robust SaaS frameworks like Laravel and robust ecosystem tools.',
    badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    accentBg: 'from-indigo-500/10 to-blue-500/10',
    borderColor: 'hover:border-indigo-400',
    demandScore: 70,
    paradigms: ['Object-Oriented', 'Functional', 'Reflective'],
    topFrameworks: ['Laravel 11', 'Symfony', 'Livewire 3', 'Filament', 'WordPress Core'],
    keyUseCases: ['SaaS Platforms', 'E-commerce', 'Content Management', 'Rapid MVP Prototyping'],
    salaryTier: '₹6 LPA - ₹22 LPA',
    atsKeywords: ['PHP 8.3', 'Laravel 11', 'Livewire', 'MySQL', 'Composer', 'MVC Architecture'],
    quickSnippet: `public function match(Opportunity \$opp): JsonResponse {\n    return response()->json(['score' => \$opp->score]);\n}`
  },
  {
    id: 'ruby',
    name: 'Ruby',
    category: 'Web & Developer Happiness',
    tagline: 'Renowned for developer ergonomics, rapid feature delivery, and the prolific Ruby on Rails framework.',
    badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
    accentBg: 'from-rose-500/10 to-pink-500/10',
    borderColor: 'hover:border-rose-400',
    demandScore: 65,
    paradigms: ['Pure Object-Oriented', 'Metaprogramming', 'Functional'],
    topFrameworks: ['Ruby on Rails 7', 'Hotwire (Turbo/Stimulus)', 'Sidekiq', 'RSpec'],
    keyUseCases: ['Startup MVPs', 'SaaS Backends', 'Developer Productivity Tools'],
    salaryTier: '₹10 LPA - ₹30 LPA',
    atsKeywords: ['Ruby 3.3', 'Ruby on Rails 7', 'Hotwire Turbo', 'Sidekiq', 'RSpec'],
    quickSnippet: `def match_candidates\n  Opportunity.where(active: true).order(created_at: :desc)\nend`
  },
  {
    id: 'r',
    name: 'R',
    category: 'Biostatistics & Data Science',
    tagline: 'Specialized statistical modeling language used worldwide by biopharma, academia, and financial analysts.',
    badgeColor: 'bg-blue-50 text-blue-900 border-blue-200',
    accentBg: 'from-blue-500/10 to-cyan-500/10',
    borderColor: 'hover:border-blue-400',
    demandScore: 72,
    paradigms: ['Functional', 'Statistical', 'Array-based'],
    topFrameworks: ['Tidyverse', 'ggplot2', 'Shiny', 'Bioconductor', 'caret'],
    keyUseCases: ['Bioinformatics & Genomics', 'Clinical Trials', 'Interactive Shiny Portals'],
    salaryTier: '₹8 LPA - ₹24 LPA',
    atsKeywords: ['R-Lang', 'Tidyverse', 'ggplot2', 'Shiny Dashboards', 'Statistical Hypothesis'],
    quickSnippet: `ggplot(student_data, aes(x = skills_count, y = match_score)) + geom_smooth(method = "loess")`
  },
  {
    id: 'julia',
    name: 'Julia',
    category: 'Scientific AI & Physics',
    tagline: 'High-performance dynamic language solving the "two-language problem" in scientific computing and physical simulation.',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-300',
    accentBg: 'from-purple-500/10 to-violet-500/10',
    borderColor: 'hover:border-purple-400',
    demandScore: 66,
    paradigms: ['Multiple Dispatch', 'Metaprogramming', 'Scientific'],
    topFrameworks: ['DifferentialEquations.jl', 'Flux.jl', 'SciML', 'JuMP'],
    keyUseCases: ['Physics Simulations', 'Quantum Computing', 'Scientific Neural ODEs'],
    salaryTier: '₹14 LPA - ₹38 LPA',
    atsKeywords: ['JuliaLang', 'DifferentialEquations.jl', 'SciML', 'Multiple Dispatch', 'Flux.jl'],
    quickSnippet: `prob = ODEProblem(physics_eq, u0, tspan)\nsol = solve(prob, Tsit5(), reltol=1e-8)`
  },
  {
    id: 'elixir',
    name: 'Elixir',
    category: 'Real-Time & Distributed',
    tagline: 'Runs on the battle-tested Erlang BEAM VM. Powers millions of concurrent real-time connections with zero downtime.',
    badgeColor: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    accentBg: 'from-fuchsia-500/10 to-purple-500/10',
    borderColor: 'hover:border-fuchsia-400',
    demandScore: 68,
    paradigms: ['Functional', 'Actor model', 'Concurrent'],
    topFrameworks: ['Phoenix Framework', 'Phoenix LiveView', 'Ecto', 'OTP'],
    keyUseCases: ['Real-time Chat & WebSockets', 'Fault-tolerant Telecom', 'Financial Exchanges'],
    salaryTier: '₹12 LPA - ₹35 LPA',
    atsKeywords: ['Elixir', 'Phoenix LiveView', 'BEAM VM', 'OTP Actors', 'Concurrency'],
    quickSnippet: `def handle_info({:new_match, match}, socket) do\n  {:noreply, assign(socket, :matches, [match | socket.assigns.matches])}\nend`
  },
  {
    id: 'zig',
    name: 'Zig',
    category: 'Modern Systems & Compilers',
    tagline: 'A modern alternative to C with compile-time code execution, zero hidden control flow, and great cross-compilation.',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-300',
    accentBg: 'from-amber-500/10 to-yellow-500/10',
    borderColor: 'hover:border-amber-400',
    demandScore: 64,
    paradigms: ['Imperative', 'Manual memory management', 'Comptime metaprogramming'],
    topFrameworks: ['Zig Standard Library', 'Mach Engine', 'Zap', 'Zig Toolchain'],
    keyUseCases: ['Cross-compilation Tools', 'Game Engines', 'Embedded Firmware', 'High-Speed Parsers'],
    salaryTier: '₹14 LPA - ₹40 LPA',
    atsKeywords: ['Zig', 'Comptime', 'Manual Memory Allocator', 'C ABI', 'Cross-compilation'],
    quickSnippet: `const allocator = std.heap.page_allocator;\nvar list = std.ArrayList(u8).init(allocator);\ndefer list.deinit();`
  }
];

interface ProgrammingLanguagesHubProps {
  studentSkills: StudentSkill[];
  allOpportunities: Opportunity[];
  onAddSkill: (skillName: string, category: any, proficiency: SkillProficiency) => Promise<void>;
  onFilterByLanguage: (languageName: string) => void;
  onOpenDetailModal?: (opp: Opportunity) => void;
}

export const ProgrammingLanguagesHub: React.FC<ProgrammingLanguagesHubProps> = ({
  studentSkills,
  allOpportunities,
  onAddSkill,
  onFilterByLanguage,
  onOpenDetailModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<ProgrammingLanguageInfo>(PROGRAMMING_LANGUAGES[0]);
  const [addingSkillName, setAddingSkillName] = useState<string | null>(null);
  const [selectedProficiency, setSelectedProficiency] = useState<SkillProficiency>('Intermediate');
  const [addSuccessMessage, setAddSuccessMessage] = useState<string | null>(null);

  const studentSkillNames = (studentSkills || []).map(s => (s.skillName || '').toLowerCase());

  // Filter languages
  const filteredLanguages = PROGRAMMING_LANGUAGES.filter(lang => {
    if (selectedCategory !== 'All' && !lang.category.toLowerCase().includes(selectedCategory.toLowerCase())) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = lang.name.toLowerCase().includes(q);
      const matchFramework = lang.topFrameworks.some(f => f.toLowerCase().includes(q));
      const matchUse = lang.keyUseCases.some(u => u.toLowerCase().includes(q));
      if (!matchName && !matchFramework && !matchUse) return false;
    }
    return true;
  });

  // Calculate opportunities for selected language
  const matchingOpportunities = (allOpportunities || []).filter(opp => {
    const skills = (opp.requiredSkills || []).concat(opp.preferredSkills || []);
    const lName = selectedLanguage.name.toLowerCase();
    return skills.some(s => {
      const sLower = s.toLowerCase();
      return sLower.includes(lName) || lName.includes(sLower);
    });
  });

  const handleAddLanguageSkill = async (lang: ProgrammingLanguageInfo) => {
    try {
      setAddingSkillName(lang.name);
      await onAddSkill(lang.name, 'Programming', selectedProficiency);
      setAddSuccessMessage(`Added ${lang.name} (${selectedProficiency}) to your student profile! Match scores updated.`);
      setTimeout(() => setAddSuccessMessage(null), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setAddingSkillName(null);
    }
  };

  const isAlreadyAdded = studentSkillNames.includes(selectedLanguage.name.toLowerCase());

  return (
    <div id="programming-languages-hub" className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-indigo-950/50">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
              <Code className="w-4 h-4 text-indigo-400" />
              <span>Universal Programming Language Skills & Opportunities Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              All Programming Languages & Tech Stacks
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Explore industry demand, frameworks, real-time code patterns, ATS resume keywords, and all tailored opportunities across 20+ programming languages.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 shrink-0">
            <div className="text-center px-3 border-r border-white/10">
              <div className="text-xl sm:text-2xl font-black text-indigo-300">{PROGRAMMING_LANGUAGES.length}+</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Languages</div>
            </div>
            <div className="text-center px-3 border-r border-white/10">
              <div className="text-xl sm:text-2xl font-black text-emerald-400">{(allOpportunities || []).length}+</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Opportunities</div>
            </div>
            <div className="text-center px-3">
              <div className="text-xl sm:text-2xl font-black text-amber-300">{studentSkills.length}</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Your Skills</div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {addSuccessMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-xs animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{addSuccessMessage}</span>
          </div>
          <button
            onClick={() => setAddSuccessMessage(null)}
            className="text-emerald-700 hover:text-emerald-900 text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'AI / Data', 'Web', 'Systems', 'Mobile', 'Enterprise', 'Security'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search language, framework, use case..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-slate-50 focus:bg-white focus:outline-indigo-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Main Interactive Grid: Left Language Browser & Right Deep Dive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Interactive Language Cards list (5 cols) */}
        <div className="lg:col-span-5 space-y-3.5 max-h-[850px] overflow-y-auto pr-1">
          {filteredLanguages.map((lang) => {
            const isSelected = selectedLanguage.id === lang.id;
            const userHasSkill = studentSkillNames.includes(lang.name.toLowerCase());

            return (
              <div
                key={lang.id}
                id={`lang-card-${lang.id}`}
                onClick={() => setSelectedLanguage(lang)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm ${lang.badgeColor}`}>
                      {lang.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-sm text-slate-900">{lang.name}</h3>
                        {userHasSkill && (
                          <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-0.5">
                            <Check className="w-2.5 h-2.5" />
                            Added
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">{lang.category}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-xs font-extrabold text-indigo-600 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-indigo-500" />
                      {lang.demandScore}% Demand
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{lang.salaryTier}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                  {lang.tagline}
                </p>

                <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-1">
                    {lang.topFrameworks.slice(0, 3).map((f) => (
                      <span key={f} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        {f}
                      </span>
                    ))}
                  </div>

                  <span className={`text-[11px] font-bold flex items-center gap-1 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`}>
                    View Details
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Deep Dive Panel for Selected Language (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Selected Language Hero Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-xs ${selectedLanguage.badgeColor}`}>
                  {selectedLanguage.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{selectedLanguage.name}</h2>
                    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${selectedLanguage.badgeColor}`}>
                      {selectedLanguage.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Industry Benchmark • Salary Range: <strong>{selectedLanguage.salaryTier}</strong>
                  </p>
                </div>
              </div>

              {/* Action Buttons: Add Skill & Filter */}
              <div className="flex flex-wrap items-center gap-2">
                {!isAlreadyAdded ? (
                  <div className="flex items-center gap-1.5">
                    <select
                      value={selectedProficiency}
                      onChange={(e) => setSelectedProficiency(e.target.value as SkillProficiency)}
                      className="px-2.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 bg-slate-50"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>

                    <button
                      id={`add-skill-btn-${selectedLanguage.id}`}
                      onClick={() => handleAddLanguageSkill(selectedLanguage)}
                      disabled={addingSkillName === selectedLanguage.name}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{addingSkillName === selectedLanguage.name ? 'Adding...' : 'Add to My Profile'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>In Your Skill Profile</span>
                  </div>
                )}

                <button
                  id={`filter-opps-by-lang-${selectedLanguage.id}`}
                  onClick={() => onFilterByLanguage(selectedLanguage.name)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Filter Opps ({matchingOpportunities.length})</span>
                </button>
              </div>
            </div>

            {/* Overview & Key Highlights */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {selectedLanguage.tagline}
              </p>
            </div>

            {/* Frameworks & ATS Keywords Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                <div className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Key Frameworks & Libraries</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLanguage.topFrameworks.map((f) => (
                    <span key={f} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 text-[11px] font-semibold">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                <div className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>ATS Resume Keywords</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLanguage.atsKeywords.map((kw) => (
                    <span key={kw} className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Syntax Snippet */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-slate-500" />
                  <span>Idiomatic Production Pattern ({selectedLanguage.name})</span>
                </div>
                <span className="text-[11px] text-slate-400 font-normal">Syntax Showcase</span>
              </div>
              <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 shadow-inner">
                <code>{selectedLanguage.quickSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Active Opportunities Specifically for this Language */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {selectedLanguage.name} Opportunities ({matchingOpportunities.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Direct listings, hackathons, internships, and fellowships requiring or valuing {selectedLanguage.name}.
                </p>
              </div>

              <button
                onClick={() => onFilterByLanguage(selectedLanguage.name)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View All In Explorer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {matchingOpportunities.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center text-slate-500 text-xs">
                No active opportunities directly requiring {selectedLanguage.name} right now. Explore related programming languages!
              </div>
            ) : (
              <div className="space-y-3">
                {matchingOpportunities.slice(0, 4).map((opp) => (
                  <div
                    key={opp.id}
                    onClick={() => onOpenDetailModal && onOpenDetailModal(opp)}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {opp.opportunityType}
                        </span>
                        <span className="text-xs font-bold text-slate-500">{opp.organization}</span>
                        <span className="text-[11px] text-slate-400">• {opp.workMode}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">{opp.title}</h4>
                      <div className="flex flex-wrap items-center gap-1.5 mt-2">
                        {opp.requiredSkills.map((s) => (
                          <span
                            key={s}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                              s.toLowerCase() === selectedLanguage.name.toLowerCase()
                                ? 'bg-indigo-100 text-indigo-800 font-bold border border-indigo-300'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0">
                      {opp.stipendOrPrize && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                          {opp.stipendOrPrize}
                        </span>
                      )}
                      <span className="text-[11px] text-indigo-600 font-semibold mt-1 flex items-center gap-1">
                        View Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
