// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-17）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-17",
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
    "date": "2026-12-17",
    "title": "谷歌发布 Gemini Titanium 前沿网络安全模型：Chrome 漏洞发现量达竞品 5 倍，实行定向审查准入",
    "desc": "IT之家 12 月 17 日消息，谷歌今日推出前沿网络安全模型 Gemini Titanium，该模型专为网络防御打造，在多项安全基准测试中达到业界领先水平。随着 AI 辅助网络攻击激增，传统防御手段已难以应对自动化攻击…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/183.htm"
  },
  {
    "date": "2026-12-16",
    "title": "谷歌 Android 18 系统有望向第三方 AI 助手开放“圈选搜索”、应用控制等功能",
    "desc": "IT之家 12 月 16 日消息，据科技媒体 Android Authority 报道，谷歌有望在 Android 18 系统中，向第三方 AI 助手开放更多系统级权限，让 OpenAI、Anthropic 等竞争对手也…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/166.htm"
  },
  {
    "date": "2026-12-16",
    "title": "消息称 OpenAI 上市前寻求扩大信贷额度，遭部分银行抵制",
    "desc": "IT之家 12 月 16 日消息，据路透社今日援引知情人士消息，OpenAI 寻求在 IPO（首次公开募股）前获得更多信贷支持，但遭到部分银行抵制。两名知情人士透露，OpenAI 近几周已接洽多家银行，希望扩大循环信贷额…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/180.htm"
  },
  {
    "date": "2026-12-16",
    "title": "华为云携手任意门、元汐发布多场景交互AI硬件解决方案",
    "desc": "多场景交互AI硬件解决方案发布",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517527.html"
  },
  {
    "date": "2026-12-16",
    "title": "AI迈向持续在线，模思智能发布MOSS-Live 1.1",
    "desc": "模思智能MOSS正式发布旗下全双工实时交互系统 MOSS-Live 的全新迭代版本 MOSS-Live 1.1",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517531.html"
  },
  {
    "date": "2026-12-16",
    "title": "百曜科技亮出AI虚拟细胞“登月”计划：打造生命科学版EDA",
    "desc": "AI虚拟细胞有望成为“Bio-EDA”中的核心仿真和预测引擎之一。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517538.html"
  },
  {
    "date": "2026-12-16",
    "title": "花钱实测完谷歌Nano Banana 3拆图层：抱歉，这次还是国产更能打",
    "desc": "早4个月的RabbitVis：能拆122层，还省一半钱",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517585.html"
  },
  {
    "date": "2026-12-16",
    "title": "李连杰，已经在用Seedance 2.6了！",
    "desc": "用上了5年前的芯片",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517567.html"
  },
  {
    "date": "2026-12-11",
    "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 浙江台州的永宁塔桥是一个步行桥，跨过主干…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html"
  },
  {
    "date": "2026-12-04",
    "title": "科技爱好者周刊（第 422 期）：Anthropic 员工如何看待 AI",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都的蜀锦文化馆，用红砖模拟锦缎的纹理，…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-422.html"
  }
];

export const models = [
  {
    "vendor": "Google",
    "name": "Lyria 4",
    "date": "2026-12-16",
    "desc": "完整版歌曲的售价为 $0，上下文 1049k。",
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
    "vendor": "Qwen",
    "name": "Qwen3.8 Flash Next",
    "date": "2026-12-16",
    "desc": "Qwen3，上下文 262k。",
    "url": "https://openrouter.ai/qwen/qwen3.8-flash-next"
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
    "desc": "Nano Banana 3（Gemini Nano Banana 3）是谷歌的图像生成和编辑模型，是 Nano Banana 2 的继任者，上下文 131k。",
    "url": "https://openrouter.ai/google/gemini-nano-banana-3"
  },
  {
    "vendor": "Meta",
    "name": "Muse Ember 1.1",
    "date": "2026-12-08",
    "desc": "Muse Ember 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-ember-1.1"
  }
];

export const trending = [
  {
    "repo": "openai/plugins",
    "lang": "JavaScript",
    "today": 621,
    "stars": 9886,
    "desc": "OpenAI 插件"
  },
  {
    "repo": "danieldaeschle/rusty-teams",
    "lang": "Rust",
    "today": 830,
    "stars": 2473,
    "desc": "一款快速的本地 Microsoft Teams 聊天客户端。"
  },
  {
    "repo": "heygen-com/hyperframes",
    "lang": "TypeScript",
    "today": 2126,
    "stars": 108304,
    "desc": "开源 AI 视频编辑器：使用 Claude Code、Codex 或免费的 Studio 应用编辑您自己的视频片段，或创建和重制任何视频。编写 HTML，渲染 MP4。由 HeyGen 提供。"
  },
  {
    "repo": "shanraisshan/claude-code-best-practice",
    "lang": "HTML",
    "today": 899,
    "stars": 71053,
    "desc": "从氛围编码到代理工程——实践出真知"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1313,
    "stars": 349402,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 2615,
    "stars": 17612,
    "desc": "用于红队的自主黑客代理"
  },
  {
    "repo": "Zaneris/passenger",
    "lang": "C#",
    "today": 521,
    "stars": 1811,
    "desc": "一款基于 Avalonia 构建的开源 C# 和 .NET IDE，适用于 Windows、macOS 和 Linux：一个由 Roslyn 提供支持的编辑器、一个带有热重载功能的自有调试器、一个 CPU 和内存性能分析器、用于 Avalonia 和 WPF 的 XAML 工具，以及一个用于编码代理的 MCP 服务器。"
  },
  {
    "repo": "horizon-rust/horizon",
    "lang": "Rust",
    "today": 1040,
    "stars": 14702,
    "desc": "用 Rust 重写的 Minecraft 26.3。"
  },
  {
    "repo": "jamwithai/production-agentic-rag-course",
    "lang": "Python",
    "today": 170,
    "stars": 10822,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "vllm-project/vllm-ascend",
    "lang": "Python",
    "today": 6,
    "stars": 3335,
    "desc": "适用于华为昇腾的vLLM社区维护硬件插件"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233568,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159480,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188543,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138793,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110037,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71774,
    "lang": "Python",
    "desc": "🌟多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62003,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61953,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50792,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31304,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 339123,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 349402,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 323867,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 208686,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148269,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125271,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85029,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 111403,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66718,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 81445,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的客服代表技能"
  }
];
