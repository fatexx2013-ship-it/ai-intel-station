// AI 情报站 — 数据文件（由 scripts/update-data.mjs 自动生成于 2026-12-10）
// news: AI 新闻（中文 RSS：机器之心/量子位/IT之家）
// models: OpenRouter 最新上架模型（描述已汉化）
// trending: GitHub 今日热门（含总星数，描述已汉化）
// agentFrameworks / skills: 固定榜单，自动刷新星数（描述已汉化）

export const meta = {
  "generatedAt": "2026-12-10",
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
    "title": "浙大校友三年2夺NeurIPS最佳论文！英伟达开源模型加冕",
    "desc": "整个11月都焦头烂额的英伟达，在12月迎来了学术界的最高认可。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516163.html"
  },
  {
    "date": "2026-12-09",
    "title": "暗讽Dario！微软CEO最新长文：光往数据中心塞天才，建不起前沿经济体",
    "desc": "构建智能的前沿，以及用智能去构建的前沿",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516185.html"
  },
  {
    "date": "2026-12-09",
    "title": "AI4S升温，传统超算与智算需要深度融合｜太初元碁@MEET2027",
    "desc": "技术闭环始终取决于核心业务场景。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516191.html"
  },
  {
    "date": "2026-12-09",
    "title": "抽卡自由了！15秒2K大片仅需2毛，秘塔把AI视频干到1分钱/秒",
    "desc": "白菜价满血MiniMax H3",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516214.html"
  },
  {
    "date": "2026-12-09",
    "title": "国产灵巧手赛道跑出黑马！成立半年，在迪拜爆火！",
    "desc": "高端腱绳驱动灵巧手，至今仍是一门少数玩家才能做的生意。这也暴露了物理AI竞争的另一面：算法再强，硬件上的功课也省不了。",
    "source": "量子位",
    "url": "https://www.qbitai.com/2026/12/516225.html"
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
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队推出的开放权重多模态模型，基于与 Qwen4 Max 相同的架构构建。，上下文 1049k。",
    "url": "https://openrouter.ai/qwen/qwen4-35b-a3b"
  },
  {
    "vendor": "Qwen",
    "name": "Qwen4 35B A3B (TEE)",
    "date": "2026-12-04",
    "desc": "Qwen4-35B-A3B 是阿里巴巴 Qwen 团队推出的开放权重多模态模型，基于与 Qwen4 Max 相同的架构构建。，上下文 1049k。",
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
    "repo": "magnitudedev/magnitude",
    "lang": "Rust",
    "today": 1598,
    "stars": 15508,
    "desc": "开源推理引擎，可将模型分布在您的 GPU、RAM 和 SSD 上，以便在日常使用的 Mac 和 PC 上运行。适用于 Apple Silicon、NVIDIA、AMD、Intel，或仅使用 CPU。"
  },
  {
    "repo": "BitterSecurity/Decepticon",
    "lang": "Python",
    "today": 601,
    "stars": 10297,
    "desc": "用于红队的自主黑客代理"
  },
  {
    "repo": "unslothai/unsloth",
    "lang": "Python",
    "today": 344,
    "stars": 83046,
    "desc": "用于运行和训练 LLM 和扩散模型的本地 UI。支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、MiniMax-H3、Gemma 4、FLUX 等。"
  },
  {
    "repo": "hindsightai/hindsight",
    "lang": "Python",
    "today": 1573,
    "stars": 68880,
    "desc": "Hindsight：会学习的代理记忆"
  },
  {
    "repo": "ruvnet/ruflo",
    "lang": "TypeScript",
    "today": 465,
    "stars": 83956,
    "desc": "🌊 原生代理工具。部署智能多参与者群组，协调自主工作流，并构建对话式人工智能系统。具备自适应记忆、自学习智能、联邦、向量RAG集成以及原生Claude Code/Codex/Hermes等众多集成功能"
  },
  {
    "repo": "mksglu/context-mode",
    "lang": "JavaScript",
    "today": 114,
    "stars": 35588,
    "desc": "免费的本地插件，可将工具输出排除在您的编码代理的上下文窗口之外。沙盒和SQLite FTS5搜索，上下文中的字节数减少99%。可与 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 以及另外 4 个代理配合使用。零遥测。"
  },
  {
    "repo": "PurpleDoubleD/locally-uncensored",
    "lang": "TypeScript",
    "today": 504,
    "stars": 6724,
    "desc": "适用于您桌面的多合一本地 AI 工作室：一款免费的开源应用程序，集聊天、图像和视频生成以及编码代理于一身。Windows 和 Linux。无需 Docker、无需终端、无需云。"
  },
  {
    "repo": "langbot-app/LangBot",
    "lang": "Python",
    "today": 265,
    "stars": 20999,
    "desc": "生产级多平台智能机器人开发平台/工作流、Agent、知识库编排、插件系统/Discord/Slack/LINE/Telegram/微信（企业微信、企微智能机器人、公众号）/飞书/钉钉/QQ/Matrix 等平台的机器人，例如与 ChatGPT (GPT)、DeepSeek、Dify、n8n、Langflow、Coze、Claude、Gemini、GLM、Ollama、SiliconFlow、Kimi、openclaw/hermes agent、Multica"
  },
  {
    "repo": "ethanplusai/sellbird",
    "lang": "Python",
    "today": 264,
    "stars": 10104,
    "desc": "Sellbird（前身为Harvey）：在您的Claude或ChatGPT套餐上运行的开源外联平台。该平台可查找公司和决策者，验证电子邮件，撰写个性化的陌生拜访电子邮件，发送邮件并处理回复。"
  },
  {
    "repo": "rancher/rancher",
    "lang": "Go",
    "today": 169,
    "stars": 26423,
    "desc": "完整的集装箱管理平台"
  }
];

