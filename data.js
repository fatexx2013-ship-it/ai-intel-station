// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-08）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-08",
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
    "date": "2026-12-08",
    "title": "英伟达股价承压：20 年来首次推迟提交季报，周一美股收盘报跌 5.72%",
    "desc": "IT之家 12 月 8 日消息，英伟达股价再度承压，在美国东部时间 12 月 7 日 16 点（北京时间 12 月 8 日凌晨 5 点）美股收盘时，英伟达股价再度下降 5.72%，盘中一度下跌超 7%，当前市值为 3.1…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/038/543.htm"
  },
  {
    "date": "2026-12-08",
    "title": "消息称蚂蚁整合灵光阿宝，加码个人智能体",
    "desc": "IT之家 12 月 8 日消息，据《科创板日报》今天报道，蚂蚁集团进一步聚焦 Personal Agent（个人智能体）领域的产品探索，近日已整合灵光、阿宝产研团队，成立新的灵光团队，以更集中地投入个人智能体产品创新。新…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/038/545.htm"
  },
  {
    "date": "2026-12-08",
    "title": "比亚迪11月销量超50万辆创新高 连续7个月同比增长",
    "desc": "比亚迪当月新能源汽车销量达500170辆，同比增长4.16%，连续7个月实现单月销量同比增长",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515899.html"
  },
  {
    "date": "2026-12-08",
    "title": "比亚迪董事长兼总裁王传福与匈牙利总理毛焦尔·彼得会面，深耕欧洲新能源产业布局",
    "desc": "比亚迪将继续加大在匈牙利的投资与运营投入，深化本土产业链合作",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515904.html"
  },
  {
    "date": "2026-12-08",
    "title": "OmAI正式发布面向物理AI的VLX-Decide决策模型，构建完整端侧通用大脑底座",
    "desc": "OmAI联汇正式发布全新端侧原生多模态模型——VLX-Decide",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515914.html"
  },
  {
    "date": "2026-12-08",
    "title": "阿里视频合体首作给我看爽了！HappyWan实测准SOTA，LibTV联合首发",
    "desc": "45秒直出、70个全模态参考",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515917.html"
  },
  {
    "date": "2026-12-08",
    "title": "当算力狂奔，谁来调度数据中心的&#8221;算电热冷&#8221;？",
    "desc": "光合智能物理 AI 引擎，重构算力基础设施“确定性”",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515936.html"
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
    "vendor": "Tinsel Alpha",
    "name": "tinsel-alpha",
    "date": "2026-12-04",
    "desc": "Tinsel Alpha 是一款用于高强度编码和工具使用任务的小型模型，上下文 1049k。",
    "url": "https://openrouter.ai/stealth/tinsel-alpha"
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
    "vendor": "ScaleDown",
    "name": "Toolcall (free)",
    "date": "2026-12-01",
    "desc": "Toolcall 是 ScaleDown 的约束解码模型 (CDM)，上下文 1000k。",
    "url": "https://openrouter.ai/scaledown/toolcall:free"
  },
  {
    "vendor": "StepFun",
    "name": "Step 5",
    "date": "2026-11-30",
    "desc": "Step 5 是 StepFun 最新的旗舰级代理工作模型，基于稀疏的专家混合 (MoE) 架构构建，具有 270 亿个激活参数和 6000 亿个总参数。，上下文 1049k。",
    "url": "https://openrouter.ai/stepfun/step-5"
  },
  {
    "vendor": "inclusionAI",
    "name": "LingSante 3.1 Air VL",
    "date": "2026-11-26",
    "desc": "LingSante 3，上下文 131k。",
    "url": "https://openrouter.ai/inclusionai/lingsante-3.1-air-vl"
  }
];

export const trending = [
  {
    "repo": "RinDig/icm-architect",
    "lang": "Python",
    "today": 1293,
    "stars": 9261,
    "desc": "代理技能：将任何流程、想法或问题设计成 ICM 工作空间（文件夹结构作为代理架构），或将现有文件夹重构为一个工作空间"
  },
  {
    "repo": "Niko1221/Strata",
    "lang": "C++",
    "today": 2852,
    "stars": 56763,
    "desc": "在任何消费级硬件上运行大型 AI 模型：一键安装，适用于 Windows/Linux/Mac。Strata 推理引擎支持所有英特尔、AMD、Nvidia 和苹果硬件。"
  },
  {
    "repo": "bitcoin/bitcoin",
    "lang": "C++",
    "today": 573,
    "stars": 92136,
    "desc": "Bitcoin Core 集成/暂存树"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 1306,
    "stars": 20931,
    "desc": "生成式UI的开放标准"
  },
  {
    "repo": "Infisical/infisical",
    "lang": "TypeScript",
    "today": 582,
    "stars": 33197,
    "desc": "Infisical是一个开源平台，用于保护密钥、证书、访问权限和AI代理。"
  },
  {
    "repo": "jesdga95/basalt",
    "lang": "C++",
    "today": 523,
    "stars": 4219,
    "desc": "针对 NVIDIA Blackwell 优化的本地推理引擎"
  },
  {
    "repo": "magnitudedev/magnitude",
    "lang": "Rust",
    "today": 1026,
    "stars": 12134,
    "desc": "开源推理引擎，可将模型分散到您的 GPU、RAM 和 SSD 中，以便在日常使用的 Mac 和 PC 上运行。适用于 Apple Silicon、NVIDIA、AMD、Intel，或仅使用 CPU。"
  },
  {
    "repo": "unslothai/unsloth",
    "lang": "Python",
    "today": 483,
    "stars": 82238,
    "desc": "用于运行和训练 LLM 和扩散模型的本地 UI。支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、MiniMax-H3、Gemma 4、FLUX 等。"
  },
  {
    "repo": "jundot/omlx",
    "lang": "Python",
    "today": 305,
    "stars": 25066,
    "desc": "适用于 Apple Silicon 的 LLM 推理服务器，具备连续批处理和 SSD 缓存功能——从 macOS 菜单栏进行管理"
  },
  {
    "repo": "lukasz-madon/awesome-remote-job",
    "lang": "—",
    "today": 1780,
    "stars": 54684,
    "desc": "精选的优质远程工作和资源列表。灵感来自 https://github.com/vinta/awesome-python"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 231702,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158468,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令完成。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188352,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 137583,
    "lang": "Rust",
    "desc": "在终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109761,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71591,
    "lang": "Python",
    "desc": "🌟多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61977,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61621,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能体的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50623,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31091,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 334600,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 342287,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 318781,
    "lang": "JavaScript",
    "desc": "代理工具性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究优先开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 205639,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147177,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用——免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 123390,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 82068,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 105819,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 65067,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 78140,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作迹象的代理技能"
  }
];
