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
    "date": "2026-12-24",
    "title": "谷歌 AI Studio 负责人吐槽个人 AI 智能体：不停发通知，过日子就像上班",
    "desc": "IT之家 12 月 24 日消息，据《商业内幕》报道，在当地时间 22 日播出的 a16z 播客节目中，谷歌 AI Studio 负责人洛根 · 基尔帕特里克表达了自己对个人 AI 智能体的看法：它们表现出色，发展却才刚…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/046/633.htm"
  },
  {
    "date": "2026-12-24",
    "title": "外媒深挖微软 Win11 新版照片应用：证实大量核心代码由 AI 生成",
    "desc": "IT之家 12 月 24 日消息，科技媒体 Windows Latest 今天（12 月 24 日）发布博文，报道称微软承认 Windows 11 内置照片应用中的图库（Gallery）前端主要由 AI 智能体编写。在官…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/046/635.htm"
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
    "desc": "INTELLECT-4 是 Prime Intellect 开发的一款 2840 亿参数的专家混合模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 开发的一款 2840 亿参数的专家混合模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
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
    "repo": "mlflow/mlflow",
    "lang": "Python",
    "today": 14,
    "stars": 29479,
    "desc": "面向代理、LLM 和 ML 模型的开源 AI 工程平台。MLflow使各种规模的团队都能够调试、评估、监控和优化生产质量的AI应用程序，同时控制成本并管理对模型和数据的访问。"
  },
  {
    "repo": "pydantic/pydantic",
    "lang": "Python",
    "today": 34,
    "stars": 30149,
    "desc": "使用 Python 类型提示进行数据验证"
  },
  {
    "repo": "apache/kafka",
    "lang": "Java",
    "today": 17,
    "stars": 34450,
    "desc": "Apache Kafka - 分布式事件流平台"
  },
  {
    "repo": "solidjs/solid",
    "lang": "TypeScript",
    "today": 1,
    "stars": 37189,
    "desc": "一个用于构建用户界面的声明式、高效且灵活的 JavaScript 库。"
  },
  {
    "repo": "sveltejs/svelte",
    "lang": "JavaScript",
    "today": 24,
    "stars": 90236,
    "desc": "面向普通大众的网页开发"
  },
  {
    "repo": "golang/go",
    "lang": "Go",
    "today": 45,
    "stars": 138398,
    "desc": "Go 编程语言"
  },
  {
    "repo": "dmlc/xgboost",
    "lang": "C++",
    "today": 5,
    "stars": 29164,
    "desc": "可扩展、可移植和分布式梯度提升 (GBDT、GBRT 或 GBM) 库，适用于 Python、R、Java、Scala、C 等。可在单台机器、Hadoop、Spark、Dask、Flink 和 DataFlow 上运行"
  },
  {
    "repo": "vllm-project/vllm",
    "lang": "Python",
    "today": 55,
    "stars": 99421,
    "desc": "一款高吞吐量、内存效率高的推理和Serving引擎，适用于LLM"
  },
  {
    "repo": "n8n-io/n8n",
    "lang": "TypeScript",
    "today": 139,
    "stars": 215143,
    "desc": "具备原生人工智能功能的公平代码工作流自动化平台。将可视化构建与自定义代码相结合，支持自托管或云端，提供 400 多种集成。"
  },
  {
    "repo": "electron/electron",
    "lang": "C++",
    "today": 17,
    "stars": 124513,
    "desc": "使用 JavaScript、HTML 和 CSS 构建跨平台桌面应用程序"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 235686,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160252,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来完成。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188694,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139798,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110207,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71850,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62042,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62192,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50952,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31519,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 342916,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 356229,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 327499,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 211308,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149150,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126496,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 87105,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 113703,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent 技能。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 68123,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 83905,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的代理技能"
  }
];
