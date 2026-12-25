// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-26）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-26",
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
    "date": "2026-12-25",
    "title": "Perplexity 向付费用户赠送约 1000 美元编程智能体额度，2027 年 1 月 2 日到期",
    "desc": "IT之家 12 月 25 日消息，Perplexity 面向付费用户推出假期限时赠送活动，为其编程智能体提供 10 万点额外额度，价值约 1,000 美元（IT之家注：现汇率约合 6,689 元人民币）。这部分额度独立于…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/753.htm"
  },
  {
    "date": "2026-12-25",
    "title": "AI 数据中心扩张引发争议：日本印西市数据中心遭居民起诉，距离公寓楼仅 11 米",
    "desc": "IT之家 12 月 25 日消息，据路透社 11 月 25 日报道，日本千叶县印西市一座正在建设的数据中心引发周边居民反对。由于项目建筑高度约 52 米，距离附近住宅楼仅约 11 米，居民担心其影响居住环境，并已对项目审…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/762.htm"
  },
  {
    "date": "2026-12-25",
    "title": "科技爱好者周刊（第 425 期）：数学末日",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 成都新建成的一个社区公园，取名为\"墙墙猫…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-425.html"
  },
  {
    "date": "2026-12-25",
    "title": "腾讯云AI网关新版本发布，云原生服务治理能力延伸至Agent时代",
    "desc": "模型、MCP、Agent三大网关合一",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519436.html"
  },
  {
    "date": "2026-12-25",
    "title": "罕见，马斯克刚收购了一家德国公司",
    "desc": "“需要制造制造机器的机器”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519455.html"
  },
  {
    "date": "2026-12-25",
    "title": "谁也没想到，最懂中国企业安全的数字员工，竟被中国联通搞出来了",
    "desc": "脏数据清洗、网页开发一句话搞定",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519467.html"
  },
  {
    "date": "2026-12-25",
    "title": "卡帕西遭Hermes主创怒怼！Anthropic被曝限制员工参与开放AI研究",
    "desc": "Adam之父也差点丢饭碗",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519486.html"
  },
  {
    "date": "2026-12-25",
    "title": "腾讯云联合MiniMax完成20余项沙箱优化，为大模型强化学习提速",
    "desc": "点击查看详情。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519501.html"
  },
  {
    "date": "2026-12-18",
    "title": "科技爱好者周刊（第 424 期）：Awesome 仓库不再 awesome",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 广州琶洲艺术馆的原址是水处理厂，留下了7…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html"
  }
];

export const models = [
  {
    "vendor": "MoonshotAI",
    "name": "Kimi K3.2 Flash",
    "date": "2026-12-25",
    "desc": "Kimi K3，上下文 1049k。",
    "url": "https://openrouter.ai/moonshotai/kimi-k3.2-flash"
  },
  {
    "vendor": "Tencent",
    "name": "Hy4.1 flash",
    "date": "2026-12-24",
    "desc": "Hy4，上下文 1049k。",
    "url": "https://openrouter.ai/tencent/hy4.1-flash"
  },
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
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），基于 DeepSeek-V4-Flash-Base 进行后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的一个 2840 亿参数混合专家模型（130 亿参数处于激活状态），基于 DeepSeek-V4-Flash-Base 进行后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4:free"
  }
];

export const trending = [
  {
    "repo": "ccch1mneyyy/dsh-Go",
    "lang": "Dart",
    "today": 2386,
    "stars": 77059,
    "desc": "dsh-go — DeepSeek Harness Claude Code Codex Antigravity等Agent装进口袋：手机本机运行，也能遥控你的电脑。"
  },
  {
    "repo": "google-gemini/demolab",
    "lang": "JavaScript",
    "today": 882,
    "stars": 9950,
    "desc": "用于构建和重现Gemini模型演示的技能、提示和脚本"
  },
  {
    "repo": "alibaba/open-code-review",
    "lang": "Go",
    "today": 455,
    "stars": 61148,
    "desc": "安全、快速、高效，经阿里巴巴规模的实战检验。混合架构代码审查工具：确定性管道 + LLM 代理、精确的行级注释、内置多语言规则集（NPE、线程安全、XSS、SQL 注入），兼容 OpenAI 和 Anthropic。"
  },
  {
    "repo": "mlflow/mlflow",
    "lang": "Python",
    "today": 95,
    "stars": 30194,
    "desc": "面向代理、LLM 和 ML 模型的开源 AI 工程平台。MLflow使各种规模的团队都能够调试、评估、监控和优化生产级AI应用程序，同时控制成本并管理对模型和数据的访问。"
  },
  {
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "lang": "Python",
    "today": 1963,
    "stars": 171337,
    "desc": "一种 AI 技能，为跨多个平台构建专业的 UI/UX 提供设计智能。"
  },
  {
    "repo": "kalil0321/reverse-api-engineer",
    "lang": "Python",
    "today": 1522,
    "stars": 11049,
    "desc": "将任何网站反向工程为类型化 API 客户端。可与 Claude Code、Codex、Cursor 和 OpenCode 配合使用。"
  },
  {
    "repo": "Gamer92000/echo-dot-assist",
    "lang": "C",
    "today": 293,
    "stars": 3604,
    "desc": "将亚马逊 Echo（Echo Dot 3、Echo Dot 2、Echo 2）变为本地 Home Assistant 语音卫星。保留亚马逊的麦克风处理和唤醒词引擎，用一个使用 ESPHome 或 Wyoming 的小型 C 守护进程取代 Alexa。通过 Music Assistant、蓝牙音箱和代理实现多房间音乐，无需云端。"
  },
  {
    "repo": "ccch1mneyyy/dsh-TUI",
    "lang": "TypeScript",
    "today": 55,
    "stars": 9575,
    "desc": "DSH 官方首推的 TUI 插件——高性能、低占用、可爱像素鲸鱼、流畅鼠标交互。通过 npm 一键安装。/ DSH 官方首推的 TUI 插件，高性能低占用，可爱像素鲸鱼，流畅鼠标交互，npm 一键安装"
  },
  {
    "repo": "pydantic/monty",
    "lang": "Rust",
    "today": 281,
    "stars": 10097,
    "desc": "一个用 Rust 编写的安全 Python 沙盒，用于运行 AI 编写的代码。"
  },
  {
    "repo": "armanlife/arman-vpn-client",
    "lang": "Go",
    "today": 396,
    "stars": 2292,
    "desc": "适用于 Android、Windows、macOS 和 Linux 的非官方 Firefox VPN 客户端。可与您的 Mozilla 账户配合使用。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 236237,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160423,
    "lang": "TypeScript",
    "desc": "Claude Code 是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理 Git 工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188724,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 140033,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110261,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71864,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62038,
    "lang": "Python",
    "desc": "用于自主式人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62252,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50995,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31564,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 343597,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 357359,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 328614,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 212166,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149345,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126723,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 87523,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 114043,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 68420,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 84364,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的客服代表技能"
  }
];
