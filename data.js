// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-13）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-13",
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
    "date": "2026-12-13",
    "title": "SK 集团会长崔泰源驳斥 AI 泡沫论，预测存储芯片需求将保持强劲",
    "desc": "IT之家 12 月 13 日消息，据 Businesskorea 报道，12 月 11 日，SK 集团会长崔泰源在首尔出席韩国银行与大韩商工会议所联合研讨会并与韩国央行行长申铉松对话，期间驳斥了 AI 泡沫担忧，预测 A…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/182.htm"
  },
  {
    "date": "2026-12-13",
    "title": "MiniMax 宣布 M Plan 订阅上线 DeepSeek Flash 模型，比 M4 单独运行节省约 72-77%",
    "desc": "IT之家 12 月 13 日消息，MiniMax 今日表示，近期部分用户反馈了 M Plan 中的 MiniMax M4 消耗速度问题。官方认为，目前解决这个问题的实质是提供不同价格档位的模型选择。但是太多的选择又会造成…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/041/188.htm"
  },
  {
    "date": "2026-12-12",
    "title": "京东这个Personal Agent，已经进化到替我尽孝了",
    "desc": "把自家生态整闭环了…",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516677.html"
  },
  {
    "date": "2026-12-12",
    "title": "听懂，正在成为端侧智能的“第一瓶颈”",
    "desc": "从Token生产到Token应用，家庭AI的价值分水岭在“最后一米”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516705.html"
  },
  {
    "date": "2026-12-12",
    "title": "通用大模型之外，机器人还需“养成”物理直觉丨酷哇科技MEET2027",
    "desc": "机器人必须及时应对变化",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516713.html"
  },
  {
    "date": "2026-12-12",
    "title": "Qwen-SVG离大谱，连声音都能Coding了",
    "desc": "纯代码Coding出有声视频",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516721.html"
  },
  {
    "date": "2026-12-11",
    "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 浙江台州的永宁塔桥是一个步行桥，跨过主干…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html"
  },
  {
    "date": "2026-12-11",
    "title": "谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的",
    "desc": "两款语音模型，一并放送",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516661.html"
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
    "desc": "Nano Banana 3（Gemini Nano Banana 3）是 Google 的图像生成和编辑模型，是 Nano Banana 2 的继任者，上下文 131k。",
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
    "today": 1274,
    "stars": 38238,
    "desc": "免费的本地插件，可将工具输出内容排除在您的编码代理上下文窗口之外。沙盒和 SQLite FTS5 搜索，上下文中的字节数减少 99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "zed-industries/gpui",
    "lang": "Rust",
    "today": 649,
    "stars": 6196,
    "desc": "一个适用于 Rust 的 GPU 加速开源 UI 框架，结合了即时模式和保留模式。🚀"
  },
  {
    "repo": "langbot-app/LangBot",
    "lang": "Python",
    "today": 927,
    "stars": 24194,
    "desc": "在您的聊天中工作的 AI 代理 - 让 AI 在对话里干活 / 工作流、代理、知识库编排、插件系统 / Discord / Slack / LINE / Telegram / 微信（企业微信、企微智能机器人、公众号）/ 飞书 / 钉钉 / QQ / WhatsApp / Matrix 机器人，例如与 ChatGPT (GPT)、DeepSeek、Dify、n8n、Langflow、Coze、Claude、Gemini、GLM、Ollama、SiliconFlow、Kimi、openclaw / hermes 代理、Multica 集成"
  },
  {
    "repo": "BaaRai/ARTEX",
    "lang": "Go",
    "today": 1090,
    "stars": 39619,
    "desc": "ARTEX：人工智能自主渗透测试系统。自托管、不依赖特定模型、有证据支持的发现结果。Autumn-27/ARTEX 的社区延续版，AGPL-3.0。"
  },
  {
    "repo": "PathOfBuildingCommunity/PathOfBuilding-PoE2",
    "lang": "Lua",
    "today": 108,
    "stars": 2227,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "cloudflare/security-audit-skill",
    "lang": "JavaScript",
    "today": 1416,
    "stars": 86504,
    "desc": "一种用于多阶段安全审计的编码代理技能，具有经过独立验证、可由机器读取的审计结果"
  },
  {
    "repo": "koala73/worldmonitor",
    "lang": "TypeScript",
    "today": 607,
    "stars": 93720,
    "desc": "开源实时全球情报仪表板、REST API和MCP服务器——实时地缘政治、冲突、航运瓶颈、市场和国家风险。"
  },
  {
    "repo": "CopilotKit/OpenBot",
    "lang": "TypeScript",
    "today": 229,
    "stars": 15632,
    "desc": "开放式、可自托管的替代方案，取代封闭式 AI 机器人。可投入生产、完全可定制，并可接入各种技术栈：任何代理、任何模型、任何工具。"
  },
  {
    "repo": "NousResearch/hermes-agent",
    "lang": "Python",
    "today": 342,
    "stars": 271299,
    "desc": "与您共同成长的代理商"
  },
  {
    "repo": "DietrichGebert/ponytail",
    "lang": "JavaScript",
    "today": 1109,
    "stars": 211009,
    "desc": "让您的 AI 代理像房间里最懒的高级开发者一样思考。最好的代码是您从未写过的代码。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 232720,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 159114,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，它存在于您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188482,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 138160,
    "lang": "Rust",
    "desc": "在终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109931,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71633,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61997,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61813,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能体的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50732,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31189,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 337003,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 345914,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 322043,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 207558,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147890,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 124438,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 83966,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上的来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 109200,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 66020,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 80058,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
