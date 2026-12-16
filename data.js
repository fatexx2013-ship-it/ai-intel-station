// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-16）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-16",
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
    "date": "2026-12-16",
    "title": "17999 元联想 AI 主机 P7(技术预览版)开售：此芯 P1 SoC + 后摩 M50 dNPU",
    "desc": "IT之家 12 月 16 日消息，联想 AI 主机 P7 今日在联想官网首发上市，配备 80GB 内存、1TB PCle 4.O SSD，售价 17999 元。联想 AI 主机 P7 采用异构设计，搭载此芯 P1 12 …",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/042/945.htm"
  },
  {
    "date": "2026-12-15",
    "title": "倒反天罡！纯仿真训练效果逼近遥操，整套训练系统开源了",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517350.html"
  },
  {
    "date": "2026-12-15",
    "title": "阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响应",
    "desc": "12月15日，阿里巴巴发布新一代世界模型 HappyOyster 1.5（快乐生蚝1.5）。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517377.html"
  },
  {
    "date": "2026-12-15",
    "title": "国产超节点，“旗舰”来了！",
    "desc": "单柜192卡全互连",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517388.html"
  },
  {
    "date": "2026-12-15",
    "title": "物理AI撞墙？群核用机器狗+3D高斯爆改数据流水线，硅谷巨头排队上车",
    "desc": "世界模型不必二选一，群核开始批量生产机器人训练教材。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517395.html"
  },
  {
    "date": "2026-12-15",
    "title": "国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
    "desc": "商汤SenseNova 6.9 Flash",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517454.html"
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
    "desc": "完整版歌曲的价格为 $0，上下文 1049k。",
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
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 1685,
    "stars": 16963,
    "desc": "用于红队的自主黑客代理"
  },
  {
    "repo": "heygen-com/hyperframes",
    "lang": "TypeScript",
    "today": 3193,
    "stars": 107598,
    "desc": "开源 AI 视频编辑器：编辑您自己的视频片段，或使用 Claude Code、Codex 或免费的 Studio 应用创建和重制任何视频。编写 HTML，渲染 MP4。由 HeyGen 提供。"
  },
  {
    "repo": "NousResearch/hermes-agent",
    "lang": "Python",
    "today": 672,
    "stars": 273290,
    "desc": "与您共同成长的代理商"
  },
  {
    "repo": "horizon-rust/horizon",
    "lang": "Rust",
    "today": 1216,
    "stars": 14366,
    "desc": "用 Rust 重写的 Minecraft 26.3。"
  },
  {
    "repo": "twobirdsfly/Hentai-Park",
    "lang": "TypeScript",
    "today": 2654,
    "stars": 18089,
    "desc": "跨平台成人内容聚合客户端：图集、视频、音声、小说与游戏资源，支持聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护 | Cross-platform adult content client for images, videos, asmr, novels and game resources; unified search, rankings, reading, playback, subscriptions, offline downloads and privacy controls"
  },
  {
    "repo": "obra/superpowers",
    "lang": "Shell",
    "today": 588,
    "stars": 338843,
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mksglu/context-mode",
    "lang": "JavaScript",
    "today": 968,
    "stars": 41498,
    "desc": "免费的本地插件，可将工具输出内容排除在您的编码代理上下文窗口之外。沙盒和SQLite FTS5搜索，上下文中的字节数减少99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "shiyu-coder/Kronos",
    "lang": "Python",
    "today": 76,
    "stars": 49602,
    "desc": "Kronos：金融市场语言的基础模型"
  },
  {
    "repo": "mattpocock/skills",
    "lang": "Shell",
    "today": 953,
    "stars": 348838,
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "danieldaeschle/rusty-teams",
    "lang": "Rust",
    "today": 621,
    "stars": 2145,
    "desc": "一款快速的本地 Microsoft Teams 聊天客户端。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233441,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159438,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它存在于您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流程来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188533,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138746,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110022,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71768,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62002,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61940,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50786,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31292,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 338845,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 348839,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 323687,
    "lang": "JavaScript",
    "desc": "Agent Harness 性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究先行开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 208560,
    "lang": "Python",
    "desc": "客服代表技能的公开存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148230,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 125145,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 84905,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 111201,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66629,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 81260,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
