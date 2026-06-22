const restartBtn = document.querySelector("#restartBtn");
const backBtn = document.querySelector("#backBtn");
const chapterLabelNode = document.querySelector("#chapterLabel");
const roundLabelNode = document.querySelector("#roundLabel");
const sceneTypeNode = document.querySelector("#sceneType");
const sceneTitleNode = document.querySelector("#sceneTitle");
const storyTextNode = document.querySelector("#storyText");
const choicesNode = document.querySelector("#choices");
const analystAvatarNode = document.querySelector("#analystAvatar");
const analystNameNode = document.querySelector("#analystName");
const analystStatsNode = document.querySelector("#analystStats");
const leaderAvatarNode = document.querySelector("#leaderAvatar");
const leaderNameNode = document.querySelector("#leaderName");
const leaderStatsNode = document.querySelector("#leaderStats");

const storageKey = "niuniu-capital-game-v11";

const analystStatLabels = {
  judgment: "判断",
  execution: "执行",
  niuma: "牛马",
  network: "人脉",
  pressure: "压力",
};

const leaderStatLabels = {
  judgment: "判断",
  execution: "执行",
  background: "背景",
  reliable: "靠谱",
  dad: "爹味",
};

const zeroAnalyst = { judgment: 0, execution: 0, niuma: 0, network: 0, pressure: 0 };
const zeroLeader = { judgment: 0, execution: 0, background: 0, reliable: 0, dad: 0 };
const avatarUrls = {
  huang: "./assets/avatars/huang.jpg",
  zhao: "./assets/avatars/zhao.jpg",
  du: "./assets/avatars/du.jpg",
  digital: "./assets/avatars/digital.jpg",
  semiconductor: "./assets/avatars/semiconductor.jpg",
  newenergy: "./assets/avatars/newenergy.jpg",
  healthcare: "./assets/avatars/healthcare.jpg",
};

const projectSourceRules = {
  random: {
    label: "随机流入",
    intro: "今天的默认新项目，先撑住主线。",
    from: "市场上自然飘过来的",
    gate: () => true,
    blocker: () => "这一轮的默认新项目还没落到你桌上。",
    hint: () => "先把眼前自然流入的案子处理掉。",
  },
  self: {
    label: "自己带来",
    intro: "你自己从酒局、展会或FA那边摸回来的。",
    from: "你自己带来的",
    gate: (s) => s.stats.network >= 34,
    blocker: (s) => `你的人脉还不够。当前 ${s.stats.network}，需要 34。`,
    hint: () => "去酒局、展会、FA线索这些支线里露露脸，人脉到了，项目才会认路。",
  },
  leader: {
    label: "领导推送",
    intro: "你和负责人更熟以后，他才会把这种项目扔给你。",
    from: (leader) => `${leader.name} 推过来的`,
    gate: (s) => s.trust >= 58,
    blocker: (s) => `你和负责人还没熟到这一步。当前信任 ${s.trust}，需要 58。`,
    hint: () => "做几次负责人安排的活，别每次都在关键节点隐身。",
  },
  fund: {
    label: "子基金推荐",
    intro: "要让子基金愿意把案子递过来，光认识人不够。",
    from: "合作子基金递过来的",
    gate: (s) => s.stats.judgment >= 38 && s.stats.network >= 34 && s.stats.execution >= 36,
    blocker: (s) => `子基金还不会把项目放心递给你。当前判断 ${s.stats.judgment}/38，人脉 ${s.stats.network}/34，执行 ${s.stats.execution}/36。`,
    hint: () => "多做展会、实地、补证、投后类支线，把判断、人脉和执行拉齐。",
  },
};

const analysts = [
  {
    id: "huang",
    name: "黄云飞",
    card: "云包小人",
    portrait: "西装松一点，肩上总挂着一点好运。",
    stats: { judgment: 28, execution: 34, niuma: 24, network: 22, pressure: 10 },
  },
  {
    id: "zhao",
    name: "赵家人",
    card: "K线眼镜",
    portrait: "领带打得很正，眼神像在盯一根分时线。",
    stats: { judgment: 32, execution: 35, niuma: 18, network: 26, pressure: 14 },
  },
  {
    id: "du",
    name: "嘟凌赫",
    card: "便签帽衫",
    portrait: "帽衫口袋里全是便签，走神也走得很体面。",
    stats: { judgment: 30, execution: 27, niuma: 14, network: 24, pressure: 8 },
  },
];

const lines = [
  {
    id: "digital",
    name: "数字不经济产业",
    real: "数字产业",
    leader: "C总",
    card: "保温杯背景墙",
    portrait: "笑得客气，话里有雾，背后像站着一面墙。",
    stats: { judgment: 38, execution: 34, background: 94, reliable: 24, dad: 78 },
    joinDelta: { judgment: -1, execution: 0, niuma: 4, network: 5, pressure: 8 },
    projects: ["retailCompass", "serviceFleet", "warehouseAlgo", "govCloud", "factorySheet", "parkingMaze", "emergencyScreen", "dataFirework"],
  },
  {
    id: "semiconductor",
    name: "全导体产业",
    real: "半导体产业",
    leader: "吕小明",
    card: "白板卷袖",
    portrait: "白板不离手，句子像工艺路线图一样直。",
    stats: { judgment: 84, execution: 88, background: 52, reliable: 76, dad: 72 },
    joinDelta: { judgment: 4, execution: 5, niuma: 2, network: 1, pressure: 6 },
    projects: ["waferPlain", "highFreqTower", "compilerForge", "packageTown", "lithoCorner", "sensorSeed", "powerBlackbox", "autoSilicon"],
  },
  {
    id: "newenergy",
    name: "旧能源产业",
    real: "新能源产业",
    leader: "吴大用",
    card: "黑包冷脸",
    portrait: "只翻最关键那两页，语气冷，动作很快。",
    stats: { judgment: 88, execution: 82, background: 62, reliable: 74, dad: 64 },
    joinDelta: { judgment: 3, execution: 3, niuma: 1, network: 3, pressure: 4 },
    projects: ["cabinCloud", "driveSilver", "chargeHarbor", "thermalRiver", "swapStation", "batteryEcho", "chassisRing", "storageBox"],
  },
  {
    id: "healthcare",
    name: "按摩养生产业",
    real: "医疗健康产业",
    leader: "Y姐",
    card: "平底鞋文件夹",
    portrait: "平底鞋走得飞快，翻到材料页先问证据。",
    stats: { judgment: 68, execution: 78, background: 78, reliable: 70, dad: 22 },
    joinDelta: { judgment: 2, execution: 2, niuma: -1, network: 4, pressure: 2 },
    projects: ["isotopeLamp", "cellGarden", "clinicBridge", "needleDevice", "rehabHall", "pharmacyCloud", "trialFog", "hospitalLedger"],
  },
];

const projectTracksByLine = {
  digital: [
    sourceProject("retailCompass", "random"),
    sourceProject("serviceFleet", "leader"),
    sourceProject("warehouseAlgo", "self"),
    sourceProject("govCloud", "leader"),
    sourceProject("factorySheet", "fund"),
    sourceProject("parkingMaze", "leader"),
    sourceProject("emergencyScreen", "self"),
    sourceProject("dataFirework", "fund"),
  ],
  semiconductor: [
    sourceProject("waferPlain", "random"),
    sourceProject("highFreqTower", "leader"),
    sourceProject("compilerForge", "self"),
    sourceProject("packageTown", "leader"),
    sourceProject("lithoCorner", "fund"),
    sourceProject("sensorSeed", "leader"),
    sourceProject("powerBlackbox", "self"),
    sourceProject("autoSilicon", "fund"),
  ],
  newenergy: [
    sourceProject("cabinCloud", "random"),
    sourceProject("driveSilver", "leader"),
    sourceProject("chargeHarbor", "self"),
    sourceProject("thermalRiver", "leader"),
    sourceProject("swapStation", "fund"),
    sourceProject("batteryEcho", "leader"),
    sourceProject("chassisRing", "self"),
    sourceProject("storageBox", "fund"),
  ],
  healthcare: [
    sourceProject("isotopeLamp", "random"),
    sourceProject("cellGarden", "leader"),
    sourceProject("clinicBridge", "self"),
    sourceProject("needleDevice", "leader"),
    sourceProject("rehabHall", "fund"),
    sourceProject("pharmacyCloud", "leader"),
    sourceProject("trialFog", "self"),
    sourceProject("hospitalLedger", "fund"),
  ],
};

