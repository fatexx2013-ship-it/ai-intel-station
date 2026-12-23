// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-24）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-24",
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
    "date": "2026-12-23",
    "title": "Kimi 取消老套餐周额度限制，同步为全体订阅用户重置一周额度",
    "desc": "IT之家 12 月 23 日消息，在 Kimi 首款 Flash 模型 K3.2 Flash 上线次日，月之暗面发布《关于套餐额度调整的说明》，宣布取消 Kimi 老订阅套餐的周额度限制，并对所有订阅用户统一重置一周额度…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/046/596.htm"
  },
  {
    "date": "2026-12-23",
    "title": "Anthropic Claude Opus 5.6 被曝大范围拒答科研问题，遭数学家集体吐槽",
    "desc": "IT之家 12 月 23 日消息，据科技媒体 The Verge 今天报道，Anthropic 本周发布 Claude Opus 5.6 和 Claude Sonnet 5.6 模型。但数学家们开始集体吐槽新模型安全防护…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/046/602.htm"
  },
  {
    "date": "2026-12-23",
    "title": "英伟达物理仿真引擎底层，塞进了一位中国「冠军」",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518985.html"
  },
  {
    "date": "2026-12-23",
    "title": "李开复被问到「大睡理论」：有些公司睡一觉确实没了",
    "desc": "李开复2027最新AI认知分享。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519021.html"
  },
  {
    "date": "2026-12-23",
    "title": "WAIC香港大会聚焦AI下一程，科研、算力与产业落地成焦点",
    "desc": "覆盖基因组、转录组、蛋白质组学等20余种细分方向。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519046.html"
  },
  {
    "date": "2026-12-23",
    "title": "物原科技发布 TensorAxiom，推动工业仿真迈入通用物理基础模型时代",
    "desc": "TensorAxiom 探索物理 AI 全新的 Scaling 方向，在 12 个领域的 30 项仿真任务中达到工业级精度",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519067.html"
  },
  {
    "date": "2026-12-23",
    "title": "面向物理AI规模化落地打造基础设施 百度百舸让具身模型更快跑起来",
    "desc": "从数据基座到统一训练，让具身模型更快跑起来",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519073.html"
  },
  {
    "date": "2026-12-18",
    "title": "科技爱好者周刊（第 424 期）：Awesome 仓库不再 awesome",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 广州琶洲艺术馆的原址是水处理厂，留下了7…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html"
  },
  {
    "date": "2026-12-11",
    "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 浙江台州的永宁塔桥是一个步行桥，跨过主干…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html"
  }
];

export const models = [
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
    "desc": "皮下注射专家 1，上下文 4194k。",
    "url": "https://openrouter.ai/subquadratic/subq-savant-1.5"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4:free"
  },
  {
    "vendor": "Meta",
    "name": "Muse Glimmer 1.5",
    "date": "2026-12-19",
    "desc": "缪斯微光 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-glimmer-1.5"
  },
  {
    "vendor": "Google",
    "name": "Gemini Helium",
    "date": "2026-12-19",
    "desc": "Gemini Helium 是 Google 对 Gemini Hydrogen 的升级版，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-helium"
  }
];

export const trending = [
  {
    "repo": "NVIDIA/NOCA",
    "lang": "Python",
    "today": 2976,
    "stars": 10553,
    "desc": "NVIDIA Open Computer Agent (NOCA)：一种计算机使用代理和 CLI，用于隔离目标机器上的桌面、浏览器和终端工作流。"
  },
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 1059,
    "stars": 8819,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "deepseek-ai/3FS",
    "lang": "C++",
    "today": 494,
    "stars": 12443,
    "desc": "一款高性能分布式文件系统，旨在应对人工智能训练和推理工作负载的挑战。"
  },
  {
    "repo": "google/skills",
    "lang": "Python",
    "today": 430,
    "stars": 27044,
    "desc": "适用于 Google 产品和技术的客服代表技能"
  },
  {
    "repo": "sickn33/agentic-awesome-skills",
    "lang": "Python",
    "today": 539,
    "stars": 54617,
    "desc": "3,913+ 项可重复使用的人工智能代理技能，适用于 Claude Code、Codex、Cursor 和 Gemini CLI。AAS Core 新增了本地目录发现、代理自有选择和计划预览功能。CLI、MCP 和插件。"
  },
  {
    "repo": "HKUDS/Vibe-Trading",
    "lang": "Python",
    "today": 744,
    "stars": 42954,
    "desc": "“Vibe-Trading：您的个人交易代理”"
  },
  {
    "repo": "NVIDIA/garak",
    "lang": "Python",
    "today": 508,
    "stars": 12823,
    "desc": "LLM 漏洞扫描器"
  },
  {
    "repo": "google-research/harness2",
    "lang": "Python",
    "today": 839,
    "stars": 32896,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "alibaba/open-code-review",
    "lang": "Go",
    "today": 419,
    "stars": 60257,
    "desc": "安全、快速、高效，在阿里巴巴的规模下经过实战检验。混合架构代码审查工具：确定性管道 + LLM 代理、精确的行级注释、内置多语言规则集（NPE、线程安全、XSS、SQL 注入），兼容 OpenAI 和 Anthropic。"
  },
  {
    "repo": "openhackai/OpenHack",
    "lang": "TypeScript",
    "today": 821,
    "stars": 5543,
    "desc": "排名第一的开源渗透测试工具"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 235541,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160220,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188688,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139783,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110206,
    "lang": "TypeScript",
    "desc": "一款开源 AI 代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71853,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62041,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62170,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50944,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31513,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 342765,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 356006,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 327301,
    "lang": "JavaScript",
    "desc": "Agent Harness 性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 211202,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149124,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126423,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 87012,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 113629,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67986,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 83823,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
