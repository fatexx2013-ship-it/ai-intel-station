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
    "title": "打码快挡不住 AI 了！曝 GPT 6.3 Astra 可直接解析马赛克，并识别到文字信息",
    "desc": "IT之家 12 月 17 日消息，OpenAI 最强 AI 模型 GPT-6.3 Astra 一经问世，就展现了超乎想象的能力。而随着使用人数的增多，越来越多的“玩法”也被挖掘了出来，例如通过分析声音或动作轨迹判断用户写…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/767.htm"
  },
  {
    "date": "2026-12-17",
    "title": "先进芯片没电也得歇菜：国家能源局预计 2030 年全国算力或将“吃”掉 8 个三峡大坝",
    "desc": "IT之家 12 月 17 日消息，据澎湃新闻报道，人工智能快速扩张对电力系统提出了新挑战：以美国为典型，制约因素来自电力供应能力不足，电力基础设施建设滞后于算力扩张，是“算在等电”。近日在《财经》年会“人工智能时代的能源…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/771.htm"
  },
  {
    "date": "2026-12-17",
    "title": "网易《逆水寒》手游全新 DIY【拼豆】玩法即将上线：伏羲 AI 加持，拼完还能戴身上",
    "desc": "IT之家 12 月 17 日消息，网易《逆水寒》手游今日官宣，全新 DIY【拼豆】玩法即将上线。12 月 25 日新版本上线当天，即可免费获取佩饰「拼豆小笺」，开启拼豆玩法。从一颗颗豆子的颜色，到整幅图案的设计，再到最后…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/043/772.htm"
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
    "desc": "完整版歌曲价格为 $0，上下文 1049k。",
    "url": "https://openrouter.ai/google/lyria-4"
  },
  {
    "vendor": "MagicPath",
    "name": "Juice 1",
    "date": "2026-12-16",
    "desc": "Juice 1 是 MagicPath 的设计模型，上下文 32k。",
    "url": "https://openrouter.ai/juice/juice-1"
  },
  {
    "vendor": "ScaleDown",
    "name": "Toolcall Fast (free)",
    "date": "2026-12-16",
    "desc": "Toolcall-Fast 与 ScaleDown Toolcall 使用相同的受限解码模型 (CDM)，输入上限为 10 万个 token，因此响应延迟更低，上下文 100k。",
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
    "desc": "Nano Banana 3（Gemini Nano Banana 3）是 Google 的图像生成和编辑模型，是 Nano Banana 2 的继任者，上下文 131k。",
    "url": "https://openrouter.ai/google/gemini-nano-banana-3"
  },
  {
    "vendor": "Meta",
    "name": "Muse Ember 1.1",
    "date": "2026-12-08",
    "desc": "Muse Ember 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-ember-1.1"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队推出的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  }
];

export const trending = [
  {
    "repo": "openai/plugins",
    "lang": "JavaScript",
    "today": 1238,
    "stars": 10898,
    "desc": "OpenAI 插件"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 1341,
    "stars": 350483,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "shanraisshan/claude-code-best-practice",
    "lang": "HTML",
    "today": 1270,
    "stars": 72113,
    "desc": "从氛围编码到代理工程——实践出真知，让Claude臻于完美"
  },
  {
    "repo": "google-gemini/gemini-skills",
    "lang": "Python",
    "today": 242,
    "stars": 5763,
    "desc": "适用于 Gemini API、SDK 和模型/代理交互的技能"
  },
  {
    "repo": "danieldaeschle/rusty-teams",
    "lang": "Rust",
    "today": 669,
    "stars": 2942,
    "desc": "一款快速的本地 Microsoft Teams 聊天客户端。"
  },
  {
    "repo": "gofiber/fiber",
    "lang": "Go",
    "today": 388,
    "stars": 40880,
    "desc": "⚡️ 以 Express 为灵感的 Web 框架，使用 Go 语言编写"
  },
  {
    "repo": "commaai/openpilot",
    "lang": "Python",
    "today": 264,
    "stars": 65074,
    "desc": "openpilot是一款机器人操作系统。目前，它为300多款受支持的车型升级了驾驶辅助系统。"
  },
  {
    "repo": "aquasecurity/trivy",
    "lang": "Go",
    "today": 366,
    "stars": 40710,
    "desc": "在容器、Kubernetes、代码仓库、云等中查找漏洞、配置错误、密钥、SBOM"
  },
  {
    "repo": "Zaneris/passenger",
    "lang": "C#",
    "today": 388,
    "stars": 2078,
    "desc": "一款基于 Avalonia 构建的开源 C# 和 .NET IDE，适用于 Windows、macOS 和 Linux：一个由 Roslyn 提供支持的编辑器、自带热重载功能的调试器、CPU 和内存性能分析器、用于 Avalonia 和 WPF 的 XAML 工具，以及一个用于编码代理的 MCP 服务器。"
  },
  {
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 1432,
    "stars": 18756,
    "desc": "用于红队的自主黑客代理"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233788,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159509,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188568,
    "lang": "Python",
    "desc": "AutoGPT 为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营工作。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138916,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110036,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71780,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62002,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61989,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50828,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31323,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多代理工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 339569,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 350483,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 324217,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 208966,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148349,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125435,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 85296,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 111768,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66852,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 81748,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
