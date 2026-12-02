// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-02）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-02",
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
    "date": "2026-12-02",
    "title": "微软宣布 Copilot AI 可单独购买，不再必须订阅 Microsoft 365",
    "desc": "IT之家 12 月 2 日消息，微软最新发布博文，为了降低企业使用 AI 办公助手的门槛，让其能够按实际需求选择产品，宣布自昨日（12 月 1 日）开始，企业用户可单独订阅购买 Copilot，无需再同时购买 Micro…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/035/632.htm"
  },
  {
    "date": "2026-12-02",
    "title": "加拿大总理卡尼确认：黑客利用 AI 工具窃取了部分政府数据",
    "desc": "IT之家 12 月 2 日消息，据路透社报道，当地时间 12 月 1 日，加拿大总理马克 · 卡尼透露，黑客利用 AI 工具入侵加拿大政府网络，部分政府数据遭到泄露。他预计，随着 AI 技术发展，针对加拿大国家安全的网络…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/035/633.htm"
  },
  {
    "date": "2026-12-02",
    "title": "英伟达 CEO 黄仁勋经受近 12 小时美国闭门听证，在安保人员护送下沉默离场",
    "desc": "IT之家 12 月 2 日消息，综合美联社、华盛顿邮报今日报道，英伟达 CEO 黄仁勋当地时间周二在美国国会山接受了长达近 12 小时的闭门听证，在安保人员护送下沉默离场。美国众议院外交事务委员会主席 Brian Mas…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/035/634.htm"
  },
  {
    "date": "2026-12-02",
    "title": "黄仁勋缺席GTC，英伟达照样放开源大招：旗舰开源模型更新，主攻Coding和Agent",
    "desc": "明年要把72颗Rubin送进太空",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514331.html"
  },
  {
    "date": "2026-12-02",
    "title": "蔚来盈利不再是新闻，但这季度投资长鑫多赚了8.4亿",
    "desc": "李斌：蔚来在国内还有翻倍空间",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514369.html"
  },
  {
    "date": "2026-12-02",
    "title": "倒计时7天！一年一度的AI年度大戏，不要错过！",
    "desc": "12月9日，锁定MEET2027智能未来大会",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514391.html"
  },
  {
    "date": "2026-12-01",
    "title": "让怪兽在游戏中跳“闪身步”，总共分几步？",
    "desc": "技术红利正在向建模之外的制作链条扩散。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514272.html"
  },
  {
    "date": "2026-12-01",
    "title": "万台无人车集体变身老司机！九识世界模型+VLA上车，专治马路“鬼探头”",
    "desc": "“造车不是主要瓶颈了”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514312.html"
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
    "vendor": "Z.ai",
    "name": "GLM 5.4",
    "date": "2026-12-02",
    "desc": "GLM-5，上下文 1049k。",
    "url": "https://openrouter.ai/z-ai/glm-5.4"
  },
  {
    "vendor": "Amazon Ergo",
    "name": "ergo-1.0",
    "date": "2026-12-02",
    "desc": "Amazon Ergo is an open-weight agentic reasoning model built for enterprise agent and software development work，上下文 1049k。",
    "url": "https://openrouter.ai/amazon/ergo-1.0"
  },
  {
    "vendor": "ScaleDown",
    "name": "Toolcall (free)",
    "date": "2026-12-01",
    "desc": "Toolcall is a Constrained Decoding Model (CDM) from ScaleDown，上下文 1000k。",
    "url": "https://openrouter.ai/scaledown/toolcall:free"
  },
  {
    "vendor": "StepFun",
    "name": "Step 5",
    "date": "2026-11-30",
    "desc": "Step 5 is StepFun’s latest flagship model for agentic work, built on a sparse Mixture-of-Experts (MoE) architecture with 27B active and 600B total parameters，上下文 1000k。",
    "url": "https://openrouter.ai/stepfun/step-5"
  },
  {
    "vendor": "inclusionAI",
    "name": "LingSante 3.1 Air VL",
    "date": "2026-11-26",
    "desc": "LingSante 3，上下文 131k。",
    "url": "https://openrouter.ai/inclusionai/lingsante-3.1-air-vl"
  },
  {
    "vendor": "inclusionAI",
    "name": "Ling 3.2 Air",
    "date": "2026-11-25",
    "desc": "Ling-3，上下文 262k。",
    "url": "https://openrouter.ai/inclusionai/ling-3.2-air"
  },
  {
    "vendor": "Upstage",
    "name": "Solar Mini 4.5",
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
  }
];

export const trending = [
  {
    "repo": "elementalsouls/Claude-BugHunter",
    "lang": "Python",
    "today": 1587,
    "stars": 32066,
    "desc": "A Claude Code skill bundle for bug hunting and external red-team work - 85 skills, 16 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices."
  },
  {
    "repo": "obra/superpowers",
    "lang": "Shell",
    "today": 1022,
    "stars": 330769,
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "HKUDS/CLI-Anything",
    "lang": "Python",
    "today": 618,
    "stars": 69570,
    "desc": "\"CLI-Anything: Making ALL Software Agent-Native\" -- CLI-Hub: https://clianything.cc/"
  },
  {
    "repo": "jingyaogong/minimind",
    "lang": "Python",
    "today": 699,
    "stars": 74429,
    "desc": "🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours."
  },
  {
    "repo": "cursor/plugins",
    "lang": "TypeScript",
    "today": 228,
    "stars": 20911,
    "desc": "Cursor plugin specification and official plugins"
  },
  {
    "repo": "firecrawl/firecrawl",
    "lang": "TypeScript",
    "today": 814,
    "stars": 214728,
    "desc": "Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else."
  },
  {
    "repo": "nginx/nginx",
    "lang": "C",
    "today": 145,
    "stars": 34183,
    "desc": "The official NGINX Open Source repository."
  },
  {
    "repo": "openvinotoolkit/openvino",
    "lang": "C++",
    "today": 164,
    "stars": 13506,
    "desc": "OpenVINO™ is an open source toolkit for optimizing and deploying AI inference"
  },
  {
    "repo": "cathrynlavery/diagram-design",
    "lang": "HTML",
    "today": 897,
    "stars": 77324,
    "desc": "Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 54 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "lang": "Python",
    "today": 757,
    "stars": 79098,
    "desc": "AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 230523,
    "lang": "TypeScript",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 157819,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188251,
    "lang": "Python",
    "desc": "AutoGPT is the vision of accessible AI for everyone, to use and to build on. Our mission is to provide the tools, so that you can focus on what matters."
  },
  {
    "repo": "openai/codex",
    "stars": 137042,
    "lang": "Rust",
    "desc": "Lightweight coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109507,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71550,
    "lang": "Python",
    "desc": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61964,
    "lang": "Python",
    "desc": "A programming framework for agentic AI"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61421,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50491,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 30978,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 330773,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 337330,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 314725,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 203362,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 146532,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 121917,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 79103,
    "lang": "Python",
    "desc": "AI agent skill that researches any topic across Reddit, X, YouTube, HN, Polymarket, and the web - then synthesizes a grounded summary"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 102243,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 63859,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 75998,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
