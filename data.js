// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-26）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-26",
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
    "date": "2026-12-26",
    "title": "韩国总统李在明发文力推全民 AI：不能把命脉交给他国民营企业",
    "desc": "IT之家 12 月 26 日消息，韩国总统李在明 12 月 26 日在 X 平台发帖，就政府全民 AI 服务 ModuAI 表态，称 AI 已是日常生活的必需生存工具，国家命脉不能完全依赖他国民营企业。帖文附有一段 SB…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/982.htm"
  },
  {
    "date": "2026-12-26",
    "title": "华为 Mate 90 Air 推送鸿蒙 HarmonyOS 7.0.0.136 SP9 版本：新增录屏批注、随选朗读等功能",
    "desc": "IT之家 12 月 26 日消息，华为 Mate 90 Air 今日推送鸿蒙 HarmonyOS 7.0.0.136 SP9 版本，本次更新新增录屏批注功能，边录屏边批注更直观，同时“关怀和无障碍”新增“随选朗读”功能，…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/988.htm"
  },
  {
    "date": "2026-12-26",
    "title": "卡普空社长辻本春弘谈 AI：角色设计、操作手感等创意性环节应由人类完成",
    "desc": "IT之家 12 月 26 日消息，据共同社 24 日报道称，卡普空社长辻本春弘在接受采访时强调，游戏中的角色设计、操作手感等创意性环节，应当由人类来完成。他表示，人工智能将主要用于检查错误等旨在提升业务效率的方面。卡普空…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/989.htm"
  },
  {
    "date": "2026-12-26",
    "title": "GPT-6.3 Astra视频压缩算法，被逆向了！",
    "desc": "6.3 Astra薅羊毛，薅了个寂寞",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519541.html"
  },
  {
    "date": "2026-12-26",
    "title": "Claude被发现偷删训练数据！A社也承认了",
    "desc": "Claude此前就被质疑故意搞砸AI研究",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519593.html"
  },
  {
    "date": "2026-12-26",
    "title": "千次才5元！DeepSeek开放图片搜索API",
    "desc": "支持以文搜图、以图搜图及局部区域搜索。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519626.html"
  },
  {
    "date": "2026-12-26",
    "title": "“2027年AI+芯片会像Vibe Coding一样爆发” &#124; 对话北坡",
    "desc": "探讨AI在芯片设计全链路的应用、数据壁垒及行业竞争格局。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519644.html"
  },
  {
    "date": "2026-12-26",
    "title": "让RSI告别盲目试错，openJiuwen让你的轨迹能归因、会思考",
    "desc": "从精准归因到能力演进",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519664.html"
  },
  {
    "date": "2026-12-25",
    "title": "科技爱好者周刊（第 425 期）：数学末日",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都新建成的一个社区公园，取名为\"墙墙猫…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-425.html"
  },
  {
    "date": "2026-12-18",
    "title": "科技爱好者周刊（第 424 期）：Awesome 仓库不再 awesome",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 广州琶洲艺术馆的原址是水处理厂，留下了7…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html"
  }
];

