/* Guide content. Boxes are [x, y, w, h] in the screenshot's own pixels. */
function S(v, s, b, en, zh, den, dzh, x) {
  return Object.assign({ v: v, s: s, b: b, t: { en: en, zh: zh }, d: { en: den || "", zh: dzh || "" } }, x || {});
}

const VERB = {
  click: ["Click", "点击"], rclick: ["Right-click", "右键"], type: ["Type", "输入"], select: ["Select", "选择"],
  check: ["Check", "确认"], wait: ["Wait", "等待"], look: ["Review", "查看"], toggle: ["Turn on", "开启"],
  open: ["Open", "打开"], keep: ["Keep", "保持"]
};

const PARTS = [
  { id: "p0", en: "Get access", zh: "开通使用" },
  { id: "p1", en: "Meet the IDE", zh: "认识 IDE" },
  { id: "p2", en: "Build the shop", zh: "搭建网店" },
  { id: "p3", en: "Set up the console", zh: "配置控制台" },
  { id: "p4", en: "Work smarter", zh: "更聪明地工作" }
];

const SETTINGS_GEAR = [1358, 6, 34, 32];

const CH = [
  {
    id: "activate", part: "p0", mins: "10 min",
    t: { en: "Activate your trial", zh: "开通体验" },
    sum: { en: "Order the Professional Edition with your voucher so the bill is 0, then give yourself and your team a seat.", zh: "用体验券订购专业版，账单为 0，再为自己和团队启用席位。" },
    shots: ["act-search", "act-order", "act-pay", "act-goto", "act-subs", "act-members", "act-seats", "act-menu"],
    groups: [[0, "Find it", "找到入口"], [2, "Order", "订购"], [7, "Pay", "支付"], [10, "Set up your team", "设置团队"]],
    steps: [
      S("type", 0, [282, 9, 1084, 37], "<b>CodeArts Agent</b> in the Huawei Cloud console search", "在华为云控制台搜索框输入 <b>CodeArts Agent</b>", "Sign in to the Huawei Cloud console first.", "请先登录华为云控制台。"),
      S("click", 0, [316, 152, 134, 32], "<b>CodeArts Agent</b> under Console", "Console 分类下的 <b>CodeArts Agent</b>", "Not the Buy button underneath it. You order from the package page instead.", "不要点下方的 Buy，改从套餐页面订购。"),
      S("select", 1, [521, 237, 234, 274], "the <b>Pro</b> package", "<b>Pro</b> 套餐", "Pro gives 150 million tokens per seat each month.", "Pro 每席位每月 1.5 亿 Token。"),
      S("type", 1, [28, 610, 90, 26], "<b>Seats</b> = the number your voucher covers", "<b>席位数</b> = 体验券覆盖的数量", "Exactly that number. More seats than the voucher covers creates a charge.", "必须完全一致，超出部分会产生费用。"),
      S("click", 1, [28, 676, 60, 38], "<b>1 month</b> and leave Auto-renew unticked", "<b>1 个月</b>，不要勾选自动续费", "", ""),
      S("click", 1, [24, 818, 278, 28], "the <b>service agreement</b> checkbox", "<b>服务协议</b>复选框", "", ""),
      S("click", 1, [1279, 877, 78, 32], "<b>Buy</b>", "<b>Buy</b>", "This takes you to the payment page.", "进入支付页面。"),
      S("check", 2, [37, 439, 445, 116], "the <b>voucher</b> is applied", "<b>体验券</b>已使用", "It is selected automatically under Available.", "会在「可用」下自动选中。"),
      S("check", 2, [1140, 616, 160, 34], "<b>Payable</b> is 0.00", "<b>实付</b>为 0.00", "Not 0? Go back and match the seat count to your voucher.", "不是 0？返回把席位数改成与体验券一致。"),
      S("click", 2, [1195, 657, 102, 42], "<b>Pay</b>", "<b>支付</b>", "", ""),
      S("click", 3, [1238, 7, 138, 30], "<b>Go to CodeArts Agent</b>", "<b>Go to CodeArts Agent</b>", "Top right of the CodeArts Agent page. It opens the console.", "在 CodeArts Agent 页面右上角，进入控制台。"),
      S("click", 4, [0, 126, 198, 36], "<b>Subscriptions</b> in the menu", "菜单中的 <b>Subscriptions</b>", "", ""),
      S("check", 4, [284, 128, 276, 34], "CodeArts Professional shows <b>Active</b>", "CodeArts Professional 显示 <b>Active</b>", "", ""),
      S("click", 5, [1203, 204, 128, 36], "<b>Add Member</b> for each person", "为每位成员点击 <b>Add Member</b>", "Make sure your own account is Enterprise Admin.", "确认你自己的账号是企业管理员。"),
      S("click", 6, [6, 196, 202, 38], "<b>Seats</b>", "<b>Seats</b>", "", ""),
      S("click", 6, [1251, 445, 54, 26], "<b>Enable</b> for every member, including you", "为每位成员（包括自己）点击 <b>Enable</b>", "A member without an enabled seat can't sign in to the IDE.", "没有启用席位的成员无法登录 IDE。"),
      S("look", 7, [4, 88, 158, 420], "the three menu groups", "三组菜单", "Enterprise Settings: models, usage, security. Agent Settings: agents, skills, rules, knowledge. My Space: your tokens and CLI login. Then install the IDE and sign in.", "企业设置：模型、用量、安全。智能体设置：智能体、技能、规则、知识。我的空间：Token 与 CLI 授权。然后安装 IDE 并登录。")
    ],
    note: { en: "Your company already gave you a seat? Skip this chapter.", zh: "公司已为你分配席位？跳过本章即可。" }
  },
  {
    id: "tour", part: "p1", mins: "5 min",
    t: { en: "Your first five minutes", zh: "最初的五分钟" },
    sum: { en: "Open a folder, pick a model, ask a question. Everything happens in the chat panel on the right.", zh: "打开文件夹、选模型、提问题。一切都在右侧对话面板完成。" },
    shots: ["s01", "n_ut_menu"],
    steps: [
      S("open", 0, [52, 94, 242, 716], "your project folder: <b>File → Open Folder</b>", "项目文件夹：<b>文件 → 打开文件夹</b>", "Every file the agent creates lands here. The tour uses one folder throughout.", "智能体创建的文件都会出现在这里，整个教程只用一个文件夹。"),
      S("select", 0, [1116, 803, 40, 38], "<b>Agent</b> in the agent picker", "智能体选择器中的 <b>Agent</b>", "Agent works in your files. Ask only answers questions.", "Agent 会动手改文件；Ask 只回答问题。"),
      S("select", 0, [1158, 805, 194, 34], "your <b>model</b>", "<b>模型</b>", "The tour uses deepseek-v4.1-flash.", "教程使用 deepseek-v4.1-flash。"),
      S("click", 1, [1054, 404, 238, 162], "<b>Vibe Coding</b>", "<b>Vibe Coding</b>", "Chat and build as you go. Fast and flexible.", "边聊边做，快速灵活。"),
      S("type", 0, [1026, 688, 548, 114], "your first question", "第一个问题", "Press Enter to send.", "按回车发送。", { p: "Hi! I'm launching a small online shop that sells premium home goods. In 5 short bullets, what can you help me with in this project?" }),
      S("look", 0, [1006, 96, 588, 566], "the answer", "回答", "Nothing is written to your files until you accept it.", "你不接受，就不会写入文件。"),
      S("click", 0, [1430, 58, 70, 32], "<b>+</b> for a new chat, or the clock for history", "<b>+</b> 新建对话，或时钟图标查看历史", "", "")
    ]
  },
  {
    id: "safety", part: "p1", mins: "3 min",
    t: { en: "Permissions and safety", zh: "权限与安全" },
    sum: { en: "Choose how much the agent may do on its own, and fence it into your project.", zh: "决定智能体能自主做多少，并把它限制在你的项目里。" },
    shots: ["n_sec_policy", "n_sec_chat"],
    steps: [
      S("click", 0, SETTINGS_GEAR, "the <b>Settings</b> gear", "<b>设置</b>齿轮", "Top right of the IDE window.", "在 IDE 窗口右上角。"),
      S("click", 0, [74, 257, 208, 42], "<b>Security Policy</b>", "<b>安全策略</b>", "", ""),
      S("select", 0, [336, 194, 624, 94], "<b>Manual Approval</b>", "<b>手动审批</b>", "Runs in a sandbox. High-risk actions are blocked; important ones wait for your OK. Best for real projects.", "在沙箱中运行，高风险操作被拦截，重要操作等你确认。适合真实项目。"),
      S("check", 0, [336, 394, 624, 114], "<b>Full Access</b> is only for throwaway projects", "<b>完全访问</b>仅用于可丢弃的项目", "No sandbox and no approvals: commands run straight on your computer.", "无沙箱、无审批，命令直接在电脑上运行。"),
      S("keep", 0, [906, 668, 56, 36], "<b>Dotfile Protection</b> on", "<b>点文件保护</b>开启", "Stops edits to .env, .gitignore and dot folders.", "阻止修改 .env、.gitignore 和点开头的文件夹。"),
      S("toggle", 0, [906, 786, 56, 36], "<b>Edit Scope Protection</b>", "<b>编辑范围保护</b>", "Create, modify and delete stay inside the current project.", "增删改都限制在当前项目内。"),
      S("click", 1, [1072, 804, 38, 38], "the <b>shield</b> in the chat box", "对话框里的<b>盾牌</b>", "Change the mode for one chat without opening Settings.", "无需打开设置，为单次对话切换模式。"),
      S("select", 1, [1086, 588, 378, 198], "a mode for this chat", "本次对话的模式", "Full Access shows in orange as a warning.", "完全访问以橙色提示风险。")
    ],
    note: { en: "Built in: high-risk commands get a second AI risk check, and deleted files go to the recycle bin.", zh: "内置保护：高风险命令会经过第二次 AI 风险评估，删除的文件会进入回收站。" }
  },
  {
    id: "team", part: "p2", star: true, mins: "10 min", sample: ["", "Open the homepage it built", "打开它搭建的首页"],
    t: { en: "Agent Team builds the homepage", zh: "Agent Team 搭建首页" },
    sum: { en: "In Space, one request becomes a team: a lead plans, specialists build, and you watch it happen in 3D.", zh: "在 Space 里，一个需求变成一支团队：组长规划，专家动手，你在 3D 视图里看着。" },
    shots: ["s02a", "s02b"],
    steps: [
      S("click", 0, [112, 8, 76, 28], "<b>Space</b>", "<b>Space</b>", "A roomier workspace for long, multi-step tasks.", "适合多步骤长任务的宽敞工作区。"),
      S("click", 0, [938, 320, 100, 44], "<b>Coding</b>", "<b>Coding</b>", "R&D Office is for documents and research.", "R&D Office 用于文档与调研。"),
      S("select", 0, [804, 522, 96, 36], "<b>AgentTeam</b> in the agent menu", "智能体菜单中的 <b>AgentTeam</b>", "", ""),
      S("check", 0, [916, 522, 182, 36], "the <b>model</b> is still yours", "<b>模型</b>没有被切换", "Picking AgentTeam can switch the model.", "选择 AgentTeam 可能会切换模型。"),
      S("type", 0, [606, 394, 888, 100], "the whole page in one brief", "一次说清整个页面", "Sections and all. The lead splits it into tasks.", "包括各个区块，组长会拆成任务。", { p: "Build a responsive homepage for Luma Home (premium home goods): hero, browse by room, 8 bestsellers, values, newsletter, footer. Plain HTML, CSS and JS. Add a short README and product docs." }),
      S("click", 0, [1438, 522, 40, 36], "<b>Send</b>", "<b>发送</b>", "", ""),
      S("click", 1, [514, 53, 44, 40], "the <b>3D view</b>", "<b>3D 视图</b>", "", ""),
      S("wait", 1, [578, 55, 350, 36], "while the team builds", "团队构建中", "Our demo took about 7 minutes and changed 28 files. Then click Accept All.", "演示约 7 分钟、改动 28 个文件。完成后点击「全部接受」。", { w: [5, 10] }),
      S("look", 1, [205, 128, 448, 226], "who does what", "谁在做什么", "TeamLeader splits the work; HomepageEngineer, ProductDocWriter and ArchDocWriter build in parallel.", "TeamLeader 拆分任务；HomepageEngineer、ProductDocWriter、ArchDocWriter 并行工作。")
    ]
  },
  {
    id: "preview", part: "p2", mins: "3 min", sample: ["", "Open the shop on your phone", "在手机上打开网店"],
    t: { en: "Preview on a phone, edit by pointing", zh: "手机预览，指哪改哪" },
    sum: { en: "See the page as a phone would, then click any element and say what to change.", zh: "像手机一样查看页面，然后点中任意元素，说出要怎么改。" },
    shots: ["s03"],
    steps: [
      S("rclick", 0, [60, 715, 232, 28], "<b>index.html</b> → Preview in Browser", "<b>index.html</b> → 在浏览器中预览", "", ""),
      S("click", 0, [799, 110, 34, 32], "the <b>device</b> toggle", "<b>设备</b>开关", "", ""),
      S("select", 0, [375, 161, 234, 38], "<b>iPhone 12 Pro</b>", "<b>iPhone 12 Pro</b>", "", ""),
      S("click", 0, [844, 110, 34, 32], "<b>Select Element</b>", "<b>选择元素</b>", "", ""),
      S("click", 0, [425, 433, 450, 176], "the <b>headline</b> on the page", "页面上的<b>标题</b>", "", ""),
      S("type", 0, [479, 379, 174, 74], "the change in the little box", "在小对话框里输入修改", "No file names or CSS classes needed.", "不需要知道文件名或 CSS 类名。", { p: "Make this headline deep forest green (#1e3b2c) and a little bigger." }),
      S("click", 0, [605, 417, 36, 34], "<b>Send</b>", "<b>发送</b>", "", ""),
      S("look", 0, [655, 399, 220, 34], "the quick actions", "快捷操作", "Optimize, quote into chat, or open the full chat about this element.", "优化、引用到对话，或针对该元素打开完整对话。")
    ]
  },
  {
    id: "spec", part: "p2", mins: "≈ 40 min", long: true, sample: ["track-order.html", "Try the finished order tracker", "试用完成的订单追踪页"],
    t: { en: "Spec-driven: a feature done right", zh: "规格驱动：把功能做对" },
    sum: { en: "Four reviewed stages turn a requirement into a spec, a design, a task plan and tested code. It runs for about 40 minutes, so set up the console while it works.", zh: "四个可审阅的阶段：需求 → 规格 → 设计 → 任务 → 通过测试的代码。约需 40 分钟，可以趁它运行时去配置控制台。" },
    shots: ["n_ut_menu", "s04a", "s04b"],
    stages: [["Design spec", "设计规格", 4, 6], ["Create solution", "制定方案", 4, 6], ["Plan coding", "规划编码", 2, 3], ["Execute tasks", "执行任务", 25, 30]],
    steps: [
      S("click", 1, [1434, 58, 36, 34], "<b>+</b> to start a new chat", "<b>+</b> 新建对话", "", ""),
      S("click", 0, [1304, 404, 238, 162], "<b>Spec-driven</b>", "<b>Spec-driven</b>", "Choose it when being right matters more than being fast.", "当「做对」比「做快」更重要时选择它。"),
      S("type", 0, [1026, 704, 548, 100], "the requirement", "需求", "", "", { p: "Add a Track your order page to luma-shop: the shopper enters an order number (LH- plus 6 digits) and email, and sees a timeline: Ordered, Processing, Shipped, Delivered." }),
      S("wait", 1, [1020, 124, 560, 52], "for stages 1–3, answering its questions", "第 1–3 阶段，并回答提问", "Each stage stops for your OK, so stay close. Answer the review questions, then continue.", "每个阶段都会停下等你确认，请留在旁边。回答审阅问题后继续。", { w: [10, 15], cur: [0, 1, 2] }),
      S("look", 1, [86, 332, 210, 108], "spec.md, design.md and tasks.md", "spec.md、design.md 和 tasks.md", "Kept in .codeartsdoer/specs, so the next person knows why.", "保存在 .codeartsdoer/specs，后来的人也能看懂缘由。"),
      S("look", 1, [324, 158, 642, 724], "the task plan before you continue", "继续前先看任务计划", "Numbered tasks, each with acceptance checks.", "编号任务，每项都有验收标准。"),
      S("wait", 1, [1448, 125, 132, 50], "while it executes the tasks", "执行任务中", "The long stage, and it needs nothing from you. Keep the IDE open and work through console chapters 8–14 meanwhile: together they take about as long.", "最长的阶段，且无需你操作。保持 IDE 打开，同时完成第 8–14 章控制台配置，用时大致相当。", { w: [25, 30], cur: [3], detour: "console", detourEnd: "repo" }),
      S("click", 1, [1024, 529, 548, 62], "<b>4 files changed</b>, review, then accept", "<b>4 files changed</b>，审阅后接受", "", ""),
      S("open", 2, [408, 278, 484, 124], "track-order.html and try <b>LH-482913</b>", "track-order.html，试试 <b>LH-482913</b>", "With elena.m@example.com it greets you by name.", "配合 elena.m@example.com 会显示个性化问候。"),
      S("check", 2, [418, 428, 184, 454], "the timeline", "时间线", "Ordered → Processing → Shipped → Delivered, each with a date. The agent ran 35 checks before handing over.", "已下单 → 处理中 → 已发货 → 已送达，并附日期。交付前智能体运行了 35 项检查。")
    ]
  },
  {
    id: "unit", part: "p2", mins: "3 min",
    t: { en: "Unit tests in one click", zh: "一键生成单元测试" },
    sum: { en: "The small icon above any function writes tests, runs them and reports.", zh: "任意函数上方的小图标会编写测试、运行并汇报。" },
    shots: ["n_ut_menu", "n_ut_result"],
    steps: [
      S("open", 0, [60, 659, 232, 28], "<b>track-order.js</b>", "<b>track-order.js</b>", "", ""),
      S("click", 0, [402, 486, 30, 24], "the <b>CodeArts icon</b> above a function", "函数上方的 <b>CodeArts 图标</b>", "It sits above every function.", "每个函数上方都有。"),
      S("click", 0, [434, 169, 204, 28], "<b>Perform Unit Tests</b>", "<b>Perform Unit Tests</b>", "Explain, Comment and Optimize work the same way.", "解释、注释、优化用法相同。"),
      S("wait", 1, [1078, 548, 164, 32], "for the result: <b>pass 16 / fail 0</b>", "结果：<b>pass 16 / fail 0</b>", "Run with Node's built-in runner, no extra libraries.", "使用 Node 自带的测试运行器，无需额外依赖。", { w: [1, 3] }),
      S("look", 1, [86, 715, 206, 56], "the new <b>tests/</b> folder", "新的 <b>tests/</b> 文件夹", "Your source file is untouched.", "源文件保持不变。"),
      S("look", 1, [384, 238, 548, 424], "the test cases", "测试用例", "Empty input, wrong formats, precedence and the happy path.", "空输入、格式错误、优先级与正常路径。"),
      S("click", 1, [1024, 638, 548, 48], "<b>files changed</b>, then accept", "<b>files changed</b>，然后接受", "", "")
    ],
    note: { en: "Supports Python, C, C++, Go, TypeScript and JavaScript.", zh: "支持 Python、C、C++、Go、TypeScript 和 JavaScript。" }
  },
  {
    id: "console", part: "p3", mins: "4 min",
    t: { en: "Find your way around the console", zh: "熟悉控制台" },
    sum: { en: "The web console manages people, usage and the shared agents, skills and rules your IDE syncs.", zh: "网页控制台管理成员、用量，以及 IDE 会同步的共享智能体、技能和规则。" },
    shots: ["c_analytics", "c_members"],
    steps: [
      S("click", 0, [10, 99, 192, 34], "<b>Data Analytics</b>", "<b>Data Analytics</b>", "", ""),
      S("look", 0, [262, 145, 1278, 96], "usage at a glance", "用量一览", "Members, active users and tokens, with daily averages.", "成员数、活跃用户和 Token 用量，以及日均值。"),
      S("select", 0, [262, 95, 1278, 32], "filters by member, model or agent", "按成员、模型或智能体筛选", "", ""),
      S("click", 1, [14, 165, 188, 34], "<b>Teams & Members</b>", "<b>Teams & Members</b>", "", ""),
      S("click", 1, [428, 263, 70, 24], "<b>Create Team</b>", "<b>Create Team</b>", "Teams let you share agents and skills with a group.", "团队可以让你把智能体和技能共享给一组人。"),
      S("click", 1, [1422, 174, 120, 30], "<b>Add Member</b>", "<b>Add Member</b>", "Invite people from Huawei Cloud IAM.", "从华为云 IAM 邀请成员。"),
      S("look", 0, [10, 415, 202, 162], "<b>Agent Settings</b>", "<b>智能体设置</b>", "Agents, Skills & Rules, Knowledge Space and Repository Index. The next chapters set them up.", "智能体、技能与规则、知识空间和仓库索引，接下来几章逐一配置。")
    ]
  },
  {
    id: "skills", part: "p3", star: true, mins: "5 min",
    t: { en: "Rules and skills from the console", zh: "在控制台创建规则与技能" },
    sum: { en: "A rule is a standing instruction. A skill is a playbook the agent loads when a task needs it. Create them once; every IDE syncs them.", zh: "规则是长期生效的要求；技能是需要时才加载的操作手册。创建一次，所有 IDE 都会同步。" },
    shots: ["c_analytics", "c_skills"],
    steps: [
      S("click", 0, [14, 477, 188, 30], "<b>Skills & Rules</b>", "<b>Skills & Rules</b>", "", ""),
      S("click", 1, [1470, 113, 70, 30], "<b>Add</b>", "<b>Add</b>", "", ""),
      S("click", 1, [1472, 185, 70, 28], "<b>Add Rule</b>", "<b>Add Rule</b>", "", ""),
      S("type", 1, [262, 296, 1270, 42], "the rule in 3–5 short lines, and set <b>Auto Apply</b>", "3–5 行规则，并设为<b>自动应用</b>", "Auto Apply puts it on every chat.", "自动应用会附在每次对话上。", { p: "Rule luma-brand-voice: calm, premium tone; no exclamation marks, all caps or emojis; keep prices, SKUs and order numbers exactly; never invent reviews." }),
      S("click", 1, [1472, 153, 70, 28], "<b>Add Skill</b> and upload a .zip", "<b>Add Skill</b> 并上传 .zip", "The zip holds a SKILL.md file. Here: luma-product-copy.", "压缩包内含 SKILL.md，此处为 luma-product-copy。"),
      S("check", 1, [1074, 256, 42, 80], "both are <b>Enabled</b>", "两者都已<b>启用</b>", "Switch one off without deleting it. Keep both personal while testing.", "无需删除即可停用。测试期间先放在个人范围。")
    ]
  },
  {
    id: "agent", part: "p3", star: true, mins: "5 min",
    t: { en: "Build your own agent in the console", zh: "在控制台创建自己的智能体" },
    sum: { en: "Give an agent a role, the few tools it needs and the skills it should use.", zh: "给智能体一个角色、必需的少量工具，以及它该用的技能。" },
    shots: ["act-menu", "c_agent"],
    steps: [
      S("click", 0, [6, 267, 166, 30], "<b>Agents</b>", "<b>Agents</b>", "", ""),
      S("click", 0, [1260, 22, 94, 28], "<b>Create Agent</b>", "<b>Create Agent</b>", "", ""),
      S("type", 1, [86, 125, 684, 32], "a name: <b>LumaCopywriter</b>", "名称：<b>LumaCopywriter</b>", "", ""),
      S("select", 1, [86, 187, 684, 30], "<b>Primary/Sub-agent</b>", "<b>Primary/Sub-agent</b>", "Pick it in chat, or let other agents call it.", "可在对话中选择，也可被其他智能体调用。"),
      S("keep", 1, [86, 247, 684, 30], "<b>Base model</b> empty", "<b>基础模型</b>留空", "Empty means the client's default model.", "留空则使用客户端默认模型。"),
      S("type", 1, [24, 538, 748, 224], "the prompt: role, workflow, limits", "提示词：角色、流程、限制", "", "", { p: "# Role\nYou are LumaCopywriter, the in-house copywriter for the Luma Home online shop.\n# Workflow\n1. Read the files you are pointed to.\n2. Use the luma-product-copy skill.\n3. Edit visible text only; keep tags, classes, prices and IDs.\n# Constraints\n- Calm, premium tone. No exclamation marks, caps or emojis." }),
      S("select", 1, [820, 133, 480, 64], "only <b>Read</b> and <b>Edit</b>", "只勾选<b>读取</b>和<b>编辑</b>", "A copywriter needs no terminal or web. Fewer tools, better agent.", "文案助手不需要终端或网络。工具越少越好用。"),
      S("click", 1, [1528, 325, 30, 26], "<b>+</b> to attach the luma-product-copy skill", "<b>+</b> 挂载 luma-product-copy 技能", "", ""),
      S("click", 1, [1490, 9, 74, 30], "<b>Confirm</b>, then enable it", "<b>Confirm</b>，然后启用", "", "")
    ]
  },
  {
    id: "sync", part: "p3", mins: "4 min", sample: ["#bestsellers", "Read the rewritten product cards", "查看改写后的商品卡片"],
    t: { en: "Sync to the IDE and use it", zh: "同步到 IDE 并使用" },
    sum: { en: "Refresh in IDE Settings and your cloud rule and skill appear. Then let the agent rewrite every product card.", zh: "在 IDE 设置中刷新，云端规则和技能就会出现。然后让智能体改写全部商品卡片。" },
    shots: ["s08b", "s08"],
    steps: [
      S("click", 0, SETTINGS_GEAR, "the <b>Settings</b> gear in the IDE", "IDE 中的<b>设置</b>齿轮", "", ""),
      S("click", 0, [74, 527, 208, 42], "<b>Skills and Rules</b>", "<b>技能与规则</b>", "", ""),
      S("click", 0, [646, 115, 48, 40], "the <b>User</b> tab", "<b>用户</b>选项卡", "", ""),
      S("click", 0, [938, 733, 34, 34], "<b>Refresh</b>", "<b>刷新</b>", "Otherwise it syncs every 24 hours.", "否则每 24 小时同步一次。"),
      S("check", 0, [328, 584, 642, 122], "the skill is marked <b>Cloud</b>", "技能标记为 <b>Cloud</b>", "", ""),
      S("check", 0, [328, 779, 642, 106], "the rule shows <b>Auto Apply</b>", "规则显示<b>自动应用</b>", "You'll see its chip on every prompt.", "每次提问都会看到它的标签。"),
      S("type", 1, [1026, 676, 548, 124], "a request that uses the skill", "使用该技能的请求", "", "", { p: "Use the luma-product-copy skill to rewrite the tagline and short description of every product card in luma-shop/index.html. Keep prices, SKUs, classes and IDs unchanged." }),
      S("check", 1, [450, 754, 80, 38], "prices are untouched", "价格未变", "$1,890, exactly as before. The rule protects prices.", "依旧是 $1,890，规则保护了价格。"),
      S("click", 1, [1024, 525, 548, 68], "<b>2 files changed</b>, review, then accept", "<b>2 files changed</b>，审阅后接受", "", "")
    ],
    note: { en: "Custom agents can take longer to sync than skills and rules. If yours isn't listed yet, use the default Agent with the skill.", zh: "自定义智能体同步可能比技能和规则慢。若尚未出现，先用默认 Agent 搭配技能。" }
  },
  {
    id: "mcp", part: "p3", mins: "3 min",
    t: { en: "MCP: plug in more tools", zh: "MCP：接入更多工具" },
    sum: { en: "MCP servers give the agent new tools, such as Git, GitHub, GitLab or Jira.", zh: "MCP 服务器为智能体提供新工具，如 Git、GitHub、GitLab 或 Jira。" },
    shots: ["n_mcp_market", "n_mcp_config"],
    steps: [
      S("click", 0, SETTINGS_GEAR, "the <b>Settings</b> gear", "<b>设置</b>齿轮", "", ""),
      S("click", 0, [74, 483, 208, 42], "<b>MCP</b>", "<b>MCP</b>", "", ""),
      S("click", 0, [402, 226, 102, 44], "<b>Marketplace</b>", "<b>市场</b>", "", ""),
      S("click", 0, [914, 606, 34, 34], "<b>+</b> next to Git-MCP", "Git-MCP 旁的 <b>+</b>", "Works on local repositories, no account needed.", "作用于本地仓库，无需账号。"),
      S("check", 0, [316, 226, 84, 44], "<b>Installed</b>: the dot turns green", "<b>已安装</b>：圆点变绿", "A red dot usually means a missing runtime.", "红点通常意味着缺少运行环境。"),
      S("check", 1, [198, 196, 174, 26], "<b>uv</b> is installed on your computer", "电脑已安装 <b>uv</b>", "Git-MCP starts through uvx.", "Git-MCP 通过 uvx 启动。"),
      S("type", 0, [1026, 704, 548, 100], "a request that uses the tool", "使用该工具的请求", "MCP tools only work in Agent mode.", "MCP 工具仅在 Agent 模式下可用。", { p: "Using the Git MCP tools, summarise the last 5 commits in this repository in plain English." })
    ]
  },
  {
    id: "knowledge", part: "p3", star: true, mins: "5 min",
    t: { en: "Knowledge Space from the console", zh: "在控制台创建知识空间" },
    sum: { en: "Give the agent your documents so its answers use your facts.", zh: "把你的文档交给智能体，让回答基于你的资料。" },
    shots: ["n_ks_create", "n_ks_ingest", "n_ks_files"],
    steps: [
      S("click", 0, [10, 507, 192, 34], "<b>Knowledge Space</b>, then open your space", "<b>Knowledge Space</b>，并打开你的空间", "Create a space first if you have none. Names are up to 18 characters.", "没有空间先创建一个，名称最多 18 个字符。"),
      S("click", 0, [1362, 109, 164, 32], "<b>Create Knowledge Base</b>", "<b>Create Knowledge Base</b>", "", ""),
      S("type", 0, [532, 227, 538, 32], "a name, e.g. <b>brand-guide</b>", "名称，如 <b>brand-guide</b>", "", ""),
      S("select", 0, [528, 297, 98, 24], "<b>Unstructured</b>", "<b>Unstructured</b>", "Unstructured for documents; Structured for tables.", "文档选非结构化；表格选结构化。"),
      S("select", 0, [528, 363, 78, 24], "<b>Local file</b>", "<b>Local file</b>", "TXT, DOCX, PDF, MD, CSV, XLS and XLSX.", "支持 TXT、DOCX、PDF、MD、CSV、XLS、XLSX。"),
      S("type", 0, [532, 461, 538, 128], "a clear description", "清晰的描述", "It helps agents find the right knowledge.", "帮助智能体找到正确的知识。"),
      S("click", 0, [807, 629, 58, 32], "<b>Next</b>", "<b>Next</b>", "", ""),
      S("select", 1, [531, 143, 258, 62], "<b>bge-m3</b>", "<b>bge-m3</b>", "A good multilingual default. VESO-v1.3 suits code.", "不错的多语言默认选择；VESO-v1.3 适合代码。"),
      S("keep", 1, [531, 433, 390, 102], "the default split and 1000-character chunks", "默认切分与 1000 字符片段", "", ""),
      S("click", 1, [850, 715, 58, 30], "<b>OK</b>", "<b>OK</b>", "", ""),
      S("click", 2, [1470, 119, 90, 30], "<b>Import File</b>", "<b>Import File</b>", "Up to 20 MB each.", "单个最大 20 MB。"),
      S("check", 2, [262, 301, 1290, 38], "the file shows <b>Ingested</b>", "文件显示 <b>Ingested</b>", "Now ask: \"Using the luma-brand-book knowledge, write a two-line shipping note for the cart page.\"", "然后提问：「使用 luma-brand-book 知识，为购物车页写两行配送说明。」")
    ]
  },
  {
    id: "repo", part: "p3", star: true, mins: "4 min",
    t: { en: "Repository Index from the console", zh: "在控制台创建仓库索引" },
    sum: { en: "Index your code repositories so the agent sees their full structure, in the cloud and locally.", zh: "为代码仓库建立索引，让智能体看到完整结构，云端与本地皆可。" },
    shots: ["n_repo_console", "n_repo_ide"],
    steps: [
      S("click", 0, [14, 539, 188, 34], "<b>Repository Index</b>", "<b>Repository Index</b>", "", ""),
      S("click", 0, [1430, 27, 130, 30], "<b>Create Repository</b>", "<b>Create Repository</b>", "", ""),
      S("select", 0, [468, 181, 234, 24], "who can see it", "可见范围", "Private, Team or Enterprise.", "个人、团队或企业。"),
      S("click", 0, [470, 243, 184, 88], "<b>Git</b> or <b>GitHub</b>", "<b>Git</b> 或 <b>GitHub</b>", "", ""),
      S("select", 0, [470, 397, 524, 30], "a service authorization", "服务授权", "", ""),
      S("type", 0, [470, 535, 660, 30], "the default branch", "默认分支", "", ""),
      S("click", 0, [808, 587, 58, 30], "<b>OK</b>", "<b>OK</b>", "", ""),
      S("click", 1, [74, 619, 208, 42], "IDE Settings → <b>Repository Index</b>", "IDE 设置 → <b>仓库索引</b>", "", ""),
      S("click", 1, [850, 231, 108, 38], "<b>Create Index</b> for local code", "本地代码<b>创建索引</b>", "Updates as files change, skips .gitignore, up to 20,000 files.", "随文件变化更新，跳过 .gitignore，最多 20,000 个文件。"),
      S("click", 1, [838, 431, 116, 38], "<b>Create Index</b> under Cloud Index", "云端索引下的<b>创建索引</b>", "Uses the cloud repository you just indexed.", "使用刚才建立的云端仓库索引。")
    ]
  },
  {
    id: "mermaid", part: "p4", mins: "2 min",
    t: { en: "Diagrams from your code", zh: "从代码生成图表" },
    sum: { en: "Ask for a flowchart and get a Mermaid diagram drawn from the real code.", zh: "要一张流程图，就能得到基于真实代码绘制的 Mermaid 图。" },
    shots: ["s09"],
    steps: [
      S("type", 0, [1084, 108, 488, 154], "a request for one diagram", "请求一张图", "Note the rule chip: the brand rule rides along.", "注意规则标签：品牌规则会自动附带。", { p: "Read the luma-shop project and draw a Mermaid flowchart of the shopper journey: homepage, browse by room, product card, add to bag, and track your order. Keep it to one diagram." }),
      S("click", 0, [1038, 476, 124, 34], "<b>Image</b>", "<b>Image</b>", "Switch between the Mermaid source and the drawing.", "在源码与渲染图之间切换。"),
      S("click", 0, [1424, 476, 104, 30], "copy, download or full screen", "复制、下载或全屏", "Export as SVG or PNG.", "导出为 SVG 或 PNG。"),
      S("click", 0, [814, 106, 176, 34], "<b>zoom</b> to read every label", "<b>缩放</b>查看每个标签", "Every error message is there, read from the code.", "每条报错信息都在，因为是从代码里读出来的。")
    ]
  },
  {
    id: "memory", part: "p4", mins: "2 min",
    t: { en: "Memories and Experiences", zh: "记忆与经验" },
    sum: { en: "Let the agent remember project facts across chats and learn from each finished task.", zh: "让智能体跨对话记住项目信息，并从每个完成的任务中学习。" },
    shots: ["s10"],
    steps: [
      S("click", 0, [74, 573, 208, 42], "Settings → <b>Experiences and Memories</b>", "设置 → <b>经验与记忆</b>", "", ""),
      S("toggle", 0, [902, 280, 52, 32], "<b>Experience Capture</b>", "<b>经验捕获</b>", "Lessons are saved to .codeartsdoer/experience-reuse.", "经验保存到 .codeartsdoer/experience-reuse。"),
      S("check", 0, [344, 346, 608, 44], "the token notice", "Token 提示", "Extracting lessons uses extra tokens.", "提取经验会额外消耗 Token。"),
      S("toggle", 0, [902, 444, 52, 32], "<b>Experience Use</b>", "<b>经验使用</b>", "", ""),
      S("keep", 0, [902, 746, 52, 32], "<b>Memories</b> on", "<b>记忆</b>开启", "Project facts and your habits, kept across chats.", "跨对话保留项目信息和你的习惯。"),
      S("look", 0, [74, 663, 208, 42], "<b>Lab Features</b>", "<b>实验功能</b>", "Try Skill Auto-Iteration: skills that improve with use.", "体验技能自动迭代：越用越好的技能。")
    ]
  },
  {
    id: "goal", part: "p4", mins: "10 min", sample: ["#bestsellers", "Open the shop and save a favourite", "打开网店，收藏一件商品"],
    t: { en: "/goal: hand over a whole feature", zh: "/goal：整件功能交给它" },
    sum: { en: "Describe what done looks like. The agent keeps going, tests itself and fixes what it finds.", zh: "描述「完成」的样子，智能体会一直做下去，自测并修复问题。" },
    shots: ["s11"],
    steps: [
      S("type", 0, [1026, 676, 548, 124], "<b>/goal</b> and a 'done when' list", "<b>/goal</b> 和「完成标准」", "Write the finish line, not the route.", "写清终点，而不是路线。", { p: "/goal Add a wishlist to luma-shop. Done when: every product card has a heart button that toggles saved/unsaved with an accessible label; a Wishlist count shows in the header next to the bag; saved items persist in localStorage across reloads; the style matches the existing design tokens; and a short note is added to luma-shop/README.md." }),
      S("wait", 0, [1020, 314, 174, 32], "while it works", "工作中", "Our demo: 7 min 52 s, 5 of 5 tasks, 20 checks passed. Step in only if asked.", "演示：7 分 52 秒，5/5 任务，20 项检查通过。只在被询问时介入。", { w: [5, 12] }),
      S("look", 0, [1020, 382, 554, 154], "what it fixed on its own", "它主动修复的内容", "It noticed the header heart was hidden on mobile and fixed it.", "它发现移动端头部爱心被隐藏并自行修复。"),
      S("check", 0, [712, 284, 44, 44], "tap a heart, reload, count stays 1", "点亮爱心并刷新，计数仍为 1", "", "")
    ]
  },
  {
    id: "wiki", part: "p4", star: true, mins: "5 min",
    t: { en: "CodebaseWiki: docs that keep up", zh: "CodebaseWiki：自动同步的文档" },
    sum: { en: "One click writes a wiki of your project, updates only what changed, and answers questions down to the line.", zh: "一键生成项目 Wiki，只更新变化部分，回答精确到行号。" },
    shots: ["s12"],
    steps: [
      S("click", 0, [7, 333, 38, 38], "the <b>CodebaseWiki</b> icon", "<b>CodebaseWiki</b> 图标", "In the left sidebar.", "在左侧边栏。"),
      S("wait", 0, [60, 165, 236, 102], "after clicking <b>Generate</b>", "点击<b>生成</b>后", "12 of 12 docs in a few minutes. When code changes, click Update.", "几分钟写完 12 篇文档。代码变化后点击更新。", { w: [3, 8] }),
      S("look", 0, [60, 285, 236, 592], "the doc tree", "文档目录", "Stored in .codeartsdoer/.codebase, so you can share them.", "保存在 .codeartsdoer/.codebase，可分享。"),
      S("look", 0, [322, 148, 644, 744], "a doc about your own code", "关于你代码的文档", "", ""),
      S("type", 0, [1026, 676, 548, 124], "a newcomer's question", "新人的问题", "", "", { p: "I'm new to this project. Using the project knowledge, explain how the order tracking page validates input and decides each timeline step, and which files I should touch to add a new order status called \"Out for delivery\"." }),
      S("look", 0, [1020, 188, 556, 464], "the answer, with exact lines", "精确到行号的回答", "Down to track-order.js line 84.", "精确到 track-order.js 第 84 行。")
    ]
  }
];