const sideEventsByLine = {
  digital: [
    sideEvent("drinking", "饭局认人", "C总把你拎去饭桌边，说今晚先把名字混熟。", "酒局", [
      sideOption("坐主桌陪笑", "能接就接", { network: 4, niuma: 3, pressure: 4 }, 3, { drinking: 1, social: 1 }, "你今晚比项目材料更像项目材料。"),
      sideOption("正常应酬", "留点余地", { network: 2, pressure: 2 }, 0, { drinking: 1 }, "你递杯也递名片，没失态，也没特别出彩。"),
      sideOption("早退装忙", "把信号拉满", { judgment: 1, pressure: -1 }, -6, { drinking: 1 }, "你人先走了，桌上的印象没走。"),
    ]),
    sideEvent("internal", "集团汇报", "集团要一页纸汇总，C总说你先写，写完他再改口。", "内部", [
      sideOption("先把话写满", "背锅模式", { execution: 4, niuma: 4, pressure: 3 }, 2, { internal: 1 }, "你把能兜的都兜上了。"),
      sideOption("写成八分满", "给自己留门", { judgment: 2, execution: 2 }, 0, { internal: 1 }, "你写得像真话，但没写得太真。"),
      sideOption("只摆事实", "谁爱润谁润", { judgment: 3, execution: -1 }, -3, { internal: 1 }, "材料很干净，人情味也跟着干净了。"),
    ]),
    sideEvent("post", "兄弟基金来访", "关系不错的子基金上门，C总让你陪着看一圈。", "联络", [
      sideOption("主动串场", "把人留住", { network: 5, execution: 1, pressure: 2 }, 2, { post: 1, social: 1 }, "你把场面接住了。"),
      sideOption("按流程带完", "礼数在线", { network: 2 }, 0, { post: 1 }, "你完成了任务，但没多留余温。"),
      sideOption("让领导自己聊", "躲在后面", { pressure: -2, execution: -1 }, -4, { post: 1 }, "你省了力，信任也跟着省掉一点。"),
    ]),
    sideEvent("expo", "行业闭门会", "你被塞进一场闭门会，主持人比项目更会讲故事。", "会场", [
      sideOption("抢着加人", "见缝插针", { network: 4, judgment: 1, pressure: 2 }, 1, { expo: 1, social: 1 }, "你收了一圈名片，也收了一圈场面话。"),
      sideOption("记重点", "回去能写", { judgment: 3, execution: 1 }, 0, { expo: 1 }, "你没抢镜，但带回了有用句子。"),
      sideOption("低头发呆", "假装在想", { pressure: -1, execution: -1 }, -2, { expo: 1 }, "你精神出走了，会也没给你留位置。"),
    ]),
    sideEvent("social", "FA深夜语音", "一个FA半夜发来语音，说有个案子特别适合你们。", "FA", [
      sideOption("追问到底", "把水分挤干", { judgment: 3, network: 3, pressure: 2 }, 1, { social: 1 }, "你把热情听完，也把夸张折掉一半。"),
      sideOption("先留个口", "不急着表态", { network: 2, judgment: 1 }, 0, { social: 1 }, "你没有接盘，但给下次留了门。"),
      sideOption("已读不回", "睡觉要紧", { pressure: -1, network: -1 }, -2, { social: 1 }, "你的睡眠赢了，这条线索凉了一点。"),
    ]),
    sideEvent("internal", "临时材料", "C总突然说集团明早要材料，今晚先出一版。", "内部", [
      sideOption("通宵赶完", "先活下来", { execution: 5, niuma: 4, pressure: 6 }, 2, { internal: 1 }, "你把材料赶出来了，人也薄了一层。"),
      sideOption("抓关键页", "别全都写", { judgment: 2, execution: 2, pressure: 2 }, 0, { internal: 1 }, "材料没那么胖，但重点还站得住。"),
      sideOption("让它过夜", "明天再说", { pressure: -2, execution: -2 }, -5, { internal: 1 }, "你保住了晚上，没保住领导表情。"),
    ]),
    sideEvent("post", "系统上线验收", "被投企业喊你看上线验收，现场每个人都说马上就好。", "投后", [
      sideOption("盯到上线", "不让锅乱飞", { execution: 4, judgment: 2, pressure: 4 }, 2, { post: 1 }, "你盯住了关键问题，也被系统盯住了半天。"),
      sideOption("留问题清单", "到点撤", { judgment: 2, execution: 1 }, 0, { post: 1 }, "你没有陪到最后，但问题没漏。"),
      sideOption("全程点头", "别惹麻烦", { niuma: 2, pressure: 1, judgment: -1 }, -2, { post: 1 }, "现场很和气，问题也很和气地留下了。"),
    ]),
    sideEvent("expo", "同业下午茶", "几家同业机构坐在一起，嘴上聊行业，手里都在摸项目。", "同业", [
      sideOption("主动换线索", "用消息换消息", { network: 4, judgment: 1, pressure: 2 }, 1, { expo: 1, social: 1 }, "你听到几个还没进材料库的名字。"),
      sideOption("只听不露", "信息差优先", { judgment: 2, network: 1 }, 0, { expo: 1 }, "你带走了信息，没把底牌留在桌上。"),
      sideOption("尬坐喝茶", "假装成熟", { pressure: -1 }, -2, { expo: 1 }, "茶喝完了，你的存在感也喝淡了。"),
    ]),
    sideEvent("karaoke", "商K", "C总说客户还没聊透，换个地方继续。你看见他笑得很稳，像早就订好了房。", "商K", [
      sideOption("主动暖场", "气氛优先", { network: 4, niuma: 3, pressure: 4 }, 2, { karaoke: 1, social: 1 }, "你把场子托起来了，也把自己放进了场子里。"),
      sideOption("坐边上接话", "别太抢", { network: 2, pressure: 2 }, 0, { karaoke: 1 }, "你没当主角，但没掉线。"),
      sideOption("找理由不去", "边界优先", { judgment: 1, pressure: -2 }, -5, { karaoke: 1 }, "你保住了边界，也让C总少了一个顺手的人。"),
    ]),
  ],
  semiconductor: [
    sideEvent("expo", "展会站台", "吕小明把你扔进展馆，说今天先把技术路线背熟。", "展会", [
      sideOption("追着问参数", "像个工艺表", { judgment: 4, execution: 2, pressure: 3 }, 1, { expo: 1 }, "你今天像半个FAE。"),
      sideOption("听完再记", "少一点冒进", { judgment: 2, execution: 1 }, 0, { expo: 1 }, "你没抢答，但记得足够准。"),
      sideOption("躲在角落", "假装看图册", { pressure: -1, execution: -2 }, -3, { expo: 1 }, "图册翻得很勤，存在感没有。"),
    ]),
    sideEvent("internal", "周末白板会", "周六早上，吕小明把白板一拍，说把路线图重画一遍。", "内部", [
      sideOption("跟着卷", "把线补齐", { execution: 4, niuma: 3, pressure: 4 }, 2, { internal: 1 }, "你今天不是在上班，是在上强化班。"),
      sideOption("稳稳接住", "不抢也不掉", { judgment: 2, execution: 2, pressure: 2 }, 1, { internal: 1 }, "你留在节奏里，没有被甩下。"),
      sideOption("频繁卡壳", "脑子先下班", { pressure: 1, execution: -2 }, -4, { internal: 1 }, "白板还在跑，你已经掉线。"),
    ]),
    sideEvent("post", "工厂参观", "你跟着去工厂看线体，空气里全是良率和折旧。", "实地", [
      sideOption("一路追问", "把脏活都问出来", { judgment: 3, network: 2, pressure: 2 }, 2, { post: 1 }, "你问到了车间不太想回答的地方。"),
      sideOption("按点观察", "先看后说", { judgment: 2, execution: 1 }, 0, { post: 1 }, "你带回了靠谱笔记。"),
      sideOption("当背景板", "看完等吃饭", { pressure: -1, network: -1 }, -2, { post: 1 }, "你去了，但像没完全去。"),
    ]),
    sideEvent("drinking", "技术饭局", "饭桌上全在聊制程和设备交期，吕小明突然点你接话。", "饭局", [
      sideOption("硬接下去", "别让桌子冷掉", { network: 3, pressure: 3, niuma: 2 }, 2, { drinking: 1, social: 1 }, "你把自己顶成了半个技术销售。"),
      sideOption("只说会的", "控制风险", { judgment: 1, network: 1 }, 0, { drinking: 1 }, "你没有加分太多，但也没翻车。"),
      sideOption("装没听见", "低头夹菜", { pressure: -1 }, -5, { drinking: 1 }, "桌上安静了一秒，信任也安静了一秒。"),
    ]),
    sideEvent("social", "FA技术清单", "FA发来一长串名词，像项目清单，也像期末考试范围。", "FA", [
      sideOption("逐个拆名词", "别被术语骗", { judgment: 4, execution: 2, pressure: 3 }, 1, { social: 1 }, "你把看起来很硬的词拆成了几个软问题。"),
      sideOption("挑重点问", "先抓核心", { judgment: 2, network: 1 }, 0, { social: 1 }, "你没有全懂，但问到了关键处。"),
      sideOption("转给领导", "让强人处理", { execution: -1, pressure: -1 }, -3, { social: 1 }, "你省了脑子，也让吕小明记住了你省脑子。"),
    ]),
    sideEvent("post", "客户验证跟进", "项目方说客户验证很顺，吕小明让你自己打电话核一遍。", "验证", [
      sideOption("逐家打穿", "问到采购口径", { execution: 4, judgment: 3, pressure: 4 }, 2, { post: 1 }, "你把漂亮口径问出了边界。"),
      sideOption("抽样确认", "够用就行", { execution: 2, judgment: 2, pressure: 1 }, 0, { post: 1 }, "样本不多，但能判断方向。"),
      sideOption("只看截图", "相信材料", { pressure: -1, judgment: -2 }, -4, { post: 1 }, "截图很清楚，风险也很清楚地没被你看见。"),
    ]),
    sideEvent("internal", "模型返工", "估值模型被吕小明圈了三处，说逻辑不能这么飘。", "内部", [
      sideOption("重搭一版", "把底层改掉", { execution: 5, judgment: 2, pressure: 5 }, 2, { internal: 1 }, "你把模型拆了重装，顺便拆了自己的晚饭。"),
      sideOption("修关键假设", "先止血", { execution: 2, judgment: 2, pressure: 2 }, 0, { internal: 1 }, "模型没变漂亮，但没再漏风。"),
      sideOption("微调格式", "看起来像改了", { niuma: 1, pressure: 1, judgment: -2 }, -5, { internal: 1 }, "格式很整齐，问题还在原地。"),
    ]),
    sideEvent("expo", "供应链小会", "设备、材料、封测的人坐在一桌，谁都说自己卡别人脖子。", "同业", [
      sideOption("画关系图", "把链条理顺", { judgment: 3, network: 3, pressure: 2 }, 1, { expo: 1, social: 1 }, "你带回来的不是名片，是一张能用的链条图。"),
      sideOption("记关键节点", "先别深聊", { judgment: 2, execution: 1 }, 0, { expo: 1 }, "你抓住了节点，没被细节淹没。"),
      sideOption("听到头大", "先撤为敬", { pressure: -1, judgment: -1 }, -2, { expo: 1 }, "供应链没断，你的注意力断了。"),
    ]),
    sideEvent("karaoke", "商K", "合作方把局续到了商K，吕小明皱了下眉，但还是让你跟着听信息。", "商K", [
      sideOption("只聊产业", "别跑偏", { judgment: 2, network: 3, pressure: 3 }, 1, { karaoke: 1, social: 1 }, "你努力把话题从歌单拽回供应链。"),
      sideOption("礼貌在线", "陪到差不多", { network: 2, pressure: 2 }, 0, { karaoke: 1 }, "你完成了陪同任务，没有把自己搭进去太多。"),
      sideOption("明确不去", "规则感拉满", { judgment: 2, pressure: -2 }, -3, { karaoke: 1 }, "吕小明没夸你，但他知道你有边界。"),
    ]),
  ],
  newenergy: [
    sideEvent("drinking", "酒局", "吴大用说真正的信息都在饭桌后半段，问你去不去。", "饭局", [
      sideOption("续到最后", "把夜熬穿", { network: 4, niuma: 3, pressure: 5 }, 2, { drinking: 1, social: 1 }, "你今晚收获了信息，也收获了宿醉。"),
      sideOption("坐一会儿", "留个面子", { network: 2, pressure: 2 }, 0, { drinking: 1 }, "你把姿态给到了。"),
      sideOption("借口撤离", "保命优先", { pressure: -2, judgment: 1 }, -4, { drinking: 1 }, "你保住了清醒，没保住全部印象分。"),
    ]),
    sideEvent("post", "投后救火", "被投企业群里炸了，吴大用把你拉进去说先看一眼。", "投后", [
      sideOption("直接上手", "先把火压住", { execution: 4, niuma: 2, pressure: 4 }, 2, { post: 1 }, "你今晚像投后又像客服。"),
      sideOption("先理顺问题", "别乱跑", { judgment: 3, execution: 1, pressure: 2 }, 1, { post: 1 }, "你没有最忙，但是最清楚。"),
      sideOption("尽量隐身", "等别人出手", { pressure: -1, execution: -2 }, -3, { post: 1 }, "群还在响，你的信任值先掉了一点。"),
    ]),
    sideEvent("expo", "路演", "你跟着去路演，台上全是订单、平台和量产节奏。", "会场", [
      sideOption("会后追人", "把联系方式撬回来", { network: 4, execution: 1, pressure: 2 }, 2, { expo: 1 }, "你把会后五分钟用到了极致。"),
      sideOption("稳稳记要点", "不抢镜", { judgment: 2, execution: 1 }, 0, { expo: 1 }, "你没出风头，但带回了重点。"),
      sideOption("全程走神", "眼神放空", { pressure: -1, judgment: -1 }, -2, { expo: 1 }, "你人坐在会场，魂没跟着坐。"),
    ]),
    sideEvent("karaoke", "商K", "客户说饭后换个地方继续聊，吴大用没表态，只看了你一眼。", "商K", [
      sideOption("抢麦暖场", "先把局托住", { network: 4, niuma: 3, pressure: 4 }, 1, { karaoke: 1, social: 1 }, "你唱得不一定好，但场子确实没冷。"),
      sideOption("坐边上听", "不抢也不躲", { network: 2, pressure: 2 }, 0, { karaoke: 1 }, "你保持在线，也保持了一点体面。"),
      sideOption("坚决不去", "边界拉满", { judgment: 1, pressure: -2 }, -4, { karaoke: 1 }, "你保住了边界，也让这条关系冷了一点。"),
    ]),
    sideEvent("internal", "订单核对会", "吴大用把订单页甩给你，说这数字先别糊。", "内部", [
      sideOption("一格一格抠", "别让表骗你", { judgment: 3, execution: 3, pressure: 3 }, 1, { internal: 1 }, "你把表格抠出了骨头。"),
      sideOption("抓大放小", "先保方向", { judgment: 2, execution: 1 }, 0, { internal: 1 }, "你没抠到最细，但没跑偏。"),
      sideOption("只等答案", "让别人说", { execution: -2, network: -1 }, -3, { internal: 1 }, "会开完了，你像没真正进过场。"),
    ]),
    sideEvent("social", "朋友递话", "一个产业朋友说有个供应商最近在找钱，问你有没有兴趣。", "人脉", [
      sideOption("约出来细聊", "把口风接住", { network: 4, judgment: 2, pressure: 2 }, 1, { social: 1 }, "你没拿到BP，先拿到了真实语气。"),
      sideOption("让他发材料", "先看纸面", { network: 2, execution: 1 }, 0, { social: 1 }, "线索没有丢，但温度低了一点。"),
      sideOption("先放一放", "别给自己加活", { pressure: -1, execution: -1 }, -2, { social: 1 }, "你少了一件事，也少了一条可能的项目。"),
    ]),
    sideEvent("post", "产线夜访", "项目方说量产没问题，吴大用让你晚上去看真实节拍。", "实地", [
      sideOption("蹲到换班", "看真实产能", { judgment: 4, execution: 3, pressure: 4 }, 2, { post: 1 }, "夜里的产线比PPT诚实多了。"),
      sideOption("看完关键段", "够判断", { judgment: 2, execution: 1, pressure: 1 }, 0, { post: 1 }, "你没蹲到天亮，但抓到了节奏。"),
      sideOption("听项目方说", "别折腾", { pressure: -1, judgment: -2 }, -4, { post: 1 }, "你省掉了路，也省掉了证据。"),
    ]),
    sideEvent("expo", "产业链晚宴", "上下游都来了，吴大用说今晚少说漂亮话，多听报价。", "饭局", [
      sideOption("挨桌听价格", "把虚火压下去", { network: 4, judgment: 2, pressure: 3 }, 1, { drinking: 1, social: 1 }, "你听到的不是故事，是价格的缝。"),
      sideOption("稳住一桌", "先交朋友", { network: 2, pressure: 1 }, 0, { drinking: 1 }, "这一桌没白坐，但也没坐穿。"),
      sideOption("只顾吃菜", "人间清醒", { pressure: -1 }, -3, { drinking: 1 }, "菜不错，信息一般。"),
    ]),
    sideEvent("internal", "退出窗口讨论", "有个项目可能能退，吴大用问你价格和时间哪个更重要。", "退出", [
      sideOption("算IRR", "时间也是钱", { judgment: 4, execution: 2, pressure: 2 }, 1, { internal: 1 }, "你把退出从喜事算回了数学题。"),
      sideOption("看买方确定性", "别只看价格", { judgment: 3, network: 1 }, 0, { internal: 1 }, "你先看谁真的会掏钱。"),
      sideOption("等领导拍板", "别抢判断", { niuma: 2, judgment: -1 }, -2, { internal: 1 }, "你没有犯错，也没有留下判断。"),
    ]),
  ],
  healthcare: [
    sideEvent("post", "医院走访", "Y姐让你跟着去医院，看看到底是哪条证据还缺。", "实地", [
      sideOption("追着补证", "把洞补上", { judgment: 4, execution: 2, pressure: 2 }, 2, { post: 1 }, "你把问题问到了最不方便的地方。"),
      sideOption("只做记录", "带回原话", { judgment: 2, execution: 1 }, 1, { post: 1 }, "你没抢着判断，但材料更扎实了。"),
      sideOption("当陪走", "有你没你都行", { pressure: -1, execution: -1 }, -2, { post: 1 }, "你走完了全程，存在感没跟上。"),
    ]),
    sideEvent("expo", "论坛圆桌", "医疗论坛台上在讲故事，台下在交换口风。", "会场", [
      sideOption("主动堵专家", "问到停不下来", { network: 3, judgment: 2, pressure: 2 }, 1, { expo: 1 }, "你从圆桌边上抠出了有用答案。"),
      sideOption("规矩听完", "回去能写", { judgment: 2, execution: 1 }, 0, { expo: 1 }, "你把噪音筛掉了一半。"),
      sideOption("只顾拍照", "当个路人", { execution: -1 }, -2, { expo: 1 }, "照片很多，信息不多。"),
    ]),
    sideEvent("internal", "证据清单会", "Y姐把文件夹一开，说这页后面缺什么你先开口。", "内部", [
      sideOption("先列硬缺口", "刀口向里", { judgment: 3, execution: 2, pressure: 2 }, 2, { internal: 1 }, "你先把真正缺的摆到了台面上。"),
      sideOption("按顺序走", "稳一点", { execution: 2, pressure: 1 }, 0, { internal: 1 }, "你走得不快，但没走歪。"),
      sideOption("等别人说完", "省点存在感", { pressure: -1, judgment: -1 }, -2, { internal: 1 }, "会很完整，你不太完整。"),
    ]),
    sideEvent("drinking", "医生小聚", "小聚不算正式酒局，但话都藏在碰杯后面。", "饭局", [
      sideOption("全程接话", "把场子托住", { network: 4, pressure: 3, niuma: 1 }, 1, { drinking: 1, social: 1 }, "你今晚像在做温柔版BD。"),
      sideOption("边听边接", "不抢也不躲", { network: 2, pressure: 1 }, 0, { drinking: 1 }, "你没有把自己喝成重点。"),
      sideOption("坚持清醒", "只碰水杯", { judgment: 1 }, -3, { drinking: 1 }, "你保住了状态，也让人看见了边界。"),
    ]),
    sideEvent("social", "FA递注册证", "FA说证照都很齐，你打开文件夹发现齐得有点像表演。", "FA", [
      sideOption("逐张核证", "别被齐全骗", { judgment: 4, execution: 2, pressure: 3 }, 1, { social: 1 }, "你发现齐全和有效不是一回事。"),
      sideOption("先问适应症", "抓住核心", { judgment: 2, network: 1 }, 0, { social: 1 }, "你没有陷在文件名里。"),
      sideOption("先收着", "以后再看", { pressure: -1, execution: -1 }, -2, { social: 1 }, "文件夹很完整，你的推进不完整。"),
    ]),
    sideEvent("post", "专家访谈", "Y姐约了专家，只给你十五分钟。", "专家", [
      sideOption("问到证据链", "别问空话", { judgment: 4, network: 2, pressure: 2 }, 2, { post: 1, social: 1 }, "十五分钟被你用得像一把小刀。"),
      sideOption("按提纲问", "稳稳拿答案", { judgment: 2, execution: 1 }, 0, { post: 1 }, "答案不惊艳，但能进材料。"),
      sideOption("问得太散", "礼貌但虚", { pressure: 1, judgment: -1 }, -2, { post: 1 }, "专家很客气，材料很空。"),
    ]),
    sideEvent("internal", "合规红线会", "集团法务忽然进会，所有人说话都短了。", "合规", [
      sideOption("先列红线", "把丑话说前面", { judgment: 3, execution: 2, pressure: 2 }, 2, { internal: 1 }, "你先把不能碰的东西圈出来了。"),
      sideOption("跟着流程走", "稳住场面", { execution: 2, pressure: 1 }, 0, { internal: 1 }, "场面没炸，事情也没太亮。"),
      sideOption("别出声", "少说少错", { pressure: -1, judgment: -1 }, -3, { internal: 1 }, "你没有说错话，也没有说出有用的话。"),
    ]),
    sideEvent("expo", "院长闭门会", "闭门会上没人讲估值，大家都讲路径和人。", "闭门会", [
      sideOption("会后递话", "把关系接上", { network: 4, judgment: 1, pressure: 2 }, 1, { expo: 1, social: 1 }, "你拿到的不是结论，是下次能继续问的入口。"),
      sideOption("安静听完", "记住语气", { judgment: 2, network: 1 }, 0, { expo: 1 }, "你听懂了几句没写在PPT里的话。"),
      sideOption("坐完就走", "不打扰", { pressure: -1, network: -1 }, -2, { expo: 1 }, "你很礼貌，也很容易被忘掉。"),
    ]),
    sideEvent("karaoke", "商K", "医疗客户说饭后再坐坐，Y姐没拦你，只说别把判断唱没了。", "商K", [
      sideOption("陪聊不抢麦", "信息优先", { network: 3, judgment: 1, pressure: 2 }, 1, { karaoke: 1, social: 1 }, "你没把场子唱热，但把话听进去了。"),
      sideOption("到点撤", "体面离场", { judgment: 1, pressure: -1 }, 0, { karaoke: 1 }, "你把边界放得很轻，没人太难看。"),
      sideOption("硬撑到散", "别让人冷场", { network: 3, niuma: 2, pressure: 4 }, -1, { karaoke: 1 }, "你撑住了场子，也撑高了压力。"),
    ]),
  ],
};

