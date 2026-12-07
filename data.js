// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-07）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-07",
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
    "date": "2026-12-07",
    "title": "华为 MatePad Pro Max 等平板 HarmonyOS 7.0.0.130 新版本详情公布，含 AI 快捷栏、待机屏保等",
    "desc": "IT之家 12 月 7 日消息，华为 MatePad Pro Max 等平板已于本月初率先推送了鸿蒙 HarmonyOS 7.0.0.130 版本升级，实装了 AI 快捷栏功能，同时还带来了多屏协同解锁能力。IT之家注意…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/840.htm"
  },
  {
    "date": "2026-12-07",
    "title": "遇事不决问妈祖：开发者利用苹果 AirPods 运动传感器打造闽南民俗掷筊 App“博杯”",
    "desc": "IT之家 12 月 7 日消息，在闽南传统民间信仰中，人们经常通过“掷筊”的方式向妈祖等神明以及自家祖先请示。日常生活中，也有人使用硬币、橡皮擦、鞋子等物品代替传统筊杯。如今，有开发者 @yetone 推出了一款名为《博…",
    "source": "IT之家",
    "url": "https://www.ithome.com/1/037/842.htm"
  },
  {
    "date": "2026-12-06",
    "title": "黄仁勋，硅谷最后的古典CEO，站在二次出局路口",
    "desc": "皮衣换成了夹克，没变的是面临的危机。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515585.html"
  },
  {
    "date": "2026-12-06",
    "title": "MSRA全新开源Agent框架，一个bash跑赢御三家官方Harness",
    "desc": "Agent框架也有苦涩的教训",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515599.html"
  },
  {
    "date": "2026-12-05",
    "title": "上世纪国产Agent论文火了！满篇当今AI热词，武汉理工出品",
    "desc": "1999年，Agent就得有记忆了",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515519.html"
  },
  {
    "date": "2026-12-05",
    "title": "Claude预训练loss曲线公开！烧掉的算力远低预期",
    "desc": "Anthropic公开历代Claude训练底牌",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515539.html"
  },
  {
    "date": "2026-12-05",
    "title": "DeepSeek爆改成循环Transformer！4张GPU就能循环8轮",
    "desc": "循环放进编码器，真的更有用吗？",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/515552.html"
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
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队的开放权重多模态模型，与 Qwen4 Max 采用相同的架构。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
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
    "desc": "Step 5 是 StepFun 最新的旗舰级代理工作模型，基于稀疏的混合专家 (MoE) 架构构建，具有 270 亿个激活参数和 6000 亿个总参数，上下文 1049k。",
    "url": "https://openrouter.ai/stepfun/step-5"
  },
  {
    "vendor": "inclusionAI",
    "name": "LingSante 3.1 Air VL",
    "date": "2026-11-26",
    "desc": "LingSante 3，上下文 131k。",
    "url": "https://openrouter.ai/inclusionai/lingsante-3.1-air-vl"
  },
  {
    "vendor": "inclusionAI",
    "name": "Ling 3.2 Air",
    "date": "2026-11-25",
    "desc": "Ling-3，上下文 262k。",
    "url": "https://openrouter.ai/inclusionai/ling-3.2-air"
  }
];

export const trending = [
  {
    "repo": "Niko1221/Strata",
    "lang": "C++",
    "today": 1170,
    "stars": 54097,
    "desc": "在任何消费级硬件上运行大型 AI 模型：一键安装，适用于 Windows/Linux/Mac。Strata 推理引擎支持所有英特尔、AMD、Nvidia 和苹果硬件。"
  },
  {
    "repo": "bitcoin/bitcoin",
    "lang": "C++",
    "today": 276,
    "stars": 91733,
    "desc": "Bitcoin Core集成/暂存树"
  },
  {
    "repo": "andrewyng/openworker",
    "lang": "Python",
    "today": 427,
    "stars": 21419,
    "desc": "暂无项目简介。"
  },
  {
    "repo": "jundot/omlx",
    "lang": "Python",
    "today": 306,
    "stars": 24778,
    "desc": "适用于 Apple Silicon 的 LLM 推理服务器，具备连续批处理和 SSD 缓存功能——从 macOS 菜单栏进行管理"
  },
  {
    "repo": "jesdga95/basalt",
    "lang": "C++",
    "today": 304,
    "stars": 3468,
    "desc": "针对 NVIDIA Blackwell 优化的本地推理引擎"
  },
  {
    "repo": "Infisical/infisical",
    "lang": "TypeScript",
    "today": 702,
    "stars": 32621,
    "desc": "Infisical是一个开源平台，用于保护密钥、证书、访问权限和AI代理。"
  },
  {
    "repo": "ChromeDevTools/chrome-devtools-mcp",
    "lang": "TypeScript",
    "today": 405,
    "stars": 61378,
    "desc": "适用于编码代理的 Chrome DevTools"
  },
  {
    "repo": "RinDig/icm-architect",
    "lang": "Python",
    "today": 2723,
    "stars": 7396,
    "desc": "代理技能：将任何流程、想法或问题设计成 ICM 工作区（文件夹结构作为代理架构），或将现有文件夹重构为一个工作区"
  },
  {
    "repo": "unslothai/unsloth",
    "lang": "Python",
    "today": 476,
    "stars": 81693,
    "desc": "用于运行和训练 LLM 和扩散模型的本地 UI。支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、MiniMax-H3、Gemma 4、FLUX 等。"
  },
  {
    "repo": "thesysdev/openui",
    "lang": "TypeScript",
    "today": 1056,
    "stars": 19399,
    "desc": "生成式UI的开放标准"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 231430,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158352,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码和处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188319,
    "lang": "Python",
    "desc": "AutoGPT为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 137486,
    "lang": "Rust",
    "desc": "在终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109705,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将 Gemini 的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71578,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61973,
    "lang": "Python",
    "desc": "用于自主人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61584,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI使代理能够无缝协作，应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50590,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31076,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 333955,
    "lang": "Shell",
    "desc": "一个行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 341313,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 317753,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对 Claude Code、Codex、Opencode、Cursor 等工具的技能、直觉、记忆、安全性和“研究先行”开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 205174,
    "lang": "Python",
    "desc": "客服代表技能的公开存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147092,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 123089,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 81480,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 104616,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 64798,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 77741,
    "lang": "Python",
    "desc": "可从文本中去除人工智能生成写作迹象的客服代表技能"
  }
];
