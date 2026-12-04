// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-05）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-05",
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
    "date": "2026-12-05",
    "title": "黄仁勋证实其婚外情“女主”黄乐曾向英伟达求职，但最终未获录用",
    "desc": "IT之家 12 月 5 日消息，英伟达 CEO 黄仁勋当地时间 12 月 3 日出席美国参议院银行委员会听证会时，证实黄乐（Alice Huang）曾在两人婚外关系结束后向英伟达寻求工作机会。黄仁勋表示，黄乐提出与其团队…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/316.htm"
  },
  {
    "date": "2026-12-04",
    "title": "AI 陪伴机器人走向实体化：中国工厂竞逐“情感陪伴”新市场",
    "desc": "IT之家 12 月 4 日消息，据彭博社今日报道，人工智能正被引入机器人伴侣领域。越来越多用户不再只把这类产品视为满足亲密需求的对象，而是将其当作可以聊天、陪伴和分享情绪的角色。经过十多年对硅胶和塑料躯体的打磨，中国工厂…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/311.htm"
  },
  {
    "date": "2026-12-04",
    "title": "英伟达美股跌超 9%，公司预计将推迟提交季度财报 10-Q 文件",
    "desc": "IT之家 12 月 4 日消息，英伟达美股股价 12 月 4 日大幅下跌，截至IT之家发稿跌幅超过 9%。大部分财经媒体认为，此次市场抛售与英伟达公司可能推迟向美国证券交易委员会（SEC）提交季度财务报告 10-Q 文件…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/312.htm"
  },
  {
    "date": "2026-12-04",
    "title": "美股科技股现抛售潮，英伟达、AMD、博通、英特尔等芯片股集体跌超 8%",
    "desc": "IT之家 12 月 4 日消息，美股科技股及半导体板块今日遭遇明显抛售。在英伟达因可能推迟提交季度 10-Q 文件的消息承压而开盘下跌 9% 后，AMD、博通、英特尔等芯片股也同步走低，一度跌超 8% 以上，费城半导体指…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/313.htm"
  },
  {
    "date": "2026-12-04",
    "title": "科技爱好者周刊（第 422 期）：Anthropic 员工如何看待 AI",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都的蜀锦文化馆，用红砖模拟锦缎的纹理，…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-422.html"
  },
  {
    "date": "2026-12-04",
    "title": "开源中国D轮融资完成 穿越周期筑牢开发者底座",
    "desc": "近日，国内头部科技创新基础设施服务商开源中国完成D轮融资",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514932.html"
  },
  {
    "date": "2026-12-04",
    "title": "面壁智能周树峰：密度定律推动智能从云端走向端侧",
    "desc": "2026企业家博鳌论坛系列活动在海南博鳌举行",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514935.html"
  },
  {
    "date": "2026-12-04",
    "title": "SuperLink 2026&#124;千位一线投资人齐聚北京，链接创投生态新机遇",
    "desc": "12月2-3日，由清科控股（01945.HK）、投资界主办的SuperLink 2026在北京举行",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514970.html"
  },
  {
    "date": "2026-12-04",
    "title": "豆包工作AI同事来了！进通讯录、走审批，团队共用的领先形态长这样",
    "desc": "全组共用一个AI同事，超丝滑！",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/514978.html"
  },
  {
    "date": "2026-12-04",
    "title": "奥特曼马斯克握手言和！Grok Build重获全系GPT-6",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515018.html"
  }
];

export const models = [
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B is an open-weight multimodal model from Alibaba's Qwen team, built on the same architecture as Qwen4 Max，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  },
  {
    "vendor": "MiniMax",
    "name": "MiniMax M4",
    "date": "2026-12-03",
    "desc": "MiniMax M4 is a flagship open-weight multimodal reasoning model from MiniMax, with 66B active / 2，上下文 1000k。",
    "url": "https://openrouter.ai/minimax/minimax-m4"
  },
  {
    "vendor": "Recursive",
    "name": "Flint 1.1 (free)",
    "date": "2026-12-03",
    "desc": "Flint 1，上下文 262k。",
    "url": "https://openrouter.ai/recursive/flint-v1.1:free"
  },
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
    "desc": "Step 5 is StepFun’s latest flagship model for agentic work, built on a sparse Mixture-of-Experts (MoE) architecture with 27B active and 600B total parameters，上下文 1049k。",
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
  }
];

export const trending = [
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 743,
    "stars": 339292,
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "bitcoin/bitcoin",
    "lang": "C++",
    "today": 47,
    "stars": 90947,
    "desc": "Bitcoin Core integration/staging tree"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 222,
    "stars": 16959,
    "desc": "The Open Standard for Generative UI"
  },
  {
    "repo": "andrewyng/openworker",
    "lang": "Python",
    "today": 291,
    "stars": 20299,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "Universidade-Livre/ciencia-da-computacao",
    "lang": "—",
    "today": 58,
    "stars": 21256,
    "desc": "🎓 Um caminho para a educação autodidata em Ciência da Computação!"
  },
  {
    "repo": "ravindu644/Droidspaces-OSS",
    "lang": "Kotlin",
    "today": 134,
    "stars": 2989,
    "desc": "A lightweight, LXC-like container runtime for Android and Linux. Run full Linux distributions natively with zero performance penalty"
  },
  {
    "repo": "Infisical/infisical",
    "lang": "TypeScript",
    "today": 102,
    "stars": 31221,
    "desc": "Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents."
  },
  {
    "repo": "cursor/plugins",
    "lang": "TypeScript",
    "today": 279,
    "stars": 21589,
    "desc": "Cursor plugin specification and official plugins"
  },
  {
    "repo": "ChromeDevTools/chrome-devtools-mcp",
    "lang": "TypeScript",
    "today": 156,
    "stars": 60522,
    "desc": "Chrome DevTools for coding agents"
  },
  {
    "repo": "TauricResearch/TradingAgents",
    "lang": "TypeScript",
    "today": 212,
    "stars": 124924,
    "desc": "TradingAgents: Towards Agentic Finance Research"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 231028,
    "lang": "TypeScript",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158093,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188277,
    "lang": "Python",
    "desc": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access."
  },
  {
    "repo": "openai/codex",
    "stars": 137326,
    "lang": "Rust",
    "desc": "Lightweight coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109593,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71571,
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
    "stars": 61504,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50549,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31042,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 332714,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 339297,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 316426,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 204321,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 146866,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 122601,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 80596,
    "lang": "Python",
    "desc": "The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources."
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 103313,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 64313,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 76986,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