const projects = {
  retailCompass: p("2022", "零售罗盘", "数字零售服务商 C 轮", 55, "给品牌做线上店铺运营、渠道管理和数据分析。", "核心看客户续约、单客户毛利、人效和工具化能力。"),
  serviceFleet: p("2023", "清洁舰队", "服务机器人 C 轮", 70, "做商场、酒店、园区场景的清洁和配送机器人。", "核心看单机利用率、故障率、回款周期和复购。"),
  warehouseAlgo: p("2024", "货栈算法", "AI+物流 B 轮", 58, "用算法优化仓储拣选、路径规划和运力调度。", "核心看客户降本幅度、异常工况和持续付费能力。"),
  govCloud: p("2024", "政务云梯", "政务数字化", 46, "给政府部门做数据平台、流程系统和可视化管理工具。", "核心看预算来源、验收周期、回款节奏和标准化程度。"),
  factorySheet: p("2025", "工业表格", "工业软件/MES", 63, "给制造企业做生产计划、设备管理和质量追溯系统。", "核心看产品深度、部署成本和客户续约。"),
  parkingMaze: p("2025", "停车迷宫", "智慧停车", 50, "用摄像头、道闸和系统去管理停车资源。", "核心看车位控制力、支付转化率和分成机制。"),
  emergencyScreen: p("2025", "应急大屏", "应急安全软件", 62, "给园区和城市做事件监控、预警、调度和处置系统。", "核心看响应效率、刚需程度和事故场景下的可用性。"),
  dataFirework: p("2026", "数据烟花", "数据资产平台", 42, "做企业数据采集、治理、标注和管理平台。", "核心看数据权属、客户付费意愿和交易场景。"),
  waferPlain: p("2022", "晶圆荒原", "半导体材料/硅片", 72, "做半导体上游材料和硅片，服务芯片制造环节。", "核心看良率、客户验证、设备折旧和产能爬坡。"),
  highFreqTower: p("2023", "高频灯塔", "无线通信/射频芯片", 68, "做通信和射频芯片，面向设备、终端和车载。", "核心看技术稀缺性、导入周期和现金流续航。"),
  compilerForge: p("2024", "编译火种", "芯片编译器 Pre-A", 60, "做芯片编译器和底层工具链，帮芯片接上软件生态。", "核心看客户试用、生态绑定和商业化时间。"),
  packageTown: p("2024", "封装小镇", "先进封装", 66, "做芯片封装工艺、测试服务和高性能封装方案。", "核心看产线良率、客户认证和单位产能利润。"),
  lithoCorner: p("2025", "光刻边角", "光刻周边材料", 57, "做光刻工艺相关辅助材料和零部件。", "核心看国产替代空间、认证周期和市场规模。"),
  sensorSeed: p("2025", "传感芯芽", "传感器芯片", 64, "做汽车、工业、消费电子用的传感器芯片。", "核心看客户导入、退货率、单价和放量节奏。"),
  powerBlackbox: p("2025", "功率黑盒", "功率半导体模块", 71, "做电驱、电源、储能场景的功率半导体模块。", "核心看车规验证、散热设计、良率和供应链稳定性。"),
  autoSilicon: p("2026", "车规硅谷", "车规芯片平台", 59, "做车规级芯片平台和参考方案。", "核心看平台复用度、定点数量和定制成本。"),
  cabinCloud: p("2021", "座舱云团", "座舱域控制器 A/B+ 轮", 74, "做智能座舱域控制器，负责车内屏幕和交互。", "核心看车厂定点、芯片平台、量产节奏和现金流。"),
  driveSilver: p("2023", "电驱银梭", "电机控制器 D 轮", 69, "做新能源车电机控制器和电驱关键部件。", "核心看客户验证、车规可靠性和产线节拍。"),
  chargeHarbor: p("2024", "充电旧港", "车载电源/无线充电/退出", 61, "做车载电源、无线充电，并出现退出窗口。", "核心看退出确定性、产业买方报价和时间成本。"),
  thermalRiver: p("2024", "热管理冰河", "新能源热管理", 58, "给车、电池和储能系统做热管理材料和方案。", "核心看客户压价、材料成本和毛利稳定性。"),
  swapStation: p("2025", "换电驿站", "换电基础设施", 52, "做换电站建设和电池补能网络。", "核心看站点利用率、建设成本、地租和政策窗口。"),
  batteryEcho: p("2025", "电池回声", "电池回收", 65, "回收动力电池并提取可再利用材料。", "核心看回收渠道、金属价格和环保资质。"),
  chassisRing: p("2025", "底盘星环", "线控底盘", 67, "做线控制动、转向和悬架等底盘部件。", "核心看认证周期、功能安全和量产车型数量。"),
  storageBox: p("2026", "储能铁盒", "工商业储能", 49, "给工商业客户做储能设备和系统集成。", "核心看电价机制、消防安全、利用小时和回款条件。"),
  isotopeLamp: p("2023", "核素灯塔", "核药/诊疗", 70, "做诊断或治疗用的放射性药物和相关服务。", "核心看临床数据、牌照、产能和专家验证。"),
  cellGarden: p("2024", "细胞花园", "创新药/生物技术", 56, "围绕细胞治疗和生物技术开发创新疗法。", "核心看临床阶段、数据质量、资金周期和退出窗口。"),
  clinicBridge: p("2025", "诊疗桥", "医疗服务/产业协同", 54, "做医疗服务、诊疗资源协同和专科能力建设。", "核心看支付方、协同效率和回报弹性。"),
  needleDevice: p("2025", "器械银针", "医疗器械", 62, "做面向医院和消费医疗场景的医疗器械。", "核心看注册证、渠道、医生使用习惯和生产质量。"),
  rehabHall: p("2025", "康复走廊", "康复设备/服务", 50, "做康复设备、训练系统和康复服务方案。", "核心看支付意愿、机构渠道和设备使用频次。"),
  pharmacyCloud: p("2026", "药房云台", "药房数字化", 45, "给药房做库存、会员和运营管理系统。", "核心看客户付费能力、复制成本和经营改善幅度。"),
  trialFog: p("2026", "临床迷雾", "临床 CRO/数据服务", 59, "给药企和器械企业做临床执行与数据合规服务。", "核心看订单质量、交付能力和合规能力。"),
  hospitalLedger: p("2026", "医院旧账", "医疗支付/院内管理", 47, "给医院做支付、结算和院内管理系统。", "核心看账期、院内关系、替换难度和真实预算。"),
};

