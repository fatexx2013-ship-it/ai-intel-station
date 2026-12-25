// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-25）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-25",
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
    "title": "马斯克砸 1640 亿美元建 4 大 AI 算力基地：SpaceX 疯狂扩张背后，全美多地居民说“不”",
    "desc": "IT之家 12 月 25 日消息，科技媒体 Business Insider 昨日（12 月 24 日）发布博文，报道称全球首富埃隆 · 马斯克（Elon Musk）正在全美加速铺开 AI 算力版图，但遭到当地居民的强烈…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/268.htm"
  },
  {
    "date": "2026-12-25",
    "title": "曝黑客用智能体攻击或探测 51 个美国政府机构，还成功入侵国防供应商",
    "desc": "IT之家 12 月 25 日消息，据外媒 Cyberscoop 报道，当地时间 23 日，网络安全公司 SOCRadar 公布的研究显示，使用开源黑客框架的自主 AI 智能体曾对 51 个美国政府机构展开攻击或探测，并成…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/047/271.htm"
  },
  {
    "date": "2026-12-24",
    "title": "Claude Code之父自曝已告别命令行",
    "desc": "95%任务在云端运行",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519147.html"
  },
  {
    "date": "2026-12-24",
    "title": "马斯克改写Robotaxi游戏规则！特斯拉Cybercab开启个人车主交付",
    "desc": "售价20万元一台",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519293.html"
  },
  {
    "date": "2026-12-24",
    "title": "AI4S卷起主观能动性！北大系团队推出科研Personal Agent Fili，一路从论文追踪干到实验台",
    "desc": "开源RSI4S-Bench，实测科研Agent递归自我改进",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519301.html"
  },
  {
    "date": "2026-12-24",
    "title": "全球第一！国产AI打破新药结构预测天花板，首选成功率达82%",
    "desc": "亮出中国版“AI联合科学家”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519324.html"
  },
  {
    "date": "2026-12-24",
    "title": "芯、光、屏首次同步升级！海信E8T系列发布，“十年最强影游旗舰”登场",
    "desc": "12月23日，海信举办以“致敬电影&#038;游戏发烧友”为主题的2027年度新品发布会",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/519330.html"
  },
  {
    "date": "2026-12-18",
    "title": "科技爱好者周刊（第 424 期）：Awesome 仓库不再 awesome",
    "desc": "这里记录每周值得分享的科技内容，周五发布。 本杂志开源，欢迎投稿。另有《谁在招人》服务，发布程序员招聘信息。合作请邮件联系（yifeng.ruan@gmail.com）。 封面图 广州琶洲艺术馆的原址是水处理厂，留下了7…",
    "source": "阮一峰周刊",
    "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html"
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
    "desc": "INTELLECT-4 是 Prime Intellect 推出的 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4"
  },
  {
    "vendor": "Prime Intellect",
    "name": "INTELLECT-4 (free)",
    "date": "2026-12-19",
    "desc": "INTELLECT-4 是 Prime Intellect 推出的 2840 亿参数混合专家模型（130 亿参数处于激活状态），在 DeepSeek-V4-Flash-Base 的基础上进行了后训练，用于长时间运行的代理工作。，上下文 1049k。",
    "url": "https://openrouter.ai/prime-intellect/intellect-4:free"
  },
  {
    "vendor": "Meta",
    "name": "Muse Glimmer 1.5",
    "date": "2026-12-19",
    "desc": "缪斯微光 1，上下文 1049k。",
    "url": "https://openrouter.ai/meta/muse-glimmer-1.5"
  }
];

export const trending = [
  {
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "lang": "Python",
    "today": 1251,
    "stars": 170054,
    "desc": "一种 AI 技能，为跨多个平台构建专业的 UI/UX 提供设计智能。"
  },
  {
    "repo": "google-gemini/demolab",
    "lang": "JavaScript",
    "today": 560,
    "stars": 9401,
    "desc": "用于构建和重现 Gemini 模型演示的技能、提示和脚本"
  },
  {
    "repo": "google/skills",
    "lang": "Python",
    "today": 267,
    "stars": 27454,
    "desc": "适用于 Google 产品和技术的客服代表技能"
  },
  {
    "repo": "NVIDIA/NOCA",
    "lang": "Python",
    "today": 1669,
    "stars": 12317,
    "desc": "NVIDIA Open Computer Agent (NOCA)：一种计算机使用代理和 CLI，用于隔离目标机器上的桌面、浏览器和终端工作流。"
  },
  {
    "repo": "earendil-works/pi",
    "lang": "TypeScript",
    "today": 422,
    "stars": 129400,
    "desc": "AI 代理工具包：统一的 LLM API、代理循环、TUI、编码代理 CLI"
  },
  {
    "repo": "stablyai/orca",
    "lang": "TypeScript",
    "today": 3035,
    "stars": 210820,
    "desc": "Orca 让您可以使用自己的订阅（例如 Claude Code、Grok、Agy、Codex）来运行一组机器人。适用于桌面端、移动端和远程运行时。"
  },
  {
    "repo": "kalil0321/reverse-api-engineer",
    "lang": "Python",
    "today": 986,
    "stars": 10016,
    "desc": "将任何网站反向工程为类型化 API 客户端。可与 Claude Code、Codex、Cursor 和 OpenCode 配合使用。"
  },
  {
    "repo": "f/prompts.chat",
    "lang": "MDX",
    "today": 127,
    "stars": 181122,
    "desc": "原名：Awesome ChatGPT Prompts。分享、发现和收集来自社区的提示。免费且开源——为您的组织自托管，享有完全的隐私。"
  },
  {
    "repo": "hacksider/Deep-Live-Cam",
    "lang": "Python",
    "today": 450,
    "stars": 101914,
    "desc": "实时换脸，只需一张照片即可一键生成视频换脸"
  },
  {
    "repo": "alibaba/open-code-review",
    "lang": "Go",
    "today": 444,
    "stars": 60854,
    "desc": "安全、快速、高效，经阿里巴巴规模的实战检验。混合架构代码审查工具：确定性管道 + LLM 代理、精确的行级注释、内置多语言规则集（NPE、线程安全、XSS、SQL 注入），兼容 OpenAI 和 Anthropic。"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 236011,
    "lang": "Rust",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 160346,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188715,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 139930,
    "lang": "Rust",
    "desc": "在您的终端中运行的编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 110234,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71854,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 62038,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 62226,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50982,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31538,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 343335,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 356935,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 328158,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 211897,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 149282,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 126628,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 87366,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 113910,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 68307,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 84197,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的客服代表技能"
  }
];
