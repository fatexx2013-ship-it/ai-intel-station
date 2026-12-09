// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-09）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-09",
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
    "date": "2026-12-09",
    "title": "诺贝尔和平奖得主联名呼吁 AI 从业者划定技术红线，越线就离职",
    "desc": "IT之家 12 月 9 日消息，据路透社报道，诺贝尔和平奖得主德米特里 · 穆拉托夫（Dmitry Muratov）以及四个获诺贝尔和平奖的反核组织领导人，正敦促人工智能（AI）实验室的员工为 AI 发展划定“红线”。在…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/039/118.htm"
  },
  {
    "date": "2026-12-09",
    "title": "最强 AI PPT 盲测模型：Manus 2.0 力压 Claude Opus 5.5，拿下四项全球第一",
    "desc": "IT之家 12 月 9 日消息，DesignArena 背后团队 Intelligence 于 12 月 7 日发布最新 AI PPT 幻灯片排行榜，Manus 2.0（于 9 月 28 日发布）以 1,315 的 El…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/039/119.htm"
  },
  {
    "date": "2026-12-09",
    "title": "千问创作上线HappyWan，首次生成限时免费",
    "desc": "千问创作首发上线阿里新一代视频生成大模型HappyWan",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516091.html"
  },
  {
    "date": "2026-12-08",
    "title": "芯片级抗量子安全底座来了！科技巨头呼吁的密码升级，国内已有公司跑通底层固件",
    "desc": "守护从终端到边缘的核心数据资产",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515980.html"
  },
  {
    "date": "2026-12-08",
    "title": "倒计时1天！明天一起MEET2027！",
    "desc": "就在明天，不见不散！",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515992.html"
  },
  {
    "date": "2026-12-08",
    "title": "打工人免费嘴替！我用网易AI输入神器把打字外包，15秒直出排版",
    "desc": "站到人与AI第一次交换意图的入口",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516032.html"
  },
  {
    "date": "2026-12-08",
    "title": "全球智算网络跑出杭州黑马！95后团队手握超20万卡智算实战，带智算网络全链路硬核亮相迪拜",
    "desc": "把中国智算实战经验带向全球",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516051.html"
  },
  {
    "date": "2026-12-04",
    "title": "科技爱好者周刊（第 422 期）：Anthropic 员工如何看待 AI",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都的蜀锦文化馆，用红砖模拟锦缎的纹理，…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-422.html"
  },
  {
    "date": "2026-11-27",
    "title": "科技爱好者周刊（第 421 期）：AI 的疯狂造富",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 本周，小鹏公司展示它的人形机器人。（vi…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/11/weekly-issue-421.html"
  }
];

export const models = [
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
  },
  {
    "vendor": "Amazon Ergo",
    "name": "ergo-1.0",
    "date": "2026-12-02",
    "desc": "Amazon Ergo 是一款为企业代理和软件开发工作构建的开放权重代理推理模型，上下文 1049k。",
    "url": "https://openrouter.ai/amazon/ergo-1.0"
  },
  {
    "vendor": "Amazon Ergo (TEE)",
    "name": "ergo-1.0:tee",
    "date": "2026-12-02",
    "desc": "Amazon Ergo 是一款为企业代理和软件开发工作构建的开放权重代理推理模型，上下文 1049k。",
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
    "repo": "ChromeDevTools/chrome-devtools-mcp",
    "lang": "TypeScript",
    "today": 398,
    "stars": 62363,
    "desc": "适用于编码代理的 Chrome DevTools"
  },
  {
    "repo": "helm/helm",
    "lang": "Go",
    "today": 23,
    "stars": 30769,
    "desc": "Kubernetes 包管理器"
  },
  {
    "repo": "RinDig/icm-architect",
    "lang": "Python",
    "today": 1709,
    "stars": 10177,
    "desc": "代理技能：将任何流程、想法或问题设计成 ICM 工作区（文件夹结构作为代理架构），或将现有文件夹重构为一个工作区"
  },
  {
    "repo": "ruvnet/ruflo",
    "lang": "TypeScript",
    "today": 129,
    "stars": 83491,
    "desc": "🌊 原创的代理工具。部署智能多主体群组，协调自主工作流，并构建对话式人工智能系统。具备自适应记忆、自学习智能、联邦、向量RAG集成以及原生Claude Code/Codex/Hermes等众多集成功能"
  },
  {
    "repo": "prettier/prettier",
    "lang": "JavaScript",
    "today": 19,
    "stars": 52742,
    "desc": "Prettier 是一款有主见的代码格式化工具。"
  },
  {
    "repo": "fluxcd/flux2",
    "lang": "Go",
    "today": 13,
    "stars": 8740,
    "desc": "适用于 Kubernetes 的开放式、可扩展的持续交付解决方案。由 GitOps Toolkit 提供支持。"
  },
  {
    "repo": "rohitg00/ai-engineering-from-scratch",
    "lang": "Python",
    "today": 219,
    "stars": 82531,
    "desc": "学习人工智能工程！学起来。构建它。为他人交付它。"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 1187,
    "stars": 21708,
    "desc": "生成式UI的开放标准"
  },
  {
    "repo": "elastic/elasticsearch",
    "lang": "Java",
    "today": 18,
    "stars": 79134,
    "desc": "免费且开源的分布式 RESTful 搜索引擎"
  },
  {
    "repo": "nodejs/node",
    "lang": "JavaScript",
    "today": 45,
    "stars": 123765,
    "desc": "Node.js JavaScript 运行时 ✨🐢🚀✨"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 231891,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158556,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，驻留在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来完成。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188379,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 137692,
    "lang": "Rust",
    "desc": "在您的终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109799,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71600,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61979,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61641,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50643,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31116,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 335115,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 343036,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 319671,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 206015,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147331,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 123617,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 82491,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 106410,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 65271,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 78492,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的代理技能"
  }
];