const finalEndings = [
  ending("牛马", "被拿去当牛马，但真的晋级了", (state) => state.stats.execution >= 72 && state.stats.niuma >= 58 && state.stats.pressure < 82, "你做了很多材料，接了很多锅，也学会在深夜把一张表改到没有错字。晋级会上，领导说你很成熟，你听出来这不全是夸奖。"),
  ending("判断", "你成了有判断的分析员", (state) => state.stats.judgment >= 74 && state.stats.pressure < 72, "你不是每次都听领导的，也不是每次都 say no。你开始知道什么时候该跟，什么时候该挡，什么时候该把问题问到别人绕不开。"),
  ending("拿捏", "你学会了向上管理", (state) => state.stats.network >= 66 && state.stats.niuma < 52, "你没有变成纯牛马，也没有把领导全得罪完。你学会把拒绝包装成风险提示，把支持包装成审慎建议。"),
  ending("酒桌", "你成了饭局常驻嘉宾", (state) => state.sideCounts.drinking >= 6, "你记住了很多酒桌座次，也听懂了很多饭后真话。可惜桌边时间太多，桌面项目反而慢了半拍。"),
  ending("会务", "你成了集团熟脸", (state) => state.sideCounts.internal >= 6, "你在集团里走得很勤，谁都认识你，谁都愿意把活先给你。只是有人开始忘了你本来是看项目的。"),
  ending("线索", "你成了项目雷达", (state) => state.sideCounts.social >= 5 && state.stats.network >= 58, "你总能比别人早半拍听到项目名字。不是每个线索都有价值，但你已经开始拥有自己的dealflow。"),
  ending("现场", "你成了尽调现场派", (state) => state.sideCounts.post >= 5 && state.stats.judgment >= 60, "你不太相信PPT，开始相信车间、医院、客户电话和那些不肯正面回答的停顿。"),
  ending("展会", "你把展会逛成了地图", (state) => state.sideCounts.expo >= 5 && state.stats.network >= 52, "别人去展会拿袋子，你去展会拼图。回来以后，你终于能把几个名字连成一条产业链。"),
  ending("观察", "你还在继续观察", () => true, "你跑完了一条线，但还没有形成稳定风格。一级市场很长，项目会继续来，领导也会继续变脸。"),
];

const earlyEndings = [
  ending("爆仓", "压力表先于晋级表爆了", (state) => state.stats.pressure >= 86, "你不是输给项目，是输给了会前会、会中会、会后会和凌晨一点那句简单改一下。", true),
  ending("失联", "你和负责人彻底对不上频道", (state) => state.trust <= 8, "你还坐在同一间办公室里，但所有推进都开始绕开你。关系没有摔杯子，只是慢慢失联。", true),
  ending("酒桌", "你把自己喝成了活动资产", (state) => state.sideCounts.drinking >= 5 && state.trust <= 30, "饭局去得太勤，大家都愿意带你认人，但没人再认真问你怎么看项目。", true),
  ending("跑会", "你被会场吸走了", (state) => state.sideCounts.expo >= 6 && state.passCount <= 1, "你认识了很多展台、很多主持人、很多同行胸牌，但真正落到投决会上的项目太少了。", true),
  ending("救火", "你成了投后消防员", (state) => state.sideCounts.post >= 6 && state.stats.pressure >= 70, "每个群都需要你，每个问题都说很急。你还没晋级，已经像半个投后负责人。", true),
  ending("内耗", "你陷进集团材料循环", (state) => state.sideCounts.internal >= 6 && state.stats.execution < 45, "材料一版又一版，口径一改再改。你越来越会写汇报，也越来越难回到项目本身。", true),
  ending("线索冷掉", "你把人脉用成了通讯录", (state) => state.sideCounts.social >= 6 && state.stats.execution < 40, "你加了很多人，存了很多名字，但真正推进下去的很少。通讯录变厚了，项目没有。", true),
];

let state = loadState();

function p(year, alias, base, quality, does, focus) {
  return { year, alias, base, quality, does, focus };
}

function sideOption(label, detail, stats, trust, counters, summary) {
  return { label, detail, stats, trust, counters, summary };
}

function sideEvent(kind, title, intro, type, options) {
  return { kind, title, intro, type, options };
}

function sourceProject(key, source) {
  return { key, source };
}

function ending(keyword, title, test, text, early = false) {
  return { keyword, title, test, text, early };
}

function defaultState() {
  return {
    phase: "analyst",
    screen: "analyst",
    history: [],
    analyst: null,
    line: null,
    leader: null,
    stats: { ...zeroAnalyst },
    trust: 0,
    projectIndex: 0,
    activeProjectKey: null,
    activeProjectSource: null,
    blockedProject: null,
    run: null,
    activeSide: null,
    impact: null,
    pendingScreen: null,
    passCount: 0,
    failCount: 0,
    sideCounts: { drinking: 0, expo: 0, internal: 0, post: 0, social: 0, karaoke: 0 },
    record: [],
    ending: null,
  };
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "null");
    return parsed?.phase ? parsed : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function snapshotState() {
  const { history, ...rest } = state;
  return JSON.parse(JSON.stringify(rest));
}

function pushHistory() {
  state.history.push(snapshotState());
  if (state.history.length > 120) state.history.shift();
}