const FAQ = [
  ["start", "What does the star mean?", "星标是什么意思？",
   "It marks a feature special to CodeArts Agent: Agent Team, CodebaseWiki, and the console's Skills & Rules, custom agents, Knowledge Space and Repository Index.",
   "标记 CodeArts Agent 的特色功能：Agent Team、CodebaseWiki，以及控制台中的技能与规则、自定义智能体、知识空间和仓库索引。"],
  ["start", "The payable amount isn't 0.00. What now?", "实付金额不是 0.00 怎么办？",
   "Don't pay. Go back and set Seats to exactly the number your voucher covers, choose 1 month and leave Auto-renew off.",
   "不要支付。返回把席位数改成与体验券完全一致，选 1 个月，不勾选自动续费。"],
  ["start", "My company already gave me a seat. Do I need the activation chapter?", "公司已为我分配席位，还需要开通章节吗？",
   "No. Ask your admin to add you as a member and enable your seat, then start at \"Your first five minutes\".",
   "不需要。请管理员把你添加为成员并启用席位，然后从「最初的五分钟」开始。"],
  ["work", "How long does Spec-driven take, and can I leave it running?", "Spec-driven 需要多久？可以放着让它跑吗？",
   "Plan on about 40 minutes for the whole run. Stages 1–3 take 10–15 minutes and each stops for your OK, so stay close. Stage 4, Execute tasks, then runs on its own for 25–30 minutes: keep the IDE open and do the console chapters meanwhile. The timer in the top bar brings you back.",
   "整个流程预计约 40 分钟。第 1–3 阶段约 10–15 分钟，每步都等你确认，请留在旁边。第 4 阶段「执行任务」随后自动运行 25–30 分钟：保持 IDE 打开，同时完成控制台章节。顶部的计时器会带你回来。"],
  ["work", "Vibe Coding, Spec-driven, Agent Team or /goal: which do I use?", "Vibe Coding、Spec-driven、Agent Team 还是 /goal，该选哪个？",
   "Vibe Coding for quick changes. Spec-driven when it must be right the first time. Agent Team when a job splits into roles like code, copy and docs. /goal when you can write the finish line as a checklist.",
   "小改动用 Vibe Coding；必须一次做对用 Spec-driven；任务可按角色拆分（代码、文案、文档）用 Agent Team；能把终点写成清单就用 /goal。"],
  ["work", "Will the agent change my files without asking?", "智能体会不经询问就改我的文件吗？",
   "Not in Manual Approval: it runs in a sandbox and important actions wait for you. Changes are shown as a diff to accept or reject, and deleted files go to the recycle bin.",
   "手动审批模式下不会：它在沙箱中运行，重要操作会等你确认。改动以差异形式展示，可接受或拒绝；删除的文件会进入回收站。"],
  ["setup", "My console skill or rule isn't in the IDE.", "控制台的技能或规则没出现在 IDE 里。",
   "IDE Settings → Skills and Rules → User → Refresh. Otherwise it syncs every 24 hours. Custom agents can take longer than skills and rules.",
   "IDE 设置 → 技能与规则 → 用户 → 刷新。否则每 24 小时同步一次。自定义智能体可能比技能和规则慢。"],
  ["setup", "What is the difference between a rule and a skill?", "规则和技能有什么区别？",
   "A rule applies always (with Auto Apply, on every chat). A skill is a SKILL.md playbook the agent loads only when a task needs it. Keep both short.",
   "规则始终生效（开启自动应用后附在每次对话）。技能是 SKILL.md 操作手册，任务需要时才加载。两者都尽量写短。"],
  ["setup", "Knowledge Space, Repository Index or CodebaseWiki?", "知识空间、仓库索引还是 CodebaseWiki？",
   "Knowledge Space holds your documents. Repository Index holds your code repositories. CodebaseWiki writes readable docs from your code.",
   "知识空间存放你的文档；仓库索引存放你的代码仓库；CodebaseWiki 根据代码生成可读文档。"],
  ["setup", "My MCP server shows a red dot and \"Failed to connect\".", "MCP 服务器显示红点和「连接失败」。",
   "Usually a missing runtime. Git-MCP starts through uvx, so install uv on your computer, then restart the server.",
   "通常是缺少运行环境。Git-MCP 通过 uvx 启动，请先在电脑上安装 uv，再重启服务器。"],
  ["setup", "Where are specs, wiki docs and MCP settings stored?", "规格、Wiki 文档和 MCP 配置保存在哪里？",
   "In your project under .codeartsdoer: specs in .codeartsdoer/specs, wiki in .codeartsdoer/.codebase, MCP in .codeartsdoer/mcp.",
   "都在项目的 .codeartsdoer 下：规格在 .codeartsdoer/specs，Wiki 在 .codeartsdoer/.codebase，MCP 在 .codeartsdoer/mcp。"],
  ["start", "Can I use my own editor?", "可以用自己的编辑器吗？",
   "Yes. Install the CodeArts Agent extension for VS Code or JetBrains, or use the CLI, which has /goal and CodebaseWiki commands.",
   "可以。为 VS Code 或 JetBrains 安装 CodeArts Agent 插件，或使用命令行（支持 /goal 与 CodebaseWiki 命令）。"]
];

