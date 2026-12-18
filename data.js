// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-18）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-18",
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
    "date": "2026-12-18",
    "title": "本地跑大模型提速 1.6 倍：谷歌联手英伟达、苹果、英特尔，打通全平台 AI 算力",
    "desc": "IT之家 12 月 18 日消息，谷歌开发者博客昨日（12 月 17 日）发布博文，宣布携手英伟达、苹果、英特尔公司，增强跨平台端侧推理运行时 LiteRT，从而让 Gemma 4 在电脑上跑得更快、更省电。IT之家注：…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/801.htm"
  },
  {
    "date": "2026-12-18",
    "title": "IT早报 1218：苹果限制 Apple 账户换区新增 90 天等待期；DeepSeek 语音聊天功能上线；涉幽灵外卖快手被罚没 4.17 亿...",
    "desc": "“IT早报”时间，大家好，现在是 2026 年 12 月 18 日星期五，今天的重要科技资讯有：1. 苹果收紧 Apple 账户限制：中国大陆需绑定 +86 手机号、新增 90 天换区等待期苹果更新 Apple 账户规则…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/803.htm"
  },
  {
    "date": "2026-12-18",
    "title": "谷歌因儿童隐私违规被罚 10 亿美元，最终允许学校及家长关闭学生 AI 搜索权限",
    "desc": "IT之家 12 月 18 日消息，谷歌宣布，将为学校和家长提供更多管理学生 AI 功能的权限，允许他们选择关闭 Google 搜索中的 AI Overview、AI Mode 等功能。作为参考，谷歌此前要求“学校如果希望…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/805.htm"
  },
  {
    "date": "2026-12-18",
    "title": "近 130 亿美元收购引外界疑虑，英伟达承诺将维持 Hugging Face 中立性",
    "desc": "IT之家 12 月 18 日消息，据彭博社今天（18 日）凌晨报道，为打消外界对斥资近 130 亿美元（IT之家注：现汇率约合 872.55 亿元人民币）收购 Hugging Face 的疑虑，英伟达承诺将维持后者的中立…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/806.htm"
  },
  {
    "date": "2026-12-17",
    "title": "AIROB消费级四足机器人Brio首次公开亮相",
    "desc": "赛力斯旗下物理AI品牌AIROB的消费级四足机器人——Brio，首次公开亮相",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517780.html"
  },
  {
    "date": "2026-12-17",
    "title": "迈向物理 AI 时代：威云创达探索空间智能与算力协同新路径",
    "desc": "威云创达以空间智能与异构算力底座支撑物理AI落地",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517786.html"
  },
  {
    "date": "2026-12-17",
    "title": "DeepSeek开源昇腾推理代码之后，轮到用国产大模型反过来优化国产芯片",
    "desc": "国产算力生态迎来新变量",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517805.html"
  },
  {
    "date": "2026-12-17",
    "title": "还在让AI当打字机？文明奇点照进现实，你的AI也可以自主研究量子物理",
    "desc": "24小时AI自主科研系统，完全开源",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517821.html"
  },
  {
    "date": "2026-12-17",
    "title": "推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API",
    "desc": "跨本体跨任务零样本泛化",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517829.html"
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
    "vendor": "Google",
    "name": "Lyria 4",
    "date": "2026-12-16",
    "desc": "完整歌曲的价格为 $0，上下文 1049k。",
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
    "desc": "Toolcall-Fast 与 ScaleDown Toolcall 采用相同的约束解码模型 (CDM)，输入上限为 10 万个 token，因此响应延迟更低。，上下文 100k。",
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
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.3 Astra",
    "date": "2026-12-11",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.3-astra"
  },
  {
    "vendor": "OpenAI",
    "name": "GPT-6.3 Astra (batch)",
    "date": "2026-12-11",
    "desc": "GPT-6，上下文 1050k。",
    "url": "https://openrouter.ai/openai/gpt-6.3-astra:batch"
  },
  {
    "vendor": "Google",
    "name": "Nano Banana 3",
    "date": "2026-12-09",
    "desc": "Nano Banana 3（Gemini Nano Banana 3）是 Google 的图像生成和编辑模型，是 Nano Banana 2 的升级版，上下文 131k。",
    "url": "https://openrouter.ai/google/gemini-nano-banana-3"
  }
];

export const trending = [
  {
    "repo": "openai/plugins",
    "lang": "JavaScript",
    "today": 1248,
    "stars": 11222,
    "desc": "OpenAI 插件"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1347,
    "stars": 350832,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "shanraisshan/claude-code-best-practice",
    "lang": "HTML",
    "today": 1265,
    "stars": 72493,
    "desc": "从氛围编码到代理工程——实践出真知"
  },
  {
    "repo": "google-gemini/gemini-skills",
    "lang": "Python",
    "today": 265,
    "stars": 5940,
    "desc": "适用于 Gemini API、SDK 和模型/代理交互的技能"
  },
  {
    "repo": "danieldaeschle/rusty-teams",
    "lang": "Rust",
    "today": 670,
    "stars": 3055,
    "desc": "一款快速的本地 Microsoft Teams 聊天客户端。"
  },
  {
    "repo": "gofiber/fiber",
    "lang": "Go",
    "today": 385,
    "stars": 40969,
    "desc": "⚡️ 以 Express 为灵感的 Web 框架，使用 Go 编写"
  },
  {
    "repo": "commaai/openpilot",
    "lang": "Python",
    "today": 218,
    "stars": 65313,
    "desc": "openpilot是一款机器人操作系统。目前，它为300多款受支持的车型升级了驾驶员辅助系统。"
  },
  {
    "repo": "aquasecurity/trivy",
    "lang": "Go",
    "today": 369,
    "stars": 40804,
    "desc": "在容器、Kubernetes、代码仓库、云等中查找漏洞、配置错误、密钥、SBOM"
  },
  {
    "repo": "Zaneris/passenger",
    "lang": "C#",
    "today": 386,
    "stars": 2151,
    "desc": "一款适用于 Windows、macOS 和 Linux 的免费开源 IDE，支持 C# 和 .NET：单步后退调试、热重载、CPU 和内存性能分析器、数据库工具、实时 XAML 预览、Godot 游戏、Aspire 和容器，以及您的 AI 编程代理可使用的工具。"
  },
  {
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 1419,
    "stars": 19164,
    "desc": "用于红队的自主黑客代理"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233912,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159531,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流程来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188583,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138947,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110043,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71783,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62006,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61998,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50835,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31329,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 339776,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 350833,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 324374,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 209076,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148365,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125491,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85372,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 111869,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66913,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 81846,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的客服代表技能"
  }
];
