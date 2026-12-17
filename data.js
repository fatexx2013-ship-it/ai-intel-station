// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-17）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-17",
  "note": "所有条目均附真实出处；描述与外文内容已自动汉化。星标数据来自 GitHub API，模型数据来自 OpenRouter 公开接口，新闻来自中文科技媒体 RSS。"
};

export const boards = [
  {
    "id": "news",
    "name": "AI 新闻",
    "icon": "📰",
    "desc": "聊聊最近的 AI 行业新闻与热点"
  },
  {
    "id": "models",
    "name": "模型资讯",
    "icon": "🧠",
    "desc": "新模型、跑分、部署与体验讨论"
  },
  {
    "id": "trending",
    "name": "GitHub 热门",
    "icon": "📈",
    "desc": "开源项目分享与技术讨论"
  },
  {
    "id": "agent",
    "name": "Agent 框架",
    "icon": "🤖",
    "desc": "智能体框架、编码 CLI、路由与编排"
  },
  {
    "id": "skills",
    "name": "Skills 技能",
    "icon": "🧩",
    "desc": "技能包、插件与玩法交流"
  },
  {
    "id": "free",
    "name": "自由灌水",
    "icon": "💬",
    "desc": "闲聊、建议、求资源，随便聊"
  }
];

export const seedPosts = [
  {
    "id": 1001,
    "board": "news",
    "name": "小助手",
    "text": "📌 置顶：本版块讨论近期 AI 行业新闻，欢迎补充你的看法与信源。",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 43,
    "favorites": 19
  },
  {
    "id": 1002,
    "board": "models",
    "name": "小助手",
    "text": "📌 置顶：新模型发布、跑分、本地部署体验都欢迎在这里聊。",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 35,
    "favorites": 22
  },
  {
    "id": 1003,
    "board": "trending",
    "name": "小助手",
    "text": "📌 置顶：看到有意思的开源项目？来这儿分享和讨论。",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 28,
    "favorites": 15
  },
  {
    "id": 1004,
    "board": "agent",
    "name": "小助手",
    "text": "📌 置顶：Agent 框架、编码 CLI、跨模型路由的使用心得都欢迎交流。",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 51,
    "favorites": 30
  },
  {
    "id": 1005,
    "board": "skills",
    "name": "小助手",
    "text": "📌 置顶：好用的 Skills 技能包、插件与玩法，欢迎互相种草。",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 38,
    "favorites": 25
  },
  {
    "id": 1006,
    "board": "free",
    "name": "小助手",
    "text": "📌 置顶：自由灌水版块，闲聊、提建议、求资源都可以～",
    "ts": 1789236000000,
    "replyTo": null,
    "pinned": true,
    "likes": 20,
    "favorites": 8
  }
];

export const news = [
  {
    "date": "2026-12-17",
    "title": "Anthropic 联合 Arm 开发模型硬件标准，让 AI 智能体操控物理设备",
    "desc": "IT之家 12 月 17 日消息，Anthropic PBC 正与 Arm Holdings Plc 合作开发一项软件标准，该标准旨在让 Claude 等人工智能工具更好地与机器人、科研、制造及其他硬件协同工作，从而使其…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/217.htm"
  },
  {
    "date": "2026-12-17",
    "title": "AI 接管电脑遇“硬茬”：多名网友实测 OpenAI Skydive，微信 Mac 版会强制登出",
    "desc": "IT之家 12 月 17 日消息，根据微博多名网友反馈，在体验使用 OpenAI 的电脑交互功能 Skydive 过程中，发现和微信存在兼容性问题，会导致微信强制退出账号。Skydive 是 OpenAI 于 2026 …",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/221.htm"
  },
  {
    "date": "2026-12-17",
    "title": "OpenAI Skydive 刚发就被逆向：自己破解自己，30 分钟搓出“开源平替”",
    "desc": "Skydive：计算机操控被我解决了！一个新时代 —— 能实时听你说话、看你屏幕、替你操作电脑的 AI 智能体 —— 钢铁侠里贾维斯正在到来。社区：我将开源！就在昨儿，OpenAI 发布全新电脑操作 Agent Skyd…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/225.htm"
  },
  {
    "date": "2026-12-16",
    "title": "华为云携手任意门、元汐发布多场景交互AI硬件解决方案",
    "desc": "多场景交互AI硬件解决方案发布",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517527.html"
  },
  {
    "date": "2026-12-16",
    "title": "AI迈向持续在线，模思智能发布MOSS-Live 1.1",
    "desc": "模思智能MOSS正式发布旗下全双工实时交互系统 MOSS-Live 的全新迭代版本 MOSS-Live 1.1",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517531.html"
  },
  {
    "date": "2026-12-16",
    "title": "百曜科技亮出AI虚拟细胞“登月”计划：打造生命科学版EDA",
    "desc": "AI虚拟细胞有望成为“Bio-EDA”中的核心仿真和预测引擎之一。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517538.html"
  },
  {
    "date": "2026-12-16",
    "title": "花钱实测完谷歌Nano Banana 3拆图层：抱歉，这次还是国产更能打",
    "desc": "早4个月的RabbitVis：能拆122层，还省一半钱",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517585.html"
  },
  {
    "date": "2026-12-16",
    "title": "李连杰，已经在用Seedance 2.6了！",
    "desc": "用上了5年前的芯片",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517567.html"
  },
  {
    "date": "2026-12-11",
    "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 浙江台州的永宁塔桥是一个步行桥，跨过主干…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html"
  },
  {
    "date": "2026-12-04",
    "title": "科技爱好者周刊（第 422 期）：Anthropic 员工如何看待 AI",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都的蜀锦文化馆，用红砖模拟锦缎的纹理，…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-422.html"
  }
];

