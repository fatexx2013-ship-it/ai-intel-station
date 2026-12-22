// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-22）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-22",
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
    "date": "2026-12-22",
    "title": "苹果首款“长眼睛”的 AirPods Pro 耳机渲染图曝光，将能“看见”世界",
    "desc": "IT之家 12 月 22 日消息，尽管深陷 iOS 26 泄密纠纷，不过 Front Page Tech 主播 Jon Prosser 并未停止爆料步伐，在最新一期渲染视频中，展示了苹果首款带摄像头的 AirPods P…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/045/478.htm"
  },
  {
    "date": "2026-12-22",
    "title": "Jolla 公布 smartPad 平板电脑：运行 Sailfish OS，可选电子墨水背屏",
    "desc": "IT之家 12 月 22 日消息，芬兰企业 Jolla 近日公布了数年来的首款平板电脑 smartPad。其搭载 Jolla 自家 Linux 发行版 Sailfish OS（可通过 AppSupport 运行 Andr…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/045/479.htm"
  },
  {
    "date": "2026-12-22",
    "title": "参数砍半能力反升！紫东太初开源4B具身新王，一脑多形真机稳了",
    "desc": "聚焦物理世界感知和本体控制",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518393.html"
  },
  {
    "date": "2026-12-22",
    "title": "砸钱买算力不如把AI当员工养！中欧国际工商学院方跃破解企业AI转型难题｜MEET2027",
    "desc": "“把AI当外挂换不来生产力”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518444.html"
  },
  {
    "date": "2026-12-22",
    "title": "Claude 5.6连发两弹！编程双超GPT-6.3 Astra，重夺基模王座",
    "desc": "圣诞额度最高翻倍",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518477.html"
  },
  {
    "date": "2026-12-22",
    "title": "魏牌混合固液超充电池上车，26.98万元起！自燃报废赔新车",
    "desc": "座舱和辅助驾驶，各配一套VLA",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518576.html"
  },
  {
    "date": "2026-12-22",
    "title": "元戎新一代Robotaxi启动示范运营，规模化量产优势加速拓展全球市场",
    "desc": "近日，元戎启行基于量产车辆打造的新一代自动驾驶出租车（Robotaxi）在深圳开启示范运营。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518584.html"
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
    "name": "Claude Sonnet 5.6",
    "date": "2026-12-22",
    "desc": "Claude Sonnet 5，上下文 1000k。",
    "url": "https://openrouter.ai/anthropic/claude-sonnet-5.6"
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
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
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
    "desc": "Gemini Helium是Google对Gemini Hydrogen的升级版，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-helium"
  },
  {
    "vendor": "Google",
    "name": "Gemini Helium (batch)",
    "date": "2026-12-19",
    "desc": "Gemini Helium是Google对Gemini Hydrogen的升级版，上下文 1049k。",
    "url": "https://openrouter.ai/google/gemini-helium:batch"
  },
  {
    "vendor": "Mistral",
    "name": "Mistral 5 Flash",
    "date": "2026-12-17",
    "desc": "Mistral 5 Flash（又名 NemoChonk）是 Mistral AI 推出的前沿多模态（文本和图像输入）模型，专为推理、编码和代理工作负载而打造，上下文 1049k。",
    "url": "https://openrouter.ai/mistralai/mistral-5-flash"
  }
];

export const trending = [
  {
    "repo": "sickn33/agentic-awesome-skills",
    "lang": "Python",
    "today": 753,
    "stars": 53493,
    "desc": "超过3,899项可重复使用的人工智能代理技能，适用于Claude Code、Codex、Cursor和Gemini CLI。AAS Core 新增了本地目录发现、代理自有选择和计划预览功能。CLI、MCP 和插件。"
  },
  {
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 1926,
    "stars": 9053,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 1839,
    "stars": 6857,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "openhackai/OpenHack",
    "lang": "TypeScript",
    "today": 1134,
    "stars": 4170,
    "desc": "排名第一的开源渗透测试工具"
  },
  {
    "repo": "debpalash/VoiceStudio",
    "lang": "Python",
    "today": 1640,
    "stars": 133263,
    "desc": "VoiceStudio 是一款开源的完全本地化 ElevenLabs 替代产品，支持 646 种语言的语音克隆、语音设计、视频配音、听写、转录和有声读物制作。"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 793,
    "stars": 12619,
    "desc": "开源、本地优先的 AI 记事本，适用于私人会议。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  },
  {
    "repo": "HKUDS/Vibe-Trading",
    "lang": "Python",
    "today": 311,
    "stars": 41780,
    "desc": "“Vibe-Trading：您的个人交易代理”"
  },
  {
    "repo": "NVIDIA/garak",
    "lang": "Python",
    "today": 678,
    "stars": 11962,
    "desc": "LLM 漏洞扫描器"
  },
  {
    "repo": "scenario-labs/skills",
    "lang": "Python",
    "today": 115,
    "stars": 5734,
    "desc": "从任何 AI 代理获取可投入生产的图像、视频、音频和 3D 内容：通过 Scenario MCP，具备选择合适模型、在支出前确定价格以及保持角色和品牌一致性的技能，外加熟练掌握 Blender、Maya、ZBrush、Unreal 和 Unity 的专家团队。"
  },
  {
    "repo": "affaan-m/ECC",
    "lang": "JavaScript",
    "today": 616,
    "stars": 326361,
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 235103,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160039,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188668,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139534,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110164,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71835,
    "lang": "Python",
    "desc": "🌟多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62018,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62113,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能体的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50918,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31465,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多代理工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 341882,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 354720,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 326361,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 210604,
    "lang": "Python",
    "desc": "客服代表技能的公开存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148821,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126090,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 86531,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 113052,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或一页式答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67647,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 83290,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的客服代表技能"
  }
];
