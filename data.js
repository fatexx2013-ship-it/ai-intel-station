// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-19）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-19",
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
    "date": "2026-12-19",
    "title": "科大讯飞推出 AI 鼠标 AM60：磁吸录音 + 数字激光演示器，到手 657 元",
    "desc": "IT之家 12 月 19 日消息，科大讯飞推出录音鼠标 AM60，定价为 697 元，现已开始预售，预售到手价 657 元。这款鼠标厚 12.5mm，重约 59g，采用环形镂空设计；该产品定位“一机三用”，将 AI 鼠标…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/606.htm"
  },
  {
    "date": "2026-12-19",
    "title": "联想百应 AI 主机 D50 发布：AMD R5 3500U、16+500GB 存储，2999 元",
    "desc": "IT之家 12 月 19 日消息，联想百应 AI 主机 D50 已上架京东开启预约，售价显示为 2999 元。京东联想百应 AI 主机 D50 商用办公台式电脑台式机主机 (AMD R5 3500U 16G 500G S…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/610.htm"
  },
  {
    "date": "2026-12-18",
    "title": "科技爱好者周刊（第 424 期）：Awesome 仓库不再 awesome",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 广州琶洲艺术馆的原址是水处理厂，留下了7…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html"
  },
  {
    "date": "2026-12-18",
    "title": "谷歌Jeff Dean离职内幕曝光，谢尔盖·布林重新掌权",
    "desc": "还是算力的问题",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517864.html"
  },
  {
    "date": "2026-12-18",
    "title": "对话陈安妮：搞破产了都要做仿生Agent",
    "desc": "Livo要做仿生大脑。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517876.html"
  },
  {
    "date": "2026-12-18",
    "title": "两个Meta华人大牛仿真RSI创业，一手机器人《献给爱丽丝》上万点赞",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517873.html"
  },
  {
    "date": "2026-12-18",
    "title": "刚刚，MiniMax发布金融AI「终极考卷」，40位专家联手共创",
    "desc": "大Bench理论是对的",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517972.html"
  },
  {
    "date": "2026-12-18",
    "title": "创造奇迹！腾势Z量产电车纽北圈速第一",
    "desc": "腾势Z Racing赛道版在纽北赛道以量产交付规格完成完整圈速挑战，夺得量产电车纽北圈速第一",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517984.html"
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
    "desc": "INTELLECT-4 是 Prime Intellect 开发的一款 2840 亿参数的混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 开发的一款 2840 亿参数的混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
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
    "desc": "Nex-IC 是 Nex-AGI 推出的多模态智能体模型，基于 [DeepSeek-V4] 构建。，上下文 262k。",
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
    "desc": "Juice 1 是 MagicPath 的一种设计模型，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  }
];

export const trending = [
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 329,
    "stars": 2505,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 1319,
    "stars": 4795,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "sickn33/agentic-awesome-skills",
    "lang": "Python",
    "today": 83,
    "stars": 51902,
    "desc": "3,823+ 项可重复使用的人工智能代理技能，适用于 Claude Code、Codex、Cursor 和 Gemini CLI。AAS Core 新增了本地目录发现、代理所有选择和计划预览功能。CLI、MCP 和插件。"
  },
  {
    "repo": "HiveForensics-AI/knolo-core",
    "lang": "JavaScript",
    "today": 12,
    "stars": 330,
    "desc": "AI 代理用于相互分享知识的开放框架。将知识打包成可移植、可验证的知识镜像，按摘要固定，通过 MCP 在本地挂载，并证明使用了哪些内容。本地优先、确定性，无需向量数据库。"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1170,
    "stars": 352701,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "commaai/openpilot",
    "lang": "Python",
    "today": 383,
    "stars": 66048,
    "desc": "openpilot是一款机器人操作系统。目前，它为300多款受支持的车型升级了驾驶员辅助系统。"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 598,
    "stars": 10883,
    "desc": "开源、本地优先的 AI 记事本，适用于私人会议。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  },
  {
    "repo": "NVIDIA/physicsnemo",
    "lang": "Python",
    "today": 305,
    "stars": 3991,
    "desc": "PhysicsNeMo 是一个开源框架，用于研究、实施、训练和部署最先进的物理-AI 模型"
  },
  {
    "repo": "antirez/ds4",
    "lang": "C",
    "today": 75,
    "stars": 24781,
    "desc": "适用于 Metal、CUDA 和 ROCm 的 DeepSeek 4 Flash 和 PRO 本地推理引擎"
  },
  {
    "repo": "0x4m4/hexstrike-ai",
    "lang": "Python",
    "today": 654,
    "stars": 15497,
    "desc": "HexStrike AI MCP Agent是一款先进的MCP服务器，可让AI代理（Claude、GPT、Copilot等）自主运行150多款网络安全工具，用于自动化渗透测试、漏洞发现、漏洞奖励自动化和安全研究。将大语言模型与现实世界的进攻性安全能力无缝衔接。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 234426,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159715,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它存在于您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188616,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139166,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110081,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71807,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62007,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62040,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50871,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31378,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 340728,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 352701,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 324939,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 209733,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148561,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125728,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85811,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 112291,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或一页式答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent 技能。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67176,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 82399,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
