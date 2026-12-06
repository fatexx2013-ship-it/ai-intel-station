// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-06）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-06",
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
    "date": "2026-12-06",
    "title": "Anthropic 数学家借助 Claude 攻克黎曼猜想，百万美元奖金该给谁成难题",
    "desc": "IT之家 12 月 6 日消息，一名任职于 Anthropic 的数学家上个月利用 Claude，破解了数学界最知名的未解难题。不过为这道难题设立百万美元奖金的机构，目前还无法确定这笔奖金该发给谁，或者说该不该发给人工智…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/599.htm"
  },
  {
    "date": "2026-12-06",
    "title": "特朗普：台积电将在美国生产全球首颗 1.4 纳米芯片",
    "desc": "IT之家 12 月 6 日消息，台积电首席执行官魏哲家（C.C. Wei）开玩笑说，他每一次和美国总统唐纳德 · 特朗普（Donald Trump）会面，都要在美国投资计划里再加 1,000 亿美元（IT之家注：现汇率约…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/605.htm"
  },
  {
    "date": "2026-12-06",
    "title": "咪咕音乐公布自主研发中国特色音乐大模型“咕得国风音乐模型”：支持东方乐曲生成、精细化编辑",
    "desc": "IT之家 12 月 6 日消息，咪咕音乐宣布正式发布自主研发的“咕得国风音乐模型（MGC Music）”，号称是“首个立足中华传统音乐体系、具备强可控生成能力的中国特色音乐大模型”。咪咕音乐表示，多数主流模型以西方范式为…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/607.htm"
  },
  {
    "date": "2026-12-05",
    "title": "刚刚，奥数金牌正式进入15B模型时代！国产开源，手机就能跑",
    "desc": "MiniCPM5-15B-A2.5B，了解一下~",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515458.html"
  },
  {
    "date": "2026-12-05",
    "title": "刚刚，OpenAI宣称证伪四维光滑庞加莱猜想！",
    "desc": "两条技术路线，寻找四维空间的反例",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515507.html"
  },
  {
    "date": "2026-12-05",
    "title": "上世纪国产Agent论文火了！满篇当今AI热词，武汉理工出品",
    "desc": "1999年，Agent就得有记忆了",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515519.html"
  },
  {
    "date": "2026-12-05",
    "title": "Claude预训练loss曲线公开！烧掉的算力远低预期",
    "desc": "Anthropic公开历代Claude训练底牌",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515539.html"
  },
  {
    "date": "2026-12-05",
    "title": "DeepSeek爆改成循环Transformer！4张GPU就能循环8轮",
    "desc": "循环放进编码器，真的更有用吗？",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515552.html"
  },
  {
    "date": "2026-12-04",
    "title": "科技爱好者周刊（第 422 期）：Anthropic 员工如何看待 AI",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都的蜀锦文化馆，用红砖模拟锦缎的纹理，…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-422.html"
  },
  {
    "date": "2026-11-27",
    "title": "科技爱好者周刊（第 421 期）：AI 的疯狂造富",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 本周，小鹏公司展示它的人形机器人。（vi…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/11/weekly-issue-421.html"
  }
];

export const models = [
  {
    "vendor": "Tinsel Alpha",
    "name": "tinsel-alpha",
    "date": "2026-12-04",
    "desc": "Tinsel Alpha is a small model for high-volume coding and tool-use tasks，上下文 1049k。",
    "url": "https://openrouter.ai/stealth/tinsel-alpha"
  },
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
  }
];

export const trending = [
  {
    "repo": "Infisical/infisical",
    "lang": "TypeScript",
    "today": 499,
    "stars": 31995,
    "desc": "Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents."
  },
  {
    "repo": "jundot/omlx",
    "lang": "Python",
    "today": 81,
    "stars": 24499,
    "desc": "LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar"
  },
  {
    "repo": "unslothai/unsloth",
    "lang": "Python",
    "today": 181,
    "stars": 81244,
    "desc": "Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more."
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1125,
    "stars": 340540,
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "bitcoin/bitcoin",
    "lang": "C++",
    "today": 307,
    "stars": 91326,
    "desc": "Bitcoin Core integration/staging tree"
  },
  {
    "repo": "Niko1221/Strata",
    "lang": "C++",
    "today": 804,
    "stars": 52058,
    "desc": "Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware."
  },
  {
    "repo": "ggml-org/llama.cpp",
    "lang": "C++",
    "today": 173,
    "stars": 137658,
    "desc": "LLM inference in C/C++"
  },
  {
    "repo": "cursor/plugins",
    "lang": "TypeScript",
    "today": 274,
    "stars": 21911,
    "desc": "Cursor plugin specification and official plugins"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 964,
    "stars": 18266,
    "desc": "The Open Standard for Generative UI"
  },
  {
    "repo": "Alishahryar1/free-claude-code",
    "lang": "Python",
    "today": 397,
    "stars": 77332,
    "desc": "Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 231256,
    "lang": "TypeScript",
    "desc": "The open source coding agent."
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158242,
    "lang": "TypeScript",
    "desc": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188295,
    "lang": "Python",
    "desc": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access."
  },
  {
    "repo": "openai/codex",
    "stars": 137426,
    "lang": "Rust",
    "desc": "Lightweight coding agent that runs in your terminal"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109672,
    "lang": "TypeScript",
    "desc": "An open-source AI agent that brings the power of Gemini directly into your terminal."
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71575,
    "lang": "Python",
    "desc": "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61967,
    "lang": "Python",
    "desc": "A programming framework for agentic AI"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61552,
    "lang": "Python",
    "desc": "Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks."
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50567,
    "lang": "Python",
    "desc": "Your lightweight open-source personal agent."
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31061,
    "lang": "Python",
    "desc": "A lightweight, powerful framework for multi-agent workflows"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 333359,
    "lang": "Shell",
    "desc": "An agentic skills framework & software development methodology that works."
  },
  {
    "repo": "mattpocock/skills",
    "stars": 340543,
    "lang": "Shell",
    "desc": "Skills for Real Engineers. Straight from my .agents directory."
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 317172,
    "lang": "JavaScript",
    "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond."
  },
  {
    "repo": "anthropics/skills",
    "stars": 204797,
    "lang": "Python",
    "desc": "Public repository for Agent Skills"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 146998,
    "lang": "Python",
    "desc": "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 122893,
    "lang": "JavaScript",
    "desc": "Production-grade engineering skills for AI coding agents."
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 81086,
    "lang": "Python",
    "desc": "The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources."
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 103765,
    "lang": "JavaScript",
    "desc": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more."
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 64585,
    "lang": "JavaScript",
    "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering."
  },
  {
    "repo": "blader/humanizer",
    "stars": 77379,
    "lang": "Python",
    "desc": "Agent skill that removes signs of AI-generated writing from text"
  }
];
