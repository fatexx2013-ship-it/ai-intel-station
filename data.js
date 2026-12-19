// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-20）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-20",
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
    "date": "2026-12-20",
    "title": "AI 管飞机差点帮倒忙：美空管员向国会实名举报联邦航空管理局 SMART 人工智能系统效能不佳，称与人工判断频繁矛盾",
    "desc": "IT之家 12 月 20 日消息，据外媒 NPR 报道，美国联邦航空管理局（FAA）一名空中交通管制员 Michael Rejent 近期通过举报人渠道，向美国国会公开批评航空管理局强推的 SMART 人工智能系统效能不…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/639.htm"
  },
  {
    "date": "2026-12-20",
    "title": "魅族 5G 新设备入网：万志强确认为魅族小方块，Powered by FlymeAIOS",
    "desc": "IT之家 12 月 20 日消息，魅族新设备近日完成入网，相关页面显示其支持 5G。前星纪魅族中国区 CMO 万志强回应称，新机为魅族小方块，5G Powered by FlymeAIOS，快量产了。参考IT之家此前报道…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/641.htm"
  },
  {
    "date": "2026-12-20",
    "title": "谷歌 DeepMind 研究员辞职：呼吁放缓 AI 研发，警告行业或酿成“AI 版切尔诺贝利事故”",
    "desc": "IT之家 12 月 20 日消息，在 AI 技术突飞猛进、展现出巨大潜力的同时，越来越多的人发出警告，称这些系统可能在不久的将来迅速脱离人类的控制。如今，谷歌旗下 AI 实验室 DeepMind 的一名核心成员也加入了呼…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/643.htm"
  },
  {
    "date": "2026-12-20",
    "title": "Anthropic 限制 Claude 协助研究 AI 大模型训练，联合创始人称旨在防止友商开发“安全措施缩水的竞品”",
    "desc": "IT之家 12 月 20 日消息，据外媒 The Information 报道，Anthropic 在当地时间周五进一步限制了旗下 AI 助手 Claude 帮助用户研究如何训练自有大语言模型（LLM）的能力，随即引发依…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/645.htm"
  },
  {
    "date": "2026-12-20",
    "title": "美国《新闻周刊》起诉 OpenAI 擅用其数万篇文章训练 ChatGPT，每篇最高索赔 15 万美元",
    "desc": "IT之家 12 月 20 日消息，据路透社报道，美国《新闻周刊》（Newsweek）当地时间周四在曼哈顿联邦法院对 OpenAI 提起拟议集体诉讼，指控该公司未经授权使用其新闻作品训练大语言模型。围绕 AI 模型训练使用…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/646.htm"
  },
  {
    "date": "2026-12-19",
    "title": "菲尔兹奖得主上车AI一天连发3篇论文！陶哲轩用35页解释AI五页证明",
    "desc": "未来数学论文的价值更多体现在叙事上",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517995.html"
  },
  {
    "date": "2026-12-19",
    "title": "AI正在推动生物工程走向可编程时代 &#124; 分子之心张德强@MEET2027",
    "desc": "从预测结构到设计功能，生命科学迎来关键跃迁",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517993.html"
  },
  {
    "date": "2026-12-19",
    "title": "A社CEO也嘉豪：本可血洗AI圈但我忍住了，少赚数十亿美元",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517999.html"
  },
  {
    "date": "2026-12-19",
    "title": "绷，GPT-6.3 Astra学会汽修了，听声就能修。。。",
    "desc": "没拍到的东西，也能被AI猜出来了！",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518009.html"
  },
  {
    "date": "2026-12-19",
    "title": "清华数学系退学转码做3A，他带着1个亿逐梦游戏圈",
    "desc": "想成为死前发财的游戏界梵高。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518011.html"
  }
];

