// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-11-29）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-11-29",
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
    "date": "2026-11-28",
    "title": "最新：黎曼猜想证明通过独立验证！",
    "desc": "六种检查全通过",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/11/513484.html"
  },
  {
    "date": "2026-11-28",
    "title": "xAI联创张国栋戴自航创业，90天搓出互联网时光机",
    "desc": "这还只是热身",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/11/513507.html"
  },
  {
    "date": "2026-11-28",
    "title": "刚刚，8192张昇腾训出285B大模型！权重开源，32页训练手册全公开",
    "desc": "国产芯片训千亿大模型，终于有人把施工图纸摊开了",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/11/513535.html"
  },
  {
    "date": "2026-11-28",
    "title": "谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则",
    "desc": "这两天转投Gemini的有福了！",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/11/513555.html"
  },
  {
    "date": "2026-11-28",
    "title": "200亿美元…史上最贵AI自媒体",
    "desc": "这可能是有史以来，ROI（投资回报率）最高的个人博客。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/11/513577.html"
  },
  {
    "date": "2026-11-27",
    "title": "科技爱好者周刊（第 421 期）：AI 的疯狂造富",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 本周，小鹏公司展示它的人形机器人。（vi…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/11/weekly-issue-421.html"
  },
  {
    "date": "2026-11-20",
    "title": "科技爱好者周刊（第 420 期）：最分心的一年",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 新建成的上海道教学院，由清华大学建筑设计…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/11/weekly-issue-420.html"
  }
];

export const models = [
  {
    "vendor": "inclusionAI",
    "name": "LingSante 3.1 Air VL",
    "date": "2026-11-26",
    "desc": "LingSante 3，上下文 131k。",
    "url": "https://openrouter.ai/inclusionai/lingsante-3.1-air-vl"
  },
  {
    "vendor": "Upstage",
    "name": "Solar Mini 4.5 (Preview)",
    "date": "2026-11-25",
    "desc": "Solar Mini 4，上下文 524k。",
    "url": "https://openrouter.ai/upstage/solar-mini-4-5"
  },
  {
    "vendor": "Upstage",
    "name": "Solar Pro 4 Contributor",
    "date": "2026-11-25",
    "desc": "Solar Pro 4 Contributor is the same Solar Pro 4 model from Upstage, offered at a lower rate in exchange for allowing Upstage to use interaction data to improve ，上下文 524k。",
    "url": "https://openrouter.ai/upstage/solar-pro-4-contributor"
  },
  {
    "vendor": "Xiaomi",
    "name": "MiMo-V2.6-Flash-MOPD",
    "date": "2026-11-24",
    "desc": "MiMo-V2，上下文 1049k。",
    "url": "https://openrouter.ai/xiaomi/mimo-v2.6-flash-mopd"
  },
  {
    "vendor": "Thinking Machines",
    "name": "Inkling 2 Mini",
    "date": "2026-11-21",
    "desc": "Inkling 2 Mini is an open-weight multimodal looped transformer from Thinking Machines Lab, with 3，上下文 1049k。",
    "url": "https://openrouter.ai/thinkingmachines/inkling-2-mini"
  },
  {
    "vendor": "RadixArk",
    "name": "DaisyRose 27B",
    "date": "2026-11-21",
    "desc": "DaisyRose 27B is an open-weight multimodal reasoning model from RadixArk, trained from [Qwen3，上下文 262k。",
    "url": "https://openrouter.ai/radixark/daisyrose-27b"
  },
  {
    "vendor": "Mistral",
    "name": "Pixtral Large 2502",
    "date": "2026-11-20",
    "desc": "Pixtral Large 2502 is the February 2025 version of Mistral AI's large multimodal model, following [Pixtral Large 2411](https://openrouter，上下文 128k。",
    "url": "https://openrouter.ai/mistralai/pixtral-large-2502"
  },
  {
    "vendor": "Google",
    "name": "Gemini 4 Neon",
    "date": "2026-11-18",
    "desc": "Gemini 4 Neon is a fast, mid-priced model in the Gemini 4 family from Google, built for coding and agentic work，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-4-neon"
  },
  {
    "vendor": "Google",
    "name": "Gemini 4 Neon (batch)",
    "date": "2026-11-18",
    "desc": "Gemini 4 Neon is a fast, mid-priced model in the Gemini 4 family from Google, built for coding and agentic work，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-4-neon:batch"
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.2 Astra Pro",
    "date": "2026-11-18",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.2-astra-pro"
  }
];

export const trending = [
  {
    "repo": "elementalsouls/Claude-BugHunter",
    "lang": "Python",
    "today": 1367,
    "stars": 27381,
    "desc": "A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices."
  },
  {
    "repo": "obra/superpowers",
    "lang": "Shell",
    "today": 819,
    "stars": 329182,
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "HKUDS/CLI-Anything",
    "lang": "Python",
    "today": 561,
    "stars": 67584,
    "desc": "\"CLI-Anything: Making ALL Software Agent-Native\" -- CLI-Hub: https://clianything.cc/"
  },
  {
    "repo": "jingyaogong/minimind",
    "lang": "Python",
    "today": 395,
    "stars": 72590,
    "desc": "🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours."
  },
  {
    "repo": "cursor/plugins",
    "lang": "TypeScript",
    "today": 215,
    "stars": 20207,
    "desc": "Cursor plugin specification and official plugins"
  },
  {
    "repo": "firecrawl/firecrawl",
    "lang": "TypeScript",
    "today": 717,
    "stars": 212350,
    "desc": "Knowledge infrastructure to make your agents smarter. Search, scrape and access 550+ data providers through one API."
  },
  {
    "repo": "nginx/nginx",
    "lang": "C",
    "today": 135,
    "stars": 33771,
    "desc": "The official NGINX Open Source repository."
  },
  {
    "repo": "openvinotoolkit/openvino",
    "lang": "C++",
    "today": 113,
    "stars": 13044,
    "desc": "OpenVINO™ is an open source toolkit for optimizing and deploying AI inference"
  },
  {
    "repo": "cathrynlavery/diagram-design",
    "lang": "HTML",
    "today": 495,
    "stars": 74958,
    "desc": "Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 52 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "lang": "Python",
    "today": 513,
    "stars": 76886,
    "desc": "AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 229825,
    "lang": "TypeScript",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 157425,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188217,
    "lang": "Python",
    "desc": "AutoGPT is the vision of accessible AI for everyone, to use and to build on. Our mission is to provide the tools, so that you can focus on what matters."
  },
  {
    "repo": "openai/codex",
    "stars": 136709,
    "lang": "Rust",
    "desc": "Lightweight coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109322,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71514,
    "lang": "Python",
    "desc": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61963,
    "lang": "Python",
    "desc": "A programming framework for agentic AI"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61343,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50423,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 30919,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 329186,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 334832,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 312523,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 201970,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 146066,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 121022,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 76887,
    "lang": "Python",
    "desc": "AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 101245,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 63194,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 74671,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
