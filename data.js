// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-15）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-15",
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
    "date": "2026-12-15",
    "title": "加拿大推出免费国民 AI“通识课”，帮助民众理解和使用人工智能",
    "desc": "IT之家 12 月 15 日消息，加拿大政府当地时间 14 日宣布推出共计 6 章的英法双语免费国民 AI“通识课”，旨在帮助民众理解和使用人工智能。IT之家了解到，这项课程是加拿大国家人工智能素养计划的一部分。该计划由…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/978.htm"
  },
  {
    "date": "2026-12-15",
    "title": "腾讯 WorkBuddy 接入近 50 款 AI 创作工具，号称一个工作台走完创作全链路",
    "desc": "IT之家 12 月 15 日消息，今天（15 日）午间，腾讯 WorkBuddy 官方宣布：截至目前，近 50 家头部 AI 创作工具已通过「Buddy 应用」上线 WorkBuddy，覆盖漫剧、短视频、有声播客、音乐等…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/982.htm"
  },
  {
    "date": "2026-12-15",
    "title": "曝英伟达罕见允许亚马逊采购 AI 芯片推迟一年付款，允许 Meta 公司推迟 90 天付款",
    "desc": "IT之家 12 月 15 日消息，据英国《金融时报》今日报道，英伟达告知亚马逊，其芯片采购的付款可推迟长达一年，涉及金额高达数百亿美元。报道称，英伟达向亚马逊提供了最长 12 个月的芯片付款延期窗口。亚马逊现在即可接收硬…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/988.htm"
  },
  {
    "date": "2026-12-14",
    "title": "全球最小量产全彩光引擎仅 0.15 cm³，雷鸟创新发布第四代彩色光学系统",
    "desc": "12 月 11 日，全球领先的消费级 AR 品牌雷鸟创新举办「雷鸟 iO 系列技术发布会」，正式发布第四代彩色光学系统。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517161.html"
  },
  {
    "date": "2026-12-14",
    "title": "百曜科技半年内完成四轮融资，启动“登月计划”攻克虚拟细胞三座大山",
    "desc": "2026 年 12 月 14 日，百曜科技宣布完成连续两轮融资",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517193.html"
  },
  {
    "date": "2026-12-14",
    "title": "蚂蚁顾进杰：医疗模型的真正考场不在榜单｜MEET2027",
    "desc": "“智效比”是模型落地的关键",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517194.html"
  },
  {
    "date": "2026-12-14",
    "title": "00后占比过半，近九成参赛者是新面孔，B站AI创造公开赛第二赛季涌现年轻创造力",
    "desc": "12月14日，B站「build in bilibili·AI创造公开赛」第二赛季公布首期入围黑马榜。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517224.html"
  },
  {
    "date": "2026-12-14",
    "title": "2万+大学生涌入CANN开源社区搞开发",
    "desc": "调库侠的尽头是手搓算子",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/517230.html"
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
    "vendor": "DeepSeek",
    "name": "DeepSeek V4.1 Flash 1214",
    "date": "2026-12-14",
    "desc": "DeepSeek V4，上下文 1049k。",
    "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214"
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
    "name": "Muse Ember 1.1 (free)",
    "date": "2026-12-08",
    "desc": "Muse Ember 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-ember-1.1:free"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B (TEE)",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b:tee"
  },
  {
    "vendor": "MiniMax",
    "name": "MiniMax M4",
    "date": "2026-12-03",
    "desc": "MiniMax M4 是 MiniMax 推出的旗舰级开放权重多模态推理模型，具有 660 亿个激活参数/ 2，上下文 1000k。",
    "url": "https://openrouter.ai/minimax/minimax-m4"
  },
  {
    "vendor": "Recursive",
    "name": "Flint 1.1 (free)",
    "date": "2026-12-03",
    "desc": "燧石 1，上下文 262k。",
    "url": "https://openrouter.ai/recursive/flint-v1.1:free"
  },
  {
    "vendor": "Z.ai",
    "name": "GLM 5.4",
    "date": "2026-12-02",
    "desc": "GLM-5，上下文 1049k。",
    "url": "https://openrouter.ai/z-ai/glm-5.4"
  }
];

export const trending = [
  {
    "repo": "heygen-com/hyperframes",
    "lang": "TypeScript",
    "today": 1514,
    "stars": 104925,
    "desc": "开源 AI 视频编辑器：使用 Claude Code、Codex 或免费的 Studio 应用编辑您自己的视频片段，或创作和重制任何视频。编写 HTML，渲染 MP4。由 HeyGen 提供。"
  },
  {
    "repo": "mksglu/context-mode",
    "lang": "JavaScript",
    "today": 1527,
    "stars": 40548,
    "desc": "免费的本地插件，可将工具输出排除在您的编码代理上下文窗口之外。沙盒和SQLite FTS5搜索，上下文中的字节数减少99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "abhinavxd/libredesk",
    "lang": "Go",
    "today": 768,
    "stars": 5121,
    "desc": "开源、自托管的客户支持平台，采用单个二进制文件。Intercom、Zendesk、Chatwoot 的轻量级替代方案。"
  },
  {
    "repo": "horizon-rust/horizon",
    "lang": "Rust",
    "today": 85,
    "stars": 13195,
    "desc": "用 Rust 重写的 Minecraft 26.3。"
  },
  {
    "repo": "openai/skills",
    "lang": "Python",
    "today": 95,
    "stars": 29989,
    "desc": "Codex 技能目录"
  },
  {
    "repo": "Alishahryar1/free-claude-code",
    "lang": "Python",
    "today": 496,
    "stars": 80171,
    "desc": "通过终端、应用程序、IDE或手机，以及现在通过浏览器（使用OpenClaw等原生浏览器会话，支持多Harness + 多模型，语音支持 + 符合服务条款），免费使用Claude Code、Codex、Antigravity、VSCode、Pi和OpenCode（以及其他6个Harness）（超过13亿个免费代币）。"
  },
  {
    "repo": "twobirdsfly/Hentai-Park",
    "lang": "TypeScript",
    "today": 3377,
    "stars": 15691,
    "desc": "跨平台成人内容聚合客户端：图集、视频、音声、小说与游戏资源，支持聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护 | Cross-platform adult content client for images, videos, asmr, novels and game resources; unified search, rankings, reading, playback, subscriptions, offline downloads and privacy controls"
  },
  {
    "repo": "AlexsJones/llmfit",
    "lang": "Rust",
    "today": 547,
    "stars": 40875,
    "desc": "数百种模型和提供商。只需一个命令，即可找到在您的硬件上运行的内容。"
  },
  {
    "repo": "KeygraphHQ/shannon",
    "lang": "TypeScript",
    "today": 673,
    "stars": 54211,
    "desc": "Shannon是一款用于Web应用程序和API的AI渗透测试工具。它会分析您的源代码，识别攻击向量，并执行真实的漏洞利用，以便在漏洞进入生产环境之前证明其存在。"
  },
  {
    "repo": "NousResearch/hermes-agent",
    "lang": "Python",
    "today": 671,
    "stars": 272415,
    "desc": "与您共同成长的代理商"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 233143,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159306,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188515,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138533,
    "lang": "Rust",
    "desc": "在您的终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109980,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71745,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62001,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61886,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50768,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31254,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 337975,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 347410,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 323015,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 208172,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 148117,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 124805,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 84528,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 110466,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或一页式答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的代理技能。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66381,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 80822,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