const TERMS = [
  ["Vibe Coding", "Chat-driven building: ask, review, accept.", "边聊边做：提问、审阅、接受。"],
  ["Spec-driven", "Four reviewed stages from spec to tested code.", "从规格到测试代码的四个审阅阶段。"],
  ["Space", "A roomier mode for long, multi-agent tasks.", "面向多智能体长任务的宽敞模式。"],
  ["Agent Team", "A lead plus specialist agents working in parallel.", "一名组长加若干专职智能体并行工作。"],
  ["Rule", "A standing instruction, such as a brand voice.", "长期生效的要求，如品牌语气。"],
  ["Skill", "A SKILL.md playbook loaded when relevant.", "按需加载的 SKILL.md 操作手册。"],
  ["MCP", "Plug-in servers that give the agent new tools.", "为智能体提供新工具的插件服务器。"],
  ["/goal", "Hand over a finish line; it works until met.", "交出终点线，直到达成为止。"],
  ["Knowledge Space", "Your documents, indexed for the agent.", "经索引供智能体检索的文档。"],
  ["Repository Index", "Your repositories, indexed for full context.", "经索引提供完整上下文的代码仓库。"],
  ["CodebaseWiki", "Project docs written from code, kept in sync.", "从代码生成并保持同步的项目文档。"],
  ["Security Policy", "Manual, Auto or Full Access, plus scope protection.", "手动、自动或完全访问，以及范围保护。"]
];