export const agentFrameworks = [
  {
    "repo": "anomalyco/opencode",
    "stars": 232167,
    "lang": "TypeScript",
    "desc": "开源编码代理。"
  },
  {
    "repo": "anthropics/claude-code",
    "stars": 158746,
    "lang": "TypeScript",
    "desc": "Claude Code是一款智能编码工具，运行在您的终端中，能够理解您的代码库，并通过执行日常任务、解释复杂代码以及处理Git工作流来帮助您更快地编写代码——所有这些都通过自然语言命令来实现。"
  },
  {
    "repo": "Significant-Gravitas/AutoGPT",
    "stars": 188409,
    "lang": "Python",
    "desc": "AutoGPT 为您提供一支由人工智能专家组成的团队，负责研究、内容、销售和运营。使用托管平台，或使用您自己的基础设施和模型访问权限进行自托管。"
  },
  {
    "repo": "openai/codex",
    "stars": 137833,
    "lang": "Rust",
    "desc": "在您的终端中运行的轻量级编码代理"
  },
  {
    "repo": "google-gemini/gemini-cli",
    "stars": 109854,
    "lang": "TypeScript",
    "desc": "一款开源人工智能代理，将Gemini的强大功能直接带入您的终端。"
  },
  {
    "repo": "FoundationAgents/MetaGPT",
    "stars": 71608,
    "lang": "Python",
    "desc": "🌟 多智能体框架：首家人工智能软件公司，迈向自然语言编程"
  },
  {
    "repo": "microsoft/autogen",
    "stars": 61986,
    "lang": "Python",
    "desc": "用于自主型人工智能的编程框架"
  },
  {
    "repo": "crewAIInc/crewAI",
    "stars": 61679,
    "lang": "Python",
    "desc": "用于编排角色扮演型自主人工智能代理的框架。通过培养协作智能，CrewAI 使代理能够无缝协作，共同应对复杂任务。"
  },
  {
    "repo": "HKUDS/nanobot",
    "stars": 50667,
    "lang": "Python",
    "desc": "您的轻量级开源个人代理。"
  },
  {
    "repo": "openai/openai-agents-python",
    "stars": 31132,
    "lang": "Python",
    "desc": "一个轻量级、功能强大的多智能体工作流框架"
  }
];

export const skills = [
  {
    "repo": "obra/superpowers",
    "stars": 335710,
    "lang": "Shell",
    "desc": "行之有效的代理技能框架和软件开发方法。"
  },
  {
    "repo": "mattpocock/skills",
    "stars": 343959,
    "lang": "Shell",
    "desc": "真正工程师的技能。直接来自我的.agents目录。"
  },
  {
    "repo": "affaan-m/ECC",
    "stars": 320479,
    "lang": "JavaScript",
    "desc": "代理性能优化系统。针对Claude Code、Codex、Opencode、Cursor等工具的技能、直觉、记忆、安全性和研究先行开发。"
  },
  {
    "repo": "anthropics/skills",
    "stars": 206536,
    "lang": "Python",
    "desc": "客服代表技能的公共存储库"
  },
  {
    "repo": "Shubhamsaboo/awesome-llm-apps",
    "stars": 147503,
    "lang": "Python",
    "desc": "100 多个 AI 代理、代理技能和 RAG 应用 - 免费且开源。"
  },
  {
    "repo": "addyosmani/agent-skills",
    "stars": 123869,
    "lang": "JavaScript",
    "desc": "适用于 AI 编码代理的生产级工程技能。"
  },
  {
    "repo": "mvanhorn/last30days-skill",
    "stars": 82997,
    "lang": "Python",
    "desc": "排名第一的智能体社交搜索引擎。AI 代理技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 和 15 个以上来源中研究任何主题。"
  },
  {
    "repo": "tt-a1i/archify",
    "stars": 107143,
    "lang": "JavaScript",
    "desc": "将任何想法、计划或代码库转化为交互式图表或单页答案：10 种图表类型、架构诊断、故事视频和 PR 演练。适用于 Claude Code、Codex、Cursor 等的 Agent Skill。"
  },
  {
    "repo": "coreyhaines31/marketingskills",
    "stars": 65517,
    "lang": "JavaScript",
    "desc": "适用于 Claude Code 和 AI 代理的营销技能。转化率优化 (CRO)、文案撰写、搜索引擎优化 (SEO)、分析和增长工程。"
  },
  {
    "repo": "blader/humanizer",
    "stars": 78989,
    "lang": "Python",
    "desc": "可从文本中去除 AI 生成写作痕迹的代理技能"
  }
];