export const models = [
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
  },
  {
    "vendor": "Google",
    "name": "Gemini Helium (batch)",
    "date": "2026-12-19",
    "desc": "Gemini Helium 是 Google 对 Gemini Hydrogen 的升级版，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-helium:batch"
  },
  {
    "vendor": "Mistral",
    "name": "Mistral 5 Flash",
    "date": "2026-12-17",
    "desc": "Mistral 5 Flash（又名 NemoChonk）是 Mistral AI 推出的前沿多模态（文本和图像输入）模型，专为推理、编码和代理工作负载而打造，上下文 1049k。",
    "url": "https://openrouter.ai/mistralai/mistral-5-flash"
  },
  {
    "vendor": "Mistral",
    "name": "Mistral 5 Nano",
    "date": "2026-12-17",
    "desc": "Mistral 5 Nano（又名 NemoChonk）是 Mistral AI 推出的前沿多模态（文本和图像输入）模型，专为推理、编码和低延迟的代理工作负载而打造，上下文 1049k。",
    "url": "https://openrouter.ai/mistralai/mistral-5-nano"
  },
  {
    "vendor": "Nex AGI",
    "name": "Nex-IC",
    "date": "2026-12-17",
    "desc": "Nex-IC 是 Nex-AGI 开发的多模态智能体模型，基于 [DeepSeek-V4，上下文 262k。",
    "url": "https://openrouter.ai/nex-agi/nex-ic"
  },
  {
    "vendor": "Google",
    "name": "Lyria 4",
    "date": "2026-12-16",
    "desc": "完整版歌曲价格为 $0，上下文 1049k。",
    "url": "https://openrouter.ai/google/lyria-4"
  },
  {
    "vendor": "MagicPath",
    "name": "Juice 1",
    "date": "2026-12-16",
    "desc": "Juice 1是MagicPath的一个设计模型，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  }
];

export const trending = [
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 329,
    "stars": 2915,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 1319,
    "stars": 5271,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "sickn33/agentic-awesome-skills",
    "lang": "Python",
    "today": 83,
    "stars": 52134,
    "desc": "3,823+ 项可重复使用的人工智能代理技能，适用于 Claude Code、Codex、Cursor 和 Gemini CLI。AAS Core 新增了本地目录发现、代理自有选择和计划预览功能。CLI、MCP 和插件。"
  },
  {
    "repo": "HiveForensics-AI/knolo-core",
    "lang": "JavaScript",
    "today": 12,
    "stars": 442,
    "desc": "AI 代理用于相互分享知识的开放框架。将知识打包成可移植、可验证的知识镜像，通过摘要进行固定，在本地通过 MCP 进行挂载，并证明使用了哪些内容。本地优先、确定性，无需向量数据库。"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1170,
    "stars": 353041,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "commaai/openpilot",
    "lang": "Python",
    "today": 383,
    "stars": 66193,
    "desc": "openpilot是一款机器人操作系统。目前，它为300多款受支持的车型升级了驾驶辅助系统。"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 598,
    "stars": 11076,
    "desc": "开源、本地优先的 AI 记事本，适用于私人会议。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  },
  {
    "repo": "NVIDIA/physicsnemo",
    "lang": "Python",
    "today": 305,
    "stars": 4114,
    "desc": "PhysicsNeMo 是一个开源框架，用于研究、实施、训练和部署最先进的物理-AI 模型"
  },
  {
    "repo": "antirez/ds4",
    "lang": "C",
    "today": 95,
    "stars": 24851,
    "desc": "适用于 Metal、CUDA 和 ROCm 的 DeepSeek 4 Flash 和 PRO 本地推理引擎"
  },
  {
    "repo": "0x4m4/hexstrike-ai",
    "lang": "Python",
    "today": 334,
    "stars": 15719,
    "desc": "HexStrike AI MCP Agent是一款先进的MCP服务器，可让AI代理（Claude、GPT、Copilot等）自主运行150多款网络安全工具，用于自动化渗透测试、漏洞发现、漏洞奖励自动化和安全研究。将大语言模型与现实世界的进攻性安全能力无缝衔接。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 234532,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159771,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来完成。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188623,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139202,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110100,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71810,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62009,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62055,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50875,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31383,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多代理工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 340889,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 353042,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 325142,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 209886,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148585,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125792,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85902,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上的来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 112417,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67262,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 82522,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
