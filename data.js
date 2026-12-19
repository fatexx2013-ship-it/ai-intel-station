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
    "title": "Anthropic 前研究员：阿莫迪曾告诉员工，OpenAI 的奥尔特曼不是好人",
    "desc": "IT之家 12 月 19 日消息，Anthropic 前安全研究员姆里南克 · 夏尔马透露，他一度担心，Anthropic CEO 达里奥 · 阿莫迪对 OpenAI CEO 奥尔特曼的不信任，成了公司为加快开发进度、降…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/356.htm"
  },
  {
    "date": "2026-12-19",
    "title": "AI 做了哪些关键决策？OpenAI 出题问内部研究人员，正确率仅刚过半",
    "desc": "IT之家 12 月 19 日消息，据路透社报道，当地时间 18 日，OpenAI 披露，研究人员让自家 AI 工具代为开展实验时，往往连 AI 做了哪些决定都说不清，其中甚至包括他们自己认为最重要的决定。调查结果揭示了 …",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/044/362.htm"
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
    "desc": "Juice 1是MagicPath的一个设计模型，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  },
  {
    "vendor": "ScaleDown",
    "name": "Toolcall Fast (free)",
    "date": "2026-12-16",
    "desc": "Toolcall-Fast 与 ScaleDown Toolcall 采用相同的受限解码模型 (CDM)，输入上限为 10 万个 token，因此响应延迟更低。，上下文 100k。",
    "url": "https://openrouter.ai/scaledown/toolcall-fast:free"
  },
  {
    "vendor": "DeepSeek",
    "name": "DeepSeek V4.1 Flash 1214",
    "date": "2026-12-14",
    "desc": "DeepSeek V4，上下文 1049k。",
    "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214"
  },
  {
    "vendor": "DeepSeek",
    "name": "DeepSeek V4.1 Flash 1214 (batch)",
    "date": "2026-12-14",
    "desc": "DeepSeek V4，上下文 1049k。",
    "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214:batch"
  }
];

export const trending = [
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1243,
    "stars": 352028,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "Leonxlnx/cinetic",
    "lang": "TypeScript",
    "today": 677,
    "stars": 3996,
    "desc": "由您的编码代理执导，从代码中衍生出电影级发布影片和动态设计。"
  },
  {
    "repo": "openai/plugins",
    "lang": "JavaScript",
    "today": 1136,
    "stars": 11994,
    "desc": "OpenAI 插件"
  },
  {
    "repo": "php/php-src",
    "lang": "C",
    "today": 24,
    "stars": 41980,
    "desc": "PHP 解释器"
  },
  {
    "repo": "google-gemini/gemini-skills",
    "lang": "Python",
    "today": 718,
    "stars": 6568,
    "desc": "适用于 Gemini API、SDK 和模型/代理交互的技能"
  },
  {
    "repo": "commaai/openpilot",
    "lang": "Python",
    "today": 719,
    "stars": 65833,
    "desc": "openpilot是一款机器人操作系统。目前，它为300多款受支持的车型升级了驾驶辅助系统。"
  },
  {
    "repo": "shanraisshan/claude-code-best-practice",
    "lang": "HTML",
    "today": 1184,
    "stars": 73554,
    "desc": "从氛围编码到代理工程——实践出真知，让 Claude 臻于完美"
  },
  {
    "repo": "obra/superpowers",
    "lang": "Shell",
    "today": 712,
    "stars": 340427,
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "unitycatalog/unitycatalog",
    "lang": "Java",
    "today": 68,
    "stars": 4006,
    "desc": "面向数据和人工智能的开放式多模态目录"
  },
  {
    "repo": "fastrepl/anarlog",
    "lang": "Rust",
    "today": 24,
    "stars": 10552,
    "desc": "开源、本地优先的 AI 记事本，适用于私人会议。无机器人、本地 SQLite、BYOK 和原生 Rust/GPUI，是 Granola 的替代品。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 234239,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159626,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来完成。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188613,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139070,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110060,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71797,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62006,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62025,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50859,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31362,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 340427,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 352028,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 324715,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 209509,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148509,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125642,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85657,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 112153,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 67082,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。CRO、文案撰写、SEO、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 82178,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的代理技能"
  }
];
