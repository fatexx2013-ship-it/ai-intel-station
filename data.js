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
    "date": "2026-12-21",
    "title": "Meta 被指下载盗版书训练 AI 时为“安娜的档案”做种，上传约 82TiB 数据",
    "desc": "IT之家 12 月 21 日消息，据 TorrentFreak 报道，起诉 Meta 使用盗版书籍训练 Llama 人工智能模型的作者与出版商群体，已于上周在加利福尼亚州联邦法院提交简易判决动议。在关联案件中，原告方援引…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/045/410.htm"
  },
  {
    "date": "2026-12-21",
    "title": "甲骨文押注 AI 数据中心，消息称部分高层目标员工降至 10 万人以下",
    "desc": "IT之家 12 月 21 日消息，据美国《商业内幕》（Business Insider）12 月 21 日深度报道，在甲骨文从企业软件转向 AI 数据中心业务的过程中，部分高层目标将员工总数削减至 10 万人以下；联席 …",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/045/412.htm"
  },
  {
    "date": "2026-12-20",
    "title": "多模态大模型如何重塑科学研究？紫东太初给出AI4S新实践｜MEET2027",
    "desc": "科学大模型正在突破人类感知极限",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518027.html"
  },
  {
    "date": "2026-12-20",
    "title": "马斯克李飞飞齐刷屏！OpenAI早期捕手神文预警：2027年AI将10倍加速",
    "desc": "按AI使用深度，世界分化为99%的普通聊天用户、1%的AI原生加速者与0.0001%的前沿实验室内部人员",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518024.html"
  },
  {
    "date": "2026-12-20",
    "title": "乐！AI入侵服务器半路去玩游戏，GPT/Claude/Qwen都翻车",
    "desc": "俄罗斯方块专治顶级AI",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518072.html"
  },
  {
    "date": "2026-12-20",
    "title": "华为盘古重写三大核心算子！昇腾上最高加速3.5倍，全开源了！",
    "desc": "从算得更少转向硬件代价最小",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518186.html"
  },
  {
    "date": "2026-12-20",
    "title": "端侧AI“撞线前夜”已至 &#124; 面壁姚远@MEET2027",
    "desc": "模型与硬件的协同边界，正在被重新定义",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/518200.html"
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
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），基于 DeepSeek-V4-Flash-Base 进行后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），基于 DeepSeek-V4-Flash-Base 进行后训练，用于长时间运行的代理工作。，上下文 1049k。",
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
    "desc": "Mistral 5 Nano（又名 NemoChonk）是 Mistral AI 推出的前沿多模态（文本和图像输入）模型，专为推理、编码和低延迟代理工作负载而打造，上下文 1049k。",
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
    "desc": "完整版歌曲的定价为 $0，上下文 1049k。",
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
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 1919,
    "stars": 8475,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 1826,
    "stars": 6263,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "openhackai/OpenHack",
    "lang": "TypeScript",
    "today": 1189,
    "stars": 3839,
    "desc": "排名第一的开源渗透测试工具"
  },
  {
    "repo": "debpalash/VoiceStudio",
    "lang": "Python",
    "today": 1738,
    "stars": 132832,
    "desc": "VoiceStudio 是一款开源的完全本地化 ElevenLabs 替代产品，支持 646 种语言的语音克隆、语音设计、视频配音、听写、转录和有声读物创作。"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 791,
    "stars": 12374,
    "desc": "面向私人会议的开源、本地优先 AI 记事本。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  },
  {
    "repo": "HKUDS/Vibe-Trading",
    "lang": "Python",
    "today": 302,
    "stars": 41527,
    "desc": "“Vibe-Trading：您的个人交易代理”"
  },
  {
    "repo": "NVIDIA/garak",
    "lang": "Python",
    "today": 647,
    "stars": 11646,
    "desc": "LLM 漏洞扫描器"
  },
  {
    "repo": "scenario-labs/skills",
    "lang": "Python",
    "today": 102,
    "stars": 5542,
    "desc": "从任何 AI 代理获取可投入生产的图像、视频、音频和 3D 内容：通过 Scenario MCP 实现选择合适模型、在支出前了解价格以及保持角色和品牌一致性的技能，外加熟练掌握 Blender、Maya、ZBrush、Unreal 和 Unity 的专家团队。"
  },
  {
    "repo": "affaan-m/ECC",
    "lang": "JavaScript",
    "today": 630,
    "stars": 326172,
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究先行开发。"
  },
  {
    "repo": "1jehuang/jcode",
    "lang": "Rust",
    "today": 454,
    "stars": 23364,
    "desc": "高性能编码代理工具集，使用 Rust 编写，专为繁重的多代理开发工作流而打造"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 235026,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160008,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它存在于您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188667,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139507,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110160,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71830,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62013,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62102,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50916,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31460,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 341740,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 354507,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 326173,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究先行开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 210512,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148784,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126054,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 86425,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 112984,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67587,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 83205,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