function goBack() {
  if (!state.history.length) return;
  const history = state.history.slice();
  const prev = history.pop();
  state = { ...prev, history };
  saveState();
  render();
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function currentProject() {
  return projects[state.activeProjectKey || state.line.projects[state.projectIndex]];
}

function nextProjectEntry() {
  return projectTracksByLine[state.line.id][state.projectIndex] || null;
}

function nextProjectState() {
  const entry = nextProjectEntry();
  if (!entry) return { done: true };
  const rule = projectSourceRules[entry.source];
  const unlocked = rule.gate(state);
  return {
    done: false,
    entry,
    rule,
    unlocked,
    project: projects[entry.key],
  };
}

function sourceFromText(source) {
  const rule = projectSourceRules[source];
  return typeof rule.from === "function" ? rule.from(state.leader) : rule.from;
}

function projectArrivalParagraphs(project, source) {
  const sourceLine = sourceFromText(source);
  const leaderName = state.leader.name;
  const sourceCopy = {
    random: [
      `项目是材料邮箱里自然飘来的，抄送名单很长，真正会看的人不一定多。`,
      `来源：${sourceLine}。`,
    ],
    self: [
      `你前面攒下的几张名片终于回了消息，对方绕了两句，还是把BP发了过来。`,
      `来源：${sourceLine}。这类案子不会自己出现，人脉值不够时它只会躺在别人的微信里。`,
    ],
    leader: [
      `${leaderName} 把材料转给你，只留了一句“你先看看”。句子短，但意思不短。`,
      `来源：${sourceLine}。信任不到位的时候，这种案子通常不会落到你的桌面。`,
    ],
    fund: [
      `合作子基金先来探口风，说这个项目“你们条线可能有感觉”。这句话一般既是机会，也是试卷。`,
      `来源：${sourceLine}。判断、人脉和执行都过线，别人才愿意把好一点的牌递过来。`,
    ],
  };
  return [
    ...sourceCopy[source],
    `这家公司做的事：${project.does}`,
    `当前阶段：${project.base}。`,
    `${project.focus}`,
    `${projectFlavor(project)}`,
    "材料已经摊开。你不用立刻表忠心，但第一眼判断会影响后面所有推进。",
  ];
}

function currentProjectSourceLabel() {
  const source = state.activeProjectSource || nextProjectEntry()?.source || "random";
  return projectSourceRules[source]?.label || "项目来源";
}

function projectBrief(project) {
  return `这个项目做的是：${project.does} ${project.focus}`;
}

function assessmentStory(project) {
  return [
    `材料翻到第三页，项目代号才露出来：${project.alias}。`,
    projectBrief(project),
    "你现在要先给自己一个初判。动作快，可能抢到节奏；姿态稳，可能少踩坑；不想碰，也可以先把它压进待办。",
    "接下来你怎么做？",
  ];
}

function discussionStory(project) {
  const leader = state.leader.name;
  const source = currentProjectSourceLabel();
  return [
    `${project.alias} 被放进了内部讨论。来源是${source}，所以桌上的气氛并不完全一样。`,
    `${leader} 已经讲完自己的看法，其他人开始翻材料、看你、再看材料。你很清楚，真正的分歧往往不是写在PPT里的。`,
    "这一次，你准备怎么表态？",
  ];
}

function executionStory(project) {
  const effortLine = state.run?.posture === "ignore"
    ? "前面你对这个项目并不热，但事情没有因为你不热就停下来。"
    : "前面的判断已经落地，项目进入最耗人的推进阶段。";
  return [
    `${project.alias} 开始要专家、客户、模型、访谈和一堆没人愿意承认的脏活。`,
    effortLine,
    "你可以亲自往前冲，也可以把子基金拉进来分担；当然，也可以表面在线、实质降速。",
    "这一段，你怎么推进？",
  ];
}

function committeeIntroStory(project) {
  return [
    `${project.alias} 的材料终于上会。会议室门口的灯亮着，里面已经坐了几个人。`,
    `${state.leader.name} 把电脑推给你，声音不大：等会儿问题来了，你先接。`,
    "投决会的结果不会由你选择，但你前面的判断、推进力度、负责人靠谱力和项目质量，都会一起进这间屋子。",
  ];
}

function reviewStory(project) {
  return [
    `鱼总没有直接拍板，${project.alias} 被丢回你们手里。`,
    "这不是胜利，也不是失败，更像投决会给你们补的一张试卷。补得扎实，项目还有机会；补得敷衍，它会自己凉掉。",
    "返工这一轮，你先补哪里？",
  ];
}

function sideChoiceStory(side) {
  return [
    side.intro,
    "这种支线看起来不像主线，但一级市场的很多项目就是从这种边角里长出来的。",
    "你准备怎么应付？",
  ];
}

function currentSidePool() {
  return sideEventsByLine[state.line.id];
}

function currentSideChoices() {
  const pool = currentSidePool();
  const offset = (state.projectIndex + state.record.length + state.sideCounts.social) % pool.length;
  return [pool[offset], pool[(offset + 1) % pool.length]];
}

function addRecord(kind, text) {
  state.record.push({ kind, text });
}

function applyStats(delta = {}) {
  Object.entries(delta).forEach(([key, value]) => {
    state.stats[key] = clamp((state.stats[key] || 0) + value);
  });
}

function adjustLeader(delta = {}) {
  if (!state.leader) return;
  Object.entries(delta).forEach(([key, value]) => {
    state.leader.stats[key] = clamp((state.leader.stats[key] || 0) + value);
  });
}

function applyTrust(value = 0) {
  state.trust = clamp((state.trust || 0) + value);
}

function applyCounters(counters = {}) {
  Object.entries(counters).forEach(([key, value]) => {
    state.sideCounts[key] = (state.sideCounts[key] || 0) + value;
  });
}

function renderStatChart(container, stats, labels) {
  container.innerHTML = Object.entries(labels)
    .map(([key, label]) => `
      <div class="stat-row ${key}">
        <span>${label}</span>
        <b class="stat-track"><i class="stat-fill" style="width:${stats[key] || 0}%"></i></b>
        <em>${stats[key] || 0}</em>
      </div>
    `)
    .join("");
}

function renderStatus() {
  const analyst = state.analyst;
  analystNameNode.textContent = analyst ? analyst.name : "未选择分析员";
  analystAvatarNode.className = `toon ${analyst?.id || "blank"}`;
  analystAvatarNode.innerHTML = analyst ? avatarMarkup(analyst.id, analyst.name) : "";
  if (analyst) analystAvatarNode.classList.add("art", "photo");
  renderStatChart(analystStatsNode, analyst ? state.stats : zeroAnalyst, analystStatLabels);

  const leader = state.leader;
  leaderNameNode.textContent = leader ? leader.name : "未选择负责人";
  leaderAvatarNode.className = `toon leader ${leader?.id || "blank"}`;
  leaderAvatarNode.innerHTML = leader ? avatarMarkup(leader.id, leader.name) : "";
  if (leader) leaderAvatarNode.classList.add("art", "photo");
  renderStatChart(leaderStatsNode, leader ? leader.stats : zeroLeader, leaderStatLabels);
  if (leader) {
    leaderStatsNode.insertAdjacentHTML("beforeend", `
      <div class="trust-row">
        <span class="heart">♥</span>
        <span>相互信任</span>
        <b class="stat-track"><i class="stat-fill" style="width:${state.trust || 0}%"></i></b>
        <em>${state.trust || 0}</em>
      </div>
    `);
  }

  backBtn.disabled = state.history.length === 0;
}

function setScene({ chapter, round, type, title, paragraphs = [], mode = "" }) {
  chapterLabelNode.textContent = chapter;
  roundLabelNode.textContent = round;
  sceneTypeNode.textContent = type;
  sceneTitleNode.textContent = title;
  storyTextNode.className = `story-text ${mode}`.trim();
  storyTextNode.innerHTML = paragraphs.map((text) => `<p>${text}</p>`).join("");
  choicesNode.innerHTML = "";
}

function createChoice(label, detail, onClick, className = "") {
  const node = document.createElement("button");
  node.type = "button";
  node.className = `choice-card ${className}`.trim();
  node.innerHTML = `<strong>${label}</strong>${detail ? `<span>${detail}</span>` : ""}`;
  node.addEventListener("click", onClick);
  return node;
}

function createPersonChoice(person, labels, toonClass, onClick) {
  const node = document.createElement("button");
  node.type = "button";
  node.className = "choice-card person-card";
  const chart = Object.entries(labels)
    .map(([key, label]) => `
      <span class="choice-stat ${key}">
        <em>${label}</em>
        <b><i style="width:${person.stats[key]}%"></i></b>
        <small>${person.stats[key]}</small>
      </span>
    `)
    .join("");
  node.innerHTML = `
    <div class="toon art photo ${toonClass}" aria-hidden="true">${avatarMarkup(toonClass, person.name)}</div>
    <div class="person-copy">
      <strong>${person.name}</strong>
      <span>${person.portrait}</span>
      <div class="choice-stats" aria-label="五力图">
        <p>五力图</p>
        ${chart}
      </div>
    </div>
  `;
  node.addEventListener("click", onClick);
  return node;
}

function avatarMarkup(kind, alt) {
  const src = avatarUrls[kind];
  if (src) {
    return `<img src="${src}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer" />`;
  }
  return avatarSvg(kind);
}

function chooseAnalyst(analyst) {
  pushHistory();
  state.analyst = analyst;
  state.stats = { ...analyst.stats };
  showImpact(
    "拿到工牌",
    [
      `${analyst.name} 入场。`,
      ...formatStatLines(analyst.stats),
    ],
    () => {
      state.phase = "line";
      state.screen = "line";
    },
  );
}

function chooseLine(line) {
  pushHistory();
  state.line = { id: line.id, name: line.name, real: line.real, leader: line.leader, projects: line.projects };
  state.leader = { id: line.id, name: line.leader, card: line.card, portrait: line.portrait, stats: { ...line.stats } };
  state.trust = 50;
  state.projectIndex = 0;
  state.activeProjectKey = null;
  state.activeProjectSource = null;
  state.blockedProject = null;
  applyStats(line.joinDelta);
  showImpact(
    "入组第一天",
    [
      `${line.leader} 把你拎进 ${line.name}。`,
      ...formatDeltaLines(line.joinDelta),
      "相互信任 设为 50。",
    ],
    () => {
      state.phase = "game";
      state.screen = "hub";
    },
  );
}

function goHub() {
  if (state.projectIndex >= state.line.projects.length) {
    triggerEnding(selectFinalEnding());
    return;
  }
  state.screen = "hub";
}

function startMainProject() {
  pushHistory();
  const projectState = nextProjectState();
  if (projectState.done) {
    triggerEnding(selectFinalEnding());
    return;
  }
  if (!projectState.unlocked) {
    state.blockedProject = {
      alias: projectState.project.alias,
      source: projectState.rule.label,
      reason: projectState.rule.blocker(state),
      intro: projectState.rule.intro,
      hint: projectState.rule.hint(state),
    };
    state.screen = "mainBlocked";
    saveState();
    render();
    return;
  }
  state.blockedProject = null;
  state.activeProjectKey = projectState.entry.key;
  state.activeProjectSource = projectState.entry.source;
  state.run = { effort: 0, posture: "none", discussion: "none", execution: "none", reviewed: false };
  addRecord("source", `${projectState.project.alias}：${projectState.rule.label}`);
  state.screen = "projectIntro";
  saveState();
  render();
}

function openSideEvent(event) {
  pushHistory();
  state.activeSide = JSON.parse(JSON.stringify(event));
  state.screen = "sideIntro";
  saveState();
  render();
}

function projectFlavor(project) {
  const flavors = {
    digital: "材料第一页很好看，真正难看的东西都躲在附录和回款周期里。",
    semiconductor: "这条线最怕听起来很先进，拆开却全是验证周期和设备折旧。",
    newenergy: "项目讲起空间都很大，最后还是要回到订单、量产和现金流。",
    healthcare: "故事讲得再动人，缺证据的时候每一句都像临门差一脚。",
  };
  return flavors[state.line.id];
}

function chooseAssessment(kind) {
  const picks = {
    fast: { label: "先冲", stats: { judgment: 1, execution: 3, niuma: 2, pressure: 4 }, trust: 2, effort: 8, posture: "fast", note: "你先把腿迈出去了。" },
    cautious: { label: "跟着看", stats: { judgment: 1, execution: 1, pressure: 1 }, trust: 1, effort: 3, posture: "cautious", note: "你没表态过满，先把手伸进水里试温度。" },
    ignore: { label: "先埋掉", stats: { judgment: 1, execution: -2, niuma: -2, pressure: -1 }, trust: -4, effort: -6, posture: "ignore", note: "你把项目压在了待办下面。" },
  };
  const pick = picks[kind];
  pushHistory();
  applyStats(pick.stats);
  applyTrust(pick.trust);
  state.run.effort += pick.effort;
  state.run.posture = pick.posture;
  addRecord("choice", `初判：${pick.label}`);
  showImpact("初判落笔", [...formatDeltaLines(pick.stats, pick.trust), pick.note], () => {
    state.screen = "projectDiscussion";
  });
}

function chooseDiscussion(kind) {
  const dadPenalty = state.leader.stats.dad >= 65 ? -4 : -2;
  const picks = {
    support: { label: "往前拱", stats: { execution: 3, network: 1, pressure: 2 }, trust: 3, effort: 6, discussion: "support", note: "你把会往前推了一格。" },
    oppose: { label: "掀桌提醒", stats: { judgment: 4, niuma: -3, pressure: 5 }, trust: dadPenalty, effort: -1, discussion: "oppose", note: "你把不舒服的话说在了明面上。" },
    silentFollow: { label: "心里摇头，手上点头", stats: { niuma: 4, execution: 2, pressure: 4, judgment: -1 }, trust: 2, effort: 4, discussion: "silentFollow", note: "你的表情没说话，动作已经说了。" },
    riskMemo: { label: "只留风险", stats: { judgment: 2, pressure: 1 }, trust: state.leader.stats.reliable >= 70 ? 1 : -1, effort: 2, discussion: "riskMemo", note: "你把锋芒藏进了材料页脚。" },
  };
  const pick = picks[kind];
  pushHistory();
  applyStats(pick.stats);
  applyTrust(pick.trust);
  state.run.effort += pick.effort;
  state.run.discussion = pick.discussion;
  addRecord("choice", `讨论：${pick.label}`);
  showImpact("会上这句", [...formatDeltaLines(pick.stats, pick.trust), pick.note], () => {
    state.screen = "projectExecution";
  });
}

function chooseExecution(kind) {
  const picks = {
    rush: { label: "自己猛冲", stats: { execution: 5, niuma: 4, pressure: 6 }, trust: 3, effort: 18, execution: "rush", note: "你亲自把这摊活背到了身上。" },
    fund: { label: "拉子基金", stats: { network: 5, execution: 2, pressure: 3 }, trust: 4, effort: 13, execution: "fund", note: "你开始借别人的手推这个项目。" },
    slack: { label: "开始敷衍", stats: { execution: -3, pressure: -2 }, trust: -7, effort: -14, execution: "slack", note: "你表面没掉线，进度先掉线了。" },
    againstButWork: { label: "不想干但还在干", stats: { execution: 4, niuma: 6, pressure: 8, judgment: -1 }, trust: 2, effort: 12, execution: "againstButWork", note: "最像一级市场的一条路，最伤人。"},
  };
  const pick = picks[kind];
  pushHistory();
  applyStats(pick.stats);
  applyTrust(pick.trust);
  state.run.effort += pick.effort;
  state.run.execution = pick.execution;
  addRecord("choice", `执行：${pick.label}`);
  showImpact("尽调阶段", [...formatDeltaLines(pick.stats, pick.trust), pick.note], () => {
    state.screen = "committeeIntro";
  });
}

function chooseReview(kind) {
  const picks = {
    expert: { label: "补专家", stats: { judgment: 3, network: 1, pressure: 2 }, trust: 1, effort: 8, note: "你去找能把话说透的人。" },
    customer: { label: "补客户", stats: { execution: 3, network: 2, pressure: 3 }, trust: 2, effort: 10, note: "你把真假需求往下再按了一层。" },
    model: { label: "补模型", stats: { judgment: 2, execution: 2, niuma: 1, pressure: 2 }, trust: 1, effort: 7, note: "你又把数字翻了一遍。" },
    slack: { label: "摆烂", stats: { execution: -3, niuma: -1, pressure: -2 }, trust: -5, effort: -8, note: "你把返工当成自然冷却。" },
  };
  const pick = picks[kind];
  pushHistory();
  applyStats(pick.stats);
  applyTrust(pick.trust);
  state.run.effort += pick.effort;
  state.run.reviewed = true;
  addRecord("choice", `返工：${pick.label}`);
  showImpact("返工这一轮", [...formatDeltaLines(pick.stats, pick.trust), pick.note], () => {
    state.screen = "committeeIntro";
  });
}

function resolveCommittee() {
  pushHistory();
  const project = currentProject();
  const score =
    project.quality * 0.5 +
    state.leader.stats.reliable * 0.25 +
    clamp(50 + state.run.effort) * 0.15 +
    state.trust * 0.1 +
    (Math.random() * 20 - 10);

  let outcome = "coldReject";
  if (score >= 77) outcome = "bullishPass";
  else if (score >= 62) outcome = "scoldPass";
  else if (score >= 49 && !state.run.reviewed) outcome = "review";
  else if (score >= 38) outcome = "scoldReject";

  if (outcome === "review") {
    state.screen = "committeeReview";
    saveState();
    render();
    return;
  }

  const projectRecord = finishProject(outcome, score);
  if (maybeEarlyEnding()) return;
  state.lastCommittee = projectRecord;
  state.screen = "committeeResult";
  saveState();
  render();
}

function finishProject(outcome, score) {
  const project = currentProject();
  const opposed = state.run.discussion === "oppose" || state.run.posture === "ignore";
  const slacked = state.run.execution === "slack";
  let pass = false;

  if (outcome === "bullishPass") {
    pass = true;
    adjustLeader({ reliable: 3, background: 1 });
    applyTrust(4);
    applyStats({ execution: 2, pressure: slacked ? 6 : 3, niuma: 1 });
  }
  if (outcome === "scoldPass") {
    pass = true;
    adjustLeader({ reliable: -1, dad: 2 });
    applyTrust(1);
    applyStats({ pressure: 7, niuma: 2, judgment: opposed ? 2 : -1 });
  }
  if (outcome === "scoldReject") {
    adjustLeader({ reliable: -4, dad: 3 });
    applyTrust(opposed ? 1 : -5);
    applyStats({ pressure: opposed ? 3 : 9, judgment: opposed ? 4 : -2 });
  }
  if (outcome === "coldReject") {
    adjustLeader({ reliable: -3, dad: 1 });
    applyTrust(opposed ? 2 : -3);
    applyStats({ pressure: opposed ? 1 : 6, judgment: opposed ? 3 : -3, execution: -1 });
  }

  state.passCount += pass ? 1 : 0;
  state.failCount += pass ? 0 : 1;

  const record = {
    year: project.year,
    alias: project.alias,
    pass,
    outcome,
    score: Math.round(score),
    reliable: state.leader.stats.reliable,
  };

  addRecord("project", `${project.year} ${project.alias}${pass ? " 投成" : " 否决"}`);
  state.projectIndex += 1;
  state.activeProjectKey = null;
  state.activeProjectSource = null;
  state.run = null;
  return record;
}

function chooseSideMood(index) {
  const option = state.activeSide.options[index];
  pushHistory();
  applyStats(option.stats);
  applyTrust(option.trust);
  applyCounters(option.counters);
  addRecord("side", `${state.activeSide.title}：${option.label}`);
  showImpact("活动收尾", [...formatDeltaLines(option.stats, option.trust), option.summary], () => {
    if (maybeEarlyEnding()) return;
    state.activeSide = null;
    state.screen = "hub";
  });
}

function formatStatLines(stats) {
  return Object.entries(stats).map(([key, value]) => `${analystStatLabels[key] || key} ${value}`);
}

function formatDeltaLines(stats = {}, trust = 0) {
  const lines = Object.entries(stats)
    .filter(([, value]) => value !== 0)
    .map(([key, value]) => `${analystStatLabels[key]} ${value > 0 ? "+" : ""}${value}`);
  if (trust !== 0) lines.push(`相互信任 ${trust > 0 ? "+" : ""}${trust}`);
  return lines.length ? lines : ["数值没有变化。"];
}

function showImpact(title, lines, nextFn) {
  state.impact = { title, lines };
  state.pendingScreen = nextFn ? nextFn.toString() : "";
  state._pending = nextFn;
  state.screen = "impact";
  saveState();
  render();
}

function continueImpact() {
  const nextFn = state._pending;
  state.impact = null;
  state.pendingScreen = null;
  state._pending = null;
  if (maybeEarlyEnding()) return;
  if (nextFn) nextFn();
  saveState();
  render();
}

function maybeEarlyEnding() {
  if (state.phase !== "game" || !state.leader) return false;
  const found = earlyEndings.find((item) => item.test(state));
  if (!found) return false;
  triggerEnding(found);
  return true;
}

function selectFinalEnding() {
  return finalEndings.find((item) => item.test(state));
}

function triggerEnding(found) {
  state.phase = "ending";
  state.screen = "ending";
  state.ending = found;
  saveState();
  render();
}

function relationshipEndingText() {
  const leaderName = state.leader?.name || "负责人";
  if (state.trust >= 78) return `你和${leaderName}的关系：他已经习惯把硬一点的活丢给你，也默认你能接住。你们不一定亲近，但已经像同一条船上的人。`;
  if (state.trust >= 58) return `你和${leaderName}的关系：能合作，能互相补台，也会在关键问题上彼此试探。信任有了，但还没到可以乱说真话。`;
  if (state.trust >= 35) return `你和${leaderName}的关系：表面顺，底下隔着一层。你能完成任务，但他未必会把最好的项目先递给你。`;
  if (state.trust >= 12) return `你和${leaderName}的关系：已经有点别扭。消息还会发给你，但很多真正的判断会绕开你。`;
  return `你和${leaderName}的关系：基本断线。你们还在一个组织里，但项目推进已经不再经过你。`;
}

function leaderEndingText() {
  if (!state.leader) return "领导结局：负责人还没来得及在这局里留下痕迹。";
  const leaderName = state.leader.name;
  const reliable = state.leader.stats.reliable;
  const dad = state.leader.stats.dad;
  if (state.passCount >= 3 && reliable >= 70) return `领导结局：${leaderName}在鱼总心里加了分，后面更敢拿项目说话，也更敢把你往前推。`;
  if (state.passCount >= 2 && reliable < 45) return `领导结局：${leaderName}项目投成了几个，但过程里的摇摆被记住了。成绩有，口碑没有同步涨。`;
  if (state.failCount >= 3 || reliable <= 25) return `领导结局：${leaderName}被贴上“不太稳”的标签，后面再推项目，会议室里的眼神会先冷半拍。`;
  if (dad >= 82) return `领导结局：${leaderName}爹味越来越重，项目没完全证明他，但他已经先证明了自己很会讲话。`;
  return `领导结局：${leaderName}暂时没有大起大落，继续坐在原来的位置上，等下一批项目来证明自己。`;
}

function endingStatsLines() {
  const counts = state.sideCounts || {};
  return [
    `投过项目：${state.passCount + state.failCount} 个`,
    `投成项目：${state.passCount} 个`,
    `否决项目：${state.failCount} 个`,
    `喝过酒：${counts.drinking || 0} 次`,
    `唱过K：${counts.karaoke || 0} 次`,
    `跑过路演/展会：${counts.expo || 0} 次`,
    `做过集团内部活：${counts.internal || 0} 次`,
    `投后/实地救火：${counts.post || 0} 次`,
    `攒过线索：${counts.social || 0} 次`,
    `最终信任：${state.trust}`,
  ];
}

function restart() {
  state = defaultState();
  saveState();
  render();
}

function committeeText(record) {
  const map = {
    bullishPass: "鱼总翻到关键页时停了一下，没怎么绕弯：这个项目可以往前打。",
    scoldPass: "鱼总先把材料、节奏和你们的判断都敲了一遍，敲完以后还是让项目过了。",
    scoldReject: "鱼总把你和负责人都骂了一遍，骂到最后，项目还是被按了下去。",
    coldReject: "鱼总没有发火，只是把几个问题连起来问了一遍。会议室很安静，项目也很安静地没了。",
  };
  return map[record.outcome];
}

function committeeResultStory(record) {
  const passLine = record.pass
    ? "门开的时候，你才发现自己一直攥着笔。项目投成了，但后面还有交割、投后和无数个补材料。"
    : "门开的时候，会议室里的空调声比人声更明显。项目没过，但你知道它不会真的从记忆里消失。";
  return [
    committeeText(record),
    passLine,
    `${state.leader.name} 的靠谱力变成 ${state.leader.stats.reliable}。后面的项目，会继续被这个数字影响。`,
  ];
}

function renderAnalyst() {
  setScene({
    chapter: "入职日",
    round: "第 0 章",
    type: "Choose Analyst",
    title: "三张卡通工牌摊在咖啡店桌上",
    paragraphs: [
      "HR 没讲职业发展，只把三张工牌推过来。",
      "先选你是谁。",
    ],
  });
  analysts.forEach((analyst) => {
    choicesNode.appendChild(createPersonChoice(analyst, analystStatLabels, analyst.id, () => chooseAnalyst(analyst)));
  });
}

function renderLine() {
  setScene({
    chapter: "选条线",
    round: "第 1 章",
    type: "Choose Leader",
    title: `${state.analyst.name} 拿到四张条线门禁卡`,
    paragraphs: [
      "四条线名字不太正经，背后分别是数字、半导体、新能源和医疗。",
      "先选跟谁干。",
    ],
  });
  lines.forEach((line) => {
    choicesNode.appendChild(
      createPersonChoice(
        { name: `${line.name}｜${line.leader}`, card: line.card, portrait: line.portrait, stats: line.stats },
        leaderStatLabels,
        line.id,
        () => chooseLine(line),
      ),
    );
  });
}

function renderHub() {
  const projectState = nextProjectState();
  const [sideA, sideB] = currentSideChoices();
  const mainLabel = projectState.done
    ? "看项目｜这一条线跑完了"
    : projectState.unlocked
      ? "看项目"
      : `看项目｜${projectState.rule.label}还没来`;
  const mainDetail = projectState.done
    ? ""
    : projectState.unlocked
      ? ""
      : "";
  setScene({
    chapter: state.line.name,
    round: `${projectState.done ? "收尾" : projectState.project.year} / 日程单`,
    type: "Main Or Side",
    title: "今天先做哪一摊",
    paragraphs: [
      "工位上的咖啡还没凉，消息已经开始往里冒。",
      projectState.done
        ? "这条线的项目已经跑完，剩下的是给这一轮写一个结尾。"
        : projectState.unlocked
          ? `今天桌上有一个${projectState.rule.label}的新案子，名字先不重要，重要的是你要不要把它推进主线。`
          : `主线项目暂时卡住了。下一类案子来自${projectState.rule.label}，但你现在的数值还够不到它。`,
      "主线会往投决会走，支线会补人脉、信任、判断和执行。今天先做哪一摊？",
    ],
  });
  choicesNode.appendChild(createChoice(mainLabel, mainDetail, startMainProject, projectState.done || projectState.unlocked ? "" : "warning"));
  choicesNode.appendChild(createChoice(`${sideA.title}`, "", () => openSideEvent(sideA)));
  choicesNode.appendChild(createChoice(`${sideB.title}`, "", () => openSideEvent(sideB)));
}

function renderProjectIntro(project) {
  setScene({
    chapter: state.line.name,
    round: `${project.year} / 项目 ${state.projectIndex + 1}`,
    type: "New Project",
    title: "来了个新项目",
    paragraphs: projectArrivalParagraphs(project, state.activeProjectSource),
  });
  choicesNode.appendChild(createChoice("推进", "", () => {
    pushHistory();
    state.screen = "projectAssessment";
    saveState();
    render();
  }));
}

function renderMainBlocked() {
  setScene({
    chapter: state.line.name,
    round: "主线门槛",
    type: "Locked Dealflow",
    title: "新项目还没落到你桌上",
    paragraphs: [
      `下一类项目来源：${state.blockedProject.source}。`,
      `${state.blockedProject.intro}`,
      `${state.blockedProject.reason}`,
      `${state.blockedProject.hint}`,
    ],
  });
  choicesNode.appendChild(createChoice("回日程", "", () => {
    pushHistory();
    state.screen = "hub";
    saveState();
    render();
  }));
}

function renderAssessment(project) {
  setScene({
    chapter: state.line.name,
    round: `${project.year} / 初判`,
    type: `${project.alias} · 初判`,
    title: `${project.alias}`,
    paragraphs: assessmentStory(project),
  });
  choicesNode.appendChild(createChoice("快推", "", () => chooseAssessment("fast")));
  choicesNode.appendChild(createChoice("跟看", "", () => chooseAssessment("cautious")));
  choicesNode.appendChild(createChoice("埋掉", "", () => chooseAssessment("ignore"), "warning"));
}

function renderDiscussion(project) {
  setScene({
    chapter: state.line.name,
    round: `${project.year} / 讨论`,
    type: `${project.alias} · 内部会`,
    title: "负责人看着你",
    paragraphs: discussionStory(project),
  });
  choicesNode.appendChild(createChoice("支持", "", () => chooseDiscussion("support")));
  choicesNode.appendChild(createChoice("反对", "", () => chooseDiscussion("oppose"), "warning"));
  choicesNode.appendChild(createChoice("装同意", "", () => chooseDiscussion("silentFollow")));
  choicesNode.appendChild(createChoice("写风险", "", () => chooseDiscussion("riskMemo")));
}

function renderExecution(project) {
  setScene({
    chapter: state.line.name,
    round: `${project.year} / 尽调`,
    type: `${project.alias} · 推进`,
    title: "真正消耗人的部分来了",
    paragraphs: executionStory(project),
  });
  choicesNode.appendChild(createChoice("猛冲", "", () => chooseExecution("rush")));
  choicesNode.appendChild(createChoice("拉基金", "", () => chooseExecution("fund")));
  choicesNode.appendChild(createChoice("敷衍", "", () => chooseExecution("slack"), "warning"));
  choicesNode.appendChild(createChoice("硬推进", "", () => chooseExecution("againstButWork")));
}

function renderCommitteeIntro(project) {
  setScene({
    chapter: "投决会",
    round: `${project.year} / ${project.alias}`,
    type: "Fish Committee",
    title: "开投决会了",
    paragraphs: committeeIntroStory(project),
  });
  choicesNode.appendChild(createChoice("进会议室", "", resolveCommittee));
}

function renderReview(project) {
  setScene({
    chapter: "投决返工",
    round: `${project.year} / ${project.alias}`,
    type: "Fish Committee",
    title: "鱼总让你们重审",
    paragraphs: reviewStory(project),
  });
  choicesNode.appendChild(createChoice("补专家", "", () => chooseReview("expert")));
  choicesNode.appendChild(createChoice("补客户", "", () => chooseReview("customer")));
  choicesNode.appendChild(createChoice("补模型", "", () => chooseReview("model")));
  choicesNode.appendChild(createChoice("摆烂", "", () => chooseReview("slack"), "warning"));
}

function renderCommitteeResult() {
  const record = state.lastCommittee;
  setScene({
    chapter: "投决会",
    round: `${record.year} / ${record.alias}`,
    type: "Fish Committee",
    title: record.pass ? "项目投成了" : "项目没过会",
    paragraphs: committeeResultStory(record),
  });
  choicesNode.appendChild(createChoice("回日程", "", () => {
    pushHistory();
    goHub();
    saveState();
    render();
  }));
}

function renderSideIntro() {
  setScene({
    chapter: state.line.name,
    round: "支线",
    type: state.activeSide.type,
    title: state.activeSide.title,
    paragraphs: [state.activeSide.intro],
  });
  choicesNode.appendChild(createChoice("接着来", "", () => {
    pushHistory();
    state.screen = "sideChoice";
    saveState();
    render();
  }));
}

function renderSideChoice() {
  setScene({
    chapter: state.line.name,
    round: "支线",
    type: state.activeSide.type,
    title: state.activeSide.title,
    paragraphs: sideChoiceStory(state.activeSide),
  });
  state.activeSide.options.forEach((option, index) => {
    choicesNode.appendChild(createChoice(option.label, "", () => chooseSideMood(index)));
  });
}

function renderImpact() {
  const metricLines = state.impact.lines.filter((line) => /(\+|-)\d|设为|没有变化|^(判断|执行|牛马|人脉|压力|背景|靠谱|爹味) \d+/.test(line));
  const storyLines = state.impact.lines.filter((line) => !metricLines.includes(line));
  setScene({
    chapter: "数值变化",
    round: "刚刚这一手",
    type: "Impact",
    title: state.impact.title,
    paragraphs: [
      "刚才那个选择已经落地。它没有立刻写成结局，但你身上的几个数值悄悄动了。",
      ...storyLines,
      metricLines.length ? `数值变化：${metricLines.join("；")}` : "数值变化：没有明显变化。",
      "你把这点变化带进下一页。",
    ],
    mode: "impact-only",
  });
  choicesNode.appendChild(createChoice("继续", "", continueImpact));
}

function renderEnding() {
  setScene({
    chapter: state.ending.early ? "提前结局" : "终章",
    round: "结局页",
    type: "Ending",
    title: state.ending.keyword,
    paragraphs: [
      state.ending.title,
      state.ending.text,
      relationshipEndingText(),
      leaderEndingText(),
      `本轮统计：${endingStatsLines().join(" / ")}`,
    ],
    mode: "ending-mode",
  });
  choicesNode.appendChild(createChoice("再来", "", restart));
}

function render() {
  renderStatus();

  if (state.phase === "ending") return renderEnding();
  if (state.screen === "impact") return renderImpact();
  if (state.phase === "analyst") return renderAnalyst();
  if (state.phase === "line") return renderLine();
  if (state.screen === "hub") return renderHub();
  if (state.screen === "mainBlocked") return renderMainBlocked();
  if (state.screen === "projectIntro") return renderProjectIntro(currentProject());
  if (state.screen === "projectAssessment") return renderAssessment(currentProject());
  if (state.screen === "projectDiscussion") return renderDiscussion(currentProject());
  if (state.screen === "projectExecution") return renderExecution(currentProject());
  if (state.screen === "committeeIntro") return renderCommitteeIntro(currentProject());
  if (state.screen === "committeeReview") return renderReview(currentProject());
  if (state.screen === "committeeResult") return renderCommitteeResult();
  if (state.screen === "sideIntro") return renderSideIntro();
  if (state.screen === "sideChoice") return renderSideChoice();
}

function avatarSvg(kind) {
  const palette = {
    huang: { bg: "#fbf1e3", skin: "#f2c7a5", hair: "#382820", body: "#778f68", dark: "#6d5139", soft: "#e6d2b7" },
    zhao: { bg: "#f8efd9", skin: "#f2c7a5", hair: "#27211f", body: "#5f6f86", dark: "#252a31", soft: "#e6d7bd" },
    du: { bg: "#f5eef8", skin: "#f2c7a5", hair: "#3a2d2a", body: "#77708c", dark: "#5d596f", soft: "#e5d9eb" },
    digital: { bg: "#f4eadb", skin: "#f2c7a5", hair: "#3d2d21", body: "#7a6043", dark: "#6a4e34", soft: "#c9b99f" },
    semiconductor: { bg: "#eaf5f7", skin: "#f2c7a5", hair: "#302923", body: "#557989", dark: "#2b3f46", soft: "#cfe7ec" },
    newenergy: { bg: "#edf4e8", skin: "#f2c7a5", hair: "#211d1b", body: "#405042", dark: "#242824", soft: "#d5dfcf" },
    healthcare: { bg: "#f8edf2", skin: "#f2c7a5", hair: "#2f2a27", body: "#806777", dark: "#8a5f70", soft: "#ead5df" },
  }[kind] || { bg: "#f7ecdd", skin: "#e0c9ad", hair: "#9a8774", body: "#cdbba6", dark: "#9a8774", soft: "#dfd0be" };

  const eye = (x, y = 73) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#2a241f"/>`;
  const smile = (x1 = 77, y = 85, x2 = 99) => `<path d="M${x1} ${y}c7 8 15 8 ${x2 - x1} 0" fill="none" stroke="#8c5d4b" stroke-width="3.5" stroke-linecap="round"/>`;
  const flat = `<path d="M80 86h18" stroke="#8c5d4b" stroke-width="3.5" stroke-linecap="round"/>`;
  const head = (hair, mouth = smile(), extra = "") => `
    <circle cx="90" cy="70" r="27" fill="${palette.skin}"/>
    ${hair}
    ${eye(80)}${eye(99)}
    ${mouth}
    ${extra}
  `;
  const suitBody = (shape = "") => `
    <path d="M51 154c6-42 71-42 78 0Z" fill="${palette.body}"/>
    <path d="M63 108c16 16 39 16 54 0v35H63Z" fill="${palette.body}"/>
    ${shape}
  `;
  const hairCap = `<path d="M63 62c4-28 47-32 58 0-17-9-38-9-58 0Z" fill="${palette.hair}"/>`;
  const sideHair = `<path d="M61 64c8-31 48-28 60-2-23-7-37-2-60 2Z" fill="${palette.hair}"/><path d="M61 63c-4 9-3 19 3 26" fill="none" stroke="${palette.hair}" stroke-width="8" stroke-linecap="round"/>`;

  const extras = {
    huang: `
      <path d="M117 38c8-14 30-5 24 10 16 0 20 20 3 24h-49c-16 0-19-19-5-25-1-15 18-24 27-9Z" fill="#edf6df" stroke="#88a17b" stroke-width="4"/>
      <path d="M27 114h31v37H27z" fill="${palette.dark}" rx="7"/>
      <rect x="26" y="113" width="34" height="38" rx="7" fill="${palette.dark}"/>
      <path d="M35 113v-13h16v13" fill="none" stroke="${palette.dark}" stroke-width="6" stroke-linecap="round"/>
      <rect x="118" y="113" width="19" height="28" rx="5" fill="#d8b98a"/>
      <path d="M122 121h11" stroke="#fff8ef" stroke-width="3" stroke-linecap="round"/>
      ${head(sideHair)}
      ${suitBody(`<path d="M84 111c3 6 9 6 12 0l4 34H80Z" fill="#f6efe6" opacity=".85"/>`)}
      <path d="M45 141c18-3 37-1 50 8" stroke="#627855" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    `,
    zhao: `
      <rect x="117" y="84" width="36" height="58" rx="7" fill="${palette.dark}"/>
      <path d="M124 122l6-14 7 8 8-23" fill="none" stroke="#f0d35e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M122 105h25" stroke="#89b58a" stroke-width="3" stroke-linecap="round"/>
      ${head(`<path d="M61 61c11-28 53-25 60 3-13-4-27-14-60-3Z" fill="${palette.hair}"/>`, flat, `
        <circle cx="80" cy="73" r="10" fill="none" stroke="#2a241f" stroke-width="4"/>
        <circle cx="99" cy="73" r="10" fill="none" stroke="#2a241f" stroke-width="4"/>
        <path d="M90 73h-1" stroke="#2a241f" stroke-width="4"/>
      `)}
      ${suitBody(`
        <path d="M90 109v39" stroke="#d7e0ea" stroke-width="7" stroke-linecap="round"/>
        <path d="M82 112l8 11 8-11" fill="#283247"/>
        <path d="M90 123l-8 26h16Z" fill="#283247"/>
      `)}
      <path d="M41 46h25M46 35l8 8 10-17 10 25" fill="none" stroke="#b88a43" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
    `,
    du: `
      <rect x="31" y="26" width="36" height="24" rx="5" fill="#f0df8d" transform="rotate(-12 31 26)"/>
      <rect x="113" y="29" width="31" height="24" rx="5" fill="#e8c1d5" transform="rotate(11 113 29)"/>
      <rect x="22" y="78" width="31" height="22" rx="5" fill="#c9dff0" transform="rotate(-8 22 78)"/>
      ${head(`<path d="M61 62c6-26 48-30 59 0-20-8-39-6-59 0Z" fill="${palette.hair}"/>`)}
      <path d="M49 154c4-45 78-45 82 0Z" fill="${palette.body}"/>
      <path d="M56 108c15-17 51-17 66 0l7 46H49Z" fill="${palette.body}"/>
      <path d="M70 110c10 15 30 15 40 0" fill="none" stroke="#ded8ed" stroke-width="6" stroke-linecap="round"/>
      <circle cx="90" cy="129" r="5" fill="#ded8ed"/>
      <path d="M126 132h27" stroke="#b97a99" stroke-width="7" stroke-linecap="round"/>
    `,
    digital: `
      <rect x="19" y="24" width="39" height="122" rx="7" fill="${palette.soft}" opacity=".8"/>
      <rect x="118" y="26" width="33" height="67" rx="11" fill="#dbc4a6" stroke="#8d7359" stroke-width="4"/>
      <path d="M126 42h16M126 55h13" stroke="#8d7359" stroke-width="4" stroke-linecap="round"/>
      ${head(hairCap, smile(78, 85, 100))}
      ${suitBody(`<path d="M75 114h30" stroke="#e7dac8" stroke-width="6" stroke-linecap="round"/>`)}
      <path d="M42 37h14M42 55h14M42 73h14M42 91h14M42 109h14" stroke="#efe2cf" stroke-width="4" stroke-linecap="round"/>
    `,
    semiconductor: `
      <rect x="16" y="22" width="50" height="82" rx="7" fill="${palette.soft}" stroke="#78a4ae" stroke-width="4"/>
      <path d="M28 42h25M28 58h20M28 74h25" stroke="#527985" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 30h33M116 45h22M116 60h35" stroke="${palette.dark}" stroke-width="5" stroke-linecap="round"/>
      ${head(`<path d="M61 63c9-28 49-29 60 0-18-7-43-7-60 0Z" fill="${palette.hair}"/>`, smile(77, 85, 101))}
      <path d="M48 154c7-39 76-39 84 0Z" fill="${palette.body}"/>
      <path d="M57 107h66v39H57Z" fill="${palette.body}"/>
      <path d="M64 110c13 12 39 12 52 0" stroke="#d9edf1" stroke-width="6" stroke-linecap="round"/>
      <path d="M132 85l16 9M125 96l23 13" stroke="#557989" stroke-width="5" stroke-linecap="round"/>
    `,
    newenergy: `
      <rect x="22" y="108" width="45" height="39" rx="8" fill="${palette.dark}"/>
      <path d="M32 108V91h25v17" fill="none" stroke="${palette.dark}" stroke-width="8" stroke-linecap="round"/>
      <rect x="121" y="96" width="35" height="45" rx="5" fill="#fff8ef" stroke="#8b6a4a" stroke-width="4"/>
      <path d="M128 110h19M128 123h13" stroke="#8b6a4a" stroke-width="4" stroke-linecap="round"/>
      ${head(`<path d="M62 61c12-25 48-24 58 2-17-6-39-6-58-2Z" fill="${palette.hair}"/>`, flat)}
      ${suitBody(`<path d="M74 114h31" stroke="#d9e2d1" stroke-width="5" stroke-linecap="round"/>`)}
      <path d="M68 58h45" stroke="#2a241f" stroke-width="4" stroke-linecap="round"/>
    `,
    healthcare: `
      <rect x="24" y="31" width="45" height="89" rx="7" fill="${palette.soft}" stroke="#b58396" stroke-width="4"/>
      <path d="M36 53h22M36 70h16M36 87h22" stroke="#8a6b78" stroke-width="4" stroke-linecap="round"/>
      <path d="M129 99v41M108 120h42" stroke="#d77fa2" stroke-width="8" stroke-linecap="round"/>
      ${head(`<path d="M61 61c3-27 45-28 59 0-20-9-39-9-59 0Z" fill="${palette.hair}"/><path d="M63 61c0 11 4 19 11 25" fill="none" stroke="${palette.hair}" stroke-width="7" stroke-linecap="round"/>`)}
      ${suitBody(`<path d="M77 116h27" stroke="#ead5df" stroke-width="6" stroke-linecap="round"/>`)}
      <path d="M73 155h-18M108 155h18" stroke="${palette.dark}" stroke-width="8" stroke-linecap="round"/>
    `,
  }[kind] || `
    ${head(hairCap)}
    ${suitBody()}
  `;

  return `
    <svg viewBox="0 0 180 180" role="img">
      <rect x="7" y="7" width="166" height="166" rx="26" fill="${palette.bg}"/>
      <ellipse cx="90" cy="158" rx="62" ry="10" fill="#d9c9b6" opacity=".65"/>
      ${extras}
    </svg>
  `;
}

backBtn.addEventListener("click", goBack);
restartBtn.addEventListener("click", restart);
render();

