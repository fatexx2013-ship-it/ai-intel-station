// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-14）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-14",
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
    "date": "2026-12-14",
    "title": "微软总裁史密斯呼吁美国国会加快人工智能监管步伐",
    "desc": "IT之家 12 月 14 日消息，微软公司总裁布拉德 · 史密斯（Brad Smith）呼吁即将上任的美国民主党主导的国会加快人工智能监管的步伐。他表示，需要建立法律护栏，让美国民众相信人工智能可以成为一股向善的力量。史…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/278.htm"
  },
  {
    "date": "2026-12-14",
    "title": "AI 筛查发现 500 篇论文涉嫌使用随机数冒充实验数据，含诺奖得主相关研究",
    "desc": "IT之家 12 月 14 日消息，人工智能（AI）或许正让伪造科学数据变得前所未有地容易，但它同样也可能成为学术界打击科研不端行为的最有力武器。IT之家注意到，科研诚信初创公司 Blacklight 当地时间 12 月 …",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/280.htm"
  },
  {
    "date": "2026-12-14",
    "title": "古尔曼：苹果 HomeView 27.3 系统新增的“第三方 AI 应用”并非直接原生运行于本地，实为通过手机 CarPlay 模式运行",
    "desc": "IT之家 12 月 14 日消息，古尔曼在最新一期彭博社“Power On”通讯中表示，苹果已在当地时间 12 月 10 日发布的 HomeView 27.3 系统版本中加入第三方 AI 应用支持，不过此次更新的实现方式…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/281.htm"
  },
  {
    "date": "2026-12-13",
    "title": "昆仑万维方汉：中国短剧正在成为全球第四大视听形态 &#124; MEET2027",
    "desc": "“AI时代的奈飞正在冉冉升起”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516815.html"
  },
  {
    "date": "2026-12-13",
    "title": "OpenAI证明π与e代数独立，只用21页",
    "desc": "人类数学史上悬置百年的“世纪之问”，刚刚被OpenAI内部模型一锤定音。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516837.html"
  },
  {
    "date": "2026-12-13",
    "title": "采用异构混推方案，性价比最高能达到海外主流算力方案的3倍｜商汤大装置宣善明@MEET2027",
    "desc": "大模型竞争的主战场上，算力供给的底层逻辑正在发生偏移。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516849.html"
  },
  {
    "date": "2026-12-13",
    "title": "经典算力撞上“物理墙”，算力的下一场破局必须回到物理底层丨相干科技金贻荣@MEET2027",
    "desc": "量子计算将以“双指数规律”增长",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516805.html"
  },
  {
    "date": "2026-12-13",
    "title": "2026年度AI十大趋势发布｜量子位智库",
    "desc": "如何组织智能成为关键命题",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516918.html"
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
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队推出的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B (TEE)",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队推出的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b:tee"
  },
  {
    "vendor": "MiniMax",
    "name": "MiniMax M4",
    "date": "2026-12-03",
    "desc": "MiniMax M4 是 MiniMax 推出的旗舰级开放权重多模态推理模型，拥有 660 亿个激活参数/ 2，上下文 1000k。",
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
  },
  {
    "vendor": "Amazon Ergo",
    "name": "ergo-1.0",
    "date": "2026-12-02",
    "desc": "Amazon Ergo 是一款开放权重智能体推理模型，专为企业智能体和软件开发工作而打造，上下文 1049k。",
    "url": "https://openrouter.ai/amazon/ergo-1.0"
  }
];

export const trending = [
  {
    "repo": "mksglu/context-mode",
    "lang": "JavaScript",
    "today": 1059,
    "stars": 39038,
    "desc": "免费的本地插件，可将工具输出排除在您的编码代理的上下文窗口之外。沙盒和SQLite FTS5搜索，上下文中的字节数减少99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "DietrichGebert/ponytail",
    "lang": "JavaScript",
    "today": 1316,
    "stars": 211930,
    "desc": "让您的 AI 代理像房间里最懒的高级开发人员一样思考。最好的代码是您从未写过的代码。"
  },
  {
    "repo": "cloudflare/security-audit-skill",
    "lang": "JavaScript",
    "today": 820,
    "stars": 87022,
    "desc": "一种用于多阶段安全审计的编码代理技能，提供经过独立验证、可由机器读取的审计结果"
  },
  {
    "repo": "twobirdsfly/Hentai-Park",
    "lang": "TypeScript",
    "today": 1646,
    "stars": 11604,
    "desc": "跨平台成人内容聚合客户端：图集、视频、音声、小说与游戏资源，支持聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护 | Cross-platform adult content client for images, videos, asmr, novels and game resources; unified search, rankings, reading, playback, subscriptions, offline downloads and privacy controls"
  },
  {
    "repo": "koala73/worldmonitor",
    "lang": "TypeScript",
    "today": 604,
    "stars": 94147,
    "desc": "开源实时全球情报仪表板、REST API和MCP服务器——实时地缘政治、冲突、航运瓶颈、市场和国家风险。"
  },
  {
    "repo": "KeygraphHQ/shannon",
    "lang": "TypeScript",
    "today": 83,
    "stars": 53387,
    "desc": "Shannon是一款用于Web应用程序和API的AI渗透测试工具。它会分析您的源代码，识别攻击向量，并执行真实的漏洞利用，以便在漏洞进入生产环境之前证明其存在。"
  },
  {
    "repo": "AlexsJones/llmfit",
    "lang": "Rust",
    "today": 202,
    "stars": 40175,
    "desc": "数百种模型和提供商。一个命令即可找到在您的硬件上运行的内容。"
  },
  {
    "repo": "NousResearch/hermes-agent",
    "lang": "Python",
    "today": 576,
    "stars": 271656,
    "desc": "与您共同成长的代理商"
  },
  {
    "repo": "shiyu-coder/Kronos",
    "lang": "Python",
    "today": 67,
    "stars": 49059,
    "desc": "Kronos：金融市场语言的基础模型"
  },
  {
    "repo": "MervinPraison/PraisonAI",
    "lang": "Python",
    "today": 31,
    "stars": 10281,
    "desc": "面向受严格监管的团队以及希望在自己电脑上使用人工智能的任何人的私人人工智能代理。完全离线运行的开源 Python 代理框架。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 232854,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159174,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188498,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138266,
    "lang": "Rust",
    "desc": "在终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109947,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71635,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61999,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61842,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50739,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31214,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 337327,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 346307,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 322447,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 207760,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147992,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 124586,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 84126,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 109645,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66146,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 80334,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