const NEWS = [
  ["3 Dec 2026", "CodebaseWiki works across multiple repositories; multi-keyword search is faster.", "CodebaseWiki 支持多仓库；多关键词检索更快。"],
  ["26 Nov 2026", "Faster start-up, paste Word and Excel files, resume tasks after sleep, safer skill installs.", "启动更快，可粘贴 Word/Excel，休眠后可续跑任务，技能安装更安全。"],
  ["24 Nov 2026", "Auto-approval moved into the chat box; thinking effort is configurable.", "自动审批移入对话框；可配置思考强度。"],
  ["29 Oct 2026", "The /goal command, Mermaid export to SVG and PNG, skill auto-iteration in Lab Features.", "新增 /goal；Mermaid 导出 SVG/PNG；实验功能中的技能自动迭代。"],
  ["18 Sep 2026", "CodebaseWiki, project memories, Experiences and live token details.", "CodebaseWiki、项目记忆、经验沉淀与实时 Token 明细。"]
];

const SAMPLE = "https://euthopia.github.io/CodeArts-Agent-Guide-2026/samples/luma-shop/";

const ERRORS = [
  { code: "Server process start failed after 5 retry with exit code 3 … CPU: sse42 avx … Features: no_avx2 panic: Illegal instruction",
    t: ["The agent server won't start: Illegal instruction", "智能体服务无法启动：Illegal instruction"],
    a: ["Cause: the computer's CPU does not support the AVX2 instruction set, which the agent's server process needs. Run CodeArts Agent on a computer whose CPU supports AVX2.",
        "原因：电脑的 CPU 不支持 AVX2 指令集，而智能体服务进程需要它。请在 CPU 支持 AVX2 的电脑上运行 CodeArts Agent。"] },
  { code: "{\"error_code\":\"TM.00001041\",\"error_msg\":\"Concurrent sessions have reached the upper limit (3).\"}",
    t: ["TM.00001041: concurrent sessions limit (3)", "TM.00001041：并发会话已达上限（3）"],
    a: ["Solution: update CodeArts Agent to the latest version and try again. The message itself also suggests closing some sessions.",
        "解决方法：将 CodeArts Agent 更新到最新版本后重试。报错信息本身也建议关闭部分会话。"] }
];

const FAQ_GROUPS = [["errors", "Common errors", "常见报错"], ["start", "Getting started", "入门"], ["work", "Working with the agent", "使用智能体"], ["setup", "Console and setup", "控制台与配置"], ["ref", "Reference", "参考"]];

const SURF = { "act-search": "Huawei Cloud console", "act-order": "Huawei Cloud console", "act-pay": "Huawei Cloud console", "act-goto": "Huawei Cloud console",
  "s02a": "IDE · Space", "s02b": "IDE · Space" };
function surf(k) { return SURF[k] || (/^(act-|c_|n_ks|n_repo_console)/.test(k) ? "CodeArts Agent console" : "CodeArts Agent IDE"); }