export const models = [
  {
    "vendor": "Google",
    "name": "Lyria 4",
    "date": "2026-12-16",
    "desc": "Full-length songs are priced at $0，上下文 1049k。",
    "url": "https://openrouter.ai/google/lyria-4"
  },
  {
    "vendor": "MagicPath",
    "name": "Juice 1",
    "date": "2026-12-16",
    "desc": "Juice 1 is a design model from MagicPath，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen3.8 Flash Next",
    "date": "2026-12-16",
    "desc": "Qwen3，上下文 262k。",
    "url": "https://openrouter.ai/qwen/qwen3.8-flash-next"
  },
  {
    "vendor": "ScaleDown",
    "name": "Toolcall Fast (free)",
    "date": "2026-12-16",
    "desc": "Toolcall-Fast is the same Constrained Decoding Model (CDM) as ScaleDown Toolcall, with input capped at 100k tokens so it responds with lower latency，上下文 100k。",
    "url": "https://openrouter.ai/scaledown/toolcall-fast:free"
  },
  {
    "vendor": "DeepSeek",
    "name": "DeepSeek V4.1 Flash 1214",
    "date": "2026-12-14",
    "desc": "DeepSeek V4，上下文 1049k。",
    "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214"
  },
  {
    "vendor": "DeepSeek",
    "name": "DeepSeek V4.1 Flash 1214 (batch)",
    "date": "2026-12-14",
    "desc": "DeepSeek V4，上下文 1049k。",
    "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214:batch"
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.3 Astra",
    "date": "2026-12-11",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.3-astra"
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.3 Astra (batch)",
    "date": "2026-12-11",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.3-astra:batch"
  },
  {
    "vendor": "Google",
    "name": "Nano Banana 3",
    "date": "2026-12-09",
    "desc": "Nano Banana 3 (Gemini Nano Banana 3) is Google's image generation and editing model, succeeding Nano Banana 2，上下文 131k。",
    "url": "https://openrouter.ai/google/gemini-nano-banana-3"
  },
  {
    "vendor": "Meta",
    "name": "Muse Ember 1.1",
    "date": "2026-12-08",
    "desc": "Muse Ember 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-ember-1.1"
  }
];

export const trending = [
  {
    "repo": "openai/plugins",
    "lang": "JavaScript",
    "today": 620,
    "stars": 10138,
    "desc": "OpenAI Plugins"
  },
  {
    "repo": "danieldaeschle/rusty-teams",
    "lang": "Rust",
    "today": 825,
    "stars": 2630,
    "desc": "A fast, native Microsoft Teams chat client."
  },
  {
    "repo": "heygen-com/hyperframes",
    "lang": "TypeScript",
    "today": 2118,
    "stars": 108635,
    "desc": "Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen."
  },
  {
    "repo": "shanraisshan/claude-code-best-practice",
    "lang": "HTML",
    "today": 753,
    "stars": 71353,
    "desc": "from vibe coding to agentic engineering - practice makes claude perfect"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1313,
    "stars": 349653,
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 2614,
    "stars": 18000,
    "desc": "Autonomous Hacking Agent for Red Team"
  },
  {
    "repo": "Zaneris/passenger",
    "lang": "C#",
    "today": 523,
    "stars": 1909,
    "desc": "An open-source IDE for C# and .NET, built with Avalonia, for Windows, macOS and Linux: a Roslyn-powered editor, its own debugger with Hot Reload, a CPU and memory profiler, XAML tooling for Avalonia and WPF, and an MCP server for coding agents."
  },
  {
    "repo": "horizon-rust/horizon",
    "lang": "Rust",
    "today": 1040,
    "stars": 14840,
    "desc": "Minecraft 26.3 rewritten in Rust."
  },
  {
    "repo": "jamwithai/production-agentic-rag-course",
    "lang": "Python",
    "today": 173,
    "stars": 10918,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "vllm-project/vllm-ascend",
    "lang": "Python",
    "today": 6,
    "stars": 3372,
    "desc": "Community maintained hardware plugin for vLLM on Huawei Ascend"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233589,
    "lang": "Rust",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159469,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188543,
    "lang": "Python",
    "desc": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access."
  },
  {
    "repo": "openai/codex",
    "stars": 138802,
    "lang": "Rust",
    "desc": "Coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110021,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71774,
    "lang": "Python",
    "desc": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62003,
    "lang": "Python",
    "desc": "A programming framework for agentic AI"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61959,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50799,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31309,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 339222,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 349660,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 323964,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 208754,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148282,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125319,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85099,
    "lang": "Python",
    "desc": "The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources."
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 111492,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66753,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 81501,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
