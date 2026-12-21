// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-21）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-21",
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
    "title": "微软 CEO 纳德拉：前沿 AI 模型应优先供给网络安全防御人员使用，且按成本价提供",
    "desc": "IT之家 12 月 21 日消息，微软首席执行官萨提亚 · 纳德拉（Satya Nadella）呼吁，让网络安全防御人员优先使用最先进的人工智能技术，并降低使用成本。他警告称，AI 发现软件漏洞的速度已经超过了企业修复漏…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/851.htm"
  },
  {
    "date": "2026-12-21",
    "title": "IT早报 1221：特朗普说芯片不卖中国很荒唐；华为智选车总监辟谣尚界退出鸿蒙智行；充电宝新规过渡期合规仍可携带；比亚迪杨冬生预判 2028 年 L3 能上路...",
    "desc": "“IT早报”时间，大家好，现在是 2026 年 12 月 21 日星期一，今天的重要科技资讯有：1. 特朗普说芯片不卖中国很荒唐据央视新闻报道，当地时间 18 日，美国总统特朗普在被问及美国先进半导体出口管制问题时，多次…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/854.htm"
  },
  {
    "date": "2026-12-21",
    "title": "独立开发者将 DLSS 5 搬进浏览器，获英伟达 DLSS 研发人员认可",
    "desc": "IT之家 12 月 21 日消息，据 Videocardz 报道，独立游戏开发者帕维尔（Pavel）近日展示了如何在一款名为 MegaBrowser 的自研浏览器中直接运行英伟达 DLSS 5 神经渲染技术。由于这项技术…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/856.htm"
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
    "desc": "Mistral 5 Flash（又名NemoChonk）是Mistral AI推出的一款前沿多模态（文本和图像输入）模型，专为推理、编码和代理工作负载而打造。，上下文 1049k。",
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
    "desc": "Nex-IC 是 Nex-AGI 推出的多模态智能体模型，基于 [DeepSeek-V4，上下文 262k。",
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
    "desc": "Juice 1是MagicPath的一款设计模型，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  }
];

export const trending = [
  {
    "repo": "google/GNM",
    "lang": "Python",
    "today": 1240,
    "stars": 4197,
    "desc": "一个由参数化人体模型和感知栈组成的开放生态系统，从 GNM Head 开始。"
  },
  {
    "repo": "HiveForensics-AI/knolo-core",
    "lang": "JavaScript",
    "today": 327,
    "stars": 798,
    "desc": "AI 代理用于相互分享知识的开放框架。将知识打包成可移植、可验证的知识镜像，按摘要固定，通过 MCP 在本地挂载，并证明使用了哪些内容。本地优先、确定性，无需向量数据库。"
  },
  {
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 1369,
    "stars": 6848,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "ag-ui-protocol/ag-ui",
    "lang": "TypeScript",
    "today": 57,
    "stars": 23337,
    "desc": "AG-UI：代理-用户交互协议。将代理引入前端应用程序。"
  },
  {
    "repo": "1jehuang/jcode",
    "lang": "Rust",
    "today": 180,
    "stars": 23046,
    "desc": "高性能编码代理工具，用 Rust 编写，专为繁重的多代理开发工作流打造"
  },
  {
    "repo": "antirez/ds4",
    "lang": "C",
    "today": 202,
    "stars": 25044,
    "desc": "适用于 Metal、CUDA 和 ROCm 的 DeepSeek 4 Flash 和 PRO 本地推理引擎"
  },
  {
    "repo": "sickn33/agentic-awesome-skills",
    "lang": "Python",
    "today": 613,
    "stars": 52759,
    "desc": "3,823+ 项可重复使用的人工智能代理技能，适用于 Claude Code、Codex、Cursor 和 Gemini CLI。AAS Core 新增了本地目录发现、代理自有选择和计划预览功能。CLI、MCP 和插件。"
  },
  {
    "repo": "google-research/harness2",
    "lang": "Python",
    "today": 352,
    "stars": 30895,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "SnailSploit/Claude-Red",
    "lang": "Python",
    "today": 188,
    "stars": 12951,
    "desc": "claude-red 是一个精心策划的进攻性安全技能库，专为 Claude 技能系统设计。每项技能都是一个结构化的SKILL.md文件，为Claude提供针对特定攻击面的专家级方法论——从SQL注入到shellcode，从EDR规避到漏洞利用开发。"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 533,
    "stars": 11757,
    "desc": "开源、本地优先的 AI 记事本，适用于私人会议。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 234806,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159899,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188649,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139352,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110143,
    "lang": "TypeScript",
    "desc": "一款开源 AI 代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71825,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62008,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62087,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50898,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31413,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 341325,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 353838,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 325777,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 210241,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148699,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125933,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 86185,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 112727,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67446,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 82895,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