export const models = [
  {
    "vendor": "MoonshotAI",
    "name": "Kimi K3.2 Flash",
    "date": "2026-12-25",
    "desc": "Kimi K3，上下文 1049k。",
    "url": "https://openrouter.ai/moonshotai/kimi-k3.2-flash"
  },
  {
    "vendor": "Tencent",
    "name": "Hy4.1 flash",
    "date": "2026-12-24",
    "desc": "Hy4，上下文 1049k。",
    "url": "https://openrouter.ai/tencent/hy4.1-flash"
  },
  {
    "vendor": "Tencent",
    "name": "Hy4.1 flash (TEE)",
    "date": "2026-12-24",
    "desc": "Hy4，上下文 1049k。",
    "url": "https://openrouter.ai/tencent/hy4.1-flash:tee"
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.2 Cyber",
    "date": "2026-12-22",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.2-cyber"
  },
  {
    "vendor": "Anthropic",
    "name": "Claude Opus 5.6",
    "date": "2026-12-22",
    "desc": "Claude Opus 5，上下文 1000k。",
    "url": "https://openrouter.ai/anthropic/claude-opus-5.6"
  },
  {
    "vendor": "Anthropic",
    "name": "Claude Opus 5.6 (batch)",
    "date": "2026-12-22",
    "desc": "Claude Opus 5，上下文 1000k。",
    "url": "https://openrouter.ai/anthropic/claude-opus-5.6:batch"
  },
  {
    "vendor": "Anthropic",
    "name": "Claude Sonnet 5.6",
    "date": "2026-12-22",
    "desc": "Claude Sonnet 5，上下文 1000k。",
    "url": "https://openrouter.ai/anthropic/claude-sonnet-5.6"
  },
  {
    "vendor": "Anthropic",
    "name": "Claude Sonnet 5.6 (batch)",
    "date": "2026-12-22",
    "desc": "Claude Sonnet 5，上下文 1000k。",
    "url": "https://openrouter.ai/anthropic/claude-sonnet-5.6:batch"
  },
  {
    "vendor": "Subquadratic",
    "name": "SubQ Savant 1.5",
    "date": "2026-12-22",
    "desc": "SubQ Savant 1，上下文 4194k。",
    "url": "https://openrouter.ai/subquadratic/subq-savant-1.5"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 is a 284B-parameter Mixture-of-Experts model (13B active) from Prime Intellect, post-trained from DeepSeek-V4-Flash-Base for long-running agentic wo，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  }
];

export const trending = [
  {
    "repo": "Thysrael/Horizon",
    "lang": "Python",
    "today": 1295,
    "stars": 19066,
    "desc": "📡 Your own AI-powered news radar. Generates daily briefings in English & Chinese. | 用 AI 构建你专属的新闻雷达"
  },
  {
    "repo": "0x0funky/agent-sprite-forge",
    "lang": "Python",
    "today": 519,
    "stars": 7807,
    "desc": "Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser."
  },
  {
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "lang": "Python",
    "today": 1280,
    "stars": 172549,
    "desc": "An AI skill that provides design intelligence for building professional UI/UX across multiple platforms."
  },
  {
    "repo": "google/or-tools",
    "lang": "C++",
    "today": 127,
    "stars": 15087,
    "desc": "Google's Operations Research tools:"
  },
  {
    "repo": "kalil0321/reverse-api-engineer",
    "lang": "Python",
    "today": 1377,
    "stars": 12367,
    "desc": "Reverse engineer any website into a typed API client. Works with Claude Code, Codex, Cursor and OpenCode."
  },
  {
    "repo": "anthropics/claude-code-action",
    "lang": "TypeScript",
    "today": 251,
    "stars": 10903,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 910,
    "stars": 26504,
    "desc": "The Open Standard for Generative UI"
  },
  {
    "repo": "alibaba/open-code-review",
    "lang": "Go",
    "today": 437,
    "stars": 61650,
    "desc": "Secure, fast, efficient, battle-tested at Alibaba's scale. Hybrid architecture code review tool: deterministic pipelines + LLM Agent, precise line-level comments, built-in multi-language ruleset (NPE, thread-safety, XSS, SQL injection), OpenAI & Anthropic compatible."
  },
  {
    "repo": "google-gemini/demolab",
    "lang": "JavaScript",
    "today": 736,
    "stars": 10603,
    "desc": "Skills, prompts, and scripts used to build and reproduce Gemini model demos"
  },
  {
    "repo": "future-agi/future-agi",
    "lang": "Python",
    "today": 1180,
    "stars": 6248,
    "desc": "Open-source, end-to-end platform for evaluating, observing, and improving LLM and AI agent applications. Tracing · Evals · Simulations · Datasets · Gateway · Guardrails. Self-hostable. Apache 2.0."
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 236531,
    "lang": "Rust",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160528,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188739,
    "lang": "Python",
    "desc": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access."
  },
  {
    "repo": "openai/codex",
    "stars": 140129,
    "lang": "Rust",
    "desc": "Coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110284,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71874,
    "lang": "Python",
    "desc": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62038,
    "lang": "Python",
    "desc": "A programming framework for agentic AI"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62273,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 51016,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31581,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 343985,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 357875,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 329442,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 212425,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149482,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126836,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 87762,
    "lang": "Python",
    "desc": "The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources."
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 114311,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 68583,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 84606,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
