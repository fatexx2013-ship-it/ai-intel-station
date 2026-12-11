// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-11）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-11",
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
    "date": "2026-12-11",
    "title": "微软总裁史密斯：AI 失控风险迫在眉睫，关键基础设施或 60 天内遇袭",
    "desc": "IT之家 12 月 11 日消息，当地时间 10 日，微软总裁布拉德 · 史密斯警告称，AI 带来的风险迫在眉睫，未来两个月内关键基础设施就有可能发生事故。史密斯在接受《财富》杂志采访时，再次强调了微软本周发布的一份广泛…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/040/261.htm"
  },
  {
    "date": "2026-12-11",
    "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 浙江台州的永宁塔桥是一个步行桥，跨过主干…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html"
  },
  {
    "date": "2026-12-10",
    "title": "OmAI联汇正式发布VLX-X1 智算模组，完善端侧AI通用大脑底座布局！",
    "desc": "Om AI 联汇于今日正式推出端侧多模态智算底座——VLX-X1 智算模组",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516326.html"
  },
  {
    "date": "2026-12-10",
    "title": "17 年，IF 依然是创新者的主场：极客公园创新大会 2027 现场高光",
    "desc": "12 月 5 日-6 日，由极客公园主办的「极客公园创新大会 2027」在北京 798艺术区成功举办",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516330.html"
  },
  {
    "date": "2026-12-10",
    "title": "四大榜单登顶！国产触觉灵巧操作模型全栈开源，超越GPT-6 Astra与Fable 5.2",
    "desc": "触觉训练数据暴涨近10倍",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516393.html"
  },
  {
    "date": "2026-12-10",
    "title": "突发：黄仁勋年薪被降至1美元，奖金停发，新股票激励也没了",
    "desc": "奖金和新股票也暂停了",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516403.html"
  },
  {
    "date": "2026-12-10",
    "title": "21位AI一线大牛在北京分享的年度认知，已被300万人围观",
    "desc": "激辩Agent时代",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516410.html"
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
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队的开放权重多模态模型，基于与 Qwen4 Max 相同的架构构建。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B (TEE)",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队的开放权重多模态模型，基于与 Qwen4 Max 相同的架构构建。，上下文 1049k。",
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
  },
  {
    "vendor": "Amazon Ergo (TEE)",
    "name": "ergo-1.0:tee",
    "date": "2026-12-02",
    "desc": "Amazon Ergo 是一款开放权重智能体推理模型，专为企业智能体和软件开发工作而打造，上下文 1049k。",
    "url": "https://openrouter.ai/amazon/ergo-1.0:tee"
  },
  {
    "vendor": "ScaleDown",
    "name": "Toolcall (free)",
    "date": "2026-12-01",
    "desc": "Toolcall 是 ScaleDown 的约束解码模型 (CDM)，上下文 1000k。",
    "url": "https://openrouter.ai/scaledown/toolcall:free"
  }
];

export const trending = [
  {
    "repo": "langbot-app/LangBot",
    "lang": "Python",
    "today": 832,
    "stars": 21884,
    "desc": "在您的聊天中工作的 AI 代理 - 让 AI 在对话里干活 / 工作流、代理、知识库编排、插件系统 / Discord / Slack / LINE / Telegram / 微信（企业微信、企微智能机器人、公众号）/ 飞书 / 钉钉 / QQ / Matrix 等平台的机器人，例如与 ChatGPT (GPT)、DeepSeek、Dify、n8n、Langflow、Coze、Claude、Gemini、GLM、Ollama、SiliconFlow、Kimi、openclaw/hermes agent、Multica"
  },
  {
    "repo": "magnitudedev/magnitude",
    "lang": "Rust",
    "today": 1741,
    "stars": 16565,
    "desc": "开源推理引擎，可将模型分布到您的 GPU、RAM 和 SSD 上，以便在日常使用的 Mac 和 PC 上运行。适用于 Apple Silicon、NVIDIA、AMD、Intel 或仅 CPU。"
  },
  {
    "repo": "mksglu/context-mode",
    "lang": "JavaScript",
    "today": 438,
    "stars": 35888,
    "desc": "免费的本地插件，可将工具输出排除在您的编码代理的上下文窗口之外。沙盒和 SQLite FTS5 搜索，上下文中的字节数减少 99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "forcedotcom/sf-skills",
    "lang": "Python",
    "today": 6,
    "stars": 1366,
    "desc": "Salesforce 精选的用于构建应用程序的代理技能合集。针对 Agentforce Vibes 进行了优化，兼容所有 AI 工具。"
  },
  {
    "repo": "NousResearch/hermes-agent",
    "lang": "Python",
    "today": 384,
    "stars": 270275,
    "desc": "与您共同成长的代理商"
  },
  {
    "repo": "hindsightai/hindsight",
    "lang": "Python",
    "today": 2235,
    "stars": 69710,
    "desc": "Hindsight：会学习的代理记忆"
  },
  {
    "repo": "XiaomingX/ai-money-maker-handbook",
    "lang": "CSS",
    "today": 1184,
    "stars": 11090,
    "desc": "AI 副业赚钱大集合，教你如何利用 AI 做一些副业项目，赚取更多额外收益。通过人工智能副业赚钱的终极指南：了解如何利用人工智能从事一些很酷的副业，并赚取一些额外收入。查看英文版，了解更多信息。"
  },
  {
    "repo": "zed-industries/gpui",
    "lang": "Rust",
    "today": 948,
    "stars": 4607,
    "desc": "一个适用于 Rust 的 GPU 加速开源 UI 框架，结合了即时模式和保留模式。🚀"
  },
  {
    "repo": "koala73/worldmonitor",
    "lang": "TypeScript",
    "today": 239,
    "stars": 92325,
    "desc": "开源实时全球情报仪表板、REST API和MCP服务器——实时地缘政治、冲突、航运咽喉要道、市场和国家风险。"
  },
  {
    "repo": "MiniMax-AI/minimax-code",
    "lang": "TypeScript",
    "today": 201,
    "stars": 3025,
    "desc": "MiniMax Code：在成本和注意力受限的情况下提供智能"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 232331,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158885,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，它驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188434,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 137890,
    "lang": "Rust",
    "desc": "在终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109881,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71615,
    "lang": "Python",
    "desc": "🌟多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61986,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61720,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50687,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31146,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 336023,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 344472,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 320911,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 206795,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147575,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 124024,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 83266,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 107485,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 65659,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 79242,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的客服代表技能"
  }
];
