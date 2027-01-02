let BANK = [], QUIZ = [], CARDS = [], KNOWLEDGE = [], HOT = [], FORMULAS = [], METHODS = [], MAPS = {}, MAP_LEAF_DETAIL = {}, POLICY = {blocks: []};
const SUBJECTS = [{"id":"chinese","name":"语文","short":"语","color":"#A04A32","soft":"#F8EFEB","group":"必考","full":150,"desc":"阅读、古诗文与写作","focus":"积累与表达"},{"id":"math","name":"数学","short":"数","color":"#2457C5","soft":"#EDF2FF","group":"必考","full":150,"desc":"函数、几何与概率","focus":"推理与运算"},{"id":"english","name":"英语","short":"英","color":"#6946A6","soft":"#F3EFFA","group":"必考","full":150,"desc":"阅读、语法与写作","focus":"语篇与运用"},{"id":"physics","name":"物理","short":"物","color":"#0F756F","soft":"#E9F5F3","group":"首选","full":100,"desc":"力学、电磁与实验","focus":"模型与过程"},{"id":"chemistry","name":"化学","short":"化","color":"#95601A","soft":"#F8F1E6","group":"再选","full":100,"desc":"反应、原理与实验","focus":"守恒与平衡"},{"id":"biology","name":"生物","short":"生","color":"#2F7844","soft":"#EAF5ED","group":"再选","full":100,"desc":"代谢、遗传与稳态","focus":"结构与功能"},{"id":"geography","name":"地理","short":"地","color":"#3B6398","soft":"#ECF2F9","group":"再选","full":100,"desc":"自然、人文与区域","focus":"图表与人地"}];
const SUBJECT_MAP = {"chinese":{"id":"chinese","name":"语文","short":"语","color":"#A04A32","soft":"#F8EFEB","group":"必考","full":150,"desc":"阅读、古诗文与写作","focus":"积累与表达"},"math":{"id":"math","name":"数学","short":"数","color":"#2457C5","soft":"#EDF2FF","group":"必考","full":150,"desc":"函数、几何与概率","focus":"推理与运算"},"english":{"id":"english","name":"英语","short":"英","color":"#6946A6","soft":"#F3EFFA","group":"必考","full":150,"desc":"阅读、语法与写作","focus":"语篇与运用"},"physics":{"id":"physics","name":"物理","short":"物","color":"#0F756F","soft":"#E9F5F3","group":"首选","full":100,"desc":"力学、电磁与实验","focus":"模型与过程"},"chemistry":{"id":"chemistry","name":"化学","short":"化","color":"#95601A","soft":"#F8F1E6","group":"再选","full":100,"desc":"反应、原理与实验","focus":"守恒与平衡"},"biology":{"id":"biology","name":"生物","short":"生","color":"#2F7844","soft":"#EAF5ED","group":"再选","full":100,"desc":"代谢、遗传与稳态","focus":"结构与功能"},"geography":{"id":"geography","name":"地理","short":"地","color":"#3B6398","soft":"#ECF2F9","group":"再选","full":100,"desc":"自然、人文与区域","focus":"图表与人地"}};
const BANK_SUBJECTS = ["chinese","math","english","physics","chemistry","biology","geography"];
const KN_ONLINE = {"k-cn-1":{"bvid":"BV1A3411L7zt","aid":424619504,"cid":542585840,"durationSec":2675,"title":"不用背！实词虚词？照样会！文言翻译【学过石油的语文老师】","author":"学过石油的语文老师","duration":"44:35","tag":"文言文"},"k-cn-2":{"bvid":"BV1aW4y1Y71o","aid":943463040,"cid":844215104,"durationSec":2059,"title":"猜不透？意象？情感？分丢了！四种典型古诗意象分析，一秒看穿诗歌内核情感！【语文系列课程1】","author":"云凌Sapphire","duration":"34:19","tag":"古诗词"},"k-cn-3":{"bvid":"BV1CM4m1D7DE","aid":1303334311,"cid":1512689862,"durationSec":918,"title":"作文？精准切题！快速？得出立意！【语文大合集43】","author":"学过石油的语文老师","duration":"15:18","tag":"写作"},"k-ma-1":{"bvid":"BV1im411d7Eu","aid":1901628034,"cid":1464986168,"durationSec":2006,"title":"【导数】单调性+极值+最值+图象！半小时解决，保姆级基础讲解！","author":"一数","duration":"33:26","tag":"函数与导数"},"k-ma-2":{"bvid":"BV1SeoSBaERj","aid":116464463975457,"cid":37807590462,"durationSec":8137,"title":"【三角函数与解三角形】你还在硬套公式？过完五年真题原地开窍！（B站独家）丨赵礼显-高考数学","author":"赵礼显老师","duration":"135:37","tag":"三角"},"k-ma-3":{"bvid":"BV1E4c4ePEJT","aid":113807422725830,"cid":27807059929,"durationSec":2771,"title":"高考必考「数列求通项」方法大总结！","author":"一数","duration":"46:11","tag":"数列"},"k-ma-4":{"bvid":"BV1vi5k6UEpu","aid":116581703098158,"cid":38366808855,"durationSec":8578,"title":"【最后十课】概率统计篇！2026高考数学冲刺！","author":"一数","duration":"142:58","tag":"概率·解析几何"},"k-en-1":{"bvid":"BV157411D7VD","aid":100237064,"cid":170978679,"durationSec":2546,"title":"（纯干货）高考英语系列-语法填空解题技巧","author":"PP_同学","duration":"59:20","tag":"语法填空","parts":[{"p":1,"cid":170978679,"t":2546,"title":"语法填空终稿"},{"p":2,"cid":178655835,"t":401,"title":"语法填空2016全国一"},{"p":3,"cid":187760358,"t":613,"title":"词性转换规律"}]},"k-en-2":{"bvid":"BV1ATeU6aEPG","aid":117291446438931,"cid":42000254338,"durationSec":1142,"title":"【阅读理解】别再翻译了！90%的文章根本不用读，四步解题法直接开挂，基础差也能秒选答案 | 龙坚-中高考英语","author":"龙坚-中高考英语","duration":"19:2","tag":"阅读理解"},"k-en-3":{"bvid":"BV1ztG86UEwj","aid":116618495526751,"cid":38532941193,"durationSec":1295,"title":"【考前急救十课】读后续写“公式化”，考前抱佛脚也能冲高分！手把手带你考前冲刺23+ | 龙坚-中高考英语","author":"龙坚-中高考英语","duration":"21:35","tag":"写作"},"k-ph-1":{"bvid":"BV1jN411n7Jp","aid":491425999,"cid":1280678765,"durationSec":938,"title":"【高考物理必会模型】力学大题经典模型总结，秒杀做题，简单好上手｜小雅老师-高中物理","author":"小雅老师讲高中物理","duration":"15:38","tag":"力学"},"k-ph-2":{"bvid":"BV1KWDAYQE82","aid":113412688322092,"cid":26580026846,"durationSec":3640,"title":"【期中必看！】1小时理清电场、电路、磁场核心考点，带你走向电学巅峰|小雅老师-高中物理","author":"小雅老师讲高中物理","duration":"60:40","tag":"电磁学"},"k-ph-3":{"bvid":"BV1RadVBPEAL","aid":116420037909306,"cid":37584962096,"durationSec":2401,"title":"【零基础系列】一节课吃透热学光学原子物理！保姆级技巧，高考直接白送分|高考物理课晴姐","author":"晴姐有美有物理","duration":"40:1","tag":"实验·近代"},"k-ch-1":{"bvid":"BV1Lb4y187RH","aid":633975808,"cid":433447022,"durationSec":1016,"title":"【一化】物质的量 知识与解法全集！从零开始全覆盖|高中化学","author":"一化儿","duration":"130:31","tag":"基本概念","parts":[{"p":1,"cid":433447022,"t":1016,"title":"【一化辞典】1物质的量+阿伏伽德罗常数+摩尔质量+摩尔体积"},{"p":2,"cid":433454876,"t":1219,"title":"【一化辞典】2阿伏加德罗定律"},{"p":3,"cid":433457320,"t":1341,"title":"【知识与试验】3物质的量浓度与溶液配制"},{"p":4,"cid":433457955,"t":862,"title":"【考点精华】4物质的量计算之自创八卦图（基础）(重要）"},{"p":5,"cid":433459495,"t":1065,"title":"【考点精华】5阿伏加德罗定律题型（中档）"},{"p":6,"cid":433460870,"t":1014,"title":"【考点精华】6摩尔质量计算与十字交叉法（中档）"},{"p":7,"cid":433462675,"t":1314,"title":"【考点精华】7物质的量浓度计算题型（中档）"}]},"k-ch-2":{"bvid":"BV1qF41127LM","aid":276734557,"cid":1287320571,"durationSec":3212,"title":"【高三总复习】元素及其化合物-实验综合大题","author":"一化儿","duration":"53:32","tag":"元素·实验"},"k-ch-3":{"bvid":"BV1Sj411C76k","aid":448346260,"cid":1262474322,"durationSec":5611,"title":"高中化学反应原理解析，捋清考查角度，系统扫清考点｜李政-高考化学","author":"化学老师李政","duration":"93:31","tag":"反应原理"},"k-ch-4":{"bvid":"BV1kMDgBsELb","aid":116346520082269,"cid":37237819117,"durationSec":2764,"title":"【B站首发】基础弱？闭眼冲！高考有机化学必备知识大串讲，核心考点全覆盖！丨李政-高考化学","author":"化学老师李政","duration":"46:4","tag":"有机化学"},"k-bi-1":{"bvid":"BV1PQkKBcEk3","aid":115903551246710,"cid":42866642322,"durationSec":1833,"title":"光合作用和呼吸作用的综合考查【一轮复习】","author":"一生儿","duration":"30:33","tag":"细胞代谢"},"k-bi-2":{"bvid":"BV1Az4y1L7pY","aid":576070779,"cid":1269327148,"durationSec":2278,"title":"【遗传学】1-1 分离定律的发现及验证 知识点考点总结【一轮复习】","author":"一生儿","duration":"37:58","tag":"遗传"},"k-bi-3":{"bvid":"BV1vF4NeYE8P","aid":113232702474661,"cid":26096439084,"durationSec":9720,"title":"一口气讲完高中生物选必一！内环境稳态+神经+体液+免疫+植物调节五大模块全体系构建【德叔 | 高考生物】","author":"李林生物","duration":"162:0","tag":"稳态调节"},"k-bi-4":{"bvid":"BV1G3411k7GE","aid":421360969,"cid":431286407,"durationSec":3168,"title":"高考生物一轮复习必修三：《种群群落生态系统》","author":"张老师的高中生物课堂","duration":"52:48","tag":"生态"},"k-ge-1":{"bvid":"BV1oJ4m1s7wg","aid":1250488241,"cid":1436040233,"durationSec":1334,"title":"自然地理，二十分钟救命！！！【自然地理突袭课01】","author":"进步的林白","duration":"22:14","tag":"自然地理"},"k-ge-2":{"bvid":"BV1r3411g7km","aid":427436419,"cid":744342381,"durationSec":747,"title":"【高考地理】人文地理通用技巧？！十分钟，高分到手！ | 刘勖雯-高考地理","author":"刘勖雯政史地","duration":"12:27","tag":"人文地理"},"k-ge-3":{"bvid":"BV16tuC6LEGc","aid":117080724607206,"cid":40832797755,"durationSec":1107,"title":"高考地理一轮复习——区域和区域发展","author":"地理老师边白","duration":"18:27","tag":"区域发展"},"k-ge-4":{"bvid":"BV1Se4y127qa","aid":559605412,"cid":874610500,"durationSec":1928,"title":"【必修一】高一最难！等压线与风！包教包会","author":"一地er","duration":"32:8","tag":"图表判读"},"k-cn-8":{"bvid":"BV1yE411F7uu","aid":98383844,"cid":167949708,"durationSec":367,"title":"高中语文-文言文阅读答题秘诀","author":"语文方程式","duration":"48:40","tag":"文言综合","parts":[{"p":1,"cid":167949708,"t":367,"title":"01文言文概述"},{"p":2,"cid":167949743,"t":443,"title":"02文言实词的选择"},{"p":3,"cid":167949776,"t":538,"title":"03文言虚词的判断与选择"},{"p":4,"cid":167949818,"t":529,"title":"04文言文的断句与选择"},{"p":5,"cid":167949878,"t":463,"title":"05文言文的理解与翻译"},{"p":6,"cid":167949920,"t":580,"title":"06文言文综合题的判断"}]},"k-cn-9":{"bvid":"BV1xf421R7bT","aid":1205320832,"cid":1567782743,"durationSec":762,"title":"会填但写错？快来跟我做！默写题最后的查缺补漏！2024高考语文默写易错字词句专练（文言文版）！","author":"朴璞学长","duration":"12:42","tag":"名句默写"},"k-cn-10":{"bvid":"BV12k4y1x72B","aid":738995800,"cid":1067494280,"durationSec":712,"title":"思辨主题高考作文 科技与人文 【50+作文素材精讲第50期】 高考语文作文素材","author":"谢明波","duration":"11:52","tag":"作文提升"},"k-cn-11":{"bvid":"BV1DC4y14714","aid":796685021,"cid":224171079,"durationSec":591,"title":"【语文140学姐】教你散文小说阅读满分公式","author":"中文系五匪子","duration":"23:13","tag":"文学类文本","parts":[{"p":1,"cid":224171079,"t":591,"title":"【高考语文】状元学姐の阅读满分公式阅读法，妈妈再也不担心我读不懂文章"},{"p":2,"cid":224180408,"t":802,"title":"第二p有答题干货噢"}]},"k-ma-9":{"bvid":"BV1yXbFeBE13","aid":113169737453660,"cid":25935219146,"durationSec":2784,"title":"基本不等式学懵了？40mins学会做题！","author":"一数","duration":"46:24","tag":"不等式"},"k-ma-10":{"bvid":"BV1JU4y1H7rg","aid":674463109,"cid":28790753019,"durationSec":1566,"title":"平面向量的数量积（基础）","author":"一数","duration":"26:6","tag":"平面向量"},"k-ma-11":{"bvid":"BV1hEwMzFEuS","aid":116231495491273,"cid":36710385309,"durationSec":5355,"title":"「二项式定理」学不懂？一个视频完全搞定！","author":"一数","duration":"89:15","tag":"计数原理"},"k-ma-12":{"bvid":"BV12xGbz3EEW","aid":114427038797724,"cid":29713957350,"durationSec":2877,"title":"挑战！一个视频让你复习完高中线性回归与独立性检验","author":"北大数学胡源老师","duration":"47:57","tag":"统计案例"},"k-en-8":{"bvid":"BV17v421C7aL","aid":1450931986,"cid":1447460962,"durationSec":4735,"title":"三大从句如何辨？语填连词怎么选？一句口诀就能解！丨2024高考英语语法填空【直播回放】","author":"一英儿","duration":"78:55","tag":"从句体系"},"k-en-9":{"bvid":"BV1tfAczkEnD","aid":116266626974982,"cid":36862230768,"durationSec":3793,"title":"【高考最后十课】高考英语抢分第一课之「长难句」怎么破","author":"一英儿","duration":"63:13","tag":"非谓语"},"k-en-10":{"bvid":"BV11DtzeJEno","aid":113174300921388,"cid":25944591762,"durationSec":6036,"title":"【2025届高考英语系统课】送分的情态动词，抢分的虚拟语气，分分必争！","author":"一英儿","duration":"100:36","tag":"虚拟与情态"},"k-en-11":{"bvid":"BV12r4y1n7sH","aid":768114946,"cid":571741728,"durationSec":1921,"title":"英语阅读猜词题，3招化解！","author":"一英儿","duration":"32:1","tag":"词汇策略"},"k-ph-8":{"bvid":"BV141QyYrELE","aid":114164441810523,"cid":28872084715,"durationSec":3855,"title":"卫星题目总出错？一个视频讲清楚天体卫星所有题型！！！（高中物理万有引力）","author":"一物儿","duration":"64:15","tag":"天体运动"},"k-ph-9":{"bvid":"BV1wn7MzXEjT","aid":114604206202300,"cid":30255679314,"durationSec":1264,"title":"[高中物理]秒懂!动量碰撞所有模型！零基础动画分析！","author":"HE物理课堂","duration":"21:4","tag":"动量"},"k-ph-10":{"bvid":"BV17sk8Y4EnK","aid":113691575981625,"cid":27461880028,"durationSec":1215,"title":"两大口诀+考点梳理！手拿把掐所有机械振动与机械波难题！无脑上手，带你体验刷题快感【高考物理晴姐】","author":"晴姐有美有物理","duration":"20:15","tag":"振动与波"},"k-ph-11":{"bvid":"BV17oQ6YmE61","aid":114160432055101,"cid":28873198056,"durationSec":2934,"title":"电学实验所有测电阻的方法你都会了？回答我！Looking my eyes！【夏梦迪-高考物理】","author":"夏梦迪-高考物理","duration":"48:54","tag":"电路实验"},"k-ch-9":{"bvid":"BV1Dw411b78U","aid":324409086,"cid":1360138915,"durationSec":3095,"title":"【题刷刷】物质的量题型强化#2|物质的量浓度+配置一定物质的量浓度的溶液","author":"一化儿","duration":"51:35","tag":"化学计量"},"k-ch-10":{"bvid":"BV1nY4y1E7Bq","aid":643065693,"cid":764686222,"durationSec":2138,"title":"【化学反应热效应】反应热计算与盖斯定律|0基础一节课学会","author":"一化儿","duration":"35:38","tag":"反应热"},"k-ch-11":{"bvid":"BV19D4y1V7Z6","aid":734929732,"cid":955023456,"durationSec":1840,"title":"【选择性必修二】根据结构进行元素推断的解题技巧-知识","author":"一化儿","duration":"30:40","tag":"周期律"},"k-ch-12":{"bvid":"BV1dS4y1c7r9","aid":683561919,"cid":588511445,"durationSec":3450,"title":"【高考化学冲刺】化学与生活150问|完整梳理，绝对高效！","author":"一化儿","duration":"57:30","tag":"STSE"},"k-bi-9":{"bvid":"BV1SK411a7qS","aid":496614795,"cid":1413365796,"durationSec":1463,"title":"【高考重难点】神经调节（一）【一轮复习】","author":"一生儿","duration":"24:23","tag":"神经调节"},"k-bi-10":{"bvid":"BV1vJ4m1Y7Zu","aid":1251418154,"cid":1456746682,"durationSec":3803,"title":"【高考难点】一节课搞定免疫调节【一轮复习】","author":"一生儿","duration":"63:23","tag":"免疫调节"},"k-bi-11":{"bvid":"BV1Q34y1j7NL","aid":811977490,"cid":731566968,"durationSec":1099,"title":"【高中生物必修二】生物的进化 重难点题型总结！","author":"一生儿","duration":"18:19","tag":"进化"},"k-bi-12":{"bvid":"BV1m5411R7Vg","aid":468776263,"cid":714704479,"durationSec":1355,"title":"【高考生物】实验设计题总没头绪？思路、方法、攻略！","author":"一生儿","duration":"22:35","tag":"实验探究"},"k-ge-9":{"bvid":"BV1xw411n7LD","aid":323815040,"cid":1343071586,"durationSec":1771,"title":"【选必一】“向斜背斜”学懵了？保姆级教程在此！","author":"一地er","duration":"29:31","tag":"地质地貌"},"k-ge-10":{"bvid":"BV1JyWmeQE75","aid":113010202969807,"cid":500001659272631,"durationSec":666,"title":"【高中地理】《植被与土壤》遇到就丢分？答题全靠蒙？10分钟重难点串讲，压轴秒变送分题！","author":"李说地理","duration":"11:6","tag":"自然地理"},"k-ge-11":{"bvid":"BV1hs4y1e7t1","aid":949198929,"cid":1002803295,"durationSec":2716,"title":"人口迁移解题没思路？从头开讲，一步到位！","author":"一地er","duration":"45:16","tag":"人文地理"},"k-ge-12":{"bvid":"BV11L411Y7g2","aid":442927690,"cid":1109908160,"durationSec":2190,"title":"第33讲《资源安全与国家安全》能源安全（石油 煤炭）+耕地资源与粮食安全+海洋空间开发与国家安全｜总复习【高中地理】","author":"吃掉一颗药","duration":"36:30","tag":"国家安全"},"k-cn-4":{"bvid":"BV1o84y1n7XJ","aid":609594230,"cid":1011922175,"durationSec":1398,"title":"名著题！《红楼梦》？考什么！怎么备考？【学过石油的语文老师】","author":"学过石油的语文老师","duration":"23:18","tag":"整本书阅读"},"k-cn-5":{"bvid":"BV1HZhez8Ern","aid":115116850813339,"cid":32048875864,"durationSec":1889,"title":"从做题懵逼到答案牛逼!非连阅读其实就考这几点!精准狙击，满分 get!丨国家玮-高考语文","author":"国家玮的语文日常","duration":"31:29","tag":"信息类文本"},"k-cn-6":{"bvid":"BV1Sx4y1o7Xs","aid":998458933,"cid":1196009233,"durationSec":1749,"title":"高考高三语文一轮复习小说1.5小说情节叙事","author":"早茶老师","duration":"29:9","tag":"文学类文本"},"k-cn-7":{"bvid":"BV1H4411t7mf","aid":51012010,"cid":89318505,"durationSec":338,"title":"高考语文·语言表达得体专题训练","author":"黄姨语文","duration":"14:41","tag":"语言文字运用","parts":[{"p":1,"cid":89318505,"t":338,"title":"语言表达得体1"},{"p":2,"cid":89318510,"t":184,"title":"语言表达得体2"},{"p":3,"cid":89318513,"t":187,"title":"语言表达得体3"},{"p":4,"cid":89318518,"t":172,"title":"语言得体4"}]},"k-ma-5":{"bvid":"BV1NHDCBRE7L","aid":116385493556206,"cid":37418633915,"durationSec":988,"title":"【集合/复数/逻辑篇】这些题你都不会就别高考了...（b站首发）丨赵礼显 - 高考数学","author":"赵礼显老师","duration":"16:28","tag":"基础小题"},"k-ma-6":{"bvid":"BV1XnfKYfEqq","aid":114267990788731,"cid":29199437525,"durationSec":2444,"title":"挑战！一个视频让你复习完高中立体几何与空间向量","author":"北大数学胡源老师","duration":"40:44","tag":"立体几何"},"k-ma-7":{"bvid":"BV1c5411S7ZL","aid":468180376,"cid":577559142,"durationSec":1915,"title":"高中数学概率三大分布，0基础到高考，一个视频搞定！ |二项分布、超几何分布、正态分布","author":"一数","duration":"47:21","tag":"概率统计","parts":[{"p":1,"cid":577559142,"t":1915,"title":"高中概率三大分布+期望方差运算"},{"p":2,"cid":577536669,"t":926,"title":"一道综合性强的统计高考好题！"}]},"k-ma-8":{"bvid":"BV1K7q5YEEAR","aid":113610525252224,"cid":27223000294,"durationSec":1360,"title":"一口气学完「圆锥曲线」必会「二级结论」","author":"一数","duration":"22:40","tag":"解析几何"},"k-en-4":{"bvid":"BV15o4y1r7gQ","aid":395357861,"cid":1032687441,"durationSec":1424,"title":"英语情景交际 | 交际用语背景知识 解题技巧 听力口语中常见的情景交际表达","author":"英语盖老师","duration":"80:18","tag":"听力交际","parts":[{"p":1,"cid":1032687441,"t":1424,"title":"情景交际01"},{"p":2,"cid":1034333980,"t":1401,"title":"情景交际02"},{"p":3,"cid":1052206448,"t":1309,"title":"情景交际03"},{"p":4,"cid":1057337689,"t":684,"title":"情景交际04"}]},"k-en-5":{"bvid":"BV1FDCkBhEPy","aid":115552806767016,"cid":34021442328,"durationSec":4491,"title":"解“五有”完形，得满分填空！高考英语解题全攻略【完形篇】丨高三一轮复习丨高一高二进阶提升，看这个就够了！丨必刷100讲【26版】","author":"一英儿","duration":"74:51","tag":"完形填空"},"k-en-6":{"bvid":"BV1uuDYYCELm","aid":113447769476835,"cid":26673349765,"durationSec":996,"title":"高考七选五，秒题就这么简单，你看着办吧丨七选五解题技巧、顶级思路丨技巧性最强的题型","author":"高中英语Coco杨","duration":"16:36","tag":"七选五"},"k-en-7":{"bvid":"BV1T6n1zLECr","aid":115292944469035,"cid":32744277731,"durationSec":890,"title":"高考英语题型全解之语法填空丨高三一轮复习丨高一高二进阶提升，看这个就够了！丨必刷100讲【26版】","author":"一英儿","duration":"68:2","tag":"语法填空","parts":[{"p":1,"cid":32744277731,"t":890,"title":"语法填空题型概述"},{"p":2,"cid":32744279182,"t":2070,"title":"解题，你得慢下来"},{"p":3,"cid":32744409446,"t":1122,"title":"小试牛刀"}]},"k-ph-4":{"bvid":"BV1S7411X7R3","aid":99656462,"cid":1079607191,"durationSec":8377,"title":"一节课搞定 光电效应+原子物理（原子结构、核反应）高中物理 选择性必修三， 经典永不过时，新高考仍适用，放心食用","author":"铭哥套路高考物理","duration":"139:37","tag":"光学原子"},"k-ph-5":{"bvid":"BV11388zHEqp","aid":114919416529949,"cid":31297111095,"durationSec":3674,"title":"爽感拉爆！交变电流？！看这个就够了！！！一小时速通交变电流所有解题方法及核心原理！！！【夏梦迪-高考物理】","author":"夏梦迪-高考物理","duration":"61:14","tag":"交变电流"},"k-ph-6":{"bvid":"BV12BGvz4E2X","aid":114431484763266,"cid":29732765869,"durationSec":1687,"title":"【高中物理一轮复习系统课】15.3 气体的压强、理想气体、热力学定律|祝大家五一快乐~~","author":"北大学长跳跳","duration":"28:7","tag":"热学"},"k-ph-7":{"bvid":"BV1tU4y1Y75h","aid":686561469,"cid":33558824952,"durationSec":2860,"title":"【高中物理必修3系统课】55.常见仪器读数总结|所有读数问题一网打尽！","author":"北大学长跳跳","duration":"47:40","tag":"物理实验"},"k-ch-5":{"bvid":"BV19R4y1J7ps","aid":336246231,"cid":426338064,"durationSec":1486,"title":"【一化】电化学重难点梳理与复习全集|化学反应与电能|涵盖高考化学全重点","author":"一化儿","duration":"169:5","tag":"电化学","parts":[{"p":1,"cid":426338064,"t":1486,"title":"1.【知识】原电池基本概念"},{"p":2,"cid":426337282,"t":1681,"title":"2.【知识】原电池的放电与充电"},{"p":3,"cid":426336975,"t":1531,"title":"3.【知识】电解池基本概念"},{"p":4,"cid":426336824,"t":1074,"title":"4.【知识】惰性电极电解的四大类型"},{"p":5,"cid":426337646,"t":1215,"title":"5.【知识】电解原理的应用"},{"p":6,"cid":426338267,"t":1879,"title":"6.【考点】电解池高考真题串讲(中档)"},{"p":7,"cid":426338149,"t":1279,"title":"7.【考点】电解池进阶计算题（拔高）"}]},"k-ch-6":{"bvid":"BV1Xvgw6pE1a","aid":117092183446984,"cid":40896432712,"durationSec":2604,"title":"考场不用蒙！手把手教你理清水溶液平衡解题逻辑链，通关压轴难题！丨李政-高考化学","author":"化学老师李政","duration":"43:24","tag":"离子平衡"},"k-ch-7":{"bvid":"BV1i3411x7s9","aid":422479091,"cid":463448421,"durationSec":1354,"title":"【一化】物质结构、元素周期律 基础与解法全集|从零开始覆盖全部知识与方法","author":"一化儿","duration":"163:6","tag":"物质结构","parts":[{"p":1,"cid":463448421,"t":1354,"title":"1【一化辞典】原子结构"},{"p":2,"cid":463449551,"t":1179,"title":"2【一化辞典】元素周期表"},{"p":3,"cid":463451031,"t":1074,"title":"3【一化辞典】碱金属元素与卤族元素"},{"p":4,"cid":463452428,"t":1024,"title":"4【一化辞典】元素周期律（上）（重要）"},{"p":5,"cid":463453954,"t":728,"title":"5【一化辞典】元素周期律（下）（重要）"},{"p":6,"cid":463454861,"t":953,"title":"6【一化辞典】化学键（上）（重要）"},{"p":7,"cid":463456241,"t":880,"title":"7【一化辞典】化学键（下）（重要）"},{"p":8,"cid":463457286,"t":1658,"title":"8【考点精华】短周期主族元素推断方法（中档+重要）"},{"p":9,"cid":463459456,"t":936,"title":"9【考点精华】周期律+元素推断综合题型（中档）"}]},"k-ch-8":{"bvid":"BV1Ca411x7Pe","aid":212658194,"cid":563322746,"durationSec":3041,"title":"高三化学二轮复习专题五：突破化学实验综合题","author":"旺才yooo","duration":"50:41","tag":"化学实验"},"k-bi-5":{"bvid":"BV1KR4y1Q7Xf","aid":346858180,"cid":868026749,"durationSec":1985,"title":"物质运输难？一起盘它！ | 知识【高中生物必修1】","author":"一生儿","duration":"33:5","tag":"细胞结构"},"k-bi-6":{"bvid":"BV1JK41127yP","aid":477261581,"cid":953776661,"durationSec":1333,"title":"细胞的分化 衰老和死亡 | 知识【高中生物必修1】","author":"一生儿","duration":"22:13","tag":"细胞分裂"},"k-bi-7":{"bvid":"BV1mu4m1g7PN","aid":1301803038,"cid":1470606477,"durationSec":5005,"title":"【选必三】动物/植物细胞工程和胚胎工程 知识考点一网打尽！【一轮复习】","author":"一生儿","duration":"83:25","tag":"生物技术"},"k-bi-8":{"bvid":"BV1EC411L7av","aid":1952535923,"cid":1493191955,"durationSec":3492,"title":"【高考高频考点】实验专题一网打尽！","author":"一生儿","duration":"58:12","tag":"实验探究"},"k-ge-5":{"bvid":"BV1AzrUBjEsg","aid":115908399989885,"cid":35435972666,"durationSec":753,"title":"【教材速通】选择性必修一 第三章 大气运动","author":"李说地理","duration":"12:33","tag":"大气气候"},"k-ge-6":{"bvid":"BV1Y94y1q7ta","aid":361213478,"cid":1205875730,"durationSec":1855,"title":"【高考地理二轮复习微专题】水循环与水平衡试题解题思路——呼特二中赵建国","author":"焦糖味爆米发","duration":"30:55","tag":"水文湿地"},"k-ge-7":{"bvid":"BV17Uaz6RE6W","aid":117364444108626,"cid":42362339362,"durationSec":3762,"title":"【高中地理】产业大串讲！高考超高频！详细到爆！上集！","author":"一地er","duration":"62:42","tag":"人文地理"},"k-ge-8":{"bvid":"BV1taU5ztEug","aid":117812848827731,"cid":44587812207,"durationSec":2555,"title":"【必修一】地理信息技术！一节课搞定！","author":"一地er","duration":"42:35","tag":"区域与GIS"}};
const SITE_META = {"counts":{"bank":12445,"quiz":2865,"cards":2100,"knowledge":81,"hot":93,"formulas":296,"methods":15,"policyBlocks":10},"bankBySubject":{"chinese":1783,"math":1776,"english":1768,"physics":1776,"chemistry":1781,"biology":1781,"geography":1780},"bankStats":{"total":12445,"subjective":8012,"mid":9331,"hard":2164,"real":1321,"elite":3104},"quizBySubject":{"chinese":1065,"math":300,"english":300,"physics":300,"chemistry":300,"biology":300,"geography":300},"knowledgeBySubject":{"chinese":11,"math":12,"english":11,"physics":11,"chemistry":12,"biology":12,"geography":12},"cardsBySubject":{"chinese":300,"math":300,"english":300,"physics":300,"chemistry":300,"biology":300,"geography":300},"paths":{"bank":{"chinese":"bank-chinese.c6117b0d69.json","math":"bank-math.df366259f7.json","english":"bank-english.1dc480d84d.json","physics":"bank-physics.8ee0c6ac21.json","chemistry":"bank-chemistry.3e1b83812f.json","biology":"bank-biology.8296efca6a.json","geography":"bank-geography.839a26683f.json"},"quiz":{"chinese":"quiz-chinese.aad5283b52.json","math":"quiz-math.8df3160d0c.json","english":"quiz-english.969c498c06.json","physics":"quiz-physics.a347a59b2d.json","chemistry":"quiz-chemistry.157b8a394e.json","biology":"quiz-biology.6fe036569b.json","geography":"quiz-geography.c8cadcfcdb.json"},"cards":"cards.23795b26fc.json","knowledge":"knowledge.6026dd8e2f.json","hot":"hot.0390d8bd66.json","tools":"tools.41c8cbda51.json","maps":"maps.4afc74c5ae.json"}};
const HOME_DATA = {"daily":[{"subject":"chinese","source":"真题","origin":"2026湖北武汉武昌五月供题·语文","region":"湖北","type":"solve","difficulty":"中档","stem":"本次读书活动的主题为“经典与时代对话”，讨论篇目为《窦娥冤》《雷雨》《哈姆莱特》。请围绕活动主题，运用对偶的修辞手法，为本次活动拟写一则宣传标语。要求：上下联结构对称，意义关联篇目内容，不超过 16 字。（3 分）","options":[],"answer":"示例标语：六月飞雪古今鉴，雷雨惊心天地鸣。\n3","explanation":"原卷提供参考答案，未附逐题详解；请先独立作答，再对照参考答案与原文/文本依据核对，或用「问AI讲思路」追问推导。","kp":"语言文字运用","id":"real-chinese-288"},{"subject":"chinese","source":"真题","origin":"2011湖南卷·语文","region":"湖南","type":"solve","difficulty":"中档","stem":"阅读下面的文字，完成题目。\n老吾老，以及人之老；幼吾幼，以及人之幼。（《孟子·梁惠王上》）\n视人之国若视其①国，视人之家若视其家，视人之身若视其身。（《墨子·兼爱中》）\n[注]①其：反身代词，指自己。\n简要分析上述两段文字含义的异同及所体现的儒、墨两家思想的异同，并联系现实谈谈你的看法。200字左右。（9分）","options":[],"answer":"①两段文字都体现了“爱”的思想，但儒家倡导有等级的仁爱（“以及”表明推己及人、先后有别），墨家主张无差别的兼爱（“若视”表明一视同仁、爱无等差）。②联系现实可从强调人的平等与社会公平、将个人命运融于国家与社会利益以增强社会责任感，或儒墨兼用、各取所长以维护人的尊严与社会和谐等角度谈看法，言之成理即可。","explanation":"考点提示：文意理解与概括\n考法：比较辨析\n易错点：答非所问\n原卷提供参考答案，未附逐题详解；请先独立作答，再对照参考答案与原文/文本依据核对，或用「问AI讲思路」追问推导。","kp":"现代文阅读·文学类文本","id":"real-chinese-612"},{"subject":"chinese","source":"真题","origin":"2024全国甲卷·语文","region":"全国","type":"solve","difficulty":"中档","stem":"请将文中画横线的部分改成几个较短的语句。可以改变语序、少量增删词语，但不得改变原意。\n【阅读材料】\n阅读下面的文字，完成下面小题。\n天山可谓家喻户晓，但真正了解它的人恐怕不多。怎样算是真正了解天山呢？不妨做个测试。你闭上眼睛，念出“天山”这个名字，试试看，能不能想象出一幅天山的全景图来？在这幅全景图里，山脉或平行或交错，许多巨大的、汽车要开上很久很久的盆地坐落其间。两座威严的雪峰——托木尔峰和汗腾格里峰巍然耸立，俯视着周边十多座海拔6000米以上的山峰。带着充沛的水汽在伊犁河谷一路长驱直入的暖湿气流造就了一片片麦浪滚滚的田地和水草丰美的牧场。博斯腾湖碧水连天，赛里木湖晶莹澄澈，艾比湖“盐”装素裹，天池静卧在苍翠环绕之中……①如果在你的脑海中，②能包罗万象地浮现出这样一幅全景图，③图上呈现了天山的任何山脉、盆地、雪峰，④还有河流、和湖泊，⑤你就算真正了解天山了。","options":[],"answer":"(1) ：暖湿气流带着充沛的水汽在伊犁河谷一路长驱直入，它造就了一片片麦浪滚滚的田地，以及水草丰美的牧场。 示例; (2) ：带着充沛水汽的暖湿气流在伊犁河谷一路长驱直入，它造就了一片片麦浪滚滚的田地和水草丰美的牧场","explanation":"考点提示：句式仿写与变换\n考法：规范表达\n易错点：概括不全\n原卷提供参考答案，未附逐题详解；请先独立作答，再对照参考答案与原文/文本依据核对，或用「问AI讲思路」追问推导。","kp":"语言文字运用","id":"real-chinese-1595"},{"subject":"chinese","source":"真题","origin":"2018江苏卷·语文","region":"江苏","type":"fill","difficulty":"基础","stem":"（8 分）补写出下列名句名篇中的空缺部分。\n（1）既见复关，载笑载言。（《诗经·卫风·氓》）\n（2）故不积跬步，无以至千里。（《荀子·劝学》）\n（3）今年欢笑复明年，秋月春风等闲度。（白居易《琵琶行》）\n（4）高低冥迷，不知东西。（杜牧《阿房宫赋》）\n（5）沙鸥翔集，锦鳞游泳。（范仲淹《岳阳楼记》）\n（6）八百里分麾下炙，五十弦翻塞外声。（辛弃疾《破阵子》）\n（7）浴乎沂，____风乎舞雩____，咏而归。（《论语·先进》）\n(8) 铁肩担道义，辣手著文章。(杨继盛名联)","options":[],"answer":"(1) 载笑载言; (2) 无以至千里; (3) 秋月春风等闲度; (4) 高低冥迷; (5) 锦鳞游泳; (6) 五十弦翻塞外声; (7) 风乎舞雩; (8) 铁肩担道义","explanation":"考点提示：名篇名句默写\n考法：筛选整合\n易错点：表达不规范\n原卷提供参考答案，未附逐题详解；请先独立作答，再对照参考答案与原文/文本依据核对，或用「问AI讲思路」追问推导。","kp":"名篇名句默写","id":"real-chinese-764"},{"subject":"chinese","source":"真题","origin":"2014江西卷·语文","region":"江西","type":"single","difficulty":"中档","stem":"下列关于“有意味的形式”的表述，符合原文意思的一项是\n【阅读材料】\n阅读下面的文字，完成 7—9 题。\n新石器时代前期的母系社会大概相对说来比较平和安定，其巫术礼仪、原始图腾、图象化的符号形象也如此。\n仰韶型和马家窑型的彩陶纹样,其特征恰好是这相对和平稳定的社会氛围的反照。那各种形态的鱼，那奔驰的狗，那爬行的蜥蜴，那拙笨的鸟和蛙，特别是那陶盆里的人面含鱼的形象,它们虽明显具有巫术礼仪的图腾性质,其具体含义已不可知,但从这些形象本身所直接传达出来的艺术风貌和审美意识,却可以清晰地使人感到:这里还没有沉重、恐怖、神秘和紧张,而是生动、活泼、纯朴和天真,是一派生气勃勃、健康成长的童年气派。\n仰韶半坡彩陶的特点,是动物形象和动物纹样多,其中尤以鱼纹最普遍,有十余种。据闻一多《说鱼》,鱼在中国语言中具有生殖繁盛的祝福含义。但闻一多最早也只说到《诗经》《周易》。那么，我们是否可以把它进一步追溯到这些仰韶彩陶呢？像仰韶期半坡彩陶屡见的多种鱼纹和含鱼人面，它们的巫术礼仪含义是否就在对氏族子孙“瓜瓞绵绵”长久不绝的祝福？\n社会在发展，陶器造型和纹样也在继续变化。和全世界各民族完全一致，占居新时器时代陶器纹饰走廊的，并非动物纹样，而是抽象的几何纹，即各式各样的曲线、直线、水纹、漩涡纹、三角形、锯齿纹种种。\n其实，仰韶、马家窑的某些几何纹样已比较清晰地表明，它们是由动物形象的写实而逐渐变为抽象化、符号化的。由再现（模拟）到表现（抽象化），由写实到符号化，这正是一个由内容到形式的积淀过程，也正是美作为“有意味的形式”的原始形成过程。即是说，在后世看来似乎只是“美观”、“装饰”而并无具体含义和内容的抽象几何纹样，其实在当年却是有着非常重要的内容和含义，即具有非常重要的原始巫术礼仪的图腾含义的。似乎是“纯”形式的几何纹样，在原始人们的感受却远不只是均衡对称的形式快感，而具有复杂的观念、想象的意义在内。巫术礼仪的图腾形象逐渐简化和抽象化成为纯形式的几何图案（符号），它的原始图腾含义不但没有消失，并且由于几何纹饰经常比动物形象更多地布满器身，这种含义反而更加强了。可见，抽象几何纹饰并非某种形式美，而是：抽象形式中有内容，感官感受中有观念。如前所说，这正是美和审美在对象和主体两方面的共同特点。这个共同特点便是积淀：内容积淀为形式、想象，观念积淀为感受。\n(节选自李泽厚《美的历程》，有删改)","options":["“有意味的形式” 是一个经由再现到表现，再到写实，最后到符号化的积淀过程。","“有意味的形式” 在母系氏族社会时期以动物形象和动物纹样居多，尤以鱼纹最普遍。","“有意味的形式” 并非某种形式美，而是抽象形式中有内容，感官感受中有蕴含。","在 “有意味的形式” 中，原始的图腾含义逐渐消失，抽象的几何纹饰逐渐增多。"],"answer":2,"explanation":"考点提示：信息推断与辨析\n考法：比较辨析\n易错点：过度推断\n原卷提供参考答案，未附逐题详解；请先独立作答，再对照参考答案与原文/文本依据核对。","kp":"现代文阅读·信息类文本","id":"real-chinese-893"},{"subject":"chinese","source":"名校","origin":"2027湖南天壹名校高三12月质量检测","region":"湖南","type":"single","stem":"1972年至1974年,长沙马王堆汉墓的发掘,让一座沉睡两千多年的西汉墓葬重见天日。T形帛画、素纱襌衣、简牍帛书......一件件文物,不仅勾勒出汉代长沙国的生活图景,也刷新了多项中国学术史的纪录。\n素纱襌衣不足50克,薄如蝉翼,折叠后可置于火柴盒中,至今仍让参观者惊叹不已。\n近年来,湖南博物院推出“生命艺术——马王堆汉代文化沉浸式数字大展”,借助全息投影、AI复原等技术,让文物活起来。观众可以在光影中“走进”墓葬,与两千年前的工匠“对话”。数字技术不是对文物的简单“包装”,而是对文明的深度“转译”:它把学术语言转译为视觉语言,把考古现场转译为可感场景。\n(1)让更多年轻人走进博物馆,关键在于展览能否讲好文物背后的故事,而非一味堆砌技术。(2)借助数字技术,使文物走出展柜,走进日常生活。当文物不再只是玻璃柜中的陈列品,而成为可感、可参与、可讨论的文化现场,(甲)。\n这种流动,不是把历史变成猎奇的景观,而是(乙)——让今人在与文物的对话中,认出自己从哪里来、要往哪里去\n文中第三段“走进”一词加引号,下列句子中引号的用法与之相同的一项是(3分)","options":["《中国建筑的特征》:建筑上应用着原来用在木材结构上的“词汇”和“文法”","《包身工》:包身工的身体是属于带工老板的,所以她们根本就没有“做”或者“不做”的自由","《喜看稻菽千重浪》:作为世界公认的“杂交水稻之父”,袁隆平毕生扎根稻田研究育种","《师说》:圣人无常师,孔子师郯子、苌弘之徒,孔子曰:“三人行,则必有我师。”"],"answer":0,"explanation":"(3分)\n【解析】文段“走进”是词语在语境中被赋予的临时义,属特殊含义。A项“词汇”“文法”本属语言学术语,借来比喻建筑的构件要素与营造规则,同为特殊含义。B项突出“做”与“不做”两种选择,属着重强调。C项“杂交水稻之父”是世界公认的称号,属特定称谓。D项引录孔子原话,属直接引用。","kp":"语言文字运用","difficulty":"中档","id":"prem-chinese-235"},{"subject":"math","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"已知-π/2＜α＜π/2，-π/2＜β＜π/2，且tanα，tanβ是方程x2+6x+7=0的两个根，求α+β的值．","answer":"∵tanα+tanβ=-6，tanα•tanβ=7（4分）\n∵tan(α+β)=(tanα+tanβ)/(1-tanα•tanβ)=(-6)/(1-7)=1（8分）\n∴tanα＜0，tanβ＜0\n∴-π/2＜α＜0，-π/2＜β＜0（12分）\n∴-π＜α+β＜0，\n∴α+β=-3π/4（14分）","explanation":"原卷提供参考答案，请先独立作答，再对照参考答案与推导过程核对。","kp":"三角函数与解三角形","difficulty":"中档","id":"real-math-853"},{"subject":"math","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"某旅游公司年初以98万元购进一辆豪华旅游车，第一年各种费用为12万元，以后每年都增加4万元，该车每年的旅游效益为50万元，设第n年开始获利，列出关于n的不等关系.","answer":"98+12+（12+4）+（12+4×2）+…+[12+（n－1）×4]＜50n","explanation":"主要考查不等关系与不等式的概念。\n解：除购进费外，各年的费用构成等差数列，所以关于n的不等关系为\n98+12+（12+4）+（12+4×2）+…+[12+（n－1）×4]＜50n","kp":"数列","difficulty":"中档","id":"real-math-82"},{"subject":"math","source":"模拟","origin":"公开高考题库精选","region":"辽宁","type":"solve","stem":"已知点A（x₁，y₁），B（x₂，y₂）（x₁x₂≠0）是抛物线y²=2px（p＞0）上的两个动点，O是坐标原点，向量\nOA，\nOB满足|\nOA+\nOB|=|\nOA-\nOB|，设圆C的方程为x²+y²-（x₁+x₂）x-（y₁+y₂）y=0．\n（1）证明线段AB是圆C的直径；\n（2）当圆C的圆心到直线x-2y=0的距离的最小值为(2 5)/5时，求p的值．","answer":"（1）∵向量\nOA，\nOB满足|\nOA+\nOB|=|\nOA-\nOB|，\n∴(\nOA+\nOB) 2=(\nOA-\nOB) 2\n即\nOA2+2\nOA•\nOB+\nOB2=\nOA2-2\nOA•\nOB+\nOB2\n整理得\nOA•\nOB=0\n∵点A（x₁，y₁），B（x₂，y₂）\n∴\nOA=（x₁，y₁），\nOB=（x₂，y₂）\n∴x₁x₂+y₁y₂=0①\n设点M（x，y）是以线段AB为直径的圆上的任意一点，\n则\nMA•\nMB=0\n即（x-x₁）（x-x₂）+（y-y₁）（y-y₂）=0\n展开上式并将 ①代入得x²+y²-（x₁+x₂）x-（y₁+y₂）y=0\n故线段AB是圆C的直径．\n（Ⅱ）设圆C的圆心为C（x，y），\n则x=(x 1 + x 2)/2，y=(y 1 + y 2)/2\n∵y₁²=2px₁，y₂²=2px₂（p＞0），\n∴x₁x₂=(y 1 2 y 2 2)/(4 p 2)\n又∵x₁x₂+y₁y₂=0\n∴x₁x₂=-y₁y₂\n∴-y₁y₂=(y 1 2 y 2 2)/(4 p 2)\n∴y₁y₂=-4p²\n∴x=(x 1 + x 2)/2=1/4p（y₁²+y₂²）\n=1/4p（y₁²+y₂²+2y₁y₂）-(y 1 y 2)/2p\n=1/p（y²+2p²）\n∴圆心的轨迹方程为：y²=px-2p²\n设圆心C到直线x-2y=0的距离为d，，则\nd=(|x-2y|)/5\n=(| 1/p ( y 2 +2 p 2 )-2y|)/5\n=(| (y-p) 2 + p 2 |)/(5 p)\n当y=p时，d有最小值p/5，\n由题设得?p/5=(2 5)/5\n∴p=2","explanation":"原卷提供参考答案，请先独立作答，再对照参考答案与推导过程核对。","kp":"解析几何","difficulty":"压轴","id":"real-math-1559"},{"subject":"math","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"fill","stem":"使不等式a＞sinx-cosx，x∈[0，π]恒成立的实数a的取值范围为\n．","answer":"（\n2，+∞））","explanation":"考点：三角函数的最值\n专题：三角函数的求值,三角函数的图像与性质\n分析：设函数f（x）=sinx-cosx，x∈[0，π]，求出最大值，只要大于最大值即可．\n解答：\n解：设函数f（x）=sinx-cosx，x∈[0，π]，\n即f（x）=\n2sin（x-π4），x∈[0，π]，\n∵x∈[0，π]，-π4≤x-π4≤3π4，\n当x-π4=π2时，f（x）_(max)=\n2，\n∵不等式a＞sinx-cosx，x∈[0，π]恒成立\n∴a＞\n2，\n点评：本题结合不等式恒成立考查了三角函数的性质，求解最值．一般在等号是否取上出错．","kp":"不等式","difficulty":"基础","id":"real-math-480"},{"subject":"math","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"single","stem":"已知直线l₁，l₂的夹角平分线所在直线方程为y=x，如果l₁的方程是ax+by+c=0（ab＞0），那么l₂的方程是","answer":0,"explanation":"分析：因为由题意知，直线l₁和l₂关于直线y=x对称，故把l₁的方程中的x 和y交换位置即得直线l₂的方程．\n解答：由题意可得直线l₁ 与直线l₂ 关于直线y=x对称，由于直线l₁上的任意一点M（x，y）关于直线y=x的对称点为N（y，x），而l₁的方程是ax+by+c=0（ab＞0），故l₂的方程是ay+bx+c=0，即 bx+ay+c=0，故选A．\n点评：本题主要考查求一条直线关于直线y=x的对称直线方程的方法，当两直线关于直线y=x对称时，把其中一个方程中的x 和y交换位置，即得另一条直线的方程，属于中档题．","options":["bx+ay+c=0","ax-by+c=0","bx+ay-c=0","bx-ay+c=0"],"kp":"解析几何","difficulty":"中档","id":"real-math-810"},{"subject":"math","source":"名校","origin":"2027陕西榆林市部分校高三第四次模拟考（27-T-211C","region":"陕西","type":"single","stem":"已知关于 x 的不等式 a<=3/4 x^2 - 3x + 4<=b 的解集为[a,b],则 a + b =","options":["3","4","5","6"],"answer":1,"explanation":"令 f(x) = 3/4 x^2 - 3x + 4, 则 f(x) = 3/4(x - 2)^2 + 1, 由不等式 a <= 3/4 x^2 - 3x + 4 <= b 的解集为[a,b],\n结合图象得 2 ∈ [a,b], (a+b)/2 = 2, f(a) = f(b) = b, 即 3/4 b^2 - 3b + 4 = b, 解得 b = 4/3 (舍) , 或\nb = 4, 所以 a = 0, 所以 a + b = 4. 故选 B.","kp":"不等式","difficulty":"中档","id":"prem-math-282"},{"subject":"english","source":"模拟","origin":"2027江苏百校大联考高三9月学情检测 英语","region":"江苏","type":"solve","stem":"【语法填空】\nAn exhibition at the Tianjin Museum recently offered a vivid glimpse into the rich cultural exchanges between China and Italy centuries ago. With over 150 Italian artifacts _【第56空】_______display, the event demonstrated how Chinese silk and _【第57空】_______(decorate) patterns found their way into 18th-century European courts.\nRather than simply showcasing royal splendor, the exhibition traced 【第58空】______ Chinese art influenced European tastes. A French court gown from Palace Madama was 【第59空】______ highlight. Combining Chinese silk and embroidery, it offered evidence of the popularity of \"chinoiserie (中国风)\" among European noblemen. Another exhibit, an ivory men's robe 【第60空】______ (craft) from precious Chinese silk, 【第61空】______ (far) proved this trend. Such oriental-style fabrics became highly fashionable in European society in the second half of the 18th century.\nThe 18th century, which also 【第62空】______ (witness) the Enlightenment in Europe, during which thinkers challenged feudal autocracy (封建专制), was an era 【第63空】______ Chinese philosophical thoughts emphasizing 【第64空】______ (open) resonated with these new ideas. This interaction was evident in the exhibition's \"East Meets West\" section.\nAttracting over 24,000 visitors, the exhibition successfully provided a window into the cultural dialogue between the East and the West. As experts note, these treasures are not merely commercial goods, but valuable records of mutual understanding, _【第65空】_______(remind) us of the enduring power of cross-cultural communication.\n\n请作答第 63 空，填入适当的单词或括号内单词的正确形式。","options":[],"answer":"when","explanation":"原卷参考答案：when。请结合句子结构和语法规则核对。","kp":"语法填空","difficulty":"中档","id":"new-eng-g148"},{"subject":"english","source":"名校","origin":"2027安徽卓越县中联盟（皖豫名校）高三10月联考英语","region":"安徽","type":"solve","stem":"【语法填空】\nInnovating at scale means turning breakthrough technologies from laboratory or pilot projects into products and services that can be 【第56空】______ (wide) used across industries and society. At this year's Summer Davos, innovating at scale has overtaken technological breakthroughs as the defining theme with industry experts 【第57空】______ (point) to China as a leading example of how AI and other emerging technologies are moving rapidly from laboratories into factories.\nZhou Yuxiang, CEO of Black Lake, said, \"Last year and the year before, 【第58空】______ (discussion) were still largely around frontier technologies at the laboratory stage. This year, we're seeing innovation being used 【第59空】______ an increasing pace. China's AI-related products now account for about half of Black Lake's revenue(收益), 【第60空】______ sharp rise from last year.\"\nThe industrialization of new technologies is also showing up in China's trade data. By the end of last month, both exports and imports 【第61空】______ (post) double-digit growth, supported by strong demand for products 【第62空】______ (tie) to AI.\nZou Jun, 【第63空】______ is chairman of KPMG China, referred to government-backed pilot manufacturing(制造)platforms designed 【第64空】______ (bridge)the gap between research and industrial production. The efforts are helping speed up the commercialization of emerging industries. \"China offers an important example because it has the 【第65空】______ (capable)to rapidly scale innovation,\" he said.\n\n请作答第 58 空，填入适当的单词或括号内单词的正确形式。","options":[],"answer":"discussions","explanation":"原卷参考答案：discussions。请结合句子结构和语法规则核对。","kp":"语法填空","difficulty":"中档","id":"new-eng-g443"},{"subject":"english","source":"模拟","origin":"江西省上饶市部分学校2026-2027年高三上10月月考","region":"江西","type":"solve","stem":"【语法填空】\nFor many creators, Jingdezhen, China's porcelain (瓷器) capital, serves 【第56空】______ a massive and living workshop, with numerous local artisans dedicating 【第57空】______ (they) to a specific filed within the craft in the eastern Chinese city. Such complicated division of labor. is a centuries-old tradition, in 【第58空】______ young apprentices(学徒) spend years perfecting a single step in the porcelain-making process. Today, this comprehensive industry chain in the city sustains over 100,000 workers.\nSince the Song Dynasty, ceramics (陶瓷制品) 【第59空】______ (craft) in Jingdezhen have been exported to Central Asia, West Asia, Europe and Africa. Today, the city still retains its global appeal, 【第60空】______ (draw) over 5,000 ceramic enthusiasts from around the world at peak times.\n“Jingdezhen always helps me bring my 【第61空】______ (create) ideas to life,” said Croatian visual artist Sandra Ban. Returning to the city half a year after a three-month residency, she added that the city's cooperative working style is 【第62空】______ (especial) helpful for artists who make non-standard or extra-large works.\nThe city's dedication to craftsmanship 【第63空】______ (reflect) in its landscape. Along theZhushan Bridge, 72 bronze statues line both sides, capturing the entire traditional porcelain-making process, from throwing to firing.\nAustralian artist Fleur Schell told 【第64空】______ national press that Jingdezhen's scale and comprehensive ceramic industrial chain have attracted many of her 【第65空】______ (friend) fromAustralia to work in the city.“It feels like anything is possible,” she said.“You could make anything in ceramics here.”\n\n请作答第 62 空，填入适当的单词或括号内单词的正确形式。","options":[],"answer":"especially","explanation":"原卷参考答案：especially。请结合句子结构和语法规则核对。","kp":"语法填空","difficulty":"中档","id":"new-eng-g737"},{"subject":"english","source":"名校","origin":"2027甘肃省U12名校联盟高三12月联考英语","region":"甘肃","type":"single","stem":"Dolly Parton, an American singer-songwriter who died on August 25, 2026 at the age of\n80, will always occupy a space in the global cultural imagination. Here are four of her favorite songs.\nCoat of Many Colors\nIt's a song about her mother who had made a coat out of second-hand clothes for her.\nThis classic, which was released in 1971, has touched on plenty of country music's favorite\ntopics—growing up poor, enjoying simple things, appreciating a mother's love and pride:\n“Now I know we had no money, but I was rich as I could be in my coat of many colors my\nmomma made for me.”\nI Will Always Love You\nThis song is from her 1974 album. It was written for Porter Wagoner ahead of her\ndeparture from The Porter Wagoner Show. (She had been working with Porter since 1967 and\nleft in 1974.) There have been several versions of the song, but it is most known for its\nrendition(翻唱) by Whitney Houston, who recorded it in 1992 for the soundtrack to The\nBodyguard. It topped the Billboard Hot 100 for 14 weeks.\nThe Grass Is Blue\n“I’ve had to think up a way to survive,” Parton opens the title track to her 1999 album\nThe Grass Is Blue. She said she wrote the bluegrass ballad(民谣) in 30 minutes, during a\nlunch break while filming Blue Valley Songbird, a musical drama about a woman who tries to\nleave her partner.\nBlue Smoke\nIn this song, which was released in 2014, Parton brings listeners into her childhood home\nin the Blue Ridge Mountains: “Blue Smoke climbing up the mountain. Blue Smoke winding\nround the bend. Blue Smoke is the name of the heartbreak train that I am riding in.”\n\nWhat is Blue Valley Songbird?","options":["A musical play.","A bluegrass ballad.","A famous album.","A country music song."],"answer":0,"explanation":"原卷参考答案：A。请结合题干与选项依据核对。","kp":"阅读理解","difficulty":"中档","id":"new-eng-o032"},{"subject":"english","source":"模拟","origin":"2027永州一模英语","region":"全国","type":"single","stem":"【七选五】\n第二节 (共5小题;每小题2.5分,满分12.5分)\n根据短文内容,从短文后的选项中选出能填入空白处的最佳选项。选项中有两项为多余选项。\nEnter Artificial Intelligence (AI), a powerhouse of innovation in the fitness universe. AI is not just a buzzword; it's a game-changer ready to revolutionize our exercise routines. Imagine a trainer who knows your body better than you do. It adapts your workout plan instantly, using your performance, mood, and energy as guides.【第36空】______: it's the reality that AI is bringing to our gym floors and living rooms.\nThe journey of technology in the fitness industry began with basic tracking devices. 37 think of basic pedometers (计步器) and heart rate monitors in the early days. These devices were revolutionary then, providing athletes with crucial workout data.\n38 Among them, the real game changer was the introduction of AI, which began to make its mark in the early 2000s. This era saw more advanced devices and software that learned from user data to give personalized workout and health tips.\nA significant milestone came with AI-powered fitness apps and wearables that could track health metrics (指标) like steps, sleep patterns, and stress levels. These tools gathered data and interpreted it to provide users with insights on progress.\nThe journey is a tale of innovation and evolution. Today, AI in digital fitness has reached a new level. It can predict injuries by analyzing movement patterns. It also recommends exercises to prevent them. 40. This progression, from simple tracking to predictive coaching, shows AI's impact on fitness. It has turned the industry into one that is more interactive, personalized, and safer.\n\n请为第 36 空选择最佳选项。","options":["The devices offer users monitoring data","This isn't a scene from a futuristic movie","AI respond to our real-time physical changes","Initially, technology's role in fitness was simple","As technology advanced, so did its applications in fitness","This advancement keeps fitness enthusiasts safer during their workouts","Such human-like guidance offers people a better customized workout experience"],"answer":1,"explanation":"原卷参考答案：B。请结合题干与选项依据核对。","kp":"七选五","difficulty":"中档","id":"new-eng-o331"},{"subject":"english","source":"模拟","origin":"2027贵州高三11月大联考英语","region":"贵州","type":"single","stem":"【完形填空】\nA fisherman has formed the unlikeliest of decade-long friendship with a blind seal(海豹) who follows him every day.\nNicholas Lewis first 41 Shauna the seal back in 2010 when she was a weak little pup. Hungry, she swam toward the shore to turn to human beings for something to eat. From that moment, the sociable seal would turn up at the steps of Peel Bay, hoping to 42 Nicholas.\nThe 41-year-old fisherman, a father of four, gradually regarded Shauna as a member of his own 【第43空】______. Most afternoons, Shauna would keep close to the bay, 44 Nicholas's boat as he went about his work. At first the seal was shy, yet constant gentle 45 made her feel relaxed in his presence.\n\"I can hardly remember a single morning without her showing up,\" Nicholas recalled. \"She would climb onto the steps and sit there, as if we had made a secret 46. It felt quite 47 to be greeted by a wild seal.\"\nUnfortunately, things took a bad turn several years later. Shauna's left eye began to 48 , and she slowly lost her 49 . Nicholas was the first to 50 the change. Since then he has given extra 51 to his seal friend. Being blind, she is far more 52 to suffer harm in the wild.\nEven so, ten years have passed, and nothing can break their 53. They remain 54, proof that true friendship can 55 across species.\n\n请为第 43 空选择最佳选项。","options":["team","community","club","family"],"answer":3,"explanation":"原卷参考答案：D。请结合题干与选项依据核对。","kp":"完形填空","difficulty":"中档","id":"new-eng-o634"},{"subject":"physics","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"一个小物块从斜面底端冲上足够长的斜面后又返回到斜面底端，已知小物块的初动能为E，它返回到斜面底端时共克服摩擦力做功为E/2，若小物块以4E的初动能冲上斜面，则返回斜面底端时的动能为\n；小物块在前后两次往返过程中所经历的时间之比是\n．","answer":"解：以初动能为E运动返回底端过程，应用动能定理得出：W_(f1)=△Eₖ₁=-E2\n小物块以4E的初动能冲上斜面，加速度不变，速度变为原来的2倍，据v²=2ax得出：上升的位移变为原来的4倍．所以克服摩擦力做的功为-2E．\n以初动能为E运动返回底端过程，应用动能定理得出：W_(f2)=△Eₖ₂=-2E；\n则返回斜面底端时的动能为2E．\n由于速度变为原来的2倍，根据t=voa得出往返过程中所经历的时间变为原来的两倍．\n所以小物块在前后两次往返过程中所经历的时间之比是1：2．\n故答案是：2E，1：2．\n点评：运用动能定理研究问题，能够结合运动学公式分析物理量的变化规律，利用物理量间的关系找出其它物理量的变化","explanation":"分析：选定研究过程，列出动能定理．当物体的动能增加时，加速度不变，物体上升的位移发生改变，找出其中的关系．再次运用动能定理去分析解决问题．","kp":"相互作用与牛顿运动定律","difficulty":"中档","id":"real-physics-109"},{"subject":"physics","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"天文学家发现了一颗太阳系外行星，其半径约为地球的2倍，质量约为地球的6倍，并环绕着一颗红矮星运行，运行周期约为地球绕太阳公转周期的1/200，运行半径约为日地距离的1/50．设该行星表面的重力加速度为g₁，地球表面重力加速度为g₂，该红矮星的质量为M₁，太阳质量为M₂．假定该行星和地球均做匀速圆周运动，且不考虑自转．则：\n（1）g₁和g₂的比值约为多少？\n（2）M₁和M₂的比值约为多少？","answer":"解：设行星的质量和半径分别为m₁、R₁，地球的质量和半径分别为m₂、R₂；行星绕红矮星运动的轨道半径和周期分别为r₁、T₁，地球绕太阳公转的半径和周期分别为r₂、T₂．\n（1）在星球表面重力与万有引力相等有：GmM/R²=mg，可得星球表面重力加速度g=GM/R\n所以g₁/g₂=(Gm₁/R₁²)/(Gm₂/R₂²)=m₁/m₂•（R₂/R₁）²=6/1×（1/2）²=3/2\n（2）环绕天体围绕中心天体圆周运动时万有引力提供圆周运动向心力有：\nGmM/r²=mr4π²/T²\n可得中心天体质量M=4π²r³/GT²\n所以有：M₁/M₂=(4π²r₁³/GT₁²)/(4π²r₂³/GT₂²)=（r₁/r₂）³•（T₂/T₁）²=（(1/50)/1）³×（1/(1/200)）²=8/25\n答：（1）g₁和g₂的比值约为3：2；\n（2）M₁和M₂的比值约为8：25．\n点评 万有引力的应用主要成以下两方面入手：一是不考虑星球自转的情况下万有引力与星球表面的重力大小相等；二是万有引力提供环绕天体圆周运动的向心力","explanation":"分析：（1）在星球表面重力与万有引力相等求得重力加速度的表达式，由表达式根据星球半径与地球半径质量与地球质量的关系求得重力加速度的比值即可；\n（2）根据万有引力提供圆周运动向心力求得中心球体的质量与环绕天体的半径和周期的关系求解中心天体的质量关系．","kp":"曲线运动与万有引力","difficulty":"压轴","id":"real-physics-115"},{"subject":"physics","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"（2013?闵行区一模）某物质的摩尔质量为μ，密度为ρ，N_(A)为阿伏加德罗常数，则每单位体积中这种物质所包含的分子数目是ρμNA\nρμNA\n．若这种物质的分子是一个挨一个排列的，则它的直径约为3μρNA\n3μρNA\n．","answer":"解：每个分子的质量m=μNA．单位体积的质量等于单位体积乘以密度，质量除以摩尔质量等于摩尔数，所以单位体积所含的分子数n=ρμN_(A)．\n将这种物质的分子是一个挨一个排列的，而且看成立方体形，则每个分子的体积为\nV=μρ?1NA\n又V=d³，则得 分子直径为 d=3μρNA\n故答案为：ρμN_(A)，3μρNA\n点评：解决本题的关键掌握摩尔质量与分子质量的关系，知道质量除以摩尔质量等于摩尔数．建立物理模型，估算分子的直径","explanation":"分析：每摩尔物体含有N_(A)个分子数，所以分子的质量等于摩尔质量除以阿伏伽德罗常数．要求出单位体积内的分子数，先求出摩尔体积，再用摩尔体积乘以阿伏伽德罗常数．将这种物质的分子是一个挨一个排列的，而且看成立方体形，根据一个分子的体积V，由v=d³求得分子的直径．","kp":"热学与理想气体","difficulty":"中档","id":"real-physics-1446"},{"subject":"physics","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"fill","stem":"在B=0．4 T的匀强磁场中，长度为50 cｍ的直导线跟磁感线垂直.如果要产生1．0 Ｖ的感应电动势，则直导线运动速度的最小值为__________m/s.","answer":"5","explanation":"解析:\n当速度v的方向与B垂直，也与导线垂直时，速度值最小，由E=BLv，可求得v=5 m/s.","kp":"磁场与电磁感应","difficulty":"基础","id":"real-physics-1354"},{"subject":"physics","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"single","stem":"下列单位中，是国际单位制中的基本单位的是","answer":1,"explanation":"国际单位制规定了七个基本物理量．分别为长度、质量、时间、热力学温度、电流、光强度、物质的量．它们的在国际单位制中的单位称为基本单位，而物理量之间的关系式推到出来的物理量的单位叫做导出单位．\n解答：牛是由牛顿第二定律F=ma推到出的单位是导出单位，瓦是由P=推到出的单位也是导出单位，焦耳是由W=FL推到出的单位也是导出单位，只有千克是质量的单位，是国际单位制中的基本单位，所以B正确．\n故选B．\n点评：国际单位制规定了七个基本物理量，这七个基本物理量分别是谁，它们在国际单位制分别是谁，这都是需要学生自己记住的．","options":["牛","千克","瓦","焦耳"],"kp":"热学与理想气体","difficulty":"中档","id":"real-physics-1402"},{"subject":"physics","source":"名校","origin":"2010-2011学年江苏省扬州市高二（上）期末物理试卷（文科）（解析版）","region":"江苏","type":"single","stem":"下列单位中属于国际单位制中基本单位的是（ ）","answer":0,"explanation":"【答案】分析：本题需掌握力学中哪些是基本单位，哪些是导出单位．\n解答：解：在力学单位制中，只有质量 千克（kg）、长度 米（M）、时间 （S）三个基本单位，\n其余皆为导出单位 故 A对，B、C、D错\n故选A．\n点评：此题主要考察了力学单位制","options":["千克（kg）","牛顿（N）","焦耳（J）","米每秒（m/s）"],"kp":"力学综合","difficulty":"中档","id":"real-physics-896"},{"subject":"chemistry","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"反应2KMnO₄+16HCl═2MnCl₂+2KCl+5Cl₂↑+8H₂O中，氧化剂是KMnO₄\nKMnO₄\n，还原剂是HCl\nHCl\n，若生成71gCl₂，被氧化的HCl是73\n73\ng．","answer":"解：反应中Mn元素化合价降低，Cl元素化合价升高，则KMnO₄为氧化剂，HCl为还原剂，n（Cl₂）=71g71g/mol=1mol，则被氧化的HCl为2mol，质量为2mol×36.5g/mol=73g，\n故答案为：KMnO₄；HCl；73．\n点评：本题考查氧化还原反应的概念和计算问题，侧重于相关概念的考查，题目较为基础，注意从化合价升降的角度分析","explanation":"分析：反应中Mn元素化合价降低，Cl元素化合价升高，根据元素的化合价的变化可判断相关概念，结合方程式计算相关物理量．","kp":"氧化还原与离子反应","difficulty":"中档","id":"real-chemistry-308"},{"subject":"chemistry","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"根据①～⑩元素的编号所在周期表中的位置，用相应的元素符号回答有关问题：\n族\n周期\nⅠA\nⅡA\nⅢA\nⅣA\nⅤA\nⅥA\nⅦA\n0\n一\n①\n②\n二\n③\n④\n⑤\n⑥\n⑦\n三\n⑧\n⑨\n⑩\n(1)能显＋1价，还能显－1价的元素是__________________________________。\n(2)最难形成简单离子的元素是_______________________________________。\n(3)单质具有半导体性质的元素是____________________________。\n(4)元素的气态氢化物既不和所有的酸作用，又不和所有的碱作用的是________________________。\n(5)能跟氙、氪形成二元化合物的元素是________________________。\n(6)最新发现的一种单质是由60个原子组成球状结构的分子。这种单质叫足球烯，它是由________元素组成的。\n(7)其单质能和冷水剧烈反应的元素是________。\n(8)a元素能以正化合价与b元素形成AB型化合物，该化合物常温下为固态且难溶于水，则a元素是_______，b元素是_______。","answer":"H He Si C F C Na和F Mg O","explanation":"各编号代表的元素如下图所示，\n族\n周期\nⅠA\nⅡA\nⅢA\nⅣA\nⅤA\nⅥA\nⅦA\n0\n一\n①H\n②He\n二\n③Li\n④C\n⑤N\n⑥O\n⑦F\n三\n⑧Na\n⑨Mg\n⑩Si\n根据各元素的性质回答问题。\n(1)除了元素②之外均为主族元素，化合价为＋1价，又能为－价，可能为H或者ⅦA元素，但是F元素没有正价，所有答案为H；\n(2)稀有气体元素He，核外电子已经达到稳定结构，难得到电子，也难失去电子，所以最难形成简单离子，答案为He；\n(3)介于金属元素和非金属元素的交界的元素，导电能力介于金属和非金属之间，往往用于做半导体材料，Si元素位于非金属和金属的交界处，可用于半导体材料；答案为Si；\n(4)气态氢化物不与酸，不与碱反应，说明该元素的氢化物不是碱性气体，也不是酸性气体；只有CH4；答案为C；\n(5)能够与稀有气体元素形成化合物，说明其化学性质非常活泼，但又不能是金属元素，因为金属失去电子，而稀有气体不得电子，则最活泼的元素为F；\n(6)足球烯的化学式为C60，由C元素构成；\n(7)活泼金属单质能够与冷水反应置换出氢气，Na可与水剧烈反应；此外氟单质也可以与冷水反应置换出氧气，则答案为Na和F；\n(8)a元素能以正化合价与b元素形成AB型化合物，该化合物常温下为固态且难溶于水，该化合物为MgO，则a为Mg、b为O元素，故答案为：Mg、O。","kp":"元素周期律与物质结构","difficulty":"压轴","id":"real-chemistry-369"},{"subject":"chemistry","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"A、B、C、D、E五种溶液分别是HCl、CH₃COOH、NaOH、NH₃•H₂O、Na₂CO₃溶液中的一种．常温下进行下列实验：\n①将1L pH=9的A溶液分别与xL 0.001mol/L B溶液、yL 0.001mol/L D溶液充分反应后溶液呈中性，x、y大小关系为：y＜x；\n②浓度均为0.1mol/L C与D溶液等体积混合，溶液呈酸性．\n③浓度均为0.1mol/L A和E溶液的pH：A＜E．\n回答下列问题：\n（1）D是HCl溶液（填化学式）；\n（2）写出A与足量B溶液反应的离子方程式2CH₃COOH+CO₃²⁻═2CH₃COO⁻+CO₂↑+H₂O；\n（3）将等体积、等物质的量浓度的D、E分别与足量的铝粉反应，产生H₂的物质的量之比为1：3；\n（4）将等体积、等物质的量浓度的B和C混合后，所得溶液的pH约为7，原因是醋酸根离子的水解程度与铵根离子的水解程度相当；\n（5）室温时在一定体积0.4mol/L的E溶液中，加入一定体积的0.1mol/L的D溶液时，混合溶液pH=13，若混合后溶液的体积变化忽略不计，则D、E溶液的体积之比是3：2．","answer":"解：A的pH大于7，说明呈碱性，根据①确定B、D为HCl和CH₃COOH两种酸，根据同浓度时B的用量大说明B是弱酸即为CH₃COOH，则D为HCl；\nC和D溶液等体积混合后，溶液呈酸性，则生成的盐是强酸弱碱盐，根据②确定C是弱碱即为NH₃•H₂O，浓度均为0.1 mol/L的C和D溶液等体积混合后，溶液呈酸性，因氯化铵水解呈酸性；\n相同浓度时，强碱的碱性大于盐的碱性，根据③确定A、E分别是NaOH或Na₂CO₃，0.1 mol/L的A溶液pH小于0.1 mol/L的E溶液pH说明E是强碱NaOH，A是Na₂CO₃，\n（1）通过以上分析知，D是HCl溶液，故答案为：HCl；\n（2）醋酸和碳酸钠反应离子方程式为：2CH₃COOH+CO₃²⁻═2CH₃COO⁻+CO₂↑+H₂O，故答案为：2CH₃COOH+CO₃²⁻═2CH₃COO⁻+CO₂↑+H₂O；\n（3）D为盐酸，E是氢氧化钠，等物质的量的D、E分别与足量的铝粉反应，2Al+2NaOH+2H₂O═2NaAlO₂+3H₂↑，2Al+6HCl═2AlCl₃+3H₂↑，根据方程式知，等物质的量的盐酸和氢氧化钠分别与足量铝反应产生H₂的物质的量之比为1：3，\n故答案为：1：3；\n（4）B为醋酸，C是氨水，将等体积、等物质的量浓度的B和C混合后二者恰好反应生成醋酸铵，所得溶液的pH约为7，原因是醋酸根离子的水解程度与铵根离子的水解程度相当，\n故答案为：醋酸根离子的水解程度与铵根离子的水解程度相当；\n（5）室温时在一定体积0.4mol/L的氢氧化钠溶液中，加入一定体积的0.1mol/L的盐酸溶液时，混合溶液pH=13，pH=13则混合溶液中氢氧根离子浓度为0.1mol/L，\n设氢氧化钠的体积是x，盐酸的体积是y，\n混合溶液中氢氧根离子浓度=(0.4×x-0.1y)/(x+y)mol/L=0.1mol/L，\ny：x=3：2，\n所以盐酸和氢氧化钠的体积之比=3：2，\n故答案为：3：2．\n点评 本题考查的弱电解质的电离，正确推断物质是解本题关键，结合物质的性质来分析解答，难度中等","explanation":"分析：A的pH大于7，说明呈碱性，根据①确定B、D为HCl和CH₃COOH两种酸，根据同浓度时B的用量大说明B是弱酸即为CH₃COOH，则D为HCl；\nC和D溶液等体积混合后，溶液呈酸性，则生成的盐是强酸弱碱盐，根据②确定C是弱碱即为NH₃•H₂O，浓度均为0.1 mol/L的C和D溶液等体积混合后，溶液呈酸性，因氯化铵水解呈酸性；\n相同浓度时，强碱的碱性大于盐的碱性，根据③确定A、E分别是NaOH或Na₂CO₃，0.1 mol/L的A溶液pH小于0.1 mol/L的E溶液pH说明E是强碱NaOH，A是Na₂CO₃．","kp":"水溶液中的离子平衡","difficulty":"压轴","id":"real-chemistry-1460"},{"subject":"chemistry","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"fill","stem":"写出完成下列实验选用的试剂的名称．\n（1）除去乙烷中的少量乙烯；______\n（2）除去铁粉中的少量铝粉；______\n（3）除去碳酸氢钠溶液中混有的少量碳酸钠；______\n（4）除去氯化铁溶液中的氯化亚铁；______\n（5）除去二氧化硅中的少量碳酸钙；______．","answer":"溴水；\n（2）铁和铝的性质分析，铝溶解于氢氧化钠溶液，铁不与氢氧化钠溶液反应，过滤分离，反应的化学方程式为：2Al+2NaOH+2H₂O═2NaAlO₂+3H₂↑；\n故答案为：氢氧化钠溶液；\n（3）碳酸氢钠溶液中的碳酸钠可以通入二氧化碳使其转化为碳酸氢钠除去，反应的化学方程式为：Na₂CO₃+CO₂+H₂O═2NaHCO₃；\n故答案为：二氧化碳；\n（4）通入氯气氧化氯化亚铁为氯化铁除去，2FeCl₂+Cl₂═2FeCl₃；\n故答案为：氯气；\n（5）依据碳酸钙和盐酸反应，CaCO₃+2HCl═CaCl₂+CO₂↑+H₂O，二氧化硅不与盐酸反应分离；\n故答案为：盐酸","explanation":"（1）乙烷是饱和烷烃，乙烯是不饱和烯烃，利用气体通过溴水，乙烯发生加成反应，乙烷不反应，反应化学方程式为：CH₂=CH₂+Br₂→CH₂Br-CH₂Br；","kp":"元素及其化合物","difficulty":"基础","id":"real-chemistry-786"},{"subject":"chemistry","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"single","stem":"两种气态烃的混合气体共１mol，在空气中燃烧得到1.5molCO₂和2molH₂O。关于该混合气体的说法正确的是( )","answer":3,"explanation":"D\n解析:根据原子守恒可知，混合气的平均分子组成是C_(1.5)H₄，因为烃中只有甲烷含有1个碳原子，所以混合气中一定含有甲烷。甲烷分子有4个氢原子，根据平均值原理可知，另一种分子中的碳原子一定大于1，氢原子一定是4，所以可以是乙烯，丙炔等。","options":["一定含甲烷，但不含乙烯","一定含乙烷，不含甲烷","一定是甲烷和乙烯的混合气体","一定含有甲烷，不含乙烷"],"kp":"有机化学基础","difficulty":"中档","id":"real-chemistry-1754"},{"subject":"chemistry","source":"名校","origin":"2027江苏省南通市海门区高三第二次调研","region":"江苏","type":"single","stem":"下列化学反应表示正确的是","options":["乳酸钠溶液中通少量的 SO2 的离子方程式为CH3CH(OH)COO-+SO2+H2O=CH3CH(OH)COOH+HSO-3","次氯酸钙溶液吸收少量 SO2 的离子方程式为Ca2++ClO-+SO2+H2O=CaSO4+Cl-+2H+","碱性条件下电解还原 CO2 的电极方程式为CO2+2H2O+2e-=HCOOH+2OH-","氨水吸收过量 CO2 的离子方程式为 2NH3·H2O+CO2=2NH+4 +CO23-+H2O"],"answer":0,"explanation":"原卷提供参考答案,未附逐题详解;请先独立作答,再核对答案与题干依据,或用「问AI讲思路」追问。","kp":"氧化还原与离子反应","difficulty":"基础","id":"prem-chemistry-134"},{"subject":"biology","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"根据教材中遗传与进化的有关知识回答下列问题：\n（1）让黄色圆粒豌豆（YyRr）自交，根据自由组合定律，子代中黄色皱粒豌豆的基因型及其比例为：YYrr：Yyrr=1：2．\n（2）同一双亲后代呈现多样性的主要原因是：配子的多样性和受精的随机性．\n（3）总结基因突变的主要特点：普遍性、随机性、不定向性、稀有性、多害少利性．\n（4）自然选择能决定生物进化方向的本质是：自然选择使种群基因频率定向改变．","answer":"解：（1）基因型YyRr自交，根据自由组合定律，子代中黄色皱粒豌豆的基因型及其比例为YYrr：Yyrr=1：2．\n（2）同一双亲后代呈现多样性，说明减数分裂产生了种类多样的配子，同时受精时，雌雄配子的结合是随机的．\n（3）由分析可知，基因突变的特点有普遍性、随机性、不定向性、稀有性、多害少利性．\n（4）根据现代生物进化理论的知识可知，生物进化的实质是种群基因频率的改变．\n故答案为：\n（1）YYrr：Yyrr=1：2\n（2）配子的多样性和受精的随机性\n（3）普遍性、随机性、不定向性、稀有性、多害少利性\n（4）自然选择使种群基因频率定向改变\n点评 本题的知识点简单，主要是教材的识记内容，考生需重点加强记忆","explanation":"分析：基因突变\n（1）特点：\na、普遍性； b、随机性（基因突变可以发生在生物个体发育的任何时期期；基因突变可以发生在细胞内的不同的DNA分子上或同一DNA分子的不同部位上）；c、低频性 d、多数有害性 e、不定向性\n（2）意义：它是新基因产生的途径；是生物变异的根本来源；是生物进化的原始材料．\n（3）结果：产生了该基因的等位基因，即新基因．","kp":"遗传规律","difficulty":"压轴","id":"real-biology-787"},{"subject":"biology","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"利用基因工程可以使哺乳动物变成“批量生产药物的工厂”，这种转基因动物可用来生产药用蛋白如生长激素、血清白蛋白等．回答下列问题：\n（1）基因工程运用的原理是基因重组．\n（2）科学家利用限制酶和DNA连接酶（基因工程常用的工具酶）将生长激素基因与牛的乳腺蛋白基因的启动子等调控组件重组在一起，通过显微注射法导入牛的受精卵中，上述所得到的受精卵需经体外培养至桑椹胚或囊胚阶段方可移植到母牛子宫内．培养动物胚胎的培养液中除一些无机盐和有机盐类外，还需添加维生素、激素、氨基酸、核苷酸等营养成分，以及血清等物质．\n（4）将胚胎移入母牛子宫内的技术是胚胎移植，该技术的意义是可充分发挥雌性优良个体的繁殖潜力．\n（5）若要获得多只牛，可将胚胎进行分割，囊胚期的胚胎分割时需注意对内细胞团进行均等切割．","answer":"解：（1）基因工程的原理是基因重组．\n（2）构建基因表达载体时，首先要用限制酶切割含有目的基因的外源DNA和运载体，其次用DNA连接酶将目的基因与运载体连接形成重组DNA；将目的基因导入受体细胞常用显微注射法；上述所得到的受精卵需经体外培养至桑椹胚或囊胚阶段方可移植到母牛子宫内．培养动物胚胎的培养液中除一些无机盐和有机盐类外，还需添加维生素、激素、氨基酸、核苷酸等营养成分，以及血清等物质．\n（4）将胚胎移入母牛子宫内的技术是胚胎移植，该技术的意义是可充分发挥雌性优良个体的繁殖潜力．\n（5）来自同一个胚胎的后代具有相同的遗传物质，因此若要获得多只牛，可将胚胎进行分割，囊胚期的胚胎分割时需注意对内细胞团进行均等切割．\n故答案为：\n（1）基因重组\n（2）限制酶和DNA连接酶 显微注射\n（3）桑椹胚或囊胚 血清\n（4）胚胎移植 可充分发挥雌性优良个体的繁殖潜力\n（5）对内细胞团进行均等切割\n点评 本题考查基因工程和胚胎工程的相关知识，要求考生识记基因工程的原理、操作工具及操作步骤，掌握各操作步骤中需要注意的细节；识记胚胎移植的基本程序、意义等，能结合所学的知识准确答题","explanation":"分析：基因工程技术的基本步骤：\n（1）目的基因的获取：方法有从基因文库中获取、利用PCR技术扩增和人工合成．\n（2）基因表达载体的构建：是基因工程的核心步骤，基因表达载体包括目的基因、启动子、终止子和标记基因等．\n（3）将目的基因导入受体细胞：根据受体细胞不同，导入的方法也不一样．将目的基因导入植物细胞的方法有农杆菌转化法、基因枪法和花粉管通道法；将目的基因导入动物细胞最有效的方法是显微注射法；将目的基因导入微生物细胞的方法是感受态细胞法．\n（4）目的基因的检测与鉴定：分子水平上的检测：①检测转基因生物染色体的DNA是否插入目的基因--DNA分子杂交技术；②检测目的基因是否转录出了mRNA--分子杂交技术；③检测目的基因是否翻译成蛋白质--抗原-抗体杂交技术．个体水平上的鉴定：抗虫鉴定、抗病鉴定、活性鉴定等．","kp":"变异与育种","difficulty":"压轴","id":"real-biology-744"},{"subject":"biology","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"某地大力发展稻鸭共作，桑基鱼塘，秸杆种菇等生态农业，取得了较好的经济和生态效益．请根据生态学的知识，分析回答下列问题：\n（1）从生态系统的组成成分看，蘑菇属于分解者．自然条件下，池塘中鲫鱼种群数量呈S曲线增长，判断的理由是资源和空间有限．\n（2）生态农业和传统农业相比，能实现对能量的多级利用，从而大大提高能量的利用率（利用率、传递效率）．\n（3）能量流动具有单向流动和逐级递减的特点．从能量流动的角度分析，农民除草、治虫的目的是调整能量流动方向，使能量更多的流向对人类有益的部分．\n（4）从物质循环的角度分析，稻田生态系统中要不断施加氮肥，主要原因是稻田中的氮元素随农产品输出不断减少，需及时补充．","answer":"（1）分解者 S 资源和空间有限\n（2）多级利用 利用率\n（3）单向流动 逐级递减 调整能量流动方向，使能量更多的流向对人类有益的部分\n（4）稻田中的氮元素随农产品输出不断减少，需及时补充","explanation":"生态农业是一个农业生态经济复合系统，将农业生态系统同农业经济系统综合统一起来，以取得最大的生态经济整体效益．它也是农、林、牧、副、渔各业综合起来的大农业，又是农业生产、加工、销售综合起来，适应市场经济发展的现代农业．生态工程的基本原理有物质循环再生原理、物种多样性原理、协调与平衡原理、整体性原理和系统学和工程学原理．建立该人工生态系统的目的是实现对能量的多级利用，提高能量的利用率，减少环境污染\n解答 解：（1）该生态农业中的蘑菇属于生态系统中的分解者．自然条件下，由于资源和空间有限等环境阻力的存在，池塘中鲫鱼种群数量呈S型增长．\n（2）生态农业和传统农业相比，能实现对能量的多级利用，提高了能量的利用率，但是不能提高能量的传递效率．\n（3）生态系统的能量流动特点是单向流动，逐级递减．从能量流动的角度分析，农民除草、治虫的目的是调整生态系统的能量流动方向，使能量更多的流向对人类有益的部分．\n（4）稻田生态系统中要不断施加氮肥，主要原因是稻田中的氮元素随农产品输出不断减少，需及时补充．\n点评 本题主要考查生态农业的相关知识，意在强化学生对生态系统的物质循环和能量流动的相关知识的理解与应用，题目难度中等．","kp":"种群群落与生态系统","difficulty":"压轴","id":"real-biology-1775"},{"subject":"biology","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"fill","stem":"发生渗透作用吸水或失水的植物细胞，必须具备的两个条件是：一是具有_________________；二是植物细胞的_______________的浓度与____________的浓度存在着_______________________。","answer":"选择透过性膜 细胞液 外界溶液 浓度差","explanation":"参考解析：按题干条件逐步推导可得上述答案。","kp":"细胞代谢","difficulty":"基础","id":"real-biology-1619"},{"subject":"biology","source":"月考","origin":"2014届浙江省东阳市高二第一次月考生物试卷（解析版）","region":"浙江","type":"single","stem":"下列有关RNA的叙述错误的是","answer":1,"explanation":"试题分析：\nA.不同的细胞可以合成相同的mRNA，因为一些细胞代谢所需的酶相同，比如ATP合成酶、DNA聚合酶等，相同的蛋白质，应由相同的mRNA翻译出来的；正确。\nB.真核细胞内mRNA都是在细胞核中转录形成的；错误。\nC. RNA聚合酶在转录时与DNA模板链上的RNA聚合酶结合位点相结合，从而催化转录过程；正确。\nD.细胞内运输氨基酸的转运RNA，催化某些化学反应的酶绝大多数是蛋白质，少数是RNA；正确。","options":["在不同的细胞中可以合成出相同的mRNA","真核细胞内mRNA都是在细胞质中合成的","RNA聚合酶可以与DNA结合并催化转录过程","可在细胞内运输某种物质或催化某些化学反应"],"kp":"细胞的分子组成与结构","difficulty":"中档","id":"real-biology-226"},{"subject":"biology","source":"名校","origin":"2027辽宁点石高三12月联考","region":"辽宁","type":"single","stem":"碘是合成甲状腺激素(TH)的重要原料,甲状腺合成的 TH 会暂时储存在甲状腺滤泡腔,受到刺激时会释放出 TH 并进人血液循环。下列叙述错误的是","options":["TH 随血液循环定向运输并几乎作用于全身细胞","通过测定血液中 TH 含量可检测相关疾病","切除甲状腺的病人血液中促甲状腺激素含量可能偏高","实验动物注射含131I 的碘剂后,甲状腺内放射性强度先增加后减弱"],"answer":0,"explanation":"甲状腺激素(TH)通过血液循环运输到全身,A 错误;血液中 TH 含量相对稳定,其异常升高或降低可反映甲状腺功能状态,因此测定血液中 TH 含量是诊断甲亢、甲减等甲状腺相关疾病的重要手段,B 正确;切除甲状腺后,机体不能产生 TH,对下丘脑和垂体的(负)反馈抑制作用减弱,垂体分泌的促甲状腺激素(TSH)随之增多,C 正确;甲状腺滤泡上皮细胞能主动摄取并富集碘,其摄碘能力远强于其他组织。注射131I 标记的碘剂后,甲状腺大量摄取131I 用于合成 TH,腺体内放射性强度先升高;随后含131I 的 TH 逐渐释放进人血液循环,甲状腺内放射性强度随之减弱,D 正确。","kp":"稳态与神经体液免疫调节","difficulty":"中档","id":"prem-biology-236"},{"subject":"geography","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"【选修6 环境保护】\n至2006年，已经发现世界海洋中共有200个“死亡地带”，及海洋中由于污染而威胁鱼类和其他海洋生物生生存的区域．联合国于2006年10月19日发表的一份报告说，目前“死亡地带”的数量比2004年增加了34%．联合国一位官员说：“这些地带正在对渔业资源以及靠捕鱼为生的渔民构成重大威胁．”完成下列要求．\n（1）国际公海“死亡地带”的主要污染源有哪些？\n（2）简述国际公海“死亡地带”的分布规律及防治措施．","answer":"解：（1）根据所学知识可知海洋污染源主要有石油运输污染轮船排放的污水和陆地工业废弃物．\n（2）国际公海死亡地带主要分布于轮船航行的沿线和渔场集中的地区对于防治措施则以国际海域法律法规的约束为主加强国际合作禁止向国际公海倾倒工业废弃物．\n故答案为：（l）油轮石油泄漏：远洋运输、捕捞等排出的生活污水；某些公司倾倒的工业废弃物．\n（2）公布规律：主要分布在远洋航线沿线和渔业资源丰富海域（渔场），防治措施：进行国际合作．制订国际公海海域相关法规，加强国际公海海域的环境管理：防止抽轮泄漏．控制向国际公海海域排放各类废弃物\n点评 本题以海洋污染为背景考查海洋污染源及分布规律和防治措施，属于基础知识的考查，难度较小","explanation":"分析：本题主要考查海洋污染源及分布，以及海洋污染的防治措施，需要结合教材基础知识即可解答．","kp":"农业区位与农业地域","difficulty":"压轴","id":"real-geography-441"},{"subject":"geography","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"solve","stem":"阅读材料，回答下列问题。\n目前，我国旅游业正在实施“旅游+农业现代化”发展战略，其中发展观光农业是推进乡村振兴，建设 美丽乡村，促进农民致富的重要途径之一。罗平县位于滇、桂、黔三省(区)结合部，地处东经103°57′～104°43′、北纬 24°31′～25°25′之间。每年油菜花开时节，盛开在喀斯特地区的 60 万亩连片油菜花海气势磅礴、蔚为壮观，吸引了来自海内外的大量游客。罗平县通过发展观光农业等旅游业，带动了全县 经济的发展，走出了一条属于自己的脱贫致富之路。\n指出到罗平观赏油菜花的最佳时节，并说明该时节吸引大量游客赏花的自然原因。","answer":"2-3月，（冬末春初）；纬度较低，暖春（气温回升）较早；降水较少，多晴朗天气，能见度高，花海尽收眼底；地处云贵高原，光照好（太阳辐射强），花色艳丽；喀斯特地形，山地、丘陵、平坝交错分布，花海层次分明","explanation":"本题以油菜花为材料，考查旅游资源的开发。\n2-3月，为冬末春初时节，滇、桂、黔三省(区)结合部地处北纬 24°31′～25°25′之间纬度较低，气温回升较早，暖春较早；雨季没有到来，降水较少，多晴朗天气，能见度高，花海尽收眼底；滇、桂、黔三省(区)结合部地处云贵高原，太阳辐射强，光照好，花色艳丽；喀斯特地形，山地、丘陵、平坝交错分布，地形起伏大，花海层次分明，增加了观赏性，是到罗平观赏油菜花的最佳时节。","kp":"地貌与地质作用","difficulty":"中档","id":"real-geography-608"},{"subject":"geography","source":"模拟","origin":"黄冈题库2005练考新课堂 高一 地理","region":"全国","type":"solve","stem":"读下列资料，分析归纳，回答下列问题：\n我国农业发展主要依靠大量使用化肥、农药来支撑。某些地区单位面积可耕地上的氮肥使用量甚至高达500千克／公顷。而有机肥的施用量却明显不足。另一方面，我国每年使用的近千种农药，高毒、剧毒品种居多，每年由于农药污染造成急性中毒的人约10万，死亡数千人。农药滥用反而导致害虫大面积发生。\n（1）农民大量施用高毒、剧毒农药是我国近海海练水污染的重要原因，其道理何在？请简述其中的地理原理和过程。\n__________________________________________________________\n（2）为什么有机肥施用量不足会导致土壤结构的改变，使土壤板结变硬。试从土壤的肥力与有机质的作用两方面结合考虑说明。\n___________________________________________________________\n（3）农药施用导致人或牲畜中毒的渠道有哪些？\n___________________________________________________________","answer":"（1）农药和化肥首先导致土壤污染然后随土壤溶液渗漏至地下水中，也有一部分随降水形成的地表径流进入河道、湖泊等，径流中的污染物汇入海洋，首先导致近海海域水体污染，直接威胁沿海养殖业和渔业资源的安全。\n（2）土壤缺少有机肥，会使土壤缺氮、磷等营养物质，氮肥能使土壤形成团粒结构，团粒结构既保水又通气，增强土壤肥力。在土壤成分中有机质虽然含量不高，但其作用不可替代。\n（3）农药污染水源，污染农产品而使人或牲畜中毒。\n提示：\n点拨：土壤肥力是一个综合概念","explanation":"原卷提供参考答案，请先独立作答，再对照参考答案与推导过程核对。","kp":"水循环与洋流","difficulty":"中档","id":"real-geography-397"},{"subject":"geography","source":"模拟","origin":"1+1轻巧夺冠同步讲解高一 地理（下）","region":"全国","type":"fill","stem":"“硅谷”是以________为主导，是美国以至世界的________中心，20世纪70年代末，由于“硅谷”的土地被占用殆尽，许多企业把新工厂建在内地的________等州，以及________、________等地，以充分利用这些地区________、________、住房都很便宜的优势条件。","answer":"微电子\n,电子工业,得克萨斯,东南亚,墨西哥,劳动力,土地","explanation":"参考解析：按题干条件逐步推导可得上述答案。","kp":"工业区位与产业转移","difficulty":"基础","id":"real-geography-129"},{"subject":"geography","source":"模拟","origin":"公开高考题库精选","region":"全国","type":"single","stem":"产生该地区面临严重粮食危机的自然原因是（ ）","answer":0,"explanation":"影响农业的主要区位因素 气候：热量、光照、降水影响极大； 地形：影响农业的类型（平原与山区不同）、影响农作物的分布（农作物随海拔有所不同）；．土壤：作物生长的物质基础，不同土壤适宜生长不同作物，东南丘陵的红壤适宜种茶树等．市场：市场的需求量最终决定了农业生产的类型和规模； 交能运输：园艺业、乳畜业产品容易变质，要求有方便的交通运输条件；政策：国家政策和政府干预手段影响．\n解答 解：关键词是“自然”原因，该区属于热带草原气候，有明显干湿两季，干季容易发生旱灾，所以A正确．\n故选：A．\n点评 该题考查了影响农业区位的因素，学生需要认真阅读所给的资料，从中提取解题信息，可用排除法作答．","options":["严重的旱灾","地区冲突不断","粮食和燃油价格攀升","人道主义援救资金不到位"],"kp":"农业区位与农业地域","difficulty":"中档","id":"real-geography-1485"},{"subject":"geography","source":"名校","origin":"2027云南昆明市一中高三上学期复习诊断新卷（四","region":"云南","type":"single","stem":"贵州省锦屏县位于黔东南山区,曾长期依赖林木产业。2017年,该县积极发展商品鹅养殖保障羽毛球核心原料鹅毛的供应,并引进全球羽毛球头部企业发展羽毛球运动装备制造产业,集聚了10余家配套企业,形成完整制造业集群。近年来,已构建了“上游鹅孵化与养殖、中游鹅毛加工和羽毛球运动装备制造、下游体育旅游”融合发展模式。据此完成1~3题。\n锦屏县发展羽毛球制造产业初期的主要区位优势是","options":["政策支持,产业链完整","原料丰富,劳动力充足","交通便利,物流成本低","科技发达,研发能力强"],"answer":1,"explanation":"锦屏县初期发展羽毛球制造产业,主要依托当地积极发展商品鹅养殖,保障鹅毛供应,说明原料丰富;黔东南山区经济相对欠发达,劳动力充足且成本较低。初期产业链并不完整,山区交通不便、科技研发能力较弱。故选 B。","kp":"交通运输与服务业","difficulty":"中档","id":"prem-geography-92"}],"hot":[{"subject":"chinese","name":"信息类文本：论证与信息整合","heat":5,"forms":"选择题 + 简答题","trend":"更强调多材料对读、论证思路与迁移运用","action":"先标段落功能，再用“观点—证据—结论”梳理；选项逐字比对原文。","why":"该考点属于学科主干内容与能力考查的交汇点，常以“选择题 + 简答题”的形式出现，既能检验概念理解，又能区分迁移应用能力，因此连续多年保持较高考查频率。","trap":"最常见的失分是只背结论、不看清限定条件，或答题缺少步骤与关键词。复习时要落实“先标段落功能，再用“观点—证据—结论”梳理；选项逐字比对原文。”，做完题逐项核对采分点，避免“会而不对、对而不全”。","detail":"【命题形式】选择题 + 简答题。【考向变化】更强调多材料对读、论证思路与迁移运用。【备考对策】先标段落功能，再用“观点—证据—结论”梳理；选项逐字比对原文。。建议按“概念—公式/规律适用条件—典型题—易错点—限时训练”的顺序推进：先用自己的话复述核心概念，再选 3—5 道近三年真题和名校月考题集中训练，最后把失分原因归入“概念不清、条件漏读、过程不全、计算失误”四类并逐项清零。"},{"subject":"math","name":"函数与导数综合","heat":5,"forms":"选择/填空 + 解答压轴","trend":"导数题加入新定义、数列或不等式证明，强调转化","action":"定义域→求导→单调性→极值；恒成立先分离参数或构造函数。","why":"该考点属于学科主干内容与能力考查的交汇点，常以“选择/填空 + 解答压轴”的形式出现，既能检验概念理解，又能区分迁移应用能力，因此连续多年保持较高考查频率。","trap":"最常见的失分是只背结论、不看清限定条件，或答题缺少步骤与关键词。复习时要落实“定义域→求导→单调性→极值；恒成立先分离参数或构造函数。”，做完题逐项核对采分点，避免“会而不对、对而不全”。","detail":"【命题形式】选择/填空 + 解答压轴。【考向变化】导数题加入新定义、数列或不等式证明，强调转化。【备考对策】定义域→求导→单调性→极值；恒成立先分离参数或构造函数。。建议按“概念—公式/规律适用条件—典型题—易错点—限时训练”的顺序推进：先用自己的话复述核心概念，再选 3—5 道近三年真题和名校月考题集中训练，最后把失分原因归入“概念不清、条件漏读、过程不全、计算失误”四类并逐项清零。"},{"subject":"english","name":"阅读理解：细节与推理","heat":5,"forms":"15 道四选一","trend":"语篇类型多样，干扰项重同义偷换与过度推断","action":"题干定位→同义替换→排除绝对化；每段用一句话概括段意。","why":"该考点属于学科主干内容与能力考查的交汇点，常以“15 道四选一”的形式出现，既能检验概念理解，又能区分迁移应用能力，因此连续多年保持较高考查频率。","trap":"最常见的失分是只背结论、不看清限定条件，或答题缺少步骤与关键词。复习时要落实“题干定位→同义替换→排除绝对化；每段用一句话概括段意。”，做完题逐项核对采分点，避免“会而不对、对而不全”。","detail":"【命题形式】15 道四选一。【考向变化】语篇类型多样，干扰项重同义偷换与过度推断。【备考对策】题干定位→同义替换→排除绝对化；每段用一句话概括段意。。建议按“概念—公式/规律适用条件—典型题—易错点—限时训练”的顺序推进：先用自己的话复述核心概念，再选 3—5 道近三年真题和名校月考题集中训练，最后把失分原因归入“概念不清、条件漏读、过程不全、计算失误”四类并逐项清零。"},{"subject":"physics","name":"牛顿定律与多过程动力学","heat":5,"forms":"单选 + 计算题","trend":"常以板块、传送带、连接体为情境，结合能量动量","action":"画受力图与过程图；分阶段列牛二/运动学，临界状态单独讨论。","why":"该考点属于学科主干内容与能力考查的交汇点，常以“单选 + 计算题”的形式出现，既能检验概念理解，又能区分迁移应用能力，因此连续多年保持较高考查频率。","trap":"最常见的失分是只背结论、不看清限定条件，或答题缺少步骤与关键词。复习时要落实“画受力图与过程图；分阶段列牛二/运动学，临界状态单独讨论。”，做完题逐项核对采分点，避免“会而不对、对而不全”。","detail":"【命题形式】单选 + 计算题。【考向变化】常以板块、传送带、连接体为情境，结合能量动量。【备考对策】画受力图与过程图；分阶段列牛二/运动学，临界状态单独讨论。。建议按“概念—公式/规律适用条件—典型题—易错点—限时训练”的顺序推进：先用自己的话复述核心概念，再选 3—5 道近三年真题和名校月考题集中训练，最后把失分原因归入“概念不清、条件漏读、过程不全、计算失误”四类并逐项清零。"}]};


/* ---- app-data.js ---- */
/* ================= 按需数据加载：拆分为外部 JSON 后按路由懒加载 ================= */
const ROUTE_DATA = {
  home: [],
  bank: ['bank'],
  knowledge: ['knowledge'],
  maps: ['maps'],
  hot: ['hot'],
  cards: ['cards'],
  curve: ['cards'],
  quiz: ['quiz'],
  lab: [],
  solver: [],
  focus: [],
  mistakes: ['mistakes'],
  tools: ['tools']
};
const DATA_CACHE = {};
const DATA_PROMISES = {};
const DATA_READY = new Set();
const DATA_LABELS = {bank:'题库', quiz:'知识问答', cards:'复习卡片', knowledge:'知识点', maps:'思维导图', hot:'高频考点', tools:'学习锦囊', mistakes:'错题本', search:'全站检索'};

function dataMeta(){ return (typeof SITE_META !== 'undefined' && SITE_META) ? SITE_META : null; }
function dataPaths(){ const m=dataMeta(); return (m && m.paths) ? m.paths : null; }
function dataReady(key){
  const m=dataMeta();
  if(!m) return true;
  if(key==='search') return DATA_READY.has('search');
  if(key==='mistakes') return DATA_READY.has('mistakes');
  if(key==='maps') return DATA_READY.has('maps') && DATA_READY.has('knowledge');
  return DATA_READY.has(key);
}
function dataCount(kind){
  if(kind==='bank'){
    const m0=dataMeta();
    if(m0 && m0.counts && m0.counts.bank) return Number(m0.counts.bank)||0;
    if(BANK.length) return BANK.length;
  }
  if(kind==='quiz' && QUIZ.length) return QUIZ.length;
  if(kind==='cards' && CARDS.length) return CARDS.length;
  if(kind==='knowledge' && KNOWLEDGE.length) return KNOWLEDGE.length;
  if(kind==='hot' && HOT.length) return HOT.length;
  if(kind==='formulas' && FORMULAS.length) return FORMULAS.length;
  if(kind==='methods' && METHODS.length) return METHODS.length;
  const c=dataMeta() && dataMeta().counts;
  if(!c) return 0;
  if(kind==='formulas') return c.formulas || 0;
  return Number(c[kind]) || 0;
}
function dataSubjectCount(kind, sid){
  const m=dataMeta();
  const map=m && m[kind+'BySubject'];
  if(map && map[sid]!=null) return Number(map[sid])||0;
  const arr=kind==='bank'?BANK:kind==='quiz'?QUIZ:kind==='knowledge'?KNOWLEDGE:kind==='cards'?CARDS:[];
  if(arr.length) return arr.filter(x=>x.subject===sid).length;
  return 0;
}
const BANK_LOADED_SUBJECTS = new Set();
const QUIZ_LOADED_SUBJECTS = new Set();
function bankAllReady(){ return DATA_READY.has('bank'); }
function bankSubjectReady(sid){
  if(bankAllReady()) return true;
  if(BANK_LOADED_SUBJECTS.has(sid)) return true;
  return BANK.some(q=>q.subject===sid);
}
function ensureBankSubject(sid){
  if(typeof SITE_META==='undefined') return Promise.resolve();
  if(!sid || sid==='all') return loadDataKey('bank');
  if(bankSubjectReady(sid)) return Promise.resolve();
  const paths=dataPaths();
  if(!paths || !paths.bank || !paths.bank[sid]) return Promise.resolve();
  const pk='bank:'+sid;
  if(DATA_PROMISES[pk]) return DATA_PROMISES[pk];
  const p=fetchDataJson(paths.bank[sid]).then(part=>{
    if(!BANK_LOADED_SUBJECTS.has(sid)){
      const have=new Set(BANK.map(q=>q.id));
      (part||[]).forEach(q=>{ if(!have.has(q.id)){ have.add(q.id); BANK.push(q); } });
      BANK_LOADED_SUBJECTS.add(sid);
    }
    if(SUBJECTS.every(s=>BANK_LOADED_SUBJECTS.has(s.id))) DATA_READY.add('bank');
  });
  DATA_PROMISES[pk]=p.catch(err=>{ delete DATA_PROMISES[pk]; throw err; });
  return DATA_PROMISES[pk];
}
function ensureBankForUI(){
  if(typeof bankUI==='undefined') return loadDataKey('bank');
  if(bankUI.subject==='all') return loadDataKey('bank');
  return ensureBankSubject(bankUI.subject);
}
const SUBJ_TOKEN={cn:'chinese',ma:'math',en:'english',ph:'physics',ch:'chemistry',bi:'biology',ge:'geography'};
function bankSubjectFromId(id){
  const s=String(id||'');
  if(/^new-eng-/.test(s)) return 'english';
  let m=s.match(/^(?:real|prem|new|weekly(?:-\d{8})?)[-](chinese|math|english|physics|chemistry|biology|geography|cn|ma|en|ph|ch|bi|ge)[-_]/);
  if(m) return SUBJ_TOKEN[m[1]]||m[1];
  if(/^weekly-\d{8}-(chinese|math|english|physics|chemistry|biology|geography)-/.test(s)){
    return /^weekly-\d{8}-([a-z]+)-/.exec(s)[1];
  }
  if(/^(?:cn-|gb-chinese-|sub-chinese-|xb-chinese-|e3-chinese-|chinese-)/.test(s)) return 'chinese';
  return '';
}
function quizSubjectFromId(id){
  const s=String(id||'');
  let m=s.match(/^gq-(chinese|math|english|physics|chemistry|biology|geography)[-_]/);
  if(m) return m[1];
  m=s.match(/^(?:qgk|qx|q)[-_](cn|ma|en|ph|ch|bi|ge)[-_]/);
  if(m) return SUBJ_TOKEN[m[1]]||'';
  return '';
}
function knowledgeSubjectFromId(id){
  const m=String(id||'').match(/^k-(cn|ma|en|ph|ch|bi|ge)-/);
  const map={cn:'chinese',ma:'math',en:'english',ph:'physics',ch:'chemistry',bi:'biology',ge:'geography'};
  return m ? (map[m[1]]||'') : '';
}
function bankStateCountBySubject(sid){
  let n=0;
  const st=S && S.qstate ? S.qstate : {};
  for(const id of Object.keys(st)){ if(bankSubjectFromId(id)===sid) n++; }
  return n;
}
function readStateCountBySubject(sid){
  let n=0;
  const rd=S && S.read ? S.read : {};
  for(const id of Object.keys(rd)){ if(knowledgeSubjectFromId(id)===sid) n++; }
  return n;
}
function fetchDataJson(rel, attempt){
  attempt = attempt || 1;
  const url='data/'+rel;
  const ctrl = (typeof AbortController!=='undefined') ? new AbortController() : null;
  const timer = ctrl ? setTimeout(()=>{ try{ ctrl.abort(); }catch(e){} }, 18000) : null;
  return fetch(url,{cache:'force-cache', signal: ctrl ? ctrl.signal : undefined}).then(res=>{
    if(timer) clearTimeout(timer);
    if(!res.ok) throw new Error('HTTP '+res.status+' · '+url);
    return res.json();
  }).catch(err=>{
    if(timer) clearTimeout(timer);
    if(attempt < 3){
      const wait = attempt === 1 ? 600 : 1500;
      return new Promise(r=>setTimeout(r, wait)).then(()=>fetchDataJson(rel, attempt + 1));
    }
    throw err;
  });
}

function loadDataKey(key){
  if(dataReady(key)) return Promise.resolve();
  if(DATA_PROMISES[key]) return DATA_PROMISES[key];
  const paths=dataPaths();
  if(!paths) return Promise.resolve();
  let p;
  if(key==='bank'){
    p=Promise.all(SUBJECTS.map(s=>fetchDataJson(paths.bank[s.id]))).then(parts=>{
      const seen=new Set();
      const merged=[];
      parts.reduce((all,a)=>all.concat(a),[]).forEach(q=>{ if(!seen.has(q.id)){ seen.add(q.id); merged.push(q); } });
      BANK=merged;
      SUBJECTS.forEach(s=>BANK_LOADED_SUBJECTS.add(s.id));
      DATA_READY.add('bank');
    });
  } else if(key==='quiz'){
    p=Promise.all(SUBJECTS.map(s=>fetchDataJson(paths.quiz[s.id]))).then(parts=>{
      QUIZ=parts.reduce((all,a)=>all.concat(a),[]);
      SUBJECTS.forEach(s=>QUIZ_LOADED_SUBJECTS.add(s.id));
      DATA_READY.add('quiz');
    });
  } else if(key==='cards'){
    p=fetchDataJson(paths.cards).then(list=>{ CARDS=list; DATA_READY.add('cards'); });
  } else if(key==='knowledge'){
    p=fetchDataJson(paths.knowledge).then(list=>{ KNOWLEDGE=list; DATA_READY.add('knowledge'); });
  } else if(key==='hot'){
    p=fetchDataJson(paths.hot).then(list=>{ HOT=list; DATA_READY.add('hot'); });
  } else if(key==='tools'){
    p=fetchDataJson(paths.tools).then(obj=>{
      FORMULAS=obj.formulas||[]; METHODS=obj.methods||[]; POLICY=obj.policy||{blocks:[]};
      DATA_READY.add('tools');
    });
  } else if(key==='maps'){
    p=loadDataKey('knowledge').then(()=>fetchDataJson(paths.maps)).then(obj=>{
      MAPS=obj.maps||{}; MAP_LEAF_DETAIL=obj.detail||{};
      DATA_READY.add('maps');
    });
  } else if(key==='mistakes'){
    p=ensureMistakesData();
  } else if(key==='search'){
    const srcs=['bank','knowledge','cards','hot','tools'];
    p=Promise.allSettled(srcs.map(k=>loadDataKey(k))).then(results=>{
      SEARCH_MISSING = srcs.filter((k,i)=>results[i].status==='rejected' && !dataReady(k));
      DATA_READY.add('search');
    });
  } else {
    p=Promise.resolve();
  }
  DATA_PROMISES[key]=p.catch(err=>{
    delete DATA_PROMISES[key];
    throw err;
  });
  return DATA_PROMISES[key];
}
/* 错题本只补拉「确实有错题记录」的学科分片，不再等整库 18MB 题库全部就绪 */
function ensureMistakesData(){
  const needBank=new Set();
  const needQuiz=new Set();
  const st=(typeof S!=='undefined' && S && S.qstate) ? S.qstate : {};
  for(const id of Object.keys(st)){
    const s=st[id];
    if(s && ['wrong','review','viewed'].includes(s.status)){
      const sid=bankSubjectFromId(id); if(sid) needBank.add(sid); else needBank.add('*');
    }
  }
  const meta=(typeof S!=='undefined' && S && S.mistakeMeta) ? S.mistakeMeta : {};
  for(const id of Object.keys(meta)){
    const sid=bankSubjectFromId(id);
    if(sid) needBank.add(sid);
  }
  const quizIds=(typeof S!=='undefined' && S && Array.isArray(S.quizWrongs)) ? S.quizWrongs.map(w=>typeof w==='string'?w:w.qid) : [];
  const knownQuizIds=new Set();
  quizIds.forEach(qid=>{
    const sid=quizSubjectFromId(qid);
    if(sid){ needQuiz.add(sid); knownQuizIds.add(qid); }
  });
  const jobs=[];
  if(needBank.has('*')){
    /* 有无法识别学科的历史错题 id：回退到按当前已加载题库补全（不强制整库） */
  } else {
    needBank.forEach(sid=>jobs.push(loadDataKey_ensureBankSubject(sid)));
  }
  needQuiz.forEach(sid=>jobs.push(ensureQuizSubject(sid)));
  return Promise.allSettled(jobs).then(()=>{ DATA_READY.add('mistakes'); });
}
function loadDataKey_ensureBankSubject(sid){
  if(bankSubjectReady(sid)) return Promise.resolve();
  return ensureBankSubject(sid).catch(()=>{});
}
function ensureQuizSubject(sid){
  if(typeof SITE_META==='undefined') return Promise.resolve();
  if(!sid || sid==='all') return loadDataKey('quiz');
  if(!QUIZ_LOADED_SUBJECTS.has(sid)){
    const paths=dataPaths();
    if(!paths || !paths.quiz || !paths.quiz[sid]) return Promise.resolve();
    const pk='quiz:'+sid;
    if(!DATA_PROMISES[pk]){
      DATA_PROMISES[pk]=fetchDataJson(paths.quiz[sid]).then(part=>{
        if(!QUIZ_LOADED_SUBJECTS.has(sid)){
          const have=new Set(QUIZ.map(q=>q.id));
          (part||[]).forEach(q=>{ if(!have.has(q.id)){ have.add(q.id); QUIZ.push(q); } });
          QUIZ_LOADED_SUBJECTS.add(sid);
        }
        if(SUBJECTS.every(s=>QUIZ_LOADED_SUBJECTS.has(s.id))) DATA_READY.add('quiz');
      }).catch(err=>{ delete DATA_PROMISES[pk]; throw err; });
    }
    return DATA_PROMISES[pk];
  }
  return Promise.resolve();
}
function ensureData(keys){
  if(typeof SITE_META === 'undefined') return Promise.resolve();
  const list=Array.isArray(keys)?keys:[keys];
  return Promise.all(list.map(loadDataKey)).then(()=>{});
}
function routeLoadingHTML(route){
  const label=DATA_LABELS[route]||'页面内容';
  return `<div class="data-loading card" role="status" aria-live="polite">
    <span class="ai-spinner" aria-hidden="true"></span>
    <div><b>正在加载${label}…</b><span>首次进入加载该模块数据，之后由浏览器缓存，不再重复下载。</span></div>
  </div>`;
}
function routeErrorHTML(route){
  const label=DATA_LABELS[route]||'页面内容';
  return `<div class="data-loading card" role="alert">
    <span class="data-error-mark" aria-hidden="true">!</span>
    <div><b>${label}加载失败</b><span>可能是网络波动，请检查网络后重试。</span><button type="button" class="btn btn-primary btn-sm" data-action="reload-view" style="margin-top:10px">重新加载</button></div>
  </div>`;
}
function searchLoadingHTML(){
  return `<div class="search-hint"><span>正在载入全站检索数据，首次搜索需要几秒钟，之后会由浏览器缓存。</span></div>`;
}

/* ================= 学习进度快照：离开后再次进入可继续上次位置 ================= */
function cloneUIValue(v){
  try{ return JSON.parse(JSON.stringify(v)); }catch(e){ return null; }
}
function snapshotUI(){
  const ui={};
  if(typeof bankUI!=='undefined'){
    ui.bank={
      subject:bankUI.subject, source:bankUI.source, region:bankUI.region, type:bankUI.type,
      difficulty:bankUI.difficulty, status:bankUI.status, query:bankUI.query || '',
      focusId:bankUI.focusId || null, limit:bankUI.limit,
      drafts:cloneUIValue(bankUI.drafts) || {}
    };
  }
  if(typeof knowledgeUI!=='undefined'){
    ui.knowledge={
      subject:knowledgeUI.subject, query:knowledgeUI.query || '',
      openId:knowledgeUI.openId === undefined ? null : knowledgeUI.openId
    };
  }
  if(typeof mapUI!=='undefined'){
    ui.maps={subject:mapUI.subject, collapsed:cloneUIValue(mapUI.collapsed) || {}, selected:cloneUIValue(mapUI.selected) || null};
  }
  if(typeof hotUI!=='undefined'){
    ui.hot={subject:hotUI.subject, active:hotUI.active || 0};
  }
  if(typeof cardsUI!=='undefined'){
    ui.cards={
      subject:cardsUI.subject, status:cardsUI.status, index:cardsUI.index || 0,
      flipped:!!cardsUI.flipped,
      shuffledIds:Array.isArray(cardsUI.shuffledIds) ? cardsUI.shuffledIds.slice() : null
    };
  }
  if(typeof quizUI!=='undefined'){
    const elapsed=quizUI.phase==='playing'
      ? Math.max(Number(quizUI.elapsed)||0, Math.floor((Date.now()-(quizUI.startTime||Date.now()))/1000))
      : (Number(quizUI.elapsed)||0);
    ui.quiz={
      phase:quizUI.phase, subject:quizUI.subject, count:quizUI.count,
      questions:Array.isArray(quizUI.questions)?quizUI.questions.slice():[],
      idx:quizUI.idx||0, selected:quizUI.selected==null?null:quizUI.selected,
      answers:Array.isArray(quizUI.answers)?cloneUIValue(quizUI.answers):[],
      elapsed:Math.max(0, elapsed), startTime:quizUI.startTime||0
    };
  }
  if(typeof toolsUI!=='undefined'){
    ui.tools={
      tab:toolsUI.tab, subject:toolsUI.subject, query:toolsUI.query || '',
      openId:toolsUI.openId || null, methodId:toolsUI.methodId || null, policyId:toolsUI.policyId || null
    };
  }
  if(typeof hubUI!=='undefined'){
    ui.hub={
      mistakeSubject:hubUI.mistakeSubject, mistakeCause:hubUI.mistakeCause,
      mistakeView:hubUI.mistakeView, mistakeQuery:hubUI.mistakeQuery || '',
      mistakeLimit:hubUI.mistakeLimit || 10,
      focusRunning:!!hubUI.focusRunning, focusEndAt:hubUI.focusEndAt||null,
      focusMode:hubUI.focusMode, focusWork:hubUI.focusWork||25, focusBreak:hubUI.focusBreak||5,
      focusRemaining:Number.isFinite(hubUI.focusRemaining)?hubUI.focusRemaining:25*60,
      taskQuadrant:hubUI.taskQuadrant || 2
    };
  }
  if(typeof homeUI!=='undefined'){
    ui.home={revealDaily:!!homeUI.revealDaily};
  }
  return ui;
}
function syncUIBeforeSave(){
  try{
    S.ui=snapshotUI();
    if(typeof currentView==='string' && typeof ROUTES!=='undefined' && ROUTES[currentView]) S.lastRoute=currentView;
  }catch(e){}
}
function persistUI(){
  if(typeof S==='undefined' || !S) return;
  syncUIBeforeSave();
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); }catch(e){}
}
let uiPersistTimer=null;
function persistUISoon(){
  clearTimeout(uiPersistTimer);
  uiPersistTimer=setTimeout(()=>{ uiPersistTimer=null; persistUI(); }, 120);
}
function restoreUIFromState(){
  const ui=(typeof S!=='undefined' && S && S.ui && typeof S.ui==='object') ? S.ui : null;
  if(!ui) return;
  const validSubject = id => id==='all' || !!(typeof SUBJECT_MAP!=='undefined' && SUBJECT_MAP[id]);
  if(ui.bank && typeof bankUI!=='undefined'){
    const b=ui.bank;
    if(validSubject(b.subject)) bankUI.subject=b.subject;
    if(['all','真题','名校','月考','模拟'].includes(b.source)) bankUI.source=b.source;
    if(typeof b.region==='string') bankUI.region=b.region;
    if(['all','single','multi','fill','solve','writing'].includes(b.type)) bankUI.type=b.type;
    if(['all','基础','中档','压轴'].includes(b.difficulty)) bankUI.difficulty=b.difficulty;
    if(['all','todo','wrong','done','bookmarked'].includes(b.status)) bankUI.status=b.status;
    if(typeof b.query==='string') bankUI.query=b.query;
    if(b.focusId===null || typeof b.focusId==='string') bankUI.focusId=b.focusId;
    if(Number.isFinite(b.limit)) bankUI.limit=Math.max(6, Math.min(60, Math.floor(b.limit)));
    if(b.drafts && typeof b.drafts==='object' && !Array.isArray(b.drafts)) bankUI.drafts=cloneUIValue(b.drafts) || {};
  }
  if(ui.knowledge && typeof knowledgeUI!=='undefined'){
    const k=ui.knowledge;
    if(validSubject(k.subject)) knowledgeUI.subject=k.subject;
    if(typeof k.query==='string') knowledgeUI.query=k.query;
    if(typeof k.openId==='string' || k.openId===null) knowledgeUI.openId=k.openId;
  }
  if(ui.maps && typeof mapUI!=='undefined'){
    const m=ui.maps;
    if(validSubject(m.subject) && m.subject!=='all') mapUI.subject=m.subject;
    if(m.collapsed && typeof m.collapsed==='object'){
      const c={}; Object.keys(m.collapsed).forEach(k=>{ if(m.collapsed[k]) c[k]=true; }); mapUI.collapsed=c;
    }
    if(m.selected && typeof m.selected==='object' && ['root','branch','leaf'].includes(m.selected.type)){
      mapUI.selected={type:m.selected.type, bi:Number.isFinite(m.selected.bi)?m.selected.bi:null, ci:Number.isFinite(m.selected.ci)?m.selected.ci:null};
    }
  }
  if(ui.hot && typeof hotUI!=='undefined'){
    const h=ui.hot;
    if(validSubject(h.subject) && h.subject!=='all') hotUI.subject=h.subject;
    if(Number.isFinite(h.active)) hotUI.active=Math.max(0, Math.floor(h.active));
  }
  if(ui.cards && typeof cardsUI!=='undefined'){
    const c=ui.cards;
    if(validSubject(c.subject)) cardsUI.subject=c.subject;
    if(['all','due','new','mastered'].includes(c.status)) cardsUI.status=c.status;
    if(Number.isFinite(c.index)) cardsUI.index=Math.max(0, Math.floor(c.index));
    cardsUI.flipped=!!c.flipped;
    cardsUI.shuffledIds=Array.isArray(c.shuffledIds)&&c.shuffledIds.every(x=>typeof x==='string') ? c.shuffledIds.slice() : null;
  }
  if(ui.quiz && typeof quizUI!=='undefined'){
    const q=ui.quiz;
    if(validSubject(q.subject)) quizUI.subject=q.subject;
    if(q.count===5 || q.count===10) quizUI.count=q.count;
    const questionsOk=Array.isArray(q.questions) && q.questions.length>0 && q.questions.length<=20 && q.questions.every(x=>typeof x==='string');
    if(questionsOk && (q.phase==='playing' || q.phase==='result')){
      quizUI.phase=q.phase;
      quizUI.questions=q.questions.slice();
      quizUI.idx=Math.max(0, Math.min(quizUI.questions.length-1, Math.floor(Number(q.idx)||0)));
      quizUI.selected=(typeof q.selected==='number' && q.selected>=0) ? q.selected : null;
      const ans=Array.isArray(q.answers) ? q.answers.slice() : [];
      ans.length=Math.max(ans.length, quizUI.questions.length);
      quizUI.answers=ans;
      quizUI.elapsed=Math.max(0, Number(q.elapsed)||0);
      quizUI.startTime=q.phase==='playing' ? Date.now()-quizUI.elapsed*1000 : (Number(q.startTime)||Date.now());
    } else {
      quizUI.phase='setup'; quizUI.questions=[]; quizUI.idx=0; quizUI.selected=null; quizUI.answers=[]; quizUI.elapsed=0;
    }
  }
  if(ui.tools && typeof toolsUI!=='undefined'){
    const t=ui.tools;
    if(['formulas','methods','policy'].includes(t.tab)) toolsUI.tab=t.tab;
    if(validSubject(t.subject)) toolsUI.subject=t.subject;
    if(typeof t.query==='string') toolsUI.query=t.query;
    if(typeof t.openId==='string' || t.openId===null) toolsUI.openId=t.openId;
    if(typeof t.methodId==='string') toolsUI.methodId=t.methodId;
    if(typeof t.policyId==='string') toolsUI.policyId=t.policyId;
  }
  if(ui.hub && typeof hubUI!=='undefined'){
    const h=ui.hub;
    if(typeof h.mistakeSubject==='string') hubUI.mistakeSubject=h.mistakeSubject;
    if(typeof h.mistakeCause==='string') hubUI.mistakeCause=h.mistakeCause;
    if(['pending','fixed','all'].includes(h.mistakeView)) hubUI.mistakeView=h.mistakeView;
    if(typeof h.mistakeQuery==='string') hubUI.mistakeQuery=h.mistakeQuery;
    if(Number.isFinite(h.mistakeLimit)) hubUI.mistakeLimit=Math.max(10, Math.min(100, Math.floor(h.mistakeLimit)));
    if(h.focusMode==='work' || h.focusMode==='break') hubUI.focusMode=h.focusMode;
    if(Number.isFinite(h.focusWork)) hubUI.focusWork=Math.max(1, Math.floor(h.focusWork));
    if(Number.isFinite(h.focusBreak)) hubUI.focusBreak=Math.max(1, Math.floor(h.focusBreak));
    if(Number.isFinite(h.focusRemaining)) hubUI.focusRemaining=Math.max(0, Math.floor(h.focusRemaining));
    if(Number.isFinite(h.taskQuadrant) && [1,2,3,4].includes(h.taskQuadrant)) hubUI.taskQuadrant=h.taskQuadrant;
    if(h.focusRunning && Number.isFinite(h.focusEndAt) && h.focusEndAt>0){
      hubUI.focusRunning=true; hubUI.focusEndAt=h.focusEndAt;
      hubUI.focusRemaining=Math.max(0, Math.round((h.focusEndAt-Date.now())/1000));
    } else {
      hubUI.focusRunning=false; hubUI.focusEndAt=null;
    }
  }
  if(ui.home && typeof homeUI!=='undefined') homeUI.revealDaily=!!ui.home.revealDaily;
}


/* ---- app-core.js ---- */
/* ================= 核心：工具、状态、路由、全局搜索 ================= */
const viewEl = document.getElementById('view');
const ROUTES = {home:'总览', bank:'真题模拟', knowledge:'知识点整理', maps:'思维导图', hot:'高频考点', cards:'复习卡片', curve:'记忆曲线', quiz:'知识问答', lab:'互动实验室', solver:'AI 解题工坊', focus:'专注番茄钟', mistakes:'错题本', tools:'学习锦囊'};
const VIEW_KICKER = {home:'总览', bank:'真题模拟', knowledge:'知识点整理', maps:'思维导图', hot:'高频考点', cards:'复习卡片', curve:'记忆曲线', quiz:'知识问答', lab:'互动实验室', solver:'AI 解题工坊', focus:'专注番茄钟', mistakes:'错题本', tools:'学习锦囊'};
const VIEW_GROUP = {home:'今日学习', bank:'练习与记忆', knowledge:'学习资源', maps:'学习资源', hot:'学习资源', tools:'学习资源', cards:'练习与记忆', curve:'练习与记忆', quiz:'练习与记忆', mistakes:'练习与记忆', solver:'学习工具', lab:'学习工具', focus:'学习工具'};
const LETTERS = ['A','B','C','D','E','F','G'];
let currentView = 'home';
let pendingScroll = null;

const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  bank:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  knowledge:'<path d="M12 6.5C10 5 7.5 4.5 4 5v14c3.5-.5 6 0 8 1.5 2-1.5 4.5-2 8-1.5V5c-3.5-.5-6 0-8 1.5Z"/><path d="M12 6.5v14"/>',
  map:'<circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.2 11 15.8 7M8.2 13l7.6 4"/>',
  hot:'<path d="M12 22c4 0 7-2.7 7-6.8 0-3.2-2-5.4-3.7-7.2-.8 1.2-1.4 2.4-1.6 3.7C12.5 9 11 6 8.5 3 8 6.5 5 9 5 15.2 5 19.3 8 22 12 22Z"/><path d="M12 18.5c1.7 0 2.8-1.2 2.8-2.8 0-1.2-.8-2.1-1.6-2.9-.8.8-1.2 1.4-1.3 2.2-.7-.5-1.2-1.1-1.6-1.8-.3 1.3-1.1 2.1-1.1 3.5 0 1.1.9 1.8 2.8 1.8Z"/>',
  cards:'<rect x="7" y="5" width="13" height="16" rx="2.5"/><path d="M4 17V5.5A2.5 2.5 0 0 1 6.5 3H17"/><path d="M10 9.5h7M10 13.5h5"/>',
  curve:'<path d="M3 20h18M4 4v16"/><path d="M5 7c3 8 5 9 7 7s3.5-4.5 7-1"/>',
  quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4.4 2c-.9.8-1.8 1.2-1.8 2.6"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevronRight:'<path d="m9 6 6 6-6 6"/>',
  bookmark:'<path d="M6 4.5h12V20l-6-3.8L6 20V4.5Z"/>',
  shuffle:'<path d="M3 7h3c5 0 6 10 11 10h4M17 13l4 4-4 4M3 17h3c2.2 0 3.4-1.8 4.6-3.6M14 8.2c.8-.8 1.8-1.2 3-1.2h4M17 3l4 4-4 4"/>',
  check:'<path d="m5 12.5 4.3 4.3L19 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.3 2"/>',
  rotate:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
  chevronDown:'<path d="m6 9 6 6 6-6"/>',
  bulb:'<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.7.6-1 1.2-1 2.5h-5c0-1.3-.3-1.9-1-2.5Z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  play:'<path d="m8 5 11 7-11 7V5Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  sparkles:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  flag:'<path d="M5 21V4M5 5h11l-2 4 2 4H5"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  lab:'<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  tools:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  pin:'<path d="M12 17v5"/><path d="M8 3h8l-1 6 2.5 3.5h-11L9 9 8 3Z"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5.5A2.5 2.5 0 0 1 7.5 3H16"/>',
  shield:'<path d="M12 3 5 6v5.5c0 4.3 2.8 7.7 7 9.5 4.2-1.8 7-5.2 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'
};

/* 把数据中偶发的数字 HTML 实体（如 &#92;、&#x5c;）还原为正常字符，避免页面上显示实体源码 */
function gmDecodeEntities(v){
  let t = String(v == null ? '' : v);
  if(t.indexOf('&') < 0) return t;
  for(let n = 0; n < 3; n++){
    const before = t;
    t = t.replace(/&#x([0-9a-f]{1,6});/gi, (m, h) => {
      try{ return String.fromCodePoint(parseInt(h, 16)); }catch(e){ return m; }
    }).replace(/&#(\d{1,7});/g, (m, d) => {
      try{ return String.fromCodePoint(Number(d)); }catch(e){ return m; }
    }).replace(/&nbsp;/gi, ' ');
    if(t === before) break;
  }
  return t;
}
function esc(v){
  return gmDecodeEntities(v).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

/* ---------- 数学公式正常排版：乘方 ^ 变真上标，分数 a/b 变上下堆叠分数 ---------- */
const MATH_SUP_REV = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','⁼':'=','⁽':'(','⁾':')','ⁿ':'n','ⁱ':'i','ᵃ':'a','ᵇ':'b','ᶜ':'c','ᵈ':'d','ᵉ':'e','ᶠ':'f','ᵍ':'g','ʰ':'h','ʲ':'j','ᵏ':'k','ˡ':'l','ᵐ':'m','ᵒ':'o','ᵖ':'p','ʳ':'r','ˢ':'s','ᵗ':'t','ᵘ':'u','ᵛ':'v','ʷ':'w','ˣ':'x','ʸ':'y','ᶻ':'z'};
const MATH_SUB_CHARS = '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ';
const MATH_UNIT_WORDS = new Set(['m','s','kg','g','mg','μg','km','cm','mm','dm','nm','mol','mmol','L','mL','μL','h','min','N','J','kJ','W','kW','V','mV','A','mA','Pa','kPa','MPa','Hz','kHz','MHz','℃','°C','K','Ω','T','C','F','rad','r','dB','eV','keV','MeV','cal','kcal','bit','B','KB','MB','GB','ppm','°','′','%','‰','Kg']);
function mathGroupAt(s, i){
  const pairs = {'(':')','（':'）','[':']'}; const stack = [];
  if(!pairs[s[i]]) return null;
  stack.push(pairs[s[i]]);
  for(let j = i + 1; j < s.length; j++){
    const c = s[j];
    if(pairs[c]) stack.push(pairs[c]);
    else if(c === ')' || c === '）' || c === ']'){
      if(stack[stack.length - 1] !== c) return null;
      stack.pop();
      if(!stack.length) return {inner:s.slice(i + 1, j), end:j + 1};
    }
  }
  return null;
}
function mathStripParen(raw){
  let x = String(raw == null ? '' : raw).trim();
  for(let k = 0; k < 2; k++){
    if(x[0] === '(' || x[0] === '（' || x[0] === '['){
      const g = mathGroupAt(x, 0);
      if(g && g.end === x.length){ x = g.inner.trim(); continue; }
    }
    break;
  }
  return x;
}
function mathUnitBase(raw){
  let x = mathStripParen(raw);
  x = x.replace(/\^\([^)]*\)|\^\{[^{}]*\}|\^[A-Za-z0-9+\-−*]+/g, '');
  x = x.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ]/g, '');
  if(!MATH_UNIT_WORDS.has(x) && /[23]$/.test(x) && MATH_UNIT_WORDS.has(x.slice(0, -1))) x = x.slice(0, -1);
  return x;
}
function mathIsUnitExpr(raw){
  let x = mathStripParen(raw);
  if(!x) return false;
  if(MATH_UNIT_WORDS.has(x) || MATH_UNIT_WORDS.has(mathUnitBase(x))) return true;
  const parts = x.split(/[·*]/).map(p => mathUnitBase(p)).filter(Boolean);
  return parts.length > 1 && parts.every(p => MATH_UNIT_WORDS.has(p));
}
function mathUnitLike(raw){
  const x = mathUnitBase(raw);
  if(!x) return false;
  if(mathIsUnitExpr(x)) return true;
  return MATH_UNIT_WORDS.has(x);
}
function mathUnitTail(raw){
  let x = String(raw || '').replace(/^[−+]/, '');
  x = x.replace(/^[0-9]+(?:\.[0-9]+)?\s*/, '');
  x = x.replace(/\^.*$|_[A-Za-z0-9]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]/g, '');
  return mathUnitBase(x);
}
function mathReadExp(raw, i){
  const s = raw; let j = i, body = '', end = i;
  const c = s[j];
  if(c === '(' || c === '（'){
    const g = mathGroupAt(s, j); if(!g) return null;
    body = g.inner; end = g.end;
  } else if(c === '{'){
    let depth = 0, k = j;
    for(; k < s.length; k++){ if(s[k] === '{') depth++; else if(s[k] === '}'){ depth--; if(depth === 0) break; } }
    if(depth !== 0) return null;
    body = s.slice(j + 1, k); end = k + 1;
  } else if(c !== undefined && MATH_SUP_REV[c]){
    while(j < s.length && MATH_SUP_REV[s[j]]){ body += MATH_SUP_REV[s[j]]; j++; }
    end = j;
  } else if(c === '*'){
    body = '*'; end = j + 1;
  } else if(c !== undefined && /[0-9A-Za-z+\-−]/.test(c)){
    body = c === '-' ? '−' : c; end = j + 1;
    if((c === '-' || c === '−' || c === '+') && /[0-9A-Za-z]/.test(s[end] || '')){
      const d = s[end]; body += /[−\-]/.test(d) ? '−' : d; end++;
    }
  } else {
    return {body:'', end:j};
  }
  /* 兼容 4ⁿ^(－)¹ 这类旧数据：把紧跟的 Unicode 上标并入同一个上标 */
  while(end < s.length && MATH_SUP_REV[s[end]]){ body += MATH_SUP_REV[s[end]]; end++; }
  body = String(body || '')
    .replace(/[－—﹣一]/g, '−').replace(/＋/g, '+').replace(/\s+/g, '')
    .trim();
  if(body === '/') body = '′';
  if(/^′+$/.test(body)) body = '′';
  return {body, end};
}
function mathReadPostfix(s, i){
  let j = i, raw = '';
  for(let k = 0; k < 5; k++){
    const c = s[j];
    if(c === undefined) break;
    if(MATH_SUP_REV[c] || MATH_SUB_CHARS.indexOf(c) >= 0){
      let m = j; while(m < s.length && (MATH_SUP_REV[s[m]] || MATH_SUB_CHARS.indexOf(s[m]) >= 0)) m++;
      raw += s.slice(j, m); j = m; continue;
    }
    if(c === '^'){
      const ex = mathReadExp(s, j + 1);
      if(ex && ex.end > j + 1){ raw += s.slice(j, ex.end); j = ex.end; continue; }
      break;
    }
    if(c === '_'){
      let m = j + 1;
      if(s[m] === '{'){
        let depth = 0, q = m;
        for(; q < s.length; q++){ if(s[q] === '{') depth++; else if(s[q] === '}'){ depth--; if(depth === 0) break; } }
        if(depth === 0){ raw += s.slice(j, q + 1); j = q + 1; continue; }
      }
      if(s[m] === '(' || s[m] === '（'){ const g = mathGroupAt(s, m); if(g){ raw += s.slice(j, g.end); j = g.end; continue; } }
      if(m < s.length && /[A-Za-z0-9]/.test(s[m])){ raw += s.slice(j, m + 1); j = m + 1; continue; }
      break;
    }
    if(c === '′' || c === '°'){ raw += c; j++; continue; }
    break;
  }
  return {raw, end:j};
}
function mathReadAtom(s, i){
  if(i >= s.length) return null;
  let j = i, raw = '';
  const c = s[j];
  if(c === '(' || c === '（' || c === '['){
    const g = mathGroupAt(s, j); if(!g) return null;
    raw = s.slice(j, g.end); j = g.end;
  } else if(c === '|'){
    const e = s.indexOf('|', j + 1);
    if(e <= j + 1 || e - j > 28) return null;
    raw = s.slice(j, e + 1); j = e + 1;
  } else if(c === '√'){
    j++; raw = '√';
    if(s[j] === '(' || s[j] === '（'){ const g = mathGroupAt(s, j); if(!g) return null; raw += s.slice(j, g.end); j = g.end; }
    else { const m = /^(?:\d+(?:\.\d+)?|[A-Za-zα-ωΑ-Ω])/.exec(s.slice(j)); if(!m) return null; raw += m[0]; j += m[0].length; }
  } else {
    const fn = /^(?:arcsin|arccos|arctan|sin|cos|tan|cot|sec|csc|log|ln|lg|exp)/.exec(s.slice(j));
    if(fn){
      raw = fn[0]; j += fn[0].length;
      const sfx = mathReadPostfix(s, j); raw += sfx.raw; j = sfx.end;
      if(s[j] === '(' || s[j] === '（'){ const g = mathGroupAt(s, j); if(g){ raw += s.slice(j, g.end); j = g.end; } }
      else {
        const arg = /^(?:\d+(?:\.\d+)?(?:[A-Za-zα-ωΑ-Ω])?[°′]?|[A-Za-zα-ωΑ-Ω])/.exec(s.slice(j));
        if(arg){ raw += arg[0]; j += arg[0].length; }
      }
    } else {
      const num = /^\d+(?:\.\d+)?/.exec(s.slice(j));
      if(num){
        raw = num[0]; j += num[0].length;
        const coef = /^(?:√(?:\d+(?:\.\d+)?|[A-Za-zα-ωΑ-Ω])|[A-Za-zα-ωΑ-Ω]{1,2})/.exec(s.slice(j));
        if(coef){ raw += coef[0]; j += coef[0].length; }
      } else {
        const v = /^(?:[A-Za-z]{1,2}|[α-ωΑ-Ω])/.exec(s.slice(j));
        if(!v) return null;
        raw = v[0]; j += v[0].length;
      }
    }
  }
  /* 后缀（上标/下标/撇号）与紧邻的函数括号参数，如 P(AB)、n(ad-bc)²、sin(x) */
  for(let k = 0; k < 6; k++){
    const post = mathReadPostfix(s, j);
    if(post.raw){ raw += post.raw; j = post.end; continue; }
    if(s[j] === '(' || s[j] === '（'){
      const g = mathGroupAt(s, j);
      if(g){ raw += s.slice(j, g.end); j = g.end; continue; }
    }
    break;
  }
  return {raw, end:j};
}
function mathReadFraction(s, i){
  if(s[i] === '/' || s[i] === '／') return null;
  if(i > 0 && /[A-Za-z0-9_.]/.test(s[i - 1])) return null;
  /* YYYY/MM/DD 这类日期不拆分数 */
  if(i > 0 && /(?:19|20)\d{2}[\/／]$/.test(s.slice(Math.max(0, i - 5), i))) return null;
  let j = i, sign = '';
  if(s[j] === '-' || s[j] === '−'){
    const prev = i > 0 ? s[i - 1] : '';
    if(!prev || /[\s=+\-−×÷·,，;；:：、\[(（【>＜<≤≥]/.test(prev)){ sign = '−'; j++; }
  }
  const a = mathReadAtom(s, j); if(!a) return null;
  let k = a.end;
  if(s[k] !== '/' || s[k + 1] === '/' || s[k + 1] === '／') return null;
  const b = mathReadAtom(s, k + 1); if(!b) return null;
  let numRaw = sign ? sign + a.raw : a.raw;
  let denRaw = b.raw, denStart = k + 1, denEnd = b.end;
  /* 1/2X、1/4X 这类“分数系数 + 基因型/变量”：分母只取数字，X 留到分数外面 */
  if(/^\d+(?:\.\d+)?$/.test(a.raw) && /^\d+(?:\.\d+)?[A-Za-zπ√]/.test(denRaw)){
    const m = /^\d+(?:\.\d+)?/.exec(denRaw);
    denRaw = m[0]; denEnd = denStart + m[0].length;
  }
  if(s[denEnd] === '/' || s[denEnd] === '／') return null;
  /* log₂1/3、ln2/3 这类函数参数：函数名留在分数外，参数整体作分子 */
  let prefix = '';
  const fm = /^(log[₀-₉⁰-⁹xy]?|ln|lg)(.+)$/.exec(numRaw);
  if(fm){ prefix = fm[1]; numRaw = fm[2]; }
  if(/(?:热度|难度|评分|星级|得分|正确率)\s*$/.test(s.slice(Math.max(0, i - 8), i))) return null;
  if(/^(?:19|20)\d{2}$/.test(numRaw.replace(/^−/, '')) && /^(?:0?[1-9]|1[0-2])$/.test(denRaw)) return null;
  if(/^[A-Za-z]{1,2}$/.test(denRaw) && /^[23]$/.test(s[denEnd] || '')) return null;
  if(/^[A-Za-z]+$/.test(denRaw) && /^[A-Za-z]/.test(s[denEnd] || '')) return null;
  const underRoot = /√\s*[（(]?\s*$/.test(s.slice(Math.max(0, i - 6), i));
  /* 根号内保留斜杠写法，避免 √(l/g) 被拆成上下分式后丢失斜杠 */
  if(underRoot) return null;
  if(!underRoot && mathUnitLike(denRaw)){
    const tail = mathUnitTail(numRaw);
    if(mathUnitLike(numRaw) || (tail && mathUnitLike(tail)) || /^[−+]?[0-9.]+\^.*$/.test(numRaw) || /^[−+]?[0-9.]+[°′]$/.test(numRaw)) return null;
  }
  if(/^[a-z]+$/.test(numRaw) && /^[a-z]+$/.test(denRaw) && (numRaw.length > 1 || denRaw.length > 1)) return null;
  /* 分母/分子太长或没有数学味时不做分数，避免误伤普通文本 */
  if(numRaw.length > 26 || denRaw.length > 26) return null;
  return {prefix, numRaw, denRaw, end:denEnd};
}
function mathFracHTML(numRaw, denRaw){
  const n = mathStripParen(numRaw), d = mathStripParen(denRaw);
  return '<span class="m-frac"><span class="m-frac-n">' + mathTypeset(n) + '</span><span class="m-frac-d">' + mathTypeset(d) + '</span></span>';
}
function mathTypeset(raw){
  const s = String(raw == null ? '' : raw);
  let out = '', i = 0;
  while(i < s.length){
    const url = /^(?:https?:\/\/|www\.)[^\s<>"'，。；）)\]]+/.exec(s.slice(i));
    if(url){ out += esc(url[0]); i += url[0].length; continue; }
    const frac = mathReadFraction(s, i);
    if(frac){ if(frac.prefix) out += esc(frac.prefix); out += mathFracHTML(frac.numRaw, frac.denRaw); i = frac.end; continue; }
    const ch = s[i];
    if(ch === '^'){
      const ex = mathReadExp(s, i + 1);
      if(ex && ex.end > i + 1){
        if(ex.body === '’' || ex.body === "'"){ out += '’'; i = ex.end; }
        else if(ex.body){ out += '<sup class="m-sup">' + mathTypeset(ex.body) + '</sup>'; i = ex.end; }
        else i = ex.end;
      } else {
        out += '^'; i++;
      }
      continue;
    }
    if(MATH_SUP_REV[ch]){
      let j = i, dec = '';
      while(j < s.length && MATH_SUP_REV[s[j]]){ dec += MATH_SUP_REV[s[j]]; j++; }
      out += '<sup class="m-sup">' + esc(dec) + '</sup>'; i = j; continue;
    }
    if(ch === '_' && s[i + 1] === '{'){
      const bg = gmReadBrace(s, i + 1);
      if(bg.found && bg.raw && bg.raw.length <= 14 && !/[\n_]/.test(bg.raw)){
        out += '<sub class="m-sub">' + mathTypeset(bg.raw) + '</sub>'; i = bg.end; continue;
      }
    }
    if(ch === '_' && (s[i + 1] === '(' || s[i + 1] === '（')){
      const g = mathGroupAt(s, i + 1);
      if(g && g.inner && g.inner.length <= 12 && !/[\n_]/.test(g.inner)){
        out += '<sub class="m-sub">' + mathTypeset(g.inner) + '</sub>'; i = g.end; continue;
      }
    }
    out += esc(ch); i++;
  }
  return out.replace(/<\/sup>\s*<sup class="m-sup">/g, '');
}
function mathHTML(v){
  return mathTypeset(gmDecodeEntities(String(v == null ? '' : v)));
}

/* ---------- 题库公式自然化：把抓取题库里的 LaTeX 转为清晰可读的 Unicode 数学表达 ---------- */
const GM_SUP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','−':'⁻','=':'⁼','(':'⁽',')':'⁾','n':'ⁿ','i':'ⁱ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','o':'ᵒ','p':'ᵖ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ','′':'′'};
const GM_SUB = {'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','−':'₋','=':'₌','(':'₍',')':'₎','a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ'};
const GM_GREEK = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',vartheta:'ϑ',iota:'ι',kappa:'κ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',omicron:'ο',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',upsilon:'υ',phi:'φ',varphi:'φ',chi:'χ',psi:'ψ',omega:'ω',Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Xi:'Ξ',Pi:'Π',Sigma:'Σ',Phi:'Φ',Psi:'Ψ',Omega:'Ω'};
const GM_SYMBOLS = {cdot:'·',cdots:'⋯',ldots:'…',dots:'…',times:'×',div:'÷',pm:'±',mp:'∓',ge:'≥',geq:'≥',le:'≤',leq:'≤',neq:'≠',ne:'≠',approx:'≈',equiv:'≡',sim:'∼',simeq:'≃',cong:'≅',propto:'∝',infty:'∞',to:'→',rightarrow:'→',longrightarrow:'→',leftarrow:'←',leftrightarrow:'↔',Rightarrow:'⇒',Leftarrow:'⇐',Leftrightarrow:'⇔',iff:'⇔',implies:'⇒',in:'∈',notin:'∉',ni:'∋',subset:'⊂',subseteq:'⊆',supset:'⊃',supseteq:'⊇',cup:'∪',cap:'∩',emptyset:'∅',varnothing:'∅',forall:'∀',exists:'∃',neg:'¬',land:'∧',lor:'∨',perp:'⊥',parallel:'∥',angle:'∠',triangle:'△',square:'□',circ:'°',degree:'°',prime:'′',because:'∵',therefore:'∴',langle:'⟨',rangle:'⟩',lfloor:'⌊',rfloor:'⌋',lceil:'⌈',rceil:'⌉',vert:'|',mid:'|',sum:'∑',prod:'∏'};
function gmSkipSpace(s,i){ while(i < s.length && /\s/.test(s[i])) i++; return i; }
function gmReadBrace(s,i){
  i = gmSkipSpace(s, i);
  if(s[i] !== '{') return {raw:'', end:i, found:false};
  let depth = 0;
  for(let j = i; j < s.length; j++){
    const c = s[j];
    if(c === '\\'){ j++; continue; }
    if(c === '{') depth++;
    else if(c === '}'){
      depth--;
      if(depth === 0) return {raw:s.slice(i + 1, j), end:j + 1, found:true};
    }
  }
  return {raw:s.slice(i + 1), end:s.length, found:true};
}
function gmReadArg(s,i){
  i = gmSkipSpace(s, i);
  if(i >= s.length) return {raw:'', end:i};
  if(s[i] === '{') return gmReadBrace(s, i);
  if(s[i] === '\\'){
    const m = /^\\([A-Za-z]+)/.exec(s.slice(i));
    if(m) return {raw:m[0], end:i + m[0].length};
    return {raw:s.slice(i, i + 2), end:i + 2};
  }
  return {raw:s[i], end:i + 1};
}
function gmMapScript(str, map){
  const arr = Array.from(str);
  if(!arr.length || !arr.every(ch => Object.prototype.hasOwnProperty.call(map, ch))) return null;
  return arr.map(ch => map[ch]).join('');
}
function gakaLatexInline(src){
  const s = String(src == null ? '' : src);
  let out = '', i = 0;
  while(i < s.length){
    const ch = s[i];
    if(ch === '$'){ i++; continue; }
    if(ch === '{'){
      const g = gmReadBrace(s, i);
      const inner = gakaLatexInline(g.raw);
      /* 集合式 {x|x>0} 或简单列举 {1,2,3} 保留花括号；含不等式的分段条件等 TeX 分组只保留内容 */
      if(/[|｜]/.test(inner) || /[；;]/.test(inner) || (/[，,]/.test(inner) && !/[=<>＜＞≤≥]/.test(inner) && inner.length <= 30)) out += '{' + inner + '}';
      else out += inner;
      i = g.end; continue;
    }
    if(ch === '}' ){ i++; continue; }
    if(ch === '^' || ch === '_'){
      const isSup = ch === '^';
      const nxt = i + 1;
      const c2 = s[nxt];
      if(c2 === '{'){
        const a = gmReadBrace(s, nxt);
        const raw = a.raw.trim();
        let rendered = (raw === '\\circ' || raw === 'circ') ? '°' : ((raw === '\\prime' || raw === 'prime') ? '′' : gakaLatexInline(raw));
        if(isSup){
          if(rendered === '°' || rendered === '′' || rendered === '″' || rendered === '‴') out += rendered;
          else { const m = gmMapScript(rendered, GM_SUP); out += m != null ? m : '^(' + rendered + ')'; }
        } else {
          const m = gmMapScript(rendered, GM_SUB);
          out += m != null ? m : '_(' + rendered + ')';
        }
        i = a.end; continue;
      }
      if(c2 === '\\'){
        const em = /^\\([A-Za-z]+)/.exec(s.slice(nxt));
        if(em && isSup && em[1] === 'circ'){ out += '°'; i = nxt + em[0].length; continue; }
        if(em && isSup && em[1] === 'prime'){ out += '′'; i = nxt + em[0].length; continue; }
        out += ch; i++; continue;
      }
      if(c2 !== undefined && isSup && /[0-9A-Za-z+\-−]/.test(c2) && GM_SUP[c2]){
        out += GM_SUP[c2]; i += 2; continue;
      }
      if(c2 !== undefined && !isSup && /[0-9A-Za-z]/.test(c2) && GM_SUB[c2]){
        out += GM_SUB[c2]; i += 2; continue;
      }
      out += ch; i++; continue;
    }
    if(ch !== '\\'){ out += ch; i++; continue; }
    /* 反斜杠命令 */
    const nxt = s[i + 1];
    if(nxt === '\\'){ out += '\n'; i += 2; continue; }
    if(nxt === '(' || nxt === ')' || nxt === '[' || nxt === ']'){ i += 2; continue; }
    if(nxt === '{'){ out += '{'; i += 2; continue; }
    if(nxt === '}'){ out += '}'; i += 2; continue; }
    if(nxt === '%'){ out += '%'; i += 2; continue; }
    if(nxt === '_'){ out += '_'; i += 2; continue; }
    if(nxt === '&'){ out += '&'; i += 2; continue; }
    if(nxt === '#'){ out += '#'; i += 2; continue; }
    if(nxt === '$'){ out += '$'; i += 2; continue; }
    if(nxt === '|'){ out += '‖'; i += 2; continue; }
    if(nxt === ' ' || nxt === ',' || nxt === ';' || nxt === ':' || nxt === '!'){ out += (nxt === ' ' || nxt === ';' || nxt === ':') ? ' ' : ''; i += 2; continue; }
    const m = /^\\([A-Za-z]+)/.exec(s.slice(i));
    if(!m){ if(nxt) out += nxt; i += 2; continue; }
    const cmd = m[1]; i += m[0].length;
    if(cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac'){
      const a = gmReadArg(s, i), b = gmReadArg(s, a.end); i = b.end;
      const an = gakaLatexInline(a.raw), bn = gakaLatexInline(b.raw);
      const simple = x => x.length > 0 && x.length <= 10 && !/[+\-−×÷/,，；;=<>≤≥±\s]/.test(x) && !x.includes('/') && !x.includes('^');
      out += (simple(an) ? an : '(' + an + ')') + '/' + (simple(bn) ? bn : '(' + bn + ')');
      continue;
    }
    if(cmd === 'sqrt'){
      let n = '';
      let j = gmSkipSpace(s, i);
      if(s[j] === '['){ const k = s.indexOf(']', j + 1); if(k > j){ n = s.slice(j + 1, k); i = k + 1; } }
      const a = gmReadArg(s, i); i = a.end;
      const inner = gakaLatexInline(a.raw);
      if(n === '3') out += '∛(' + inner + ')';
      else if(n === '4') out += '∜(' + inner + ')';
      else if(n) out += n + '√(' + inner + ')';
      else out += '√(' + inner + ')';
      continue;
    }
    if(cmd === 'root'){
      const nA = gmReadArg(s, i), xA = gmReadArg(s, nA.end); i = xA.end;
      const n = gakaLatexInline(nA.raw).trim(), inner = gakaLatexInline(xA.raw);
      if(n === '3') out += '∛(' + inner + ')';
      else if(n === '4') out += '∜(' + inner + ')';
      else out += (n ? n + '√(' : '√(') + inner + ')';
      continue;
    }
    if(cmd === 'overrightarrow' || cmd === 'vec' || cmd === 'overleftarrow'){
      const a = gmReadArg(s, i); i = a.end;
      const inner = gakaLatexInline(a.raw);
      /* 使用字体普遍支持的箭头符号，避免组合箭头在某些设备上显示成方框 */
      out += inner + (cmd === 'overleftarrow' ? '←' : '→');
      continue;
    }
    if(cmd === 'overline' || cmd === 'bar' || cmd === 'hat' || cmd === 'widehat' || cmd === 'tilde' || cmd === 'widetilde' || cmd === 'underline' || cmd === 'dot' || cmd === 'ddot'){
      const a = gmReadArg(s, i); i = a.end;
      const inner = gakaLatexInline(a.raw);
      if(cmd === 'underline'){ out += inner; continue; }
      const mark = (cmd === 'overline' || cmd === 'bar') ? '̄' : (cmd === 'hat' || cmd === 'widehat') ? '̂' : (cmd === 'tilde' || cmd === 'widetilde') ? '̃' : cmd === 'ddot' ? '̈' : cmd === 'dot' ? '̇' : '';
      out += inner + mark;
      continue;
    }
    if(cmd === 'stackrel' || cmd === 'overset' || cmd === 'underset'){
      const a = gmReadArg(s, i), b = gmReadArg(s, a.end); i = b.end;
      const top = gakaLatexInline(a.raw), base = gakaLatexInline(b.raw);
      if(/[→⇌←↔=]/.test(base) && base.length <= 3) out += '—(' + top + ')' + base;
      else if(cmd === 'underset') out += base + '(' + top + ')';
      else out += base + '(' + top + ')';
      continue;
    }
    if(cmd === 'xrightarrow' || cmd === 'xleftarrow'){
      let label = ''; let j = gmSkipSpace(s, i);
      if(s[j] === '['){ const k = s.indexOf(']', j + 1); if(k > j){ label = s.slice(j + 1, k); i = k + 1; } }
      const a = gmReadArg(s, i); i = a.end;
      const top = gakaLatexInline(a.raw || label);
      out += '—(' + top + ')' + (cmd === 'xrightarrow' ? '→' : '←');
      continue;
    }
    if(cmd === 'sum' || cmd === 'prod' || cmd === 'int' || cmd === 'oint'){
      let lower = '', upper = '';
      for(let k = 0; k < 2; k++){
        i = gmSkipSpace(s, i);
        if(s[i] === '_'){ const a = gmReadArg(s, i + 1); lower = gakaLatexInline(a.raw); i = a.end; }
        else if(s[i] === '^'){ const a = gmReadArg(s, i + 1); upper = gakaLatexInline(a.raw); i = a.end; }
        else break;
      }
      let term = '';
      i = gmSkipSpace(s, i);
      if(s[i] === '{'){ const a = gmReadBrace(s, i); term = gakaLatexInline(a.raw); i = a.end; }
      const sym = cmd === 'sum' ? '∑' : cmd === 'prod' ? '∏' : cmd === 'oint' ? '∮' : '∫';
      let lim = '';
      if(lower || upper){
        if(cmd === 'int' || cmd === 'oint') lim = '(' + (lower || '') + (upper ? ' 至 ' + upper : '') + ')';
        else lim = '(' + (lower || '') + (upper ? ' 到 ' + upper : '') + ')';
      }
      out += sym + lim + (term ? ' ' + term : '');
      continue;
    }
    if(cmd === 'lim'){
      let lower = '';
      let j = gmSkipSpace(s, i);
      if(s[j] === '_'){ const a = gmReadArg(s, j + 1); lower = gakaLatexInline(a.raw); i = a.end; }
      out += 'lim' + (lower ? '(' + lower + ')' : '');
      continue;
    }
    if(cmd === 'left' || cmd === 'right'){
      let j = gmSkipSpace(s, i);
      if(s[j] === '.'){ i = j + 1; continue; }
      if(s[j] === '\\'){
        const d = s[j + 1];
        if(d === '{' || d === '}' || d === '|'){ if(cmd === 'left') out += d === '|' ? '|' : d; i = j + 2; continue; }
        const dm = /^\\([A-Za-z]+)/.exec(s.slice(j));
        if(dm){ const map = {langle:'⟨',rangle:'⟩',lfloor:'⌊',rfloor:'⌋',lceil:'⌈',rceil:'⌉',vert:'|',Vert:'‖'}; if(cmd === 'left' && map[dm[1]]) out += map[dm[1]]; i = j + dm[0].length; continue; }
        i = j + 2; continue;
      }
      if(cmd === 'left' && s[j]) out += s[j];
      i = s[j] ? j + 1 : j; continue;
    }
    if(cmd === 'begin'){
      const envA = gmReadArg(s, i); const env = envA.raw.trim(); i = envA.end;
      let j = gmSkipSpace(s, i);
      if(s[j] === '{'){ const col = gmReadBrace(s, j); i = col.end; }
      const endTag = '\\end{' + env + '}';
      const endIdx = s.indexOf(endTag, i);
      if(endIdx < 0) continue;
      const content = s.slice(i, endIdx); i = endIdx + endTag.length;
      const rows = content.split(/\\\\/).map(row => row.split('&').map(cell => gmRenderCell(cell)).join('，')).map(x => x.trim()).filter(Boolean);
      const body = rows.join('；');
      if(env === 'array' || env === 'cases') out += '{ ' + body + ' }';
      else if(/matrix/.test(env)) out += '(' + rows.join('; ') + ')';
      else out += body;
      continue;
    }
    if(cmd === 'end'){
      const a = gmReadArg(s, i); i = a.end; continue;
    }
    if(cmd === 'text' || cmd === 'textrm' || cmd === 'mathrm' || cmd === 'mathbf' || cmd === 'mathit' || cmd === 'mathsf' || cmd === 'mathtt' || cmd === 'operatorname' || cmd === 'boldsymbol' || cmd === 'bm' || cmd === 'textbf' || cmd === 'textit' || cmd === 'mbox' || cmd === 'hbox' || cmd === 'boxed' || cmd === 'mathcal' || cmd === 'mathfrak' || cmd === 'textstyle' || cmd === 'scriptstyle'){
      if(cmd === 'textstyle' || cmd === 'scriptstyle') continue;
      const a = gmReadArg(s, i); i = a.end;
      out += gakaLatexInline(a.raw); continue;
    }
    if(cmd === 'mathbb'){
      const a = gmReadArg(s, i); i = a.end;
      const raw = a.raw.trim();
      const bb = {N:'ℕ',Z:'ℤ',Q:'ℚ',R:'ℝ',C:'ℂ'};
      out += bb[raw] || gakaLatexInline(raw); continue;
    }
    if(cmd === 'displaystyle' || cmd === 'limits' || cmd === 'nolimits' || cmd === 'big' || cmd === 'Big' || cmd === 'bigg' || cmd === 'Bigg' || cmd === 'bigl' || cmd === 'bigr' || cmd === 'Bigl' || cmd === 'Bigr' || cmd === 'left.' || cmd === 'right.'){
      continue;
    }
    if(cmd === 'quad' || cmd === 'qquad'){ out += ' '; continue; }
    if(cmd === 'hspace' || cmd === 'vspace' || cmd === 'phantom' || cmd === 'label' || cmd === 'tag'){ const a = gmReadArg(s, i); i = a.end; continue; }
    if(GM_GREEK[cmd]){ out += GM_GREEK[cmd]; continue; }
    if(GM_SYMBOLS[cmd]){ out += GM_SYMBOLS[cmd]; continue; }
    if(cmd === 'sin' || cmd === 'cos' || cmd === 'tan' || cmd === 'cot' || cmd === 'sec' || cmd === 'csc' || cmd === 'arcsin' || cmd === 'arccos' || cmd === 'arctan' || cmd === 'sinh' || cmd === 'cosh' || cmd === 'tanh' || cmd === 'log' || cmd === 'ln' || cmd === 'lg' || cmd === 'exp' || cmd === 'max' || cmd === 'min' || cmd === 'gcd' || cmd === 'deg' || cmd === 'det'){
      out += cmd; continue;
    }
    /* 未知命令：若后面带参数组则保留参数内容，避免整段公式被吞掉 */
    let j = gmSkipSpace(s, i);
    if(s[j] === '{'){ const a = gmReadBrace(s, j); i = a.end; out += gakaLatexInline(a.raw); }
    else if(cmd.length <= 2) out += cmd;
    continue;
  }
  return out;
}
function gmRenderCell(raw){
  let x = String(raw == null ? '' : raw).trim();
  for(let n = 0; n < 3; n++){
    if(x[0] === '{' && x[x.length - 1] === '}'){
      const g = gmReadBrace(x, 0);
      if(g.found && g.end === x.length){ x = g.raw.trim(); continue; }
    }
    break;
  }
  return gakaLatexInline(x).trim().replace(/[\s，,；;]+$/g, '').replace(/^[\s，,；;]+/g, '');
}
function gakaMathText(src){
  let t = gmDecodeEntities(src);
  if(!t) return '';
  const texLike = /\\|&#(?:92|x5c);/i.test(t) || /\$[^$\n]*[_^{}][^$\n]*\$/.test(t);
  if(!texLike) return t.replace(/[ \t]+/g, ' ').trim();
  /* 换行与化学条件箭头 */
  t = t.replace(/\\frac\s*\{\\underline\s*\{([^{}]*)\}\s*\}\s*\{\s*(?:\\[,;! ]|\s)*\}/g, (m, cond) => {
    const c = gakaLatexInline(cond.replace(/\\[,;! ]/g, '')).replace(/\s+/g, '');
    return c ? ' —(' + c + ')→ ' : '→';
  });
  t = t.replace(/([→⇌←])\s*_\s*\{([^{}]*)\}\s*\^\s*\{([^{}]*)\}/g, (m, arrow, low, up) => {
    const cond = [gakaLatexInline(up), gakaLatexInline(low)].map(x => x.trim()).filter(Boolean).join('，');
    return ' —(' + cond + ')' + arrow+' ';
  });
  t = t.replace(/([→⇌←])\s*\^\s*\{([^{}]*)\}\s*_\s*\{([^{}]*)\}/g, (m, arrow, up, low) => {
    const cond = [gakaLatexInline(up), gakaLatexInline(low)].map(x => x.trim()).filter(Boolean).join('，');
    return ' —(' + cond + ')' + arrow + ' ';
  });
  /* \left\{\begin{array}...\right. 方程组/分段函数：多行用分号隔开 */
  t = t.replace(/\\left\s*\\\{\s*\{?\s*\\begin\{array\}\{[^{}]*\}([\s\S]*?)\\end\{array\}\s*\}?\s*\\right\.?/g, (m, inner) => {
    const rows = inner.split(/\\\\/).map(row => row.split('&').map(cell => gmRenderCell(cell)).join('，')).map(x => x.trim()).filter(Boolean);
    return '{ ' + rows.join('；') + ' }';
  });
  t = gakaLatexInline(t);
  t = t.replace(/\$/g, '');
  t = t.split('\n').map(line => line.replace(/[ \t]+/g, ' ').trim()).join('\n');
  t = t.replace(/\n{3,}/g, '\n\n').replace(/[ \t]{2,}/g, ' ').trim();
  return t;
}
function normalizeContentMathDeep(v){
  if(typeof v === 'string'){
    if(v.indexOf('\\') >= 0 || /&#(?:92|x5c);/i.test(v) || /\$[^$\n]*[_^{}][^$\n]*\$/.test(v)) return gakaMathText(v);
    return v;
  }
  if(Array.isArray(v)){
    for(let i = 0; i < v.length; i++) v[i] = normalizeContentMathDeep(v[i]);
    return v;
  }
  if(v && typeof v === 'object'){
    for(const k of Object.keys(v)) v[k] = normalizeContentMathDeep(v[k]);
    return v;
  }
  return v;
}
function normalizeAllContentText(){
  try{ if(typeof BANK !== 'undefined') normalizeContentMathDeep(BANK); }catch(e){}
  try{ if(typeof CARDS !== 'undefined') normalizeContentMathDeep(CARDS); }catch(e){}
  try{ if(typeof QUIZ !== 'undefined') normalizeContentMathDeep(QUIZ); }catch(e){}
  try{ if(typeof KNOWLEDGE !== 'undefined') normalizeContentMathDeep(KNOWLEDGE); }catch(e){}
  try{ if(typeof HOT !== 'undefined') normalizeContentMathDeep(HOT); }catch(e){}
  try{ if(typeof FORMULAS !== 'undefined') normalizeContentMathDeep(FORMULAS); }catch(e){}
  try{ if(typeof METHODS !== 'undefined') normalizeContentMathDeep(METHODS); }catch(e){}
}
function ic(name, size=18, cls=''){
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;
}
function pad2(n){ return String(n).padStart(2,'0'); }
function dateKey(d=new Date()){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function addDays(d,n){ const r=new Date(d.getFullYear(),d.getMonth(),d.getDate()); r.setDate(r.getDate()+n); return r; }
function startOfDay(ts){ const d=new Date(ts); return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(); }
function endOfDay(ts){ const d=new Date(ts); return new Date(d.getFullYear(),d.getMonth(),d.getDate(),23,59,59,999).getTime(); }
function fmtClock(ts){ const d=new Date(ts); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }
function fmtMonthDay(ts){ const d=new Date(ts); return `${d.getMonth()+1}月${d.getDate()}日`; }
function fmtTime(sec){ const s=Math.max(0,Math.floor(sec)); return `${pad2(Math.floor(s/60))}:${pad2(s%60)}`; }
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function subjStyle(sid){ const s=SUBJECT_MAP[sid]; return `--sc:${s.color};--sc-soft:${s.soft}`; }
function typeLabel(t){ return ({single:'单选',multi:'多选',fill:'填空',solve:'解答',writing:'写作'})[t]||t; }
function subjectBadge(sid){ const s=SUBJECT_MAP[sid]; return `<span class="badge badge-subject" style="${subjStyle(sid)}">${esc(s.name)}</span>`; }
function gaokaoInfo(){
  const now=new Date(); let y=now.getFullYear();
  const examThisYear=new Date(y,5,7,23,59,59);
  if(now>examThisYear) y++;
  const target=new Date(y,5,7);
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const targetDay=new Date(y,5,7);
  const days=Math.max(0,Math.round((targetDay-today)/86400000));
  return {days, year:y, target};
}
function requestScroll(selector, block='start'){
  pendingScroll={selector,block};
  setTimeout(()=>{ if(pendingScroll && pendingScroll.selector===selector) flushPendingScroll(); }, 130);
}
function flushPendingScroll(){
  if(!pendingScroll) return;
  const {selector,block}=pendingScroll; pendingScroll=null;
  const el=document.querySelector(selector);
  if(el) el.scrollIntoView({behavior:'smooth',block});
}

/* ---------- 本地状态 ---------- */
const STORAGE_KEY='shijie_gaokao_v1';
function blankState(){ return {qstate:{},bookmarks:[],cards:{},activity:{},read:{},quizHistory:[],mistakeMeta:{},focusLog:{},tasks:[],quizWrongs:[],lastRoute:'',ui:{}}; }
let S;
S = (()=>{
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw) return blankState();
    return Object.assign(blankState(), JSON.parse(raw));
  }catch(e){ return blankState(); }
})();
function saveState(){
  try{
    if(typeof syncUIBeforeSave==='function') syncUIBeforeSave();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
  }catch(e){}
}
function todayActivity(){
  const k=dateKey();
  if(!S.activity[k]) S.activity[k]={qids:[],cardIds:[],quizSessions:0,quizCorrect:0,quizTotal:0};
  const a=S.activity[k]; a.qids=a.qids||[]; a.cardIds=a.cardIds||[];
  return a;
}
const CARD_INTERVALS=[0,1,2,4,7,15,30];
const CARD_STAGE_LABELS=['新卡','1 天','2 天','4 天','7 天','15 天','30 天'];
function cardState(id){
  const c=S.cards[id];
  return c ? {box:c.box||0,due:c.due||0,reps:c.reps||0,lapses:c.lapses||0,seen:c.seen||0} : {box:0,due:0,reps:0,lapses:0,seen:0};
}
function isCardDue(id, now=Date.now()){ const c=cardState(id); return c.seen>0 && c.due<=now; }
function dueCards(){
  if(CARDS.length) return CARDS.filter(c=>isCardDue(c.id));
  return Object.keys(S.cards||{}).filter(id=>isCardDue(id)).map(id=>({id}));
}
function computeStreak(){
  let streak=0; let d=new Date();
  const active=k=>{ const a=S.activity[k]; return !!(a && (((a.qids&&a.qids.length)||0)+((a.cardIds&&a.cardIds.length)||0)+(a.quizSessions||0)>0)); };
  if(!active(dateKey(d))) d=addDays(d,-1);
  let guard=0;
  while(active(dateKey(d)) && guard<3670){ streak++; d=addDays(d,-1); guard++; }
  return streak;
}
function dailyTasks(){
  const a=todayActivity(); const q=a.qids.length, c=a.cardIds.length, z=a.quizSessions||0;
  return [
    {key:'q', done:q>=3, cur:Math.min(q,3), target:3, title:'完成 3 道真题 / 模拟题', sub:q>=3?'今日题量已达标':`已做 ${q} 题，再完成 ${3-q} 题`, route:'bank', icon:'bank'},
    {key:'c', done:c>=5, cur:Math.min(c,5), target:5, title:'复习 5 张记忆卡片', sub:c>=5?'今日卡片已复习':`已复习 ${c} 张，再翻 ${5-c} 张`, route:'cards', icon:'cards'},
    {key:'z', done:z>=1, cur:Math.min(z,1), target:1, title:'完成 1 组知识问答', sub:z>=1?'今日检测已完成':`已完成 ${z} 组，用 5 题快速检测`, route:'quiz', icon:'quiz'}
  ];
}
function go(route){
  if(!ROUTES[route]) route='home';
  if(location.hash !== '#/'+route){ location.hash='#/'+route; }
  else { window.scrollTo({top:0,behavior:'smooth'}); renderView(route); }
}
function parseHashRoute(){
  const raw=location.hash.replace(/^#\/?/,'').split('?')[0] || 'home';
  return ROUTES[raw] ? raw : (raw === 'home' ? 'home' : 'nf');
}

/* ---------- 侧栏、顶栏与视图切换 ---------- */
function renderSideNav(){
  const groups=[
    {label:'今日学习', items:[
      {id:'home', label:'总览', icon:'home'}
    ]},
    {label:'学习资源', items:[
      {id:'knowledge', label:'知识点整理', icon:'knowledge', count:dataCount('knowledge')},
      {id:'maps', label:'思维导图', icon:'map'},
      {id:'hot', label:'高频考点', icon:'hot', count:dataCount('hot')},
      {id:'tools', label:'学习锦囊', icon:'tools', count:dataCount('formulas')}
    ]},
    {label:'练习与记忆', items:[
      {id:'bank', label:'真题模拟', icon:'bank', count:dataCount('bank')},
      {id:'quiz', label:'知识问答', icon:'quiz', count:dataCount('quiz')},
      {id:'mistakes', label:'错题本', icon:'flag'},
      {id:'cards', label:'复习卡片', icon:'cards', count:dataCount('cards')},
      {id:'curve', label:'记忆曲线', icon:'curve'}
    ]},
    {label:'学习工具', items:[
      {ask:true, label:'问AI 答疑', icon:'sparkles'},
      {id:'solver', label:'AI 解题工坊', icon:'sparkles'},
      {id:'lab', label:'互动实验室', icon:'lab'},
      {id:'focus', label:'专注番茄钟', icon:'clock'}
    ]}
  ];
  document.getElementById('sideNav').innerHTML = groups.map(g=>`
    <div class="nav-group">${g.label}</div>
    ${g.items.map(it=>it.ask
      ? `<button type="button" class="nav-link nav-ask" data-ask-open>${ic(it.icon)}<span class="nav-label">${it.label}</span><span class="nav-ask-badge">实时</span></button>`
      : `<a class="nav-link" href="#/${it.id}" data-nav="${it.id}">${ic(it.icon)}<span class="nav-label">${it.label}</span>${it.count!=null?`<span class="nav-count">${it.count}</span>`:''}</a>`).join('')}
  `).join('');
  const dock=[
    {id:'home', label:'总览', icon:'home'},
    {id:'bank', label:'题库', icon:'bank'},
    {id:'cards', label:'卡片', icon:'cards'},
    {id:'quiz', label:'问答', icon:'quiz'}
  ];
  const dockEl=document.getElementById('mobileDock');
  if(dockEl) dockEl.innerHTML = dock.map(it=>`<a class="dock-link" href="#/${it.id}" data-nav="${it.id}">${ic(it.icon,20)}<span>${it.label}</span></a>`).join('');
}
function updateChrome(){
  const meta=VIEW_KICKER[currentView]||'总览';
  const group=VIEW_GROUP[currentView]||'今日学习';
  const crumb=document.getElementById('crumbText'); if(crumb) crumb.textContent=meta;
  const cg=document.getElementById('crumbGroup'); if(cg) cg.textContent=group;
  document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('active', el.getAttribute('data-nav')===currentView));
  const g=gaokaoInfo();
  const td=document.getElementById('topDays'); if(td) td.textContent=g.days;
  const tc=document.getElementById('topCount'); if(tc) tc.title=`${g.year} 年 6 月 7 日`;
  const ts=document.getElementById('topStreak');
  if(ts) ts.innerHTML=`${ic('hot',16)}连续 <b>${computeStreak()}</b> 天`;
  const sf=document.getElementById('sideFocus');
  if(sf){
    const tasks=dailyTasks(); const done=tasks.filter(t=>t.done).length; const pct=Math.round(done/tasks.length*100); const due=dueCards().length;
    sf.innerHTML=`
      <div class="sf-top"><span>今日专注</span><b>${done} / ${tasks.length}</b></div>
      <div class="sf-bar"><span style="width:${pct}%"></span></div>
      <div class="sf-bottom"><span>${due>0?`${due} 张卡片到期`:'今日计划进行中'}</span><button class="sf-btn" data-side-action="review">开始复习 ${ic('arrowRight',12)}</button></div>`;
  }
  const sd=document.getElementById('sideDays'); if(sd) sd.textContent=g.days;
}
let renderViewSeq=0;
async function renderView(route){
  if(route !== 'nf') route = ROUTES[route] ? route : 'home';
  const seq=++renderViewSeq;
  currentView=route;
  if(route==='quiz' && typeof quizUI!=='undefined' && quizUI.phase==='playing' && (typeof quizTimer==='undefined' || !quizTimer)){
    quizUI.startTime=Date.now()-Math.max(0,Number(quizUI.elapsed)||0)*1000;
  }
  if(typeof knvStopSpeech==='function') knvStopSpeech();
  if(route!=='quiz' && typeof stopQuizTimer==='function'){
    if(typeof quizUI!=='undefined' && quizUI.phase==='playing' && quizUI.startTime){
      quizUI.elapsed=Math.max(0, Math.floor((Date.now()-quizUI.startTime)/1000));
      quizUI.startTime=0;
    }
    stopQuizTimer();
  }
  if(route!=='lab' && typeof labUI!=='undefined'){
    if(typeof labStopLoop==='function') labStopLoop();
    labUI.running=false;
  }
  if(route!=='lab' && typeof closePlotFull==='function') closePlotFull();
  updateChrome();
  if(typeof persistUI==='function') persistUI();
  const need=(route==='bank')?[]:(ROUTE_DATA[route]||[]);
  const needBank=route==='bank' && typeof ensureBankForUI==='function' && !bankAllReady() && (typeof bankUI==='undefined' || bankUI.subject==='all' || !bankSubjectReady(bankUI.subject));
  if(needBank || (need.length && typeof ensureData==='function' && need.some(k=>!dataReady(k)))){
    viewEl.innerHTML=routeLoadingHTML(route);
    const slowTimer = setTimeout(()=>{
      if(seq!==renderViewSeq || currentView!==route) return;
      const tip = viewEl.querySelector('.data-loading span:last-child');
      if(tip) tip.textContent='网络较慢，正在自动重试，请稍候…（若长时间无响应，可刷新页面）';
    }, 6000);
    try{ await (needBank ? ensureBankForUI() : ensureData(need)); clearTimeout(slowTimer); }
    catch(err){
      clearTimeout(slowTimer);
      if(seq!==renderViewSeq || currentView!==route) return;
      viewEl.innerHTML=routeErrorHTML(route);
      bindViewHandlers();
      return;
    }
    if(seq!==renderViewSeq || currentView!==route) return;
  }
  let html='';
  if(route==='nf') html=renderNotFound();
  else if(route==='home') html=renderHome();
  else if(route==='bank') html=renderBank();
  else if(route==='knowledge') html=renderKnowledge();
  else if(route==='maps') html=renderMaps();
  else if(route==='hot') html=renderHot();
  else if(route==='cards') html=renderCards();
  else if(route==='curve') html=renderCurve();
  else if(route==='quiz') html=renderQuiz();
  else if(route==='lab') html=renderLab();
  else if(route==='solver') html=renderSolver();
  else if(route==='focus') html=renderFocus();
  else if(route==='mistakes') html=renderMistakes();
  else if(route==='tools') html=renderTools();
  viewEl.innerHTML=html;
  bindViewHandlers();
  viewEl.classList.remove('view-enter'); void viewEl.offsetWidth; viewEl.classList.add('view-enter');
  flushPendingScroll();
  if(route==='lab' && typeof labAfterRender==='function') labAfterRender();
  if(route==='solver'){
    if(typeof solverAfterRender==='function') solverAfterRender();
    /* 提前后台载入知识问答，解题等待时可立即展示 */
    if(typeof ensureData==='function' && !dataReady('quiz')) ensureData(['quiz']).catch(()=>{});
  }
  if((route==='focus'||route==='mistakes') && typeof hubAfterRender==='function') hubAfterRender();
  if(route==='quiz' && typeof quizUI!=='undefined' && quizUI.phase==='playing') startQuizTimer();
  if(typeof persistUI==='function') persistUI();
}

/* ---------- 全局搜索 ---------- */
function searchHay(type, obj, q){
  const s=q.toLowerCase();
  let text='';
  if(type==='knowledge') text=[obj.title,obj.tag,obj.lead,(obj.core||[]).map(c=>c.h+' '+c.p).join(' '),(obj.pitfalls||[]).join(' '),obj.exam,obj.explain,obj.example,obj.memory].join(' ');
  else if(type==='bank') text=[obj.stem,obj.kp,obj.origin,obj.region,obj.source,obj.difficulty,typeof typeLabel==='function'?typeLabel(obj.type):obj.type,SUBJECT_MAP[obj.subject]?SUBJECT_MAP[obj.subject].name:'',(obj.options||[]).join(' '),obj.answer,obj.explanation,obj.tip].join(' ');
  else if(type==='cards') text=[obj.front,obj.back,obj.tag,obj.anchor,obj.detail].join(' ');
  else if(type==='hot') text=[obj.name,obj.forms,obj.trend,obj.action,obj.detail,obj.why,obj.trap,obj.example].join(' ');
  else if(type==='formula') text=[obj.name,obj.formula,obj.cond,obj.tip,SUBJECT_MAP[obj.subject].name].join(' ');
  else if(type==='method') text=[obj.title,obj.lead,obj.tag,(obj.steps||[]).map(s=>s.h+' '+s.p).join(' '),(obj.table||[]).map(r=>r.subject+' '+r.plan).join(' '),obj.note].join(' ');
  else if(type==='policy') text=[obj.title,obj.tag,(obj.items||[]).join(' ')].join(' ');
  return text.toLowerCase().includes(s);
}
function snippetAround(text, q, len=72){
  const t=String(text||'').replace(/\s+/g,' ').trim();
  const i=q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1;
  let start=i>20 ? i-20 : 0;
  let out=t.slice(start,start+len);
  return (start>0?'…':'')+out+(start+len<t.length?'…':'');
}
let searchBootLoading=false;
let SEARCH_MISSING=[];
function renderNotFound(){
  return `
  <div class="empty-state card nf-card">
    <div class="es-icon">${ic('compass',26)}</div>
    <h4>页面不存在</h4>
    <p>你访问的地址没有对应页面，可能是链接写错了。可以回到总览继续今天的复习。</p>
    <div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="goto" data-route="home">返回总览首页</button></div>
  </div>`;
}
function openSearch(prefill=''){
  const ov=document.getElementById('searchOverlay');
  ov.hidden=false; document.body.classList.add('no-scroll');
  const inp=document.getElementById('searchInput');
  inp.value=prefill||'';
  if(dataReady('search')){
    updateSearchResults(inp.value);
  } else {
    searchBootLoading=true;
    const body=document.getElementById('searchBody');
    if(body) body.innerHTML=searchLoadingHTML();
    ensureData(['search']).then(()=>{
      searchBootLoading=false;
      const cur=document.getElementById('searchOverlay');
      if(!cur || cur.hidden) return;
      const field=document.getElementById('searchInput');
      updateSearchResults(field ? field.value : inp.value);
    }).catch(()=>{
      searchBootLoading=false;
      const bodyEl=document.getElementById('searchBody');
      if(bodyEl) bodyEl.innerHTML='<div class="search-empty"><b>检索数据加载失败</b>请检查网络后关闭搜索重新打开。</div>';
    });
  }
  setTimeout(()=>{ inp.focus(); inp.select(); }, 30);
}
function closeSearch(){
  const ov=document.getElementById('searchOverlay');
  if(!ov || ov.hidden) return;
  if(ov.contains(document.activeElement) && document.activeElement.blur) document.activeElement.blur();
  ov.hidden=true; document.body.classList.remove('no-scroll');
}
function updateSearchResults(raw){
  const q=String(raw||'').trim();
  const body=document.getElementById('searchBody');
  if(!body) return;
  if(searchBootLoading && !dataReady('search')){ body.innerHTML=searchLoadingHTML(); return; }
  if(!q){
    body.innerHTML=`
      <div class="search-hint"><span>输入关键词，直接定位到题解、知识专题、公式、备考方法、记忆卡片和高频考点。</span></div>
      <div class="search-sugg">
        ${['函数与导数','文言文翻译','遗传规律','数列求和','喀斯特','电磁感应','细胞呼吸','光合作用','读后续写','平抛运动','等级赋分','错题复盘'].map(x=>`<button type="button" data-suggest="${x}">${x}</button>`).join('')}
      </div>`;
    return;
  }
  const groups=[];
  const kn=KNOWLEDGE.filter(k=>searchHay('knowledge',k,q)).slice(0,4);
  if(kn.length) groups.push({type:'knowledge', label:'知识点', icon:'knowledge', count:kn.length, items:kn.map(k=>({
    id:k.id, subject:k.subject, title:k.title, sub:`${SUBJECT_MAP[k.subject].name} · ${snippetAround(k.lead+' '+k.core.map(c=>c.h+'：'+c.p).join(' '),q)}`
  }))});
  const bank=BANK.filter(b=>searchHay('bank',b,q)).slice(0,4);
  if(bank.length) groups.push({type:'bank', label:'真题与模拟', icon:'bank', count:bank.length, items:bank.map(b=>{
    const _ans = Array.isArray(b.answer) ? b.answer.map(i=>LETTERS[i]).join('') : String(b.answer==null?'':b.answer).replace(/\s+/g,' ').slice(0,18);
    return { id:b.id, subject:b.subject, title:snippetAround(b.stem.replace(/\n/g,' '),q,58), sub:`${SUBJECT_MAP[b.subject].name} · ${b.origin} · ${typeLabel(b.type)}${_ans?' · 参考答案：'+_ans:''}` };
  })});
  const cards=CARDS.filter(c=>searchHay('cards',c,q)).slice(0,4);
  if(cards.length) groups.push({type:'cards', label:'复习卡片', icon:'cards', count:cards.length, items:cards.map(c=>({
    id:c.id, subject:c.subject, title:c.front, sub:`${SUBJECT_MAP[c.subject].name} · ${snippetAround(c.back,q)}`
  }))});
  const hot=HOT.filter(h=>searchHay('hot',h,q)).slice(0,4);
  if(hot.length) groups.push({type:'hot', label:'高频考点', icon:'hot', count:hot.length, items:hot.map(h=>({
    id:h.subject+'|'+h.name, subject:h.subject, title:h.name, sub:`${SUBJECT_MAP[h.subject].name} · ${snippetAround(h.trend+' '+h.action,q)}`
  }))});
  const formulas=FORMULAS.filter(f=>searchHay('formula',f,q)).slice(0,5);
  if(formulas.length) groups.push({type:'formula', label:'公式与答题模型', icon:'book', count:formulas.length, items:formulas.map(f=>({
    id:f.id, subject:f.subject, title:f.name, sub:`${SUBJECT_MAP[f.subject].name} · ${snippetAround(f.formula+' '+f.cond,q,68)}`
  }))});
  const methods=METHODS.filter(m=>searchHay('method',m,q)).slice(0,3);
  if(methods.length) groups.push({type:'method', label:'备考方法', icon:'tools', count:methods.length, items:methods.map(m=>({
    id:m.id, subject:null, title:m.title, sub:`${m.tag} · ${snippetAround(m.lead,q)}`
  }))});
  const policy=POLICY.blocks.filter(p=>searchHay('policy',p,q)).slice(0,3);
  if(policy.length) groups.push({type:'policy', label:'新高考常识', icon:'compass', count:policy.length, items:policy.map(p=>({
    id:p.id, subject:null, title:p.title, sub:`${p.tag} · ${snippetAround(p.items.join(' '),q,68)}`
  }))});
  const missNote = (typeof SEARCH_MISSING!=='undefined' && SEARCH_MISSING.length)
    ? `<div class="search-hint"><span>部分分组（${SEARCH_MISSING.map(k=>esc(DATA_LABELS[k]||k)).join('、')}）暂未加载成功，可能是网络波动。</span><button type="button" class="link-btn" data-action="search-retry">重试加载</button></div>`
    : '';
  if(!groups.length){
    body.innerHTML=`<div class="search-empty"><b>没有找到「${esc(q)}」</b>试试更短的关键词，如“导数”“文言文”“气候”“赋分”。</div>`+missNote;
    return;
  }
  body.innerHTML=groups.map(g=>`
    <div class="sr-group">
      <div class="sr-group-title">${g.label}<span>${g.count} 条</span></div>
      ${g.items.map(it=>`
        <button type="button" class="sr-item" data-sr-type="${g.type}" data-sr-id="${esc(it.id)}" style="${it.subject?subjStyle(it.subject):'--sc:#8D6423;--sc-soft:#F5EBD8'}">
          <span class="sr-icon">${ic(g.icon,15)}</span>
          <span class="sr-main"><b>${esc(it.title)}</b><span>${esc(it.sub)}</span></span>
          <span class="sr-arrow">${ic('chevronRight',15)}</span>
        </button>`).join('')}
    </div>`).join('')+missNote;
}
function openSearchResult(type, id){
  closeSearch();
  if(type==='knowledge'){
    const k=KNOWLEDGE.find(x=>x.id===id); if(!k) return;
    knowledgeUI.subject=k.subject; knowledgeUI.query=''; knowledgeUI.openId=k.id;
    go('knowledge'); requestScroll('#kn-'+k.id,'start');
  } else if(type==='bank'){
    const q=BANK.find(x=>x.id===id); if(!q) return;
    bankUI.subject=q.subject; bankUI.source='all'; bankUI.type='all'; bankUI.difficulty='all'; bankUI.status='all'; bankUI.region='all'; bankUI.query=''; bankUI.focusId=q.id; bankUI.limit=6; bankUI.drafts={};
    go('bank'); requestScroll('#q-'+q.id,'center');
  } else if(type==='cards'){
    jumpToCard(id);
  } else if(type==='hot'){
    const [sid, name]=id.split('|');
    hotUI.subject=sid; hotUI.active=Math.max(0, HOT.filter(x=>x.subject===sid).findIndex(x=>x.name===name));
    go('hot'); requestScroll('.hot-detail','center');
  } else if(type==='formula'){
    toolsUI.tab='formulas'; toolsUI.subject='all'; toolsUI.query=''; toolsUI.openId=id;
    go('tools'); requestScroll('#fm-'+id,'center');
  } else if(type==='method'){
    toolsUI.tab='methods'; toolsUI.methodId=id;
    go('tools'); requestScroll('#toolsDetail','start');
  } else if(type==='policy'){
    toolsUI.tab='policy'; toolsUI.policyId=id;
    go('tools'); requestScroll('#toolsDetail','start');
  }
}

/* ---- app-home.js ---- */
/* ================= 首页 ================= */
const homeUI = {revealDaily:false};

function dailyQuestion(){
  const now=new Date();
  const start=new Date(now.getFullYear(),0,0);
  const doy=Math.floor((now-start)/86400000);
  if(typeof HOME_DATA !== 'undefined' && HOME_DATA && Array.isArray(HOME_DATA.daily) && HOME_DATA.daily.length){
    return HOME_DATA.daily[(doy*7+3)%HOME_DATA.daily.length];
  }
  return BANK.length ? BANK[(doy*7+3)%BANK.length] : null;
}
function weekActivity(){
  const out=[]; const today=new Date();
  const wd=['日','一','二','三','四','五','六'];
  for(let i=6;i>=0;i--){
    const d=addDays(today,-i); const k=dateKey(d); const a=S.activity[k]||{};
    const total=((a.qids&&a.qids.length)||0)+((a.cardIds&&a.cardIds.length)||0)+((a.quizSessions||0)*2);
    out.push({key:k, label:i===0?'今天':'周'+wd[d.getDay()], total, isToday:i===0});
  }
  return out;
}
function renderHome(){
  const g=gaokaoInfo();
  const tr=todayActivity();
  const tasks=dailyTasks();
  const done=tasks.filter(t=>t.done).length;
  const answered=Object.keys(S.qstate||{}).length;
  const readCount=KNOWLEDGE.length ? KNOWLEDGE.filter(k=>S.read[k.id]).length : Object.keys(S.read||{}).length;
  const seenCards=CARDS.length ? CARDS.filter(c=>cardState(c.id).seen).length : Object.keys(S.cards||{}).filter(id=>S.cards[id] && S.cards[id].seen).length;
  const due=dueCards().length;
  const streak=computeStreak();
  const dq=dailyQuestion();
  const dqs=dq ? SUBJECT_MAP[dq.subject] : SUBJECTS[0];

  const previewSubjects=[];
  const preview=[];
  const hotSource=HOT.length ? HOT.slice().sort((a,b)=>b.heat-a.heat) : ((typeof HOME_DATA!=='undefined' && HOME_DATA && HOME_DATA.hot) ? HOME_DATA.hot : []);
  hotSource.forEach(h=>{
    if(preview.length<4 && !previewSubjects.includes(h.subject)){ previewSubjects.push(h.subject); preview.push(h); }
  });

  const week=weekActivity();
  const weekMax=Math.max(4, ...week.map(d=>d.total));
  const weekTotal=week.reduce((s,d)=>s+d.total,0);
  const activeDays=week.filter(d=>d.total>0).length;

  const heroPlanPct=Math.round(done/tasks.length*100);

  const subjectCards=SUBJECTS.map(s=>{
    const bankLoaded=(typeof bankAllReady==='function') ? bankAllReady() : !!BANK.length;
    const knLoaded=!!KNOWLEDGE.length;
    const qTotal=dataSubjectCount('bank',s.id);
    const knTotal=knLoaded ? KNOWLEDGE.filter(k=>k.subject===s.id).length : dataSubjectCount('knowledge',s.id);
    const ans=bankLoaded ? BANK.filter(q=>q.subject===s.id && S.qstate[q.id]).length : bankStateCountBySubject(s.id);
    const rd=knLoaded ? KNOWLEDGE.filter(k=>k.subject===s.id && S.read[k.id]).length : readStateCountBySubject(s.id);
    const pct=Math.round(ans/Math.max(1,qTotal)*100);
    return `
      <button type="button" class="subject-card" style="${subjStyle(s.id)}" data-action="open-subject" data-subject="${s.id}">
        <div class="sc-top">
          <span class="sc-mark">${esc(s.short)}</span>
          <span class="sc-name"><b>${esc(s.name)}</b><span>${esc(s.group)} · ${esc(s.full)} 分</span></span>
          <span class="sc-arrow">${ic('arrowRight',14)}</span>
        </div>
        <div class="sc-desc"><span>${esc(s.desc)}</span><em>${esc(s.focus)}</em></div>
        <div class="sc-progress">
          <div class="progress"><span style="width:${pct}%"></span></div>
        </div>
        <div class="sc-stats">
          <span>已刷 <b>${ans}/${qTotal}</b> 题</span>
          <span>已读 <b>${rd}/${knTotal}</b> 专题</span>
        </div>
      </button>`;
  }).join('');

  const planRows=tasks.map(t=>`
    <div class="plan-row ${t.done?'done':''}">
      <span class="plan-check">${ic('check',14)}</span>
      <span class="plan-main"><b>${t.title}</b><span>${t.sub}</span></span>
      <button type="button" class="link-btn" data-action="plan-go" data-route="${t.route}">${t.done?'再看一眼':'去完成'} ${ic('arrowRight',14)}</button>
    </div>`).join('');

  const dailyAns=dq ? formatBankAnswer(dq) : '';
  const dailyCard=dq ? `
    <div class="daily-card card">
      <div class="daily-meta">
        <span class="eyebrow" style="color:var(--accent)">今日一题</span>
        <span class="badge badge-soft">${fmtMonthDay(Date.now())}</span>
      </div>
      <div class="daily-q">
        <div class="q-meta" style="margin-bottom:8px">
          ${subjectBadge(dq.subject)}
          <span class="badge badge-${bankSourceClass(dq)}">${esc(dq.source)}</span>
          ${dq.region?`<span class="badge badge-soft">${esc(dq.region)}</span>`:''}
          <span class="badge badge-soft">${typeLabel(dq.type)} · ${esc(dq.difficulty)}</span>
        </div>
        <h3>${mathHTML(dq.stem)}</h3>
        ${Array.isArray(dq.options)&&dq.options.length?`<ul class="daily-opts">${dq.options.map((o,i)=>`<li${(homeUI.revealDaily&&(Array.isArray(dq.answer)?dq.answer:[dq.answer]).includes(i))?' class="on"':''}><b>${LETTERS[i]}</b><span>${mathHTML(o)}</span></li>`).join('')}</ul>`:''}
        <p>${esc(dqs.name)} · ${esc(dq.origin)} · 考点：${mathHTML(dq.kp)}</p>
      </div>
      ${homeUI.revealDaily?`
        <div class="daily-answer"><b>答案</b>${mathHTML(dailyAns)}<br><br>${mathHTML(dq.explanation)}</div>`:''}
      <div class="daily-foot">
        <button type="button" class="btn btn-primary btn-sm" data-action="toggle-daily">${homeUI.revealDaily?'收起答案':'查看答案与解析'}</button>
        <button type="button" class="link-btn" data-action="open-daily" data-qid="${dq.id}">进入题库作答 ${ic('arrowRight',14)}</button>
      </div>
    </div>` : '<div class="daily-card card"><div class="daily-q"><h3>今日一题准备中</h3></div></div>';

  return `
  <section class="hero">
    <div class="hero-copy">
      <div class="eyebrow">GaKaOO · 新高考七科复习</div>
      <h1>高考全科复习，<br><em>化繁为简</em>。</h1>
      <p class="hero-lede">语数英物化生地七科，真题、知识专题、考点、卡片与互动实验一站集齐；问AI 与 AI 解题工坊，随时把不会的题讲透。</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary btn-lg" data-action="start-review">${due>0?`开始今日复习 · ${due} 张到期`:'开始今日复习'} ${ic('arrowRight',17)}</button>
        <button type="button" class="btn btn-accent btn-lg" data-ask-open>${ic('sparkles',17)} 问AI 实时答疑</button>
        <button type="button" class="btn btn-outline btn-lg" data-action="quick-quiz">${ic('shuffle',17)} 随机测 10 题</button>
      </div>
      <div class="hero-meta">
        <span class="hero-chip"><i></i>已刷 <b>${answered}/${dataCount('bank')}</b> 题</span>
        <span class="hero-chip"><i></i>已读 <b>${readCount}/${dataCount('knowledge')}</b> 专题</span>
        <span class="hero-chip"><i></i>已复习 <b>${seenCards}/${dataCount('cards')}</b> 张卡片</span>
        <span class="hero-chip"><i></i><b>${dataCount('formulas')}</b> 条公式速查</span>
      </div>
    </div>
    <aside class="ticket" aria-label="高考倒计时与今日进度">
      <div class="ticket-top"><span>距离下一场高考</span><span>${g.year}.06.07</span></div>
      <div class="ticket-stamp">备考<br>进行中</div>
      <div class="ticket-count"><b>${g.days}</b><small>天</small></div>
      <div class="ticket-sub">${g.days===0?'今天开考，稳住节奏。':'日拱一卒，稳步向前。'}</div>
      <div class="ticket-stats">
        <div><b>${tr.qids.length + (tr.quizTotal||0)}</b><span>今日答题</span></div>
        <div><b>${tr.cardIds.length}</b><span>今日复习</span></div>
        <div><b>${streak}</b><span>连续天数</span></div>
      </div>
      <div class="ticket-progress"><span style="width:${heroPlanPct}%"></span></div>
      <div class="ticket-note"><span>今日计划完成度</span><b>${done} / ${tasks.length}</b></div>
    </aside>
  </section>

  <div class="home-grid">
    <section class="plan-card card">
      <div class="plan-top">
        <div><div class="eyebrow">今日计划</div><h3>今天，先完成这三件事</h3><p>完成后自动勾选。</p></div>
        <span class="plan-frac">${done} / ${tasks.length} 已完成</span>
      </div>
      <div class="plan-list">${planRows}</div>
    </section>
    ${dailyCard}
  </div>

  <div class="section-head">
    <div><h3>按学科复习</h3><p>每科独立题库、知识专题、考点与卡片，进入即可开始。</p></div>
    <button type="button" class="link-btn" data-action="goto-bank">查看全部题库 ${ic('arrowRight',14)}</button>
  </div>
  <div class="subject-grid">${subjectCards}</div>

  <div class="section-head">
    <div><h3>学习工具</h3><p>实验、解题、公式与记忆节奏，放在顺手的位置。</p></div>
  </div>
  <div class="home-tools">
    <button type="button" class="home-tool-card card" data-action="goto" data-route="lab">
      <span class="ht-icon">${ic('lab',22)}</span>
      <span class="ht-body"><b>互动实验室</b><span>GeoGebra 与 PhET 小窗，加上七科 24+ 本地互动实验，支持全屏。</span><em>GeoGebra · PhET · 全屏放大</em></span>
      <span class="ht-arrow">${ic('arrowRight',16)}</span>
    </button>
    <button type="button" class="home-tool-card card" data-action="goto" data-route="solver">
      <span class="ht-icon blue">${ic('sparkles',22)}</span>
      <span class="ht-body"><b>AI 解题工坊</b><span>上传题目截图或输入题干，直接读图解答；本地物理模型可生成轨迹与 v-t / x-t 图像。</span><em>图片直读 · 完整解答 · 自动作图</em></span>
      <span class="ht-arrow">${ic('arrowRight',16)}</span>
    </button>
    <button type="button" class="home-tool-card card" data-action="goto" data-route="tools">
      <span class="ht-icon gold">${ic('tools',22)}</span>
      <span class="ht-body"><b>学习锦囊</b><span>${dataCount('formulas')} 条公式速查、${dataCount('methods')} 篇学习方法，以及选科、志愿与备考健康常识。</span><em>公式速查 · 备考方法 · 高考常识</em></span>
      <span class="ht-arrow">${ic('arrowRight',16)}</span>
    </button>
    <button type="button" class="home-tool-card card" data-action="goto" data-route="curve">
      <span class="ht-icon blue">${ic('curve',22)}</span>
      <span class="ht-body"><b>记忆曲线</b><span>按间隔重复安排复习，预测未来 30 天到期卡片，把“学过”变“记住”。</span><em>间隔重复 · 到期预测 · 掌握进度</em></span>
      <span class="ht-arrow">${ic('arrowRight',16)}</span>
    </button>
  </div>

  <div class="home-bottom" style="margin-top:26px">
    <section class="home-list-card card">
      <div class="section-head" style="margin:0 0 8px">
        <div><h3 style="font-size:22px">高频考点速览</h3><p>按教研热度精选，每科取一个最值得先看的方向。</p></div>
        <button type="button" class="link-btn" data-action="goto-hot">全部 ${dataCount('hot')} 条 ${ic('arrowRight',14)}</button>
      </div>
      <div class="hot-mini">
        ${preview.map((h,i)=>`
          <button type="button" class="hot-mini-row" data-action="open-hot" data-subject="${h.subject}" data-name="${esc(h.name)}">
            <span class="hm-rank">0${i+1}</span>
            <span class="hm-main"><b>${esc(h.name)}</b><span>${esc(SUBJECT_MAP[h.subject].name)} · ${mathHTML(h.forms)}</span></span>
            <span class="hm-heat" aria-label="热度 ${h.heat} / 5">${[1,2,3,4,5].map(n=>`<i class="${n<=h.heat?'on':''}"></i>`).join('')}</span>
          </button>`).join('')}
      </div>
    </section>
    <section class="rhythm-card card">
      <div class="rhythm-head">
        <div><div class="eyebrow">记忆节奏</div><h3>最近 7 天</h3><p>答题、翻卡与问答都会计入学习轨迹。</p></div>
        <button type="button" class="link-btn" data-action="goto-curve">记忆曲线 ${ic('arrowRight',14)}</button>
      </div>
      <div class="week-bars" aria-label="最近七天学习活动">
        ${week.map(d=>`<div class="week-col ${d.isToday?'today':''}"><span class="week-count">${d.total}</span><span class="week-bar" style="height:${d.total>0?Math.max(12,Math.round(d.total/weekMax*100)):5}%"></span><span class="week-label">${d.label}</span></div>`).join('')}
      </div>
      <div class="rhythm-foot">
        <span>7 天累计 <b class="mono">${weekTotal}</b> 次学习动作 · 活跃 <b class="mono">${activeDays}</b> 天</span>
        <span>${due>0?`${due} 张卡片待复习`:'当前无到期卡片'}</span>
      </div>
    </section>
  </div>`;
}

/* ---- app-study.js ---- */
/* ================= 真题模拟题库 ================= */
const bankUI = {subject:'math', source:'all', region:'all', type:'all', difficulty:'all', status:'all', query:'', limit:6, focusId:null, drafts:{}};
const BANK_REGIONS = ['全国','北京','天津','河北','山西','内蒙古','辽宁','吉林','黑龙江','上海','江苏','浙江','安徽','福建','江西','山东','河南','湖北','湖南','广东','广西','海南','重庆','四川','贵州','云南','西藏','陕西','甘肃','青海','宁夏','新疆'];
function bankRegion(q){ return (q && q.region) || '全国'; }
function bankSourceClass(q){ return q.source==='真题'?'real':(q.source==='月考'||q.source==='名校'?'exam':'sim'); }

function formatBankAnswer(q){
  if(q.options && q.options.length){
    if(Array.isArray(q.answer)) return q.answer.map(i=>`${LETTERS[i]}．${q.options[i]}`).join('　');
    return `${LETTERS[q.answer]}．${q.options[q.answer]}`;
  }
  return String(q.answer == null ? '' : q.answer);
}
function bankMatchesStatus(id){
  const st=S.qstate[id];
  if(bankUI.status==='all') return true;
  if(bankUI.status==='todo') return !st;
  if(bankUI.status==='wrong') return !!st && ['wrong','review','viewed'].includes(st.status);
  if(bankUI.status==='done') return !!st && ['correct','mastered'].includes(st.status);
  if(bankUI.status==='bookmarked') return S.bookmarks.includes(id);
  return true;
}
function bankFiltered(){
  const query=bankUI.query.trim().toLowerCase();
  let list=BANK.filter(q=>{
    if(bankUI.subject!=='all' && q.subject!==bankUI.subject) return false;
    if(bankUI.source!=='all' && q.source!==bankUI.source) return false;
    if(bankUI.region!=='all' && bankRegion(q)!==bankUI.region) return false;
    if(bankUI.type!=='all' && q.type!==bankUI.type) return false;
    if(bankUI.difficulty!=='all' && q.difficulty!==bankUI.difficulty) return false;
    if(!bankMatchesStatus(q.id)) return false;
    if(query){
      const hay=[q.stem,q.kp,q.origin,q.region||'',q.source||'',q.difficulty||'',q.explanation,q.tip||'',(q.options||[]).join(' '),SUBJECT_MAP[q.subject].name,typeLabel(q.type)].join(' ').toLowerCase();
      if(!hay.includes(query)) return false;
    }
    return true;
  });
  if(bankUI.focusId){
    const idx=list.findIndex(q=>q.id===bankUI.focusId);
    if(idx>=0){
      /* 定位题直接提到队首渲染，不把 limit 撑大到原索引（否则随机抽题可能一次渲染上千张卡片） */
      if(bankUI.limit<1) bankUI.limit=6;
      if(idx>0) list.unshift(list.splice(idx,1)[0]);
    }
  }
  return list;
}
function bankStatusTag(q){
  const st=S.qstate[q.id]; if(!st) return '';
  if(st.status==='correct') return `<span class="q-status ok">${ic('check',13)} 回答正确</span>`;
  if(st.status==='wrong') return `<span class="q-status bad">${ic('close',13)} 回答错误 · 待订正</span>`;
  if(st.status==='mastered') return `<span class="q-status ok">自评已掌握</span>`;
  if(st.status==='review') return `<span class="q-status bad">待巩固</span>`;
  return `<span class="q-status neutral">已看答案 · 待自评</span>`;
}
function renderBankCard(q){
  const s=SUBJECT_MAP[q.subject]; const st=S.qstate[q.id]; const answered=!!st;
  const bookmarked=S.bookmarks.includes(q.id);
  const hasOptions=Array.isArray(q.options)&&q.options.length>0;
  const draft=bankUI.drafts[q.id];
  const selectedVal=answered ? st.selected : draft;
  const isSelected=i=>Array.isArray(selectedVal) ? selectedVal.includes(i) : selectedVal===i;
  let optionsHtml='';
  if(hasOptions){
    optionsHtml=`<div class="q-options">${q.options.map((opt,i)=>{
      let cls='';
      if(answered){
        const isAns=Array.isArray(q.answer) ? q.answer.includes(i) : q.answer===i;
        if(isAns) cls=' correct'; else if(isSelected(i)) cls=' wrong';
      } else if(isSelected(i)) cls=' selected';
      return `<button type="button" class="opt${cls}" data-action="pick-option" data-qid="${q.id}" data-index="${i}" ${answered?'disabled':''}><span class="opt-letter">${LETTERS[i]}</span><span>${mathHTML(opt)}</span></button>`;
    }).join('')}</div>`;
  }
  let actionsHtml='';
  if(!answered){
    if(hasOptions){
      const hasDraft=Array.isArray(draft)?draft.length>0:draft!=null;
      actionsHtml=`
        <button type="button" class="btn btn-primary" data-action="submit-answer" data-qid="${q.id}" ${hasDraft?'':'disabled'}>提交答案 ${ic('arrowRight',15)}</button>
        <span class="q-hint">${q.type==='multi'?'可多选，选定后提交':'选出你认为正确的选项，再提交'}</span>`;
    } else {
      actionsHtml=`
        <button type="button" class="btn btn-primary" data-action="reveal-answer" data-qid="${q.id}">${ic('book',16)} 查看答案与解析</button>
        <span class="q-hint">建议先在草稿纸完成作答，再对照参考答案自评</span>`;
    }
  } else {
    actionsHtml=`
      <button type="button" class="btn btn-outline btn-sm" data-action="retry-question" data-qid="${q.id}">${ic('rotate',14)} 重做本题</button>
      <span class="q-hint">作答记录已保存在本机，可随时回看</span>`;
  }
  let selfAssess='';
  if(answered && !hasOptions){
    selfAssess=`
      <div class="self-assess">
        <span>对照参考答案自评：</span>
        <button type="button" class="btn btn-sm ${st.status==='mastered'?'btn-primary':'btn-outline'}" data-action="self-assess" data-qid="${q.id}" data-status="mastered">${ic('check',14)} 已经掌握</button>
        <button type="button" class="btn btn-sm ${st.status==='review'?'btn-accent':'btn-outline'}" data-action="self-assess" data-qid="${q.id}" data-status="review">${ic('flag',14)} 仍需巩固</button>
      </div>`;
  }
  const answerPanel=answered?`
    <div class="answer-panel">
      <div class="ans-head">
        <h4>${ic('check',17)} 答案与解析</h4>
        <span class="badge badge-${bankSourceClass(q)}">${esc(q.origin)}</span>
      </div>
      <div class="ans-answer">${mathHTML(formatBankAnswer(q))}</div>
      <div class="ans-explain">${mathHTML(q.explanation)}</div>
      ${q.tip?`<div class="ans-tip">${ic('bulb',16)}<div><b>破题提示：</b>${mathHTML(q.tip)}</div></div>`:''}
      ${selfAssess}
    </div>`:'';
  return `
    <article class="q-card ${bankUI.focusId===q.id?'focus':''}" id="q-${q.id}" style="${subjStyle(q.subject)}">
      <div class="q-top">
        <div class="q-meta">
          ${subjectBadge(q.subject)}
          <span class="badge badge-${bankSourceClass(q)}">${esc(q.source)}</span>
          ${q.region?`<span class="badge badge-soft">${esc(q.region)}</span>`:''}
          <span class="badge badge-soft">${typeLabel(q.type)}</span>
          <span class="badge badge-soft">${esc(q.difficulty)}</span>
          <span class="q-origin">${esc(q.origin)}</span>
        </div>
        <button type="button" class="q-bookmark ${bookmarked?'active':''}" data-action="toggle-bookmark" data-qid="${q.id}" aria-label="${bookmarked?'取消收藏':'收藏本题'}" title="${bookmarked?'取消收藏':'收藏本题'}">${ic('bookmark',16)}</button>
      </div>
      <div class="q-kp-row">
        <span class="q-kp">${ic('target',13)} 考点：${mathHTML(q.kp)}</span>
        ${bankStatusTag(q)}
      </div>
      <div class="q-stem">${mathHTML(q.stem)}</div>
      ${optionsHtml}
      <div class="q-actions">${actionsHtml}<button type="button" class="btn btn-soft btn-sm q-ask-btn" data-ask-qid="${q.id}">${ic('sparkles',14)} 问AI讲思路</button></div>
      ${answerPanel}
    </article>`;
}
function bankResultsHTML(){
  const list=bankFiltered();
  const visible=list.slice(0, bankUI.limit);
  if(!list.length){
    return `
      <div class="empty-state card">
        <div class="es-icon">${ic('bank',26)}</div>
        <h4>这个筛选条件下暂时没有题目</h4>
        <p>可以放宽筛选条件或换关键词。当前题库共 ${dataCount('bank')} 道，覆盖七科高考真题、名校题与模拟题。</p>
        <div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="clear-bank-filters">清空筛选条件</button></div>
      </div>`;
  }
  return `
    <div class="result-bar">
      <span>找到 <b>${list.length}</b> 道题 · 当前显示 <b>${visible.length}</b> 道${bankUI.focusId?' · 已定位到目标题目':''}</span>
      <span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <button type="button" class="link-btn" data-action="bank-random">${ic('shuffle',14)} 从结果里随机抽一题</button>
      </span>
    </div>
    ${visible.map(renderBankCard).join('')}
    ${list.length>visible.length?`<div class="load-more-wrap"><button type="button" class="btn btn-outline" data-action="bank-load-more">加载更多（还有 ${list.length-visible.length} 题）${ic('chevronDown',15)}</button></div>`:''}`;
}
function updateBankResults(keepId){
  const wrap=document.getElementById('bankResults'); if(!wrap) return;
  const before=keepId && document.getElementById('q-'+keepId) ? document.getElementById('q-'+keepId).getBoundingClientRect().top : null;
  wrap.innerHTML=bankResultsHTML();
  const clearBtn=document.getElementById('clearBankFilters');
  if(clearBtn){
    const has=bankUI.subject!=='all'||bankUI.source!=='all'||bankUI.region!=='all'||bankUI.type!=='all'||bankUI.difficulty!=='all'||bankUI.status!=='all'||String(bankUI.query||'').trim()!=='';
    clearBtn.style.display=has?'':'none';
  }
  if(keepId && before!=null){
    const after=document.getElementById('q-'+keepId);
    if(after){
      const rect=after.getBoundingClientRect();
      if(rect.top<80 || rect.bottom>window.innerHeight){
        after.scrollIntoView({behavior:'smooth', block:'center'});
      } else {
        const delta=rect.top-before;
        if(Math.abs(delta)>3) window.scrollBy(0,delta);
      }
    }
  }
  if(typeof persistUISoon==='function') persistUISoon();
}
function renderBank(){
  const bs=(typeof SITE_META!=='undefined' && SITE_META && SITE_META.bankStats) ? SITE_META.bankStats : {};
  const totalCount=Number(bs.total)||dataCount('bank')||BANK.length;
  const doneCount=Object.keys(S.qstate||{}).length;
  const wrongCount=Object.keys(S.qstate||{}).filter(id=>S.qstate[id] && ['wrong','review','viewed'].includes(S.qstate[id].status)).length;
  const realCount=bs.real!=null?Number(bs.real):BANK.filter(q=>q.source==='真题').length;
  const eliteCount=bs.elite!=null?Number(bs.elite):BANK.filter(q=>q.source==='名校').length;
  const subjCount=bs.subjective!=null?Number(bs.subjective):BANK.filter(q=>['fill','solve','writing'].includes(q.type)).length;
  const midCount=bs.mid!=null?Number(bs.mid):BANK.filter(q=>q.difficulty==='中档').length;
  const hardCount=bs.hard!=null?Number(bs.hard):BANK.filter(q=>q.difficulty==='压轴').length;
  const bankSubs=SUBJECTS.filter(s=>typeof BANK_SUBJECTS==='undefined'||BANK_SUBJECTS.includes(s.id));
  const subPills=`<button type="button" class="sub-pill ${bankUI.subject==='all'?'on':''}" data-action="bank-filter" data-key="subject" data-val="all"><i style="background:var(--green)"></i>全部</button>`+
    bankSubs.map(s=>`<button type="button" class="sub-pill ${bankUI.subject===s.id?'on':''}" style="${subjStyle(s.id)}" data-action="bank-filter" data-key="subject" data-val="${s.id}"><i></i>${esc(s.name)}</button>`).join('');
  const sourceBtns=[['all','全部'],['真题','真题'],['名校','名校'],['月考','月考'],['模拟','模拟']].map(([v,l])=>`<button type="button" class="${bankUI.source===v?'on':''}" data-action="bank-filter" data-key="source" data-val="${v}">${l}</button>`).join('');
  const regionOptions=BANK_REGIONS.map(r=>`<option value="${r}" ${bankUI.region===r?'selected':''}>${r==='all'?'全部地区':r}</option>`).join('');
  const hasFilter=bankUI.subject!=='all'||bankUI.source!=='all'||bankUI.region!=='all'||bankUI.type!=='all'||bankUI.difficulty!=='all'||bankUI.status!=='all'||bankUI.query.trim()!=='';
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">练习 · 题库</div>
        <h2>真题模拟</h2>
        <p>七科共 ${totalCount} 道，其中解答题每科不少于 1000 道。题目均按新高考题型整理：英语覆盖阅读理解、七选五、完形填空、语法填空、应用文写作与读后续写；数学、物理、化学、生物、地理以近年高三名校联考与模拟卷为主，删去旧大纲题型；语文覆盖现代文阅读、文言文、古代诗歌、语言文字运用、名篇名句默写与写作。可按学科、来源、地区、题型与难度筛选，选择题即时判分，其余题型可查看参考答案并自评。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${totalCount}</b><span>题目总数</span></div>
        <div class="pstat"><b>${subjCount}</b><span>填空/解答</span></div>
        <div class="pstat"><b>${midCount}</b><span>中档题</span></div>
        <div class="pstat"><b>${hardCount}</b><span>压轴题</span></div>
        <div class="pstat"><b>${realCount}</b><span>高考真题</span></div>
        <div class="pstat"><b>${eliteCount}</b><span>名校题</span></div>
        <div class="pstat"><b>${doneCount}</b><span>已作答</span></div>
      </div>
    </div>
    <div class="filter-panel card">
      <div class="filter-top">
        <div class="search-box">${ic('search',17)}<input id="bankSearch" type="search" placeholder="搜索题干、考点、来源、地区或解析关键词…" value="${esc(bankUI.query)}" autocomplete="off"></div>
        <div class="seg" role="group" aria-label="题目来源">${sourceBtns}</div>
        <div class="filter-selects">
          <span class="select-wrap"><select data-bank-select="region" aria-label="地区">
            ${regionOptions}
          </select></span>
          <span class="select-wrap"><select data-bank-select="type" aria-label="题型">
            <option value="all" ${bankUI.type==='all'?'selected':''}>全部题型</option>
            <option value="single" ${bankUI.type==='single'?'selected':''}>单选</option>
            <option value="multi" ${bankUI.type==='multi'?'selected':''}>多选</option>
            <option value="fill" ${bankUI.type==='fill'?'selected':''}>填空</option>
            <option value="solve" ${bankUI.type==='solve'?'selected':''}>解答</option>
            <option value="writing" ${bankUI.type==='writing'?'selected':''}>写作</option>
          </select></span>
          <span class="select-wrap"><select data-bank-select="difficulty" aria-label="难度">
            <option value="all" ${bankUI.difficulty==='all'?'selected':''}>全部难度</option>
            <option value="基础" ${bankUI.difficulty==='基础'?'selected':''}>基础</option>
            <option value="中档" ${bankUI.difficulty==='中档'?'selected':''}>中档</option>
            <option value="压轴" ${bankUI.difficulty==='压轴'?'selected':''}>压轴</option>
          </select></span>
          <span class="select-wrap"><select data-bank-select="status" aria-label="作答状态">
            <option value="all" ${bankUI.status==='all'?'selected':''}>全部状态</option>
            <option value="todo" ${bankUI.status==='todo'?'selected':''}>未做</option>
            <option value="wrong" ${bankUI.status==='wrong'?'selected':''}>错题 / 待巩固</option>
            <option value="done" ${bankUI.status==='done'?'selected':''}>已掌握</option>
            <option value="bookmarked" ${bankUI.status==='bookmarked'?'selected':''}>已收藏</option>
          </select></span>
          <button type="button" id="clearBankFilters" class="btn btn-outline btn-sm" data-action="clear-bank-filters" style="${hasFilter?'':'display:none'}">${ic('close',13)} 清空筛选</button>
        </div>
      </div>
      <div class="subject-pills">${subPills}</div>
    </div>
    <div class="bank-notice card">
      <span class="bn-ico">${ic('info',17)}</span>
      <p><b>来源与难度说明：</b>题目来自公开高考真题、高三名校联考及各省市模拟卷，保留原卷题干、选项、参考答案与解析，并按新高考学科考点重新归类；来源字段取自原卷页面，缺失时统一标注为公开题库；难度按题型、题干与解析复杂度估算，如与官方答案或原卷评分标准不一致，请以原卷为准。</p>
    </div>
    <div id="bankResults">${bankResultsHTML()}</div>`;
}
async function openBankQuestion(id){
  const sid=(typeof bankSubjectFromId==='function' && bankSubjectFromId(id)) || ((typeof bankUI!=='undefined' && bankUI.subject && bankUI.subject!=='all') ? bankUI.subject : '');
  if(typeof ensureBankSubject==='function' && sid && !bankSubjectReady(sid)) await ensureBankSubject(sid).catch(()=>{});
  else if(typeof ensureData==='function' && !dataReady('bank')) await ensureData(['bank']).catch(()=>{});
  const q=BANK.find(x=>x.id===id); if(!q){ if(typeof toast==='function') toast('题目加载失败，请稍后重试','flag'); return; }
  Object.assign(bankUI,{subject:q.subject, source:'all', region:'all', type:'all', difficulty:'all', status:'all', query:'', focusId:q.id, limit:6, drafts:{}});
  go('bank'); requestScroll('#q-'+q.id,'center');
}

/* ================= 知识点整理 ================= */
const knowledgeUI = {subject:'all', query:'', openId:undefined};

function knowledgeFiltered(){
  const q=knowledgeUI.query.trim().toLowerCase();
  return KNOWLEDGE.filter(k=>{
    if(knowledgeUI.subject!=='all' && k.subject!==knowledgeUI.subject) return false;
    if(!q) return true;
    const hay=[k.title,k.tag,k.lead,k.explain,k.example,k.memory,(k.core||[]).map(c=>c.h+' '+c.p).join(' '),(k.formulas||[]).join(' '),(k.pitfalls||[]).join(' '),k.exam,SUBJECT_MAP[k.subject].name].join(' ').toLowerCase();
    return hay.includes(q);
  });
}
function knTocHTML(list){
  if(!list.length) return `<div class="kn-toc-title"><span>章节目录</span><span>0 个专题</span></div><div style="padding:10px 8px;font-size:12px;color:var(--muted)">没有匹配的专题</div>`;
  let lastSubject='';
  const items=list.map(k=>{
    const s=SUBJECT_MAP[k.subject];
    let head='';
    if(knowledgeUI.subject==='all' && k.subject!==lastSubject){
      head=`<div class="kn-toc-group">${esc(s.name)}</div>`;
      lastSubject=k.subject;
    }
    return `${head}<button type="button" class="kn-toc-item ${knowledgeUI.openId===k.id?'on':''}" style="${subjStyle(k.subject)}" data-action="open-kn" data-id="${k.id}"><i></i><span>${esc(k.title)}</span>${S.read[k.id]?`<span class="toc-read" title="已读"></span>`:''}</button>`;
  }).join('');
  return `<div class="kn-toc-title"><span>章节目录</span><span>${list.length} 个专题</span></div>${items}`;
}
/* ---------- 知识点微课讲解视频 ---------- */
let knvSpeechOn = true, knvSpeechKey = '';
function knvMeta(id){ return (typeof KN_VIDEOS !== 'undefined' && KN_VIDEOS) ? KN_VIDEOS[id] : null; }
function knvFmt(sec){ sec = Math.max(0, Math.round(Number(sec) || 0)); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
function knvSlideIndex(v, t){
  if(!v || !v.slides || !v.slides.length) return 0;
  for(let i = 0; i < v.slides.length; i++){ if(t >= v.slides[i].start && t < v.slides[i].end) return i; }
  return v.slides.length - 1;
}
function knvStopSpeech(){
  try{ if(typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){}
  knvSpeechKey = '';
}
function knvPlayerEl(id){ return document.getElementById('knv-' + id); }
function knvPartFmt(sec){ sec = Math.max(0, Math.round(Number(sec) || 0)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = String(sec % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${String(m).padStart(2, '0')}:${ss}`; }
function knvShortPart(t, i){ t = String(t || '').replace(/\s+/g, ' ').trim(); if(!t) return `第 ${i + 1} 集`; return t.length > 20 ? t.slice(0, 20) + '…' : t; }
function knvEmbedURL(o, cid, page){
  return `https://player.bilibili.com/player.html?aid=${encodeURIComponent(o.aid)}&bvid=${encodeURIComponent(o.bvid)}&cid=${encodeURIComponent(cid || o.cid)}&page=${Number(page) || 1}&high_quality=1&danmaku=0&autoplay=0`;
}
function knvOnlineHTML(k){
  const o = (typeof KN_ONLINE !== 'undefined' && KN_ONLINE) ? KN_ONLINE[k.id] : null;
  if(!o || !o.bvid || !o.aid || !o.cid) return '';
  const parts = (o.parts && o.parts.length > 1) ? o.parts : [{ p: 1, cid: o.cid, t: o.durationSec, title: '' }];
  const first = parts[0];
  const embed = knvEmbedURL(o, first.cid, first.p);
  const watch = `https://www.bilibili.com/video/${encodeURIComponent(o.bvid)}/`;
  const durText = knvPartFmt(first.t || o.durationSec);
  const partPicker = parts.length > 1 ? `<label class="knv-part-pick"><span>选集</span><select data-knv-part="${k.id}" aria-label="切换视频分集">${parts.map((p, i) => `<option value="${i}"${i === 0 ? ' selected' : ''}>P${p.p || i + 1} · ${esc(knvShortPart(p.title, i))}（${knvPartFmt(p.t)}）</option>`).join('')}</select></label>` : '';
  return `
    <div class="knv-online" id="knv-${k.id}" style="${subjStyle(k.subject)}">
      <div class="knv-head">
        <div class="knv-head-main"><span class="knv-eyebrow">${ic('play',13)} 名师讲解视频 · 哔哩哔哩</span><b>${esc(k.title)}</b></div>
        <span class="knv-meta">B站公开课 · 站内播放</span>
      </div>
      <div class="knv-online-frame">
        <iframe src="${embed}" title="${esc(o.title)}" loading="lazy" allow="fullscreen; picture-in-picture; encrypted-media"></iframe>
      </div>
      <div class="knv-online-bar">
        <div class="knv-online-info"><b>${esc(o.title)}</b><span>来源：哔哩哔哩 · UP主：${esc(o.author||'高中名师')}${parts.length > 1 ? ` · 共 ${parts.length} 集` : ''} · 时长 <span class="knv-dur" data-knv-dur="${k.id}">${durText}</span></span></div>
        <div class="knv-online-actions">
          ${partPicker}
          <a class="knv-btn" data-knv-watch="${k.id}" href="${watch}" target="_blank" rel="noopener">在 B 站打开</a>
          <button type="button" class="knv-btn" data-action="knv-online-full" data-id="${k.id}">⤢ 全屏观看</button>
        </div>
      </div>
      <p class="knv-online-tip">${ic('info',13)} 视频为哔哩哔哩站内嵌入的现成公开讲解${parts.length > 1 ? '，多集视频可在“选集”中切换' : ''}；若网络或平台策略导致无法播放，可点击“在 B 站打开”，或先阅读下方“核心讲解、典例示范与记忆口诀”。</p>
    </div>`;
}
function knvVideoHTML(k){
  const online = knvOnlineHTML(k); if(online) return online;
  const v = knvMeta(k.id); if(!v || !v.slides || !v.slides.length) return '';
  const s0 = v.slides[0];
  const chips = v.slides.map((s, i) => `<button type="button" data-action="knv-jump" data-id="${k.id}" data-start="${s.start}" data-idx="${i}" class="${i===0?'on':''}"><b>${String(i+1).padStart(2,'0')}</b>${esc(s.label)}</button>`).join('');
  return `
    <div class="knv-player" id="knv-${k.id}" data-vid="${k.id}" style="${subjStyle(k.subject)}">
      <div class="knv-head">
        <div class="knv-head-main"><span class="knv-eyebrow">${ic('play',13)} 微课讲解视频</span><b>${esc(k.title)}</b></div>
        <span class="knv-meta">${v.slides.length} 个分镜 · ${knvFmt(v.dur)} · 站内播放</span>
      </div>
      <div class="knv-stage">
        <video class="knv-screen" data-knv-video="${k.id}" playsinline preload="none" aria-label="${esc(k.title)} 讲解视频"></video>
        <button type="button" class="knv-bigplay" data-action="knv-play" data-id="${k.id}">
          <span class="knv-bigplay-ico">▶</span><b>播放微课</b><em>${v.slides.length} 个分镜 · ${knvFmt(v.dur)} · 可开语音讲解</em>
        </button>
      </div>
      <div class="knv-bar">
        <button type="button" class="knv-btn knv-main" data-action="knv-toggle" data-id="${k.id}">▶ 播放</button>
        <span class="knv-time"><b data-knv-cur="${k.id}">00:00</b> / ${knvFmt(v.dur)}</span>
        <input class="knv-seek" type="range" min="0" max="${v.dur}" step="0.1" value="0" data-knv-seek="${k.id}" aria-label="播放进度">
        <select class="knv-speed" data-knv-speed="${k.id}" aria-label="播放速度"><option value="0.8">0.8×</option><option value="1" selected>1.0×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select>
        <button type="button" class="knv-btn knv-narr on" data-action="knv-narr" data-id="${k.id}" aria-pressed="true">语音讲解：开</button>
        <button type="button" class="knv-btn" data-action="knv-full" data-id="${k.id}">⤢ 全屏</button>
      </div>
      <div class="knv-caption">
        <div class="knv-cap-head"><span class="knv-chapter">分镜 01 / ${String(v.slides.length).padStart(2,'0')}</span><b class="knv-cap-title">${esc(s0.title)}</b></div>
        <p class="knv-cap-text">${mathHTML(s0.text)}</p>
        <div class="knv-chips">${chips}</div>
      </div>
    </div>`;
}
function knvEnsureSrc(id){
  const root = knvPlayerEl(id), v = knvMeta(id); if(!root || !v) return null;
  const video = root.querySelector('.knv-screen'); if(!video) return null;
  if(!video.getAttribute('src')){ video.setAttribute('src', v.src); video.load(); }
  const sel = root.querySelector('[data-knv-speed]'); if(sel) video.playbackRate = Number(sel.value) || 1;
  return video;
}
function knvUpdateCaption(id, idx, force){
  const root = knvPlayerEl(id), v = knvMeta(id); if(!root || !v) return;
  const s = v.slides[Math.max(0, Math.min(v.slides.length - 1, idx))]; if(!s) return;
  if(!force && root.dataset.slideIdx === String(idx)) return;
  root.dataset.slideIdx = String(idx);
  const ch = root.querySelector('.knv-chapter'); if(ch) ch.textContent = `分镜 ${String(idx+1).padStart(2,'0')} / ${String(v.slides.length).padStart(2,'0')}`;
  const ti = root.querySelector('.knv-cap-title'); if(ti) ti.textContent = s.title;
  const tx = root.querySelector('.knv-cap-text'); if(tx) tx.innerHTML = mathHTML(s.text || '（本页无补充文字）');
  root.querySelectorAll('.knv-chips button').forEach((b, i) => b.classList.toggle('on', i === idx));
}
function knvSpeak(id, idx){
  if(!knvSpeechOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const root = knvPlayerEl(id), v = knvMeta(id); if(!root || !v) return;
  const video = root.querySelector('.knv-screen'); if(!video || video.paused || video.ended) return;
  const s = v.slides[idx]; if(!s || !s.narr) return;
  const key = id + ':' + idx; if(knvSpeechKey === key) return;
  knvSpeechKey = key;
  try{
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(s.narr);
    u.lang = 'zh-CN'; u.rate = 1.08; u.pitch = 1;
    const vs = window.speechSynthesis.getVoices() || [];
    const zh = vs.find(x => /^zh[-_]CN/i.test(x.lang || '')) || vs.find(x => /^zh/i.test(x.lang || '')) || vs.find(x => /chinese|中文/i.test(x.name || ''));
    if(zh) u.voice = zh;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function knvSync(id){
  const root = knvPlayerEl(id), v = knvMeta(id); if(!root || !v) return;
  const video = root.querySelector('.knv-screen'); if(!video) return;
  const t = Number(video.currentTime) || 0;
  const cur = root.querySelector('[data-knv-cur]'); if(cur) cur.textContent = knvFmt(t);
  const seek = root.querySelector('[data-knv-seek]'); if(seek && document.activeElement !== seek) seek.value = String(Math.min(v.dur, t));
  const btn = root.querySelector('[data-action="knv-toggle"]');
  if(btn){
    if(video.ended) btn.textContent = '↻ 重播';
    else if(!video.paused) btn.textContent = '⏸ 暂停';
    else btn.textContent = '▶ 播放';
  }
  const idx = knvSlideIndex(v, t);
  knvUpdateCaption(id, idx, false);
}
function knvToggle(id, shouldPlay){
  const v = knvMeta(id); if(!v) return;
  const video = knvEnsureSrc(id); if(!video) return;
  const root = knvPlayerEl(id);
  if(shouldPlay){
    root.classList.add('is-started'); root.classList.remove('is-ended');
    if(video.ended || video.currentTime >= (v.dur - 0.08)){ try{ video.currentTime = 0; }catch(e){} knvSpeechKey = ''; }
    const p = video.play();
    if(p && p.catch) p.catch(() => { toast('视频暂时无法播放，请刷新页面后重试', 'bulb'); });
  } else {
    video.pause();
  }
}
function knvSeek(id, t, forcePlay){
  const v = knvMeta(id); if(!v) return;
  const video = knvEnsureSrc(id); if(!video) return;
  const root = knvPlayerEl(id); if(root) root.classList.add('is-started');
  const apply = () => {
    try{ video.currentTime = Math.max(0, Math.min(Number(t) || 0, Math.max(0, v.dur - 0.05))); }catch(e){}
    knvSpeechKey = '';
    const idx = knvSlideIndex(v, Number(t) || 0);
    knvUpdateCaption(id, idx, true); knvSync(id);
    if(forcePlay && video.paused){ const p = video.play(); if(p && p.catch) p.catch(()=>{}); }
    if(!video.paused && !video.ended) knvSpeak(id, idx);
  };
  if(video.readyState >= 1) apply();
  else video.addEventListener('loadedmetadata', apply, { once: true });
}
function knvSetNarration(on){
  knvSpeechOn = !!on;
  document.querySelectorAll('[data-action="knv-narr"]').forEach(b => {
    b.classList.toggle('on', knvSpeechOn); b.setAttribute('aria-pressed', knvSpeechOn ? 'true' : 'false');
    b.textContent = knvSpeechOn ? '语音讲解：开' : '语音讲解：关';
  });
  if(!knvSpeechOn) knvStopSpeech();
  else {
    document.querySelectorAll('.knv-player').forEach(root => {
      const id = root.dataset.vid; const video = root.querySelector('.knv-screen');
      if(video && !video.paused && !video.ended){ const v = knvMeta(id); if(v){ knvSpeechKey = ''; knvSpeak(id, knvSlideIndex(v, video.currentTime)); } }
    });
  }
}
function knvFull(id){
  const root = knvPlayerEl(id); if(!root) return;
  if(document.fullscreenElement === root){ document.exitFullscreen && document.exitFullscreen(); return; }
  const req = root.requestFullscreen || root.webkitRequestFullscreen;
  if(req){ const p = req.call(root); if(p && p.catch) p.catch(() => toast('当前浏览器不允许全屏，可使用系统全屏', 'bulb')); }
  else toast('当前浏览器不支持全屏播放', 'bulb');
}
function handleKnvClick(el, action){
  if(!action || !action.startsWith('knv-')) return false;
  const id = el.dataset.id; if(!id) return true;
  if(action === 'knv-play'){ const video = knvEnsureSrc(id); const root = knvPlayerEl(id); if(root) root.classList.add('is-started'); const p = video ? video.play() : null; if(p && p.catch) p.catch(()=>toast('视频暂时无法播放，请刷新页面后重试','bulb')); return true; }
  if(action === 'knv-toggle'){ const video = knvEnsureSrc(id); if(video) knvToggle(id, video.paused || video.ended); return true; }
  if(action === 'knv-jump'){ knvSeek(id, Number(el.dataset.start) || 0, false); return true; }
  if(action === 'knv-narr'){ knvSetNarration(!knvSpeechOn); return true; }
  if(action === 'knv-full'){ knvFull(id); return true; }
  if(action === 'knv-online-full'){
    const root = knvPlayerEl(id);
    if(root && document.fullscreenElement === root && document.exitFullscreen){
      const q = document.exitFullscreen(); if(q && q.catch) q.catch(()=>{});
      return true;
    }
    if(root && root.requestFullscreen){
      const p = root.requestFullscreen();
      if(p && p.catch) p.catch(()=>toast('当前浏览器未允许网页全屏，可使用浏览器全屏（F11）观看','bulb'));
    } else { toast('当前浏览器不支持网页全屏，请按 F11 使用浏览器全屏','bulb'); }
    return true;
  }
  return false;
}
function handleKnvInput(t){
  if(!t || !t.dataset || !t.dataset.knvSeek) return false;
  const id = t.dataset.knvSeek; const v = knvMeta(id); if(!v) return true;
  const video = knvEnsureSrc(id); if(!video) return true;
  try{ video.currentTime = Math.max(0, Math.min(Number(t.value) || 0, Math.max(0, v.dur - 0.05))); }catch(e){}
  knvSpeechKey = ''; const idx = knvSlideIndex(v, video.currentTime); knvUpdateCaption(id, idx, true);
  return true;
}
function handleKnvChange(t){
  if(t && t.dataset && t.dataset.knvPart){
    const id = t.dataset.knvPart; const o = (typeof KN_ONLINE !== 'undefined' && KN_ONLINE) ? KN_ONLINE[id] : null;
    const part = o && o.parts ? o.parts[Number(t.value)] : null; const root = knvPlayerEl(id);
    if(!part || !root) return true;
    const iframe = root.querySelector('iframe'); if(iframe) iframe.src = knvEmbedURL(o, part.cid, part.p);
    const dur = root.querySelector('[data-knv-dur]'); if(dur) dur.textContent = knvPartFmt(part.t);
    const watch = root.querySelector('[data-knv-watch]'); if(watch) watch.href = `https://www.bilibili.com/video/${encodeURIComponent(o.bvid)}/?p=${part.p}`;
    return true;
  }
  if(!t || !t.dataset || !t.dataset.knvSpeed) return false;
  const id = t.dataset.knvSpeed; const root = knvPlayerEl(id); if(root){ const video = root.querySelector('.knv-screen'); if(video) video.playbackRate = Number(t.value) || 1; }
  return true;
}
function onKnvMedia(video, ev){
  const root = video.closest ? video.closest('.knv-player') : null; if(!root) return;
  const id = root.dataset.vid; const v = knvMeta(id); if(!v) return;
  if(ev === 'play'){
    root.classList.add('is-playing', 'is-started'); root.classList.remove('is-ended');
    const btn = root.querySelector('[data-action="knv-toggle"]'); if(btn) btn.textContent = '⏸ 暂停';
    knvSpeechKey = ''; knvSpeak(id, knvSlideIndex(v, video.currentTime));
  } else if(ev === 'pause'){
    root.classList.remove('is-playing'); knvStopSpeech(); knvSync(id);
  } else if(ev === 'ended'){
    root.classList.remove('is-playing'); root.classList.add('is-ended'); knvStopSpeech(); knvSync(id);
  } else if(ev === 'timeupdate'){
    knvSync(id); knvSpeak(id, knvSlideIndex(v, video.currentTime));
  } else if(ev === 'seeked'){
    knvSpeechKey = ''; knvSync(id); if(!video.paused && !video.ended) knvSpeak(id, knvSlideIndex(v, video.currentTime));
  } else if(ev === 'loadedmetadata'){
    const sel = root.querySelector('[data-knv-speed]'); if(sel) video.playbackRate = Number(sel.value) || 1;
    knvSync(id);
  }
}
function initKnvEvents(){
  if(window.__knvEventsBound) return; window.__knvEventsBound = true;
  const host = document.getElementById('view'); if(!host) return;
  ['play', 'pause', 'timeupdate', 'ended', 'seeked', 'loadedmetadata'].forEach(ev => {
    host.addEventListener(ev, e => { if(e.target && e.target.matches && e.target.matches('.knv-screen')) onKnvMedia(e.target, ev); }, true);
  });
  document.addEventListener('fullscreenchange', () => {
    document.querySelectorAll('.knv-player, .knv-online').forEach(p => {
      const isFull = (document.fullscreenElement === p);
      const btn = p.querySelector('[data-action="knv-full"]'); if(btn) btn.textContent = isFull ? '⤡ 退出全屏' : '⤢ 全屏';
      const ob = p.querySelector('[data-action="knv-online-full"]'); if(ob) ob.textContent = isFull ? '⤡ 退出全屏（Esc）' : '⤢ 全屏观看';
    });
    });
}
function knCardBody(k){
  const isRead=!!S.read[k.id];
  return `
    <p class="kn-lead">${mathHTML(k.lead)}</p>
    ${knvVideoHTML(k)}
    <div class="core-grid">${(k.core||[]).map(c=>`<div class="core-item"><h4>${mathHTML(c.h)}</h4><p>${mathHTML(c.p)}</p></div>`).join('')}</div>
    ${k.formulas&&k.formulas.length?`<div class="formula-box"><h4>FORMULAS · 关键公式与表达</h4>${k.formulas.map(f=>`<div>${mathHTML(f)}</div>`).join('')}</div>`:''}
    <div class="kn-note kn-pitfall"><h4>${ic('flag',15)} 易错提醒</h4><ul>${(k.pitfalls||[]).map(p=>`<li>${mathHTML(p)}</li>`).join('')}</ul></div>
    <div class="kn-note kn-exam"><h4>${ic('target',15)} 高考链接</h4><div>${mathHTML(k.exam)}</div></div>
    ${k.explain?`<div class="kn-note kn-explain"><h4>${ic('book',15)} 详细讲解：把概念真正讲透</h4><p>${mathHTML(k.explain)}</p></div>`:''}
    ${k.example?`<div class="kn-note kn-example"><h4>${ic('edit',15)} 典例示范：放进题目里怎么用</h4><p>${mathHTML(k.example)}</p></div>`:''}
    ${k.memory?`<div class="kn-note kn-memory"><h4>${ic('bulb',15)} 记忆口诀 / 复习路线</h4><p>${mathHTML(k.memory)}</p></div>`:''}
    <div class="kn-card-foot">
      <span>建议用时 ${k.time} 分钟 · 关键词：${esc(k.tag)}</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn btn-sm btn-soft" data-ask-kid="${k.id}">${ic('sparkles',14)} 问AI讲透</button>
        <button type="button" class="btn btn-sm ${isRead?'btn-soft':'btn-primary'}" data-action="toggle-read" data-id="${k.id}">${isRead?`${ic('check',14)} 已读 · 点击取消`:'标记为已读'}</button>
        <button type="button" class="btn btn-sm btn-outline" data-action="kn-to-bank" data-subject="${k.subject}">去刷本科题目</button>
      </div>
    </div>`;
}
function knMainHTML(list){
  if(!list.length){
    return `
      <div class="empty-state card">
        <div class="es-icon">${ic('knowledge',26)}</div>
        <h4>没有找到匹配的知识专题</h4>
        <p>试试更短的关键词，例如“函数”“文言文”“遗传”“气候”，或者切换到其他学科。</p>
        <div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="kn-clear-search">清空搜索</button></div>
      </div>`;
  }
  const banner=knowledgeUI.subject!=='all'
    ? (()=>{ const s=SUBJECT_MAP[knowledgeUI.subject]; const read=list.filter(k=>S.read[k.id]).length; return `
        <div class="kn-subject-banner" style="${subjStyle(s.id)}">
          <span class="ks-mark">${esc(s.short)}</span>
          <div class="ks-text"><h3>${esc(s.name)} · 知识梳理</h3><p>${esc(s.desc)} · 复习重点：${esc(s.focus)}</p></div>
          <span class="ks-stat">已读 ${read} / ${list.length}</span>
        </div>`; })()
    : `<div class="kn-subject-banner" style="--sc:#0071E3;--sc-soft:#E8F2FF"><span class="ks-mark">全</span><div class="ks-text"><h3>全科知识图谱</h3><p>七大学科、${KNOWLEDGE.length} 个专题；先建立框架，再逐个专题落实核心概念与易错点。</p></div><span class="ks-stat">共 ${list.length} 个专题</span></div>`;
  const cards=list.map((k,i)=>`
    <article class="kn-card ${knowledgeUI.openId===k.id?'open':''} ${S.read[k.id]?'is-read':''}" id="kn-${k.id}" style="${subjStyle(k.subject)}">
      <button type="button" class="kn-head" data-action="toggle-kn" data-id="${k.id}" aria-expanded="${knowledgeUI.openId===k.id}">
        <span class="kn-num">${String(i+1).padStart(2,'0')}</span>
        <span class="kn-title-wrap">
          <span class="kn-tags">
            <span class="kn-tag">${esc(SUBJECT_MAP[k.subject].name)} · ${esc(k.tag)}</span>
            <span class="kn-time">建议 ${k.time} 分钟</span>
            ${S.read[k.id]?`<span class="kn-read-flag">${ic('check',12)} 已读</span>`:''}
          </span>
          <h3>${esc(k.title)}</h3>
        </span>
        <span class="kn-toggle">${ic('chevronDown',16)}</span>
      </button>
      <div class="kn-body" data-kn-body="${esc(k.id)}">${knowledgeUI.openId===k.id?knCardBody(k):''}</div>
    </article>`).join('');
  return banner+cards;
}
function ensureOpenKnowledge(list){
  if(!list.length){ knowledgeUI.openId=null; return; }
  if(knowledgeUI.openId===undefined) knowledgeUI.openId=list[0].id;
  else if(knowledgeUI.openId!==null && !list.some(k=>k.id===knowledgeUI.openId)) knowledgeUI.openId=list[0].id;
}
function updateKnowledgeContent(){
  if(typeof knvStopSpeech==='function') knvStopSpeech();
  let list=knowledgeFiltered();
  ensureOpenKnowledge(list);
  const toc=document.getElementById('knToc'); const main=document.getElementById('knMain');
  if(toc) toc.innerHTML=knTocHTML(list);
  if(main) main.innerHTML=knMainHTML(list);
  if(typeof persistUISoon==='function') persistUISoon();
}
function renderKnowledge(){
  const list=knowledgeFiltered();
  ensureOpenKnowledge(list);
  const readCount=KNOWLEDGE.filter(k=>S.read[k.id]).length;
  const totalTime=KNOWLEDGE.reduce((s,k)=>s+(Number(k.time)||0),0);
  const subPills=`<button type="button" class="sub-pill ${knowledgeUI.subject==='all'?'on':''}" data-action="kn-subject" data-val="all"><i style="background:var(--green)"></i>全部</button>`+
    SUBJECTS.map(s=>`<button type="button" class="sub-pill ${knowledgeUI.subject===s.id?'on':''}" style="${subjStyle(s.id)}" data-action="kn-subject" data-val="${s.id}"><i></i>${esc(s.name)}</button>`).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">学习 · 知识</div>
        <h2>知识点整理</h2>
        <p>每个专题配<strong>现成讲解视频</strong>（站内直接播放、可全屏），按「核心梳理 → 公式表达 → 易错提醒 → 高考链接 → 详细讲解 → 典例示范 → 记忆口诀」逐层展开；左侧目录可跳转，读后标记已读。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${KNOWLEDGE.length}</b><span>专题 · 均配现成讲解视频</span></div>
        <div class="pstat"><b>${readCount}</b><span>已读专题</span></div>
        <div class="pstat"><b>${totalTime}</b><span>建议总分钟</span></div>
      </div>
    </div>
    <div class="filter-panel card">
      <div class="filter-top" style="margin-bottom:12px">
        <div class="search-box">${ic('search',17)}<input id="knSearch" type="search" placeholder="搜索专题标题、概念、公式或易错点…" value="${esc(knowledgeUI.query)}" autocomplete="off"></div>
        <button type="button" id="knClearBtn" class="btn btn-outline btn-sm ${knowledgeUI.query.trim()?'':'hidden'}" data-action="kn-clear-search">${ic('close',13)} 清空搜索</button>
      </div>
      <div class="subject-pills">${subPills}</div>
    </div>
    <div class="kn-layout">
      <aside class="kn-toc card" id="knToc" aria-label="章节目录">${knTocHTML(list)}</aside>
      <div class="kn-main" id="knMain">${knMainHTML(list)}</div>
    </div>`;
}

/* ================= 思维导图 ================= */
const mapUI = {subject:'chinese', collapsed:{}, selected:{type:'branch', bi:0, ci:null}, zoom:1};
const MAP_COLORS=['#1D4ED8','#9A6B2F','#6B5BA8','#2E7D74'];
const MAP_BRANCH_Y=[88,260,432,604];
const MAP_ROOT_Y=346;

function mapSelectedKey(){ return mapUI.selected.type+'-'+(mapUI.selected.bi==null?'':mapUI.selected.bi)+'-'+(mapUI.selected.ci==null?'':mapUI.selected.ci); }
function buildMindmapSVG(){
  const map=MAPS[mapUI.subject];
  const centerParts=String(map.center).split('·').map(x=>x.trim());
  const mainTitle=centerParts[0]||map.center;
  const subTitle=centerParts[1]||'';
  const sel=mapUI.selected;
  let paths='', nodes='';
  nodes+=`<g class="map-node root ${sel.type==='root'?'sel':''}" data-action="map-root" role="button" tabindex="0" aria-label="中心主题：${esc(map.center)}">
    <rect x="26" y="${MAP_ROOT_Y-40}" width="172" height="80" rx="19" fill="#1D1D1F" stroke="${sel.type==='root'?'#2997FF':'rgba(255,255,255,.14)'}" stroke-width="${sel.type==='root'?2.4:1.2}"/>
    <text x="112" y="${MAP_ROOT_Y-5}" text-anchor="middle" font-family="'SF Pro Display',-apple-system,'Noto Sans SC',sans-serif" font-size="19" font-weight="700" fill="#FFFFFF">${esc(mainTitle)}</text>
    ${subTitle?`<text x="112" y="${MAP_ROOT_Y+17}" text-anchor="middle" font-size="11.5" fill="rgba(255,255,255,.62)" letter-spacing="1">${esc(subTitle)}</text>`:''}
  </g>`;
  map.branches.forEach((b,bi)=>{
    const by=MAP_BRANCH_Y[bi]; const color=MAP_COLORS[bi%MAP_COLORS.length];
    const collapsed=!!mapUI.collapsed[bi];
    const branchSel=sel.type==='branch'&&sel.bi===bi;
    const anyLeafSel=sel.type==='leaf'&&sel.bi===bi;
    paths+=`<path d="M198 ${MAP_ROOT_Y} C248 ${MAP_ROOT_Y}, 248 ${by}, 296 ${by}" fill="none" stroke="${color}" stroke-opacity="${(branchSel||anyLeafSel)?'.9':'.42'}" stroke-width="${(branchSel||anyLeafSel)?'2.4':'1.8'}"/>`;
    nodes+=`<g class="map-node branch ${branchSel?'sel':''}" data-action="map-branch" data-bi="${bi}" role="button" tabindex="0" aria-label="分支：${esc(b.name)}${collapsed?'，已收起':'，已展开'}">
      <rect x="296" y="${by-23}" width="164" height="46" rx="14" fill="${branchSel?color+'24':'#FFFFFF'}" stroke="${color}" stroke-width="${branchSel?2.4:1.4}"/>
      <circle cx="313" cy="${by}" r="4" fill="${color}"/>
      <text x="325" y="${by+5}" font-size="14.5" font-weight="600" fill="#1D1D1F">${esc(b.name)}</text>
      <text x="444" y="${by+4.5}" text-anchor="end" font-family="'DM Mono',monospace" font-size="11" fill="${color}">${collapsed?'+'+b.children.length:'−'}</text>
    </g>`;
    if(!collapsed){
      b.children.forEach((c,ci)=>{
        const ly=by+(ci-1)*54;
        const leafSel=sel.type==='leaf'&&sel.bi===bi&&sel.ci===ci;
        paths+=`<path d="M460 ${by} C512 ${by}, 512 ${ly}, 560 ${ly}" fill="none" stroke="${color}" stroke-opacity="${leafSel?'.95':'.38'}" stroke-width="${leafSel?'2.4':'1.6'}"/>`;
        nodes+=`<g class="map-node leaf ${leafSel?'sel':''}" data-action="map-leaf" data-bi="${bi}" data-ci="${ci}" role="button" tabindex="0" aria-label="要点：${esc(c.name)}">
          <rect x="560" y="${ly-19}" width="286" height="38" rx="11" fill="${leafSel?color+'22':'#FFFFFF'}" stroke="${leafSel?color:'#D2D2D7'}" stroke-width="${leafSel?2.2:1.1}"/>
          <circle cx="577" cy="${ly}" r="3" fill="${color}"/>
          <text x="589" y="${ly+4.8}" font-size="13.5" font-weight="${leafSel?'700':'500'}" fill="${leafSel?'#1D1D1F':'#424245'}">${esc(c.name)}</text>
        </g>`;
      });
    }
  });
  return `<svg viewBox="0 0 880 696" role="img" aria-label="${esc(map.center)}思维导图">${paths}${nodes}</svg>`;
}
function mapMathText(src){
  let t=String(src||'');
  t=t.replace(/\\\(|\\\)|\\\[|\\\]/g,'');
  t=t.replace(/\^\\circ/g,'°');
  const greek={alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',pi:'π',rho:'ρ',sigma:'σ',varepsilon:'ε',varphi:'φ',phi:'φ',Phi:'Φ'};
  t=t.replace(/\\(alpha|beta|gamma|delta|Delta|theta|lambda|mu|nu|pi|rho|sigma|varepsilon|varphi|phi|Phi)(?![A-Za-z])/g,(m,x)=>greek[x]||x);
  const sym={cdot:'·',cdots:'…',times:'×',pm:'±',mp:'∓',ge:'≥',le:'≤',approx:'≈',sim:'∼',Rightarrow:'⇒',langle:'⟨',rangle:'⟩',infty:'∞'};
  t=t.replace(/\\(cdot|cdots|times|pm|mp|ge|le|approx|sim|Rightarrow|langle|rangle|infty)(?![A-Za-z])/g,(m,x)=>sym[x]||x);
  t=t.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,'($1)/($2)');
  t=t.replace(/\\frac\s*([0-9A-Za-z])\s*([0-9A-Za-z])/g,'($1/$2)');
  t=t.replace(/\\sqrt\s*\{([^{}]*)\}/g,'√($1)');
  t=t.replace(/\\sqrt\s+([A-Za-z0-9])/g,'√$1');
  t=t.replace(/\\(?:vec|overline|overleftarrow)\s*\{([^{}]*)\}/g,'$1⃗');
  t=t.replace(/\\(?:vec|overline|overleftarrow)\s+([A-Za-z])/g,'$1⃗');
  t=t.replace(/\\(?:bar|hat|tilde)\s*\{([^{}]*)\}/g,'$1');
  t=t.replace(/\\(?:bar|hat|tilde)\s+([A-Za-z])/g,(m,x)=>x+({bar:'̄',hat:'̂',tilde:'̃'}[m.match(/\\(bar|hat|tilde)/)[1]]));
  const sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾','n':'ⁿ','i':'ⁱ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','o':'ᵒ','p':'ᵖ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ'};
  const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','=':'₌','(':'₍',')':'₎','a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ'};
  const conv=(s,map,mark)=>Array.from(s).map(ch=>map[ch]||ch).join('');
  const supOK=s=>Array.from(s).every(ch=>sup[ch]);
  const subOK=s=>Array.from(s).every(ch=>sub[ch]);
  t=t.replace(/\^\{([^{}]+)\}|\^([0-9A-Za-z+\-])/g,(m,a,b)=>{const q=a||b; return supOK(q)?conv(q,sup):'^('+q+')';});
  t=t.replace(/_\{([^{}]+)\}|_([0-9A-Za-z])/g,(m,a,b)=>{const q=a||b; return subOK(q)?conv(q,sub):'_('+q+')';});
  t=t.replace(/\\(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|ln|lg|log|exp|max|min|lim|gcd|Delta)(?![A-Za-z])/g,'$1');
  t=t.replace(/Δ\s+/g,'Δ');
  t=t.replace(/\\[,;! ]/g,'').replace(/\\([a-zA-Z]+)/g,'$1').replace(/\\/g,'');
  return t.replace(/[ \t]+/g,' ').trim();
}
function mapLeafMeta(sid, name){
  const d=(typeof MAP_LEAF_DETAIL!=='undefined' && MAP_LEAF_DETAIL[sid] && MAP_LEAF_DETAIL[sid][name]) || null;
  let kns=[];
  if(d && Array.isArray(d.kns)) kns=d.kns.map(id=>KNOWLEDGE.find(k=>k.id===id)).filter(Boolean);
  if(!kns.length){
    const hit=KNOWLEDGE.find(k=>k.subject===sid && (k.title.includes(name) || name.includes(k.title.split('：')[0])));
    if(hit) kns=[hit];
  }
  return {meta:d, kns};
}
function mapKnHTML(k){
  if(!k) return '';
  const mf=(t)=>mathHTML(mapMathText(t));
  const core=(k.core||[]).map(x=>`<li><b>${mf(x.h)}</b>${mf(x.p)}</li>`).join('');
  const pit=(k.pitfalls||[]).length?`<div class="map-kn-row"><b>易错提醒</b>${mf((k.pitfalls||[]).join('；'))}</div>`:'';
  return `<div class="map-kn-box">
    <div class="map-sec-label">${ic('knowledge',13)} 对应知识点精讲</div>
    <div class="map-kn-title">${esc(k.title)}</div>
    <div class="map-kn-lead">${mf(k.lead||'')}</div>
    ${core?`<ul class="map-kn-core">${core}</ul>`:''}
    ${k.exam?`<div class="map-kn-row"><b>高考怎么考</b>${mf(k.exam)}</div>`:''}
    ${pit}
    ${k.memory?`<div class="map-kn-row"><b>记忆口诀</b>${mf(k.memory)}</div>`:''}
  </div>`;
}
function mapSideHTML(){
  const map=MAPS[mapUI.subject]; const s=SUBJECT_MAP[mapUI.subject]; const sel=mapUI.selected;
  let title='', desc='', pathHtml='', chips='', detailHtml='', kns=[];
  if(sel.type==='leaf' && map.branches[sel.bi] && map.branches[sel.bi].children[sel.ci]){
    const b=map.branches[sel.bi]; const c=b.children[sel.ci];
    const matched=mapLeafMeta(mapUI.subject,c.name); kns=matched.kns;
    title=c.name; desc=c.desc; pathHtml=`${esc(map.center)} <span>/</span> ${esc(b.name)} <span>/</span> ${esc(c.name)}`;
    if(matched.meta && matched.meta.p && matched.meta.p.length){
      detailHtml=`<div class="map-detail"><div class="map-sec-label">${ic('book',13)} 详细讲解</div>${matched.meta.p.map(x=>`<p>${mathHTML(mapMathText(x))}</p>`).join('')}</div>`;
    }
    if(kns[0]) detailHtml+=mapKnHTML(kns[0]);
    chips=b.children.map((cc,ci)=>`<button type="button" class="map-child-chip ${ci===sel.ci?'on':''}" data-action="map-leaf" data-bi="${sel.bi}" data-ci="${ci}">${esc(cc.name)}</button>`).join('');
  } else if(sel.type==='branch' && map.branches[sel.bi]){
    const b=map.branches[sel.bi];
    title=b.name; desc=`这一分支包含 ${b.children.length} 个关键要点。点击导图右侧的末级节点查看详细讲解与对应知识点，也可以在下方直接选择。`;
    pathHtml=`${esc(map.center)} <span>/</span> ${esc(b.name)}`;
    chips=b.children.map((cc,ci)=>`<button type="button" class="map-child-chip" data-action="map-leaf" data-bi="${sel.bi}" data-ci="${ci}">${esc(cc.name)}</button>`).join('');
  } else {
    title=map.center; desc=`${map.sub}。先看四个分支，再逐一展开末级要点，把零散的知识连成一张可以调用的网。点击任意要点可查看详细讲解，并精准跳转到对应知识点专题。`;
    pathHtml=`${esc(map.center)} <span>/</span> 总览`;
    chips=map.branches.map((b,bi)=>`<button type="button" class="map-child-chip" data-action="map-branch" data-bi="${bi}">${esc(b.name)}</button>`).join('');
  }
  const collapsedCount=Object.keys(mapUI.collapsed).filter(k=>mapUI.collapsed[k]).length;
  const primary=kns[0];
  const related=kns.length>1?`<div class="map-kn-related"><span>相关专题：</span>${kns.slice(1).map(k=>`<button type="button" data-action="map-open-knowledge" data-subject="${mapUI.subject}" data-kid="${k.id}">${esc(k.title)}</button>`).join('')}</div>`:'';
  const openBtn=primary
    ? `<button type="button" class="btn btn-primary" data-action="map-open-knowledge" data-subject="${mapUI.subject}" data-kid="${primary.id}">${ic('knowledge',16)} 打开对应知识点</button>`
    : `<button type="button" class="btn btn-primary" data-action="map-to-knowledge" data-subject="${mapUI.subject}">${ic('knowledge',16)} 打开${esc(s.name)}知识点</button>`;
  return `
    <div class="eyebrow">当前节点 · ${esc(s.name)}</div>
    <h3>${esc(title)}</h3>
    <p class="map-desc">${mathHTML(desc)}</p>
    <div class="map-path">${pathHtml}</div>
    ${chips?`<div class="map-children">${chips}</div>`:''}
    ${primary?`<div class="map-jump-top">
      <div><small>已匹配知识点专题</small><b>${esc(primary.title)}</b></div>
      <button type="button" class="btn btn-primary btn-sm" data-action="map-open-knowledge" data-subject="${mapUI.subject}" data-kid="${primary.id}">打开对应知识点 →</button>
    </div>`:''}
    ${related}
    ${detailHtml}
    <div class="map-stats">
      <div class="map-stat"><b>${map.branches.length}</b><span>知识分支</span></div>
      <div class="map-stat"><b>${map.branches.reduce((n,b)=>n+b.children.length,0)}</b><span>末级要点</span></div>
      <div class="map-stat"><b>${collapsedCount}</b><span>已收起</span></div>
    </div>
    <div class="map-side-actions">
      ${openBtn}
      <button type="button" class="btn btn-outline" data-action="map-to-bank" data-subject="${mapUI.subject}">${ic('bank',16)} 去刷${esc(s.name)}题目</button>
    </div>`;
}
function renderMaps(){
  const map=MAPS[mapUI.subject]; const s=SUBJECT_MAP[mapUI.subject];
  const subPills=SUBJECTS.map(x=>`<button type="button" class="sub-pill ${mapUI.subject===x.id?'on':''}" style="${subjStyle(x.id)}" data-action="map-subject" data-val="${x.id}"><i></i>${esc(x.name)}</button>`).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">学习 · 图谱</div>
        <h2>思维导图</h2>
        <p>每科一张「4 大分支 × 3 个要点」结构图，共 84 个末级要点。点分支展开或收起；点要点在右侧看详细讲解，并可一键跳到对应知识点。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${SUBJECTS.length}</b><span>学科图谱</span></div>
        <div class="pstat"><b>4</b><span>每科分支</span></div>
        <div class="pstat"><b>12</b><span>每科要点</span></div>
      </div>
    </div>
    <div class="map-toolbar"><div class="subject-pills">${subPills}</div></div>
    <div class="map-layout">
      <section class="map-stage card" style="${subjStyle(mapUI.subject)}">
        <div class="map-top">
          <div class="map-title"><i></i>${esc(map.center)}<span class="badge badge-soft" style="margin-left:4px">${esc(map.sub)}</span></div>
          <div class="map-actions">
            <span class="map-zoom" role="group" aria-label="导图缩放">
              <button type="button" class="btn btn-sm btn-outline" data-action="map-zoom" data-val="out" aria-label="缩小导图">−</button>
              <b id="mapZoomVal">${Math.round((mapUI.zoom||1)*100)}%</b>
              <button type="button" class="btn btn-sm btn-outline" data-action="map-zoom" data-val="in" aria-label="放大导图">＋</button>
              <button type="button" class="btn btn-sm btn-outline" data-action="map-zoom" data-val="fit" aria-label="恢复适应宽度">适应</button>
            </span>
            <button type="button" class="btn btn-sm btn-outline" data-action="map-expand">${ic('layers',14)} 全部展开</button>
            <button type="button" class="btn btn-sm btn-outline" data-action="map-collapse">全收分支</button>
            <button type="button" class="btn btn-sm btn-outline" data-action="map-reset">${ic('rotate',13)} 重置</button>
          </div>
        </div>
        <div class="map-scroll"><div class="map-canvas" style="min-width:${Math.round(740*(mapUI.zoom||1))}px">${buildMindmapSVG()}</div></div>
        <div class="map-legend">
          <span><i style="background:#1D1D1F"></i>中心主题</span>
          <span><i style="background:#1D4ED8"></i>知识分支</span>
          <span><i style="background:#FFFFFF;border:1px solid #D2D2D7"></i>末级要点</span>
          <span style="margin-left:auto">点击分支收起 / 展开 · 点击要点看详解 · 手机可左右滑动或用 ＋ / － 缩放导图</span>
        </div>
      </section>
      <aside class="map-side card" id="mapSide" style="${subjStyle(mapUI.subject)}">${mapSideHTML()}</aside>
    </div>`;
}

/* 选中分支/要点后把节点横向滚进可视区（手机端导图默认只露出左侧一部分） */
function centerMapSelected(){
  const sc=document.querySelector('.map-scroll'); if(!sc) return;
  const el=document.querySelector('.map-node.sel') || document.querySelector('.map-node.root'); if(!el) return;
  const sr=sc.getBoundingClientRect(), er=el.getBoundingClientRect();
  if(er.left < sr.left || er.right > sr.right){
    sc.scrollLeft += (er.left - sr.left) - Math.max(0,(sr.width - er.width)/2);
  }
}

/* ================= 高频考点 ================= */
const hotUI = {subject:'chinese', active:0};

function hotDetailHTML(list, idx, sid){
  const h=list[idx]; const s=SUBJECT_MAP[sid];
  return `
    <div class="hd-top">
      <span class="eyebrow">高频考点 · ${esc(s.name)}</span>
      <span class="hd-num">TOP ${String(idx+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}</span>
    </div>
    <h3>${esc(h.name)}</h3>
    <div class="hd-heat"><span>热度估算</span><span class="bars">${[1,2,3,4,5].map(n=>`<i class="${n<=h.heat?'on':''}"></i>`).join('')}</span><span>${h.heat} / 5</span></div>
    <div class="hd-block"><label>${ic('target',13)} 常见题型</label><p>${mathHTML(h.forms)}</p></div>
    <div class="hd-block"><label>${ic('curve',13)} 命题趋势</label><p>${mathHTML(h.trend)}</p></div>
    <div class="hd-block"><label>${ic('flag',13)} 拿分动作</label><p>${mathHTML(h.action)}</p></div>
    ${h.why?`<div class="hd-block"><label>${ic('target',13)} 为什么高频 / 考什么</label><p>${mathHTML(h.why)}</p></div>`:''}
    ${h.trap?`<div class="hd-block"><label>${ic('close',13)} 常见失分陷阱</label><p>${mathHTML(h.trap)}</p></div>`:''}
    ${h.example?`<div class="hd-block"><label>${ic('edit',13)} 真题示例与答题示范</label><p>${mathHTML(h.example)}</p></div>`:''}
    ${h.detail?`<div class="hd-block"><label>${ic('book',13)} 详细讲解与复习路径</label><p>${mathHTML(h.detail)}</p></div>`:''}
    <div class="hd-actions">
      <button type="button" class="btn btn-white btn-sm" data-ask-hot>${ic('sparkles',15)} 问AI拆考点</button>
      <button type="button" class="btn btn-white btn-sm" data-action="hot-to-bank" data-subject="${sid}">${ic('bank',15)} 去刷本科题目</button>
      <button type="button" class="btn btn-ghost-light btn-sm" data-action="hot-to-map" data-subject="${sid}">${ic('map',15)} 看思维导图</button>
    </div>`;
}
function renderHot(){
  const list=HOT.filter(h=>h.subject===hotUI.subject);
  if(hotUI.active<0 || hotUI.active>=list.length) hotUI.active=0;
  const s=SUBJECT_MAP[hotUI.subject];
  const subPills=SUBJECTS.map(x=>`<button type="button" class="sub-pill ${hotUI.subject===x.id?'on':''}" style="${subjStyle(x.id)}" data-action="hot-subject" data-val="${x.id}"><i></i>${esc(x.name)}</button>`).join('');
  const rows=list.map((h,i)=>`
    <button type="button" class="hot-row ${i===hotUI.active?'on':''}" data-action="hot-pick" data-index="${i}">
      <span class="hr-rank">${String(i+1).padStart(2,'0')}</span>
      <span class="hr-main"><b>${mathHTML(h.name)}</b><span>${mathHTML(h.forms)}</span></span>
      <span class="hr-heat" aria-label="热度 ${h.heat} / 5">${[1,2,3,4,5].map(n=>`<i class="${n<=h.heat?'on':''}"></i>`).join('')}</span>
      <span class="hr-arrow">${ic('chevronRight',16)}</span>
    </button>`).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">学习 · 考点</div>
        <h2>高频考点</h2>
        <p>按学科拆解高频方向：常见题型、命题趋势、拿分动作、易错陷阱、真题示范与详解。热度为教研经验估算，用于安排复习优先级，非官方统计。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${HOT.length}</b><span>高频方向</span></div>
        <div class="pstat"><b>${new Set(HOT.map(h=>h.subject)).size}</b><span>学科覆盖</span></div>
        <div class="pstat"><b>5 级</b><span>教研热度</span></div>
      </div>
    </div>
    <div class="map-toolbar"><div class="subject-pills">${subPills}</div></div>
    <div class="hot-layout" style="${subjStyle(hotUI.subject)}">
      <section class="hot-rank card" aria-label="${esc(s.name)}高频考点列表">${rows}</section>
      <aside class="hot-detail" id="hotDetail">${hotDetailHTML(list, hotUI.active, hotUI.subject)}</aside>
    </div>
    <div class="hot-note card">
      <div class="hn-icon">${ic('info',19)}</div>
      <div>
        <h4>热度说明 · 怎么用这张榜</h4>
        <p>热度为教研经验估算，不等同官方统计。建议先用高频考点搭骨架，再回到知识专题与真题落实，最后用错题和卡片补齐薄弱点。</p>
      </div>
    </div>`;
}

/* ---- app-memory.js ---- */
/* ================= 复习卡片 ================= */
const cardsUI = {subject:'all', status:'all', index:0, flipped:false, shuffledIds:null};

function getCardDeck(){
  let arr=CARDS.filter(c=>{
    if(cardsUI.subject!=='all' && c.subject!==cardsUI.subject) return false;
    const cs=cardState(c.id);
    if(cardsUI.status==='due') return cs.seen>0 && cs.due<=Date.now();
    if(cardsUI.status==='new') return !cs.seen;
    if(cardsUI.status==='mastered') return cs.box>=4;
    return true;
  });
  if(cardsUI.shuffledIds){
    const pos=new Map(cardsUI.shuffledIds.map((id,i)=>[id,i]));
    arr.sort((a,b)=>(pos.has(a.id)?pos.get(a.id):9999)-(pos.has(b.id)?pos.get(b.id):9999));
  }
  return arr;
}
function cardNextPreview(cs, grade){
  if(grade==='forgot') return '10 分钟后';
  if(grade==='fuzzy'){ const b=Math.max(1, Math.min(6, cs.box||1)); return `${CARD_INTERVALS[b]} 天后再见`; }
  const b=cs.box===0?2:Math.min(6, cs.box+1); return `${CARD_INTERVALS[b]} 天后再见`;
}
function gradeRowHTML(cs){
  return `
    <div class="grade-row">
      <button type="button" class="grade-btn forgot" data-action="grade-card" data-grade="forgot"><b>${ic('close',14)} 忘了</b><span>${cardNextPreview(cs,'forgot')}复习</span></button>
      <button type="button" class="grade-btn fuzzy" data-action="grade-card" data-grade="fuzzy"><b>${ic('bulb',14)} 有点印象</b><span>${cardNextPreview(cs,'fuzzy')}</span></button>
      <button type="button" class="grade-btn easy" data-action="grade-card" data-grade="easy"><b>${ic('check',14)} 牢记了</b><span>${cardNextPreview(cs,'easy')}</span></button>
    </div>`;
}
function flipPromptHTML(){
  return `<button type="button" class="btn btn-primary btn-lg" data-action="flip-card">查看答案 · 翻面 ${ic('rotate',16)}</button>`;
}
function keepFlashcardVisible(){
  const el=document.getElementById('flashcard');
  if(!el) return;
  const r=el.getBoundingClientRect();
  if(r.top<70 || r.bottom>window.innerHeight) el.scrollIntoView({behavior:'smooth',block:'center'});
}
function refreshCards(){
  viewEl.innerHTML=renderCards();
  bindViewHandlers();
  updateChrome();
  if(typeof persistUI==='function') persistUI();
}
function renderCards(){
  const deck=getCardDeck();
  if(cardsUI.index>=deck.length) cardsUI.index=0;
  document.title='GaKaOO · 高考全科复习站';
  const tr=todayActivity();
  const seenCount=CARDS.filter(c=>cardState(c.id).seen).length;
  const masteredCount=CARDS.filter(c=>cardState(c.id).box>=4).length;
  const dueCount=dueCards().length;
  const subPills=`<button type="button" class="sub-pill ${cardsUI.subject==='all'?'on':''}" data-action="cards-filter" data-key="subject" data-val="all"><i style="background:var(--green)"></i>全部</button>`+
    SUBJECTS.map(s=>`<button type="button" class="sub-pill ${cardsUI.subject===s.id?'on':''}" style="${subjStyle(s.id)}" data-action="cards-filter" data-key="subject" data-val="${s.id}"><i></i>${esc(s.name)}</button>`).join('');
  const statusBtns=[['all','全部'],['due','待复习'],['new','新卡'],['mastered','已掌握']].map(([v,l])=>`<button type="button" class="${cardsUI.status===v?'on':''}" data-action="cards-filter" data-key="status" data-val="${v}">${l}</button>`).join('');

  let body='';
  if(!deck.length){
    let title='这个牌组暂时没有卡片', desc='换一个学科或状态继续复习。';
    if(cardsUI.status==='due'){ title='今日到期卡片已清空'; desc='没有需要立刻复习的卡片了。可以翻一组全部卡片提前学习，或去知识问答检测一下。'; }
    else if(cardsUI.status==='new'){ title='新卡已经全部点亮'; desc='所有卡片都至少复习过一次。接下来按记忆曲线复习到期卡片即可。'; }
    else if(cardsUI.status==='mastered' && cardsUI.subject==='all'){ title='还没有进入长期记忆的卡片'; desc='连续答对「牢记了」，卡片会逐步进入 7 天以上的复习阶段；先翻几张卡片开始积累。'; }
    else if(cardsUI.status==='mastered'){ title='本科暂无已掌握卡片'; desc='先把本科卡片过一遍，答「牢记了」会加快进入长期记忆。'; }
    body=`
      <div class="empty-state card">
        <div class="es-icon">${ic('cards',26)}</div>
        <h4>${title}</h4>
        <p>${desc}</p>
        <div class="empty-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="cards-filter" data-key="status" data-val="all">查看全部卡片</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="goto" data-route="curve">打开记忆曲线</button>
        </div>
      </div>`;
  } else {
    const card=deck[cardsUI.index]; const s=SUBJECT_MAP[card.subject]; const cs=cardState(card.id);
    const stageText=cs.seen ? `当前阶段：${cs.box>=1?CARD_INTERVALS[cs.box]+' 天':'10 分钟'} · 下次 ${cs.due>Date.now()?fmtMonthDay(cs.due)+' '+fmtClock(cs.due):'现在'}` : '新卡 · 尚未复习';
    const progressPct=Math.round((cardsUI.index+1)/deck.length*100);
    const filterDesc=`${cardsUI.subject==='all'?'全部学科':s.name} · ${({all:'全部卡片',due:'待复习',new:'新卡',mastered:'已掌握'})[cardsUI.status]}`;
    body=`
      <div class="cards-layout">
        <div class="fc-main">
          <div class="fc-toolbar">
            <div class="fc-meta"><span>当前牌组：<b style="color:var(--ink)">${esc(filterDesc)}</b></span><span>共 <b class="mono">${deck.length}</b> 张</span><span>${cardsUI.shuffledIds?'已洗牌顺序':'按学科顺序'}</span></div>
            <button type="button" class="btn btn-outline btn-sm" data-action="shuffle-cards">${ic('shuffle',15)} 随机洗牌</button>
            <button type="button" class="btn btn-soft btn-sm" data-ask-card>${ic('sparkles',15)} 问AI这张卡</button>
          </div>
          <div class="fc-progress"><span style="width:${progressPct}%"></span></div>
          <div class="flashcard ${cardsUI.flipped?'flipped':''}" id="flashcard" data-action="flip-card" tabindex="0" role="button" aria-label="复习卡片，点击翻面">
            <div class="fc-inner">
              <div class="fc-face fc-front" style="${subjStyle(card.subject)}">
                <div class="fc-face-top">
                  <span class="badge badge-subject">${esc(s.name)} · ${esc(card.tag)}</span>
                  <span class="fc-idx">CARD ${String(cardsUI.index+1).padStart(2,'0')} / ${String(deck.length).padStart(2,'0')}</span>
                </div>
                <div class="fc-watermark">问</div>
                <div class="fc-prompt"><small>QUESTION · 先在心里作答，再翻面</small><p>${mathHTML(card.front)}</p></div>
                <div class="fc-face-foot"><span>${esc(card.tag)}</span><span>点击卡片 / 空格翻面</span></div>
              </div>
              <div class="fc-face fc-back" style="${subjStyle(card.subject)}">
                <div class="fc-face-top">
                  <span class="badge" style="background:rgba(255,255,255,.1);color:#F8EAD4">${esc(s.name)} · 参考答案</span>
                  <span class="fc-idx">${esc(card.tag)}</span>
                </div>
                <div class="fc-watermark">答</div>
                <div class="fc-answer">
                  <small>ANSWER</small>
                  <p>${mathHTML(card.back)}</p>
                  ${card.anchor?`<div class="fc-anchor">${ic('bulb',15)}<div><b>记忆锚点：</b>${mathHTML(card.anchor)}</div></div>`:''}
                  ${card.detail?`<div class="fc-detail"><b>详细解释：</b>${mathHTML(card.detail)}</div>`:''}
                </div>
                <div class="fc-face-foot">
                  <span>${esc(stageText)}</span>
                  <span class="fc-state-dots" title="记忆阶段 ${cs.box} / 6">${[1,2,3,4,5,6].map(n=>`<i class="${n<=cs.box?'on':''}"></i>`).join('')}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="fc-controls">
            <div class="fc-nav">
              <button type="button" data-action="card-prev" aria-label="上一张" ${deck.length<=1?'disabled':''}>${ic('arrowLeft',17)}</button>
              <button type="button" data-action="card-next" aria-label="下一张" ${deck.length<=1?'disabled':''}>${ic('arrowRight',17)}</button>
            </div>
            <div class="fc-grade-wrap" id="fcControls">${cardsUI.flipped?gradeRowHTML(cs):flipPromptHTML()}</div>
          </div>
        </div>
        <aside class="fc-side card">
          <h4>牌组状态</h4>
          <div class="fc-stat-grid">
            <div class="fc-stat"><b>${deck.length}</b><span>当前牌组</span></div>
            <div class="fc-stat"><b>${tr.cardIds.length}</b><span>今日已复习</span></div>
            <div class="fc-stat"><b>${masteredCount}</b><span>长期记忆卡片</span></div>
            <div class="fc-stat"><b>${dueCount}</b><span>当前待复习</span></div>
          </div>
          <div style="font-size:11.5px;color:var(--muted)">间隔重复节奏</div>
          <div class="fc-intervals"><span>新卡</span><i>→</i><span>1 天</span><i>→</i><span>2 天</span><i>→</i><span>4 天</span><i>→</i><span>7 天</span><i>→</i><span>15 天</span><i>→</i><span>30 天</span></div>
          <div class="fc-side-note">翻面后按真实感受自评：<b>忘了</b>会在 10 分钟后重新到期；<b>有点印象</b>留在当前阶段；<b>牢记了</b>升一级并拉长间隔。连续进入 7 天以上阶段即记为「长期记忆」。</div>
          <div class="fc-keys">
            <div><span>空格 / 点击卡片</span><span class="kbd">翻面</span></div>
            <div><span>左右方向键</span><span class="kbd">上一张 / 下一张</span></div>
            <div><span>1 / 2 / 3</span><span class="kbd">忘了 / 模糊 / 牢记</span></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-action="goto" data-route="curve">${ic('curve',15)} 查看记忆曲线</button>
        </aside>
      </div>`;
  }
  return `
    <div class="page-head compact">
      <div>
        <div class="eyebrow">记忆 · 卡片</div>
        <h2>复习卡片</h2>
        <p>七科各 300 张，覆盖高考核心考点、易错提醒与答题方法。先回忆，再翻面核对，最后按真实感受评分；记录保存在本机浏览器。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${CARDS.length}</b><span>卡片总数</span></div>
        <div class="pstat"><b>${seenCount}</b><span>已学习过</span></div>
        <div class="pstat"><b>${masteredCount}</b><span>长期记忆</span></div>
        <div class="pstat"><b>${dueCount}</b><span>今日到期</span></div>
      </div>
    </div>
    <div class="filter-panel card compact">
      <div class="filter-top" style="margin-bottom:0">
        <div class="subject-pills">${subPills}</div>
        <div class="seg" role="group" aria-label="卡片状态" style="margin-left:auto">${statusBtns}</div>
      </div>
    </div>
    ${body}`;
}
function toggleCardFlip(){
  if(!getCardDeck().length) return;
  cardsUI.flipped=!cardsUI.flipped;
  const el=document.getElementById('flashcard');
  if(el) el.classList.toggle('flipped', cardsUI.flipped);
  const ctrl=document.getElementById('fcControls');
  if(ctrl){
    const card=getCardDeck()[cardsUI.index];
    if(card){
      const cs=cardState(card.id);
      ctrl.innerHTML=cardsUI.flipped?gradeRowHTML(cs):flipPromptHTML();
    }
  }
  if(typeof persistUI==='function') persistUI();
}
function moveCard(dir){
  const deck=getCardDeck(); if(deck.length<=1) return;
  cardsUI.index=(cardsUI.index+dir+deck.length)%deck.length;
  cardsUI.flipped=false;
  refreshCards();
  keepFlashcardVisible();
}
function gradeCard(grade){
  const deck=getCardDeck(); const card=deck[cardsUI.index];
  if(!card) return;
  const cs=cardState(card.id); const now=Date.now();
  let box, due, msg;
  if(grade==='forgot'){
    box=0; due=now+10*60*1000; msg='已记为「忘记」，10 分钟后再次到期';
  } else if(grade==='fuzzy'){
    box=Math.max(1, Math.min(6, cs.box||1));
    due=now+CARD_INTERVALS[box]*86400000;
    msg=`已记为「有点印象」，${CARD_INTERVALS[box]} 天后再次复习`;
  } else {
    box=cs.box===0?2:Math.min(6, cs.box+1);
    due=now+CARD_INTERVALS[box]*86400000;
    msg=`已记为「牢记」，${CARD_INTERVALS[box]} 天后再次复习`;
  }
  S.cards[card.id]={box, due, reps:(cs.reps||0)+1, lapses:(cs.lapses||0)+(grade==='forgot'?1:0), seen:1, lastGrade:grade, lastTs:now};
  const tr=todayActivity();
  if(!tr.cardIds.includes(card.id)) tr.cardIds.push(card.id);
  const oldLen=deck.length;
  const nextDeck=getCardDeck(); const newLen=nextDeck.length;
  cardsUI.flipped=false;
  if(newLen===0) cardsUI.index=0;
  else if(newLen<oldLen) cardsUI.index=Math.min(cardsUI.index, newLen-1);
  else if(newLen===oldLen) cardsUI.index=(cardsUI.index+1)%newLen;
  else cardsUI.index=Math.min(cardsUI.index, newLen-1);
  refreshCards();
  keepFlashcardVisible();
  toast(msg);
}
function shuffleCards(){
  cardsUI.shuffledIds=shuffle(getCardDeck().map(c=>c.id));
  cardsUI.index=0; cardsUI.flipped=false;
  refreshCards(); keepFlashcardVisible();
  toast('牌组已重新洗牌，按随机顺序复习');
}
function jumpToCard(id){
  const idx=CARDS.findIndex(c=>c.id===id); if(idx<0) return;
  cardsUI.subject='all'; cardsUI.status='all'; cardsUI.shuffledIds=null; cardsUI.index=idx; cardsUI.flipped=false;
  if(currentView==='cards'){
    refreshCards(); keepFlashcardVisible();
  } else {
    go('cards'); requestScroll('#flashcard','center');
  }
}
function startReview(){
  const due=dueCards();
  cardsUI.subject='all'; cardsUI.status=due.length?'due':'all'; cardsUI.index=0; cardsUI.flipped=false; cardsUI.shuffledIds=null;
  go('cards');
}

/* ================= 记忆曲线 ================= */
const CURVE_REVIEW_DAYS=[1,2,4,7,15,30];
function retentionNoReview(day){ return day<=0 ? 100 : 100*Math.exp(-day/1.5); }
function retentionWithReview(day){
  if(day<=0) return 100;
  let last=0, count=0;
  for(const r of CURVE_REVIEW_DAYS){ if(day>=r){ last=r; count++; } }
  if(count===0) return 100*Math.exp(-day/1.5);
  const stability=1.5*Math.pow(1.9,count);
  return 100*Math.exp(-(day-last)/stability);
}
function pctText(v){ if(v>=99.5) return '100%'; if(v<1) return v.toFixed(1)+'%'; if(v<10) return v.toFixed(1)+'%'; return Math.round(v)+'%'; }
function buildCurveChart(){
  const W=760, H=360, L=50, R=24, T=28, B=50;
  const plotW=W-L-R, plotH=H-T-B;
  const x=t=>L+t/30*plotW;
  const y=v=>T+(1-v/100)*plotH;
  let grid='';
  [0,25,50,75,100].forEach(v=>{
    grid+=`<line x1="${L}" y1="${y(v).toFixed(1)}" x2="${W-R}" y2="${y(v).toFixed(1)}" stroke="#E5E5EA" stroke-width="1" stroke-dasharray="${v===0?'0':'3 5'}"/>`;
    grid+=`<text x="${L-9}" y="${(y(v)+4).toFixed(1)}" text-anchor="end" font-family="'DM Mono',monospace" font-size="10.5" fill="#86868B">${v}%</text>`;
  });
  [0,5,10,15,20,25,30].forEach(t=>{
    grid+=`<text x="${x(t).toFixed(1)}" y="${T+plotH+20}" text-anchor="middle" font-family="'DM Mono',monospace" font-size="10.5" fill="#86868B">${t}${t===30?' 天':''}</text>`;
  });
  CURVE_REVIEW_DAYS.forEach(r=>{
    grid+=`<line x1="${x(r).toFixed(1)}" y1="${T}" x2="${x(r).toFixed(1)}" y2="${T+plotH}" stroke="#0071E3" stroke-width="1" stroke-dasharray="2 5" opacity=".18"/>`;
  });
  let noPath='';
  for(let i=0;i<=60;i++){
    const t=i*0.5, v=retentionNoReview(t);
    noPath+=(i===0?'M':'L')+x(t).toFixed(1)+' '+y(v).toFixed(1)+' ';
  }
  const starts=[0,1,2,4,7,15,30], ends=[1,2,4,7,15,30];
  let revPath='';
  ends.forEach((b,k)=>{
    const a=starts[k], stability=1.5*Math.pow(1.9,k);
    const steps=Math.max(3, Math.round((b-a)*4));
    for(let j=0;j<=steps;j++){
      const t=a+(b-a)*j/steps, v=100*Math.exp(-(t-a)/stability);
      revPath+=(revPath===''?'M':'L')+x(t).toFixed(1)+' '+y(v).toFixed(1)+' ';
    }
    revPath+=`L ${x(b).toFixed(1)} ${y(100).toFixed(1)} `;
  });
  const areaPath=`${revPath} L ${x(30).toFixed(1)} ${y(0).toFixed(1)} L ${x(0).toFixed(1)} ${y(0).toFixed(1)} Z`;
  let markers='';
  CURVE_REVIEW_DAYS.forEach(r=>{
    markers+=`<circle cx="${x(r).toFixed(1)}" cy="${y(100).toFixed(1)}" r="4.2" fill="#FFFFFF" stroke="#0071E3" stroke-width="2.2"/>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="艾宾浩斯遗忘曲线与按计划复习的对比示意图">
    <defs>
      <linearGradient id="curveAreaGreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0071E3" stop-opacity=".26"/>
        <stop offset="1" stop-color="#0071E3" stop-opacity=".02"/>
      </linearGradient>
    </defs>
    ${grid}
    <path d="${areaPath}" fill="url(#curveAreaGreen)"/>
    <path d="${noPath.trim()}" fill="none" stroke="#FF3B30" stroke-width="2" stroke-dasharray="5 5" opacity=".78" stroke-linecap="round"/>
    <path d="${revPath.trim()}" fill="none" stroke="#0071E3" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
    ${markers}
    <text x="${L}" y="${T-10}" font-size="10.5" fill="#0071E3" font-weight="600">记忆保持率</text>
    <text x="${W-R}" y="${H-8}" text-anchor="end" font-size="10.5" fill="#86868B">学习后天数（天）</text>
  </svg>`;
}
function forecastDays(){
  const now=new Date(); const wd=['日','一','二','三','四','五','六'];
  const out=[];
  for(let d=0;d<7;d++){
    const day=addDays(now,d); const start=startOfDay(day.getTime()); const end=endOfDay(day.getTime());
    const lowerExclusive=d===0 ? -Infinity : endOfDay(addDays(now,d-1).getTime());
    let count=0;
    CARDS.forEach(c=>{
      const cs=cardState(c.id); if(!cs.seen) return;
      if(cs.due<=end && cs.due>lowerExclusive) count++;
    });
    out.push({label:d===0?'今天':d===1?'明天':'周'+wd[day.getDay()], date:fmtMonthDay(day.getTime()), count, isToday:d===0, start, end});
  }
  return out;
}
function updateCurveSlider(day){
  const d=Math.max(0, Math.min(30, Number(day)||0));
  const nr=retentionNoReview(d), wr=retentionWithReview(d);
  const a=document.getElementById('curveDayLabel'); if(a) a.textContent=d;
  const b=document.getElementById('curveNo'); if(b) b.textContent=pctText(nr);
  const c=document.getElementById('curveWith'); if(c) c.textContent=pctText(wr);
}
function renderCurve(){
  const now=Date.now();
  const due=dueCards().sort((a,b)=>cardState(a.id).due-cardState(b.id).due);
  const mastered=CARDS.filter(c=>cardState(c.id).box>=4).length;
  const seenCount=CARDS.filter(c=>cardState(c.id).seen).length;
  const streak=computeStreak();
  const forecast=forecastDays();
  const weekDue=forecast.reduce((s,d)=>s+d.count,0);
  const maxFc=Math.max(1,...forecast.map(d=>d.count));
  const duePreview=due.slice(0,5);
  const seenCards=CARDS.filter(c=>cardState(c.id).seen).sort((a,b)=>cardState(a.id).due-cardState(b.id).due).slice(0,8);
  const sliderDay=10;
  const mpRows=SUBJECTS.map(s=>{
    const cs=CARDS.filter(c=>c.subject===s.id);
    const m=cs.filter(c=>cardState(c.id).box>=4).length;
    const learning=cs.filter(c=>{const x=cardState(c.id); return x.seen&&x.box<4;}).length;
    return `<div class="mp-row" style="${subjStyle(s.id)}"><span class="mp-name"><i></i>${esc(s.name)}</span><div class="mp-bar"><span style="width:${Math.round(m/Math.max(1,cs.length)*100)}%"></span></div><span class="mp-num">${m}/${cs.length} 掌握${learning?` · ${learning} 在学`:''}</span></div>`;
  }).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">记忆 · 节奏</div>
        <h2>记忆曲线</h2>
        <p>对比「不复习」与「按 1 / 2 / 4 / 7 / 15 / 30 天复习」的保持率差异；右侧与下方按你的卡片记录实时计算到期量。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${CARDS.length}</b><span>卡片总数</span></div>
        <div class="pstat"><b>${seenCount}</b><span>已学习过</span></div>
        <div class="pstat"><b>${streak}</b><span>连续学习天数</span></div>
      </div>
    </div>
    <div class="curve-stats">
      <div class="curve-stat" style="--cs:#0071E3;--cs-soft:#E8F2FF"><div class="cs-label">${ic('clock',14)} 今日待复习</div><b>${due.length}<small>张</small></b></div>
      <div class="curve-stat" style="--cs:#1D1D1F;--cs-soft:#F0F0F3"><div class="cs-label">${ic('calendar',14)} 未来 7 天复习量</div><b>${weekDue}<small>张次</small></b></div>
      <div class="curve-stat" style="--cs:#1A8A4A;--cs-soft:#E7F7EE"><div class="cs-label">${ic('sparkles',14)} 长期记忆卡片</div><b>${mastered}<small>/ ${CARDS.length} 张</small></b></div>
      <div class="curve-stat" style="--cs:#B25000;--cs-soft:#FFF3E0"><div class="cs-label">${ic('hot',14)} 连续学习</div><b>${streak}<small>天</small></b></div>
    </div>
    <div class="curve-layout">
      <section class="chart-card card">
        <div class="chart-head">
          <div><div class="eyebrow">FORGETTING CURVE</div><h3>艾宾浩斯遗忘曲线</h3><p>纵轴为记忆保持率，横轴为学习后的天数。</p></div>
          <div class="chart-legend"><span><i style="background:#FF3B30"></i>不复习</span><span><i style="background:#0071E3"></i>按计划复习</span></div>
        </div>
        <div class="chart-wrap">${buildCurveChart()}</div>
        <div class="chart-swipe">${ic('arrowLeft',12)} 左右滑动查看完整图表 ${ic('arrowRight',12)}</div>
        <div class="curve-slider">
          <div class="curve-slider-top">
            <b>拖动查看：学习后第 <span id="curveDayLabel">${sliderDay}</span> 天</b>
            <div class="curve-nums">
              <span class="nr">不复习约 <i id="curveNo">${pctText(retentionNoReview(sliderDay))}</i></span>
              <span class="wr">按计划复习约 <i id="curveWith">${pctText(retentionWithReview(sliderDay))}</i></span>
            </div>
          </div>
          <input type="range" id="curveDay" min="0" max="30" step="1" value="${sliderDay}" aria-label="选择学习后的第几天">
          <small>示意图：按 R = e<sup>−t/S</sup> 的保持率模型估算，复习节点为 1、2、4、7、15、30 天。真实遗忘速度因人、因材料而异，重点是把「到期复习」变成习惯。</small>
        </div>
      </section>
      <aside class="forecast-card card">
        <h3>未来 7 天复习量</h3>
        <p>根据已评分卡片的到期时间统计，到期当天会显示在这里。</p>
        <div class="forecast-bars" aria-label="未来七天到期卡片数">
          ${forecast.map(d=>`<div class="fc-day ${d.isToday?'today':''}" title="${d.date} · ${d.count} 张"><b>${d.count}</b><span class="bar" style="height:${d.count>0?Math.max(10,Math.round(d.count/maxFc*88)):4}%"></span><span>${d.label}</span></div>`).join('')}
        </div>
        <div class="forecast-list">
          <h4>${ic('clock',15)} 今日到期清单 ${due.length?`<span class="badge badge-real">${due.length} 张</span>`:''}</h4>
          ${duePreview.length ? duePreview.map(c=>{
            const cs=cardState(c.id);
            return `<button type="button" class="forecast-item" data-action="jump-card" data-id="${c.id}" style="${subjStyle(c.subject)}"><span class="fi-dot"></span><span class="fi-main"><b>${mathHTML(c.front)}</b><span>${esc(SUBJECT_MAP[c.subject].name)} · ${esc(c.tag)}</span></span><span class="fi-due">${dateKey(new Date(cs.due))!==dateKey()?fmtMonthDay(cs.due)+' '+fmtClock(cs.due):fmtClock(cs.due)}</span></button>`;
          }).join('') : `<div class="forecast-empty">${seenCount===0?'还没有复习记录。先翻几张卡片并评分，系统才会为后续复习排期。':'今天没有到期卡片。'}</div>`}
          ${due.length>duePreview.length?`<div style="padding-top:8px"><button type="button" class="link-btn" data-action="start-review">查看并复习全部 ${due.length} 张 ${ic('arrowRight',14)}</button></div>`:''}
          ${due.length?`<div style="padding-top:9px"><button type="button" class="btn btn-primary btn-sm" style="width:100%" data-action="start-review">开始今日复习 ${ic('arrowRight',15)}</button></div>`:due.length===0&&seenCount>0?`<div style="padding-top:9px"><button type="button" class="btn btn-outline btn-sm" style="width:100%" data-action="goto" data-route="cards">去翻一组卡片</button></div>`:''}
        </div>
      </aside>
    </div>
    <div class="curve-bottom">
      <section class="mem-progress card">
        <h3>七科记忆进度</h3>
        <p>卡片覆盖各科核心概念、公式与易错点；进入 7 天及以上阶段记为「已掌握」。</p>
        ${mpRows}
      </section>
      <section class="mem-list card">
        <h3>最近记忆档案</h3>
        <p>按下次到期时间排列的已学卡片，点击可直接跳转复习。</p>
        ${seenCards.length ? seenCards.map(c=>{
          const cs=cardState(c.id);
          return `<button type="button" class="mem-row" data-action="jump-card" data-id="${c.id}" style="${subjStyle(c.subject)}">
            <span class="fi-dot"></span>
            <span class="mr-text"><b>${mathHTML(c.front)}</b><span>${esc(SUBJECT_MAP[c.subject].name)} · ${esc(c.tag)} · 下次 ${cs.due<=now?'现在':fmtMonthDay(cs.due)}</span></span>
            <span class="mr-stage" title="记忆阶段 ${cs.box} / 6">${[1,2,3,4,5,6].map(n=>`<i class="${n<=cs.box?'on':''}"></i>`).join('')}</span>
          </button>`;
        }).join('') : `<div class="empty-state" style="padding:24px 12px"><div class="es-icon">${ic('cards',24)}</div><h4>还没有记忆档案</h4><p>复习任意一张卡片后，这里会记录它的记忆阶段与下次到期时间。</p><div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="goto" data-route="cards">去翻第一张卡片</button></div></div>`}
      </section>
    </div>`;
}

/* ================= 知识问答 ================= */
const quizUI = {phase:'setup', subject:'all', count:5, questions:[], idx:0, selected:null, answers:[], startTime:0, elapsed:0};
let quizTimer=null;

function stopQuizTimer(){ if(quizTimer){ clearInterval(quizTimer); quizTimer=null; } }
function startQuizTimer(){
  stopQuizTimer();
  if(quizUI.phase!=='playing') return;
  quizTimer=setInterval(()=>{
    if(quizUI.phase!=='playing'){ stopQuizTimer(); return; }
    const el=document.getElementById('quizTimer');
    if(el) el.textContent=fmtTime((Date.now()-quizUI.startTime)/1000);
  },500);
}
function quizPoolSize(subject){ return QUIZ.filter(q=>subject==='all'||q.subject===subject).length; }
async function startQuiz(opts={}){
  const subject=opts.subject!==undefined?opts.subject:quizUI.subject;
  const count=opts.count!==undefined?opts.count:quizUI.count;
  if(typeof ensureData==='function' && !dataReady('quiz')){
    if(typeof toast==='function') toast('正在加载知识问答…','clock');
    try{ await ensureData(['quiz']); }
    catch(e){ if(typeof toast==='function') toast('知识问答加载失败，请检查网络后重试','flag'); return; }
  }
  let pool=QUIZ.filter(q=>subject==='all'||q.subject===subject);
  if(opts.forcedId){
    const f=QUIZ.find(q=>q.id===opts.forcedId); pool=f?[f]:pool;
  } else {
    pool=shuffle(pool);
  }
  const take=opts.forcedId?1:Math.max(1, Math.min(count, pool.length));
  quizUI.subject=subject; quizUI.count=count;
  quizUI.questions=pool.slice(0,take).map(q=>q.id);
  quizUI.idx=0; quizUI.selected=null; quizUI.answers=[]; quizUI.phase='playing';
  quizUI.startTime=Date.now(); quizUI.elapsed=0;
  stopQuizTimer();
  if(typeof persistUI==='function') persistUI();
  if(currentView==='quiz'){
    viewEl.innerHTML=renderQuiz(); bindViewHandlers(); updateChrome(); startQuizTimer();
    window.scrollTo({top:0,behavior:'smooth'});
  } else {
    go('quiz');
  }
}
function answerQuizOption(i){
  if(quizUI.phase!=='playing' || quizUI.selected!=null) return;
  const q=QUIZ.find(x=>x.id===quizUI.questions[quizUI.idx]); if(!q) return;
  const correct=i===q.answer;
  quizUI.selected=i;
  quizUI.answers[quizUI.idx]={qid:q.id, selected:i, correct};
  viewEl.innerHTML=renderQuiz(); bindViewHandlers();
  if(typeof persistUI==='function') persistUI();
}
function nextQuiz(){
  if(quizUI.selected==null) return;
  if(quizUI.idx+1<quizUI.questions.length){
    quizUI.idx++; quizUI.selected=null;
    viewEl.innerHTML=renderQuiz(); bindViewHandlers();
    if(typeof persistUI==='function') persistUI();
  } else {
    finishQuiz();
  }
}
function finishQuiz(){
  stopQuizTimer();
  const total=quizUI.questions.length;
  const correct=quizUI.answers.filter(a=>a&&a.correct).length;
  quizUI.elapsed=Math.max(0, Math.floor((Date.now()-quizUI.startTime)/1000));
  quizUI.phase='result';
  const tr=todayActivity();
  tr.quizSessions=(tr.quizSessions||0)+1;
  tr.quizCorrect=(tr.quizCorrect||0)+correct;
  tr.quizTotal=(tr.quizTotal||0)+total;
  const record={date:dateKey(), subject:quizUI.subject, total, correct, elapsed:quizUI.elapsed, ts:Date.now()};
  const wrongAnswers=(quizUI.answers||[]).filter(a=>a && !a.correct);
  wrongAnswers.forEach(a=>{
    S.quizWrongs=(S.quizWrongs||[]).filter(w=>(typeof w==='string'?w:w.qid)!==a.qid);
    S.quizWrongs.unshift({qid:a.qid, ts:Date.now(), date:dateKey()});
    if(!S.mistakeMeta[a.qid]) S.mistakeMeta[a.qid]={cause:'', note:'', ts:Date.now(), fixedAt:null};
    else { S.mistakeMeta[a.qid].fixedAt=null; S.mistakeMeta[a.qid].ts=Date.now(); }
  });
  /* 错题重做答对：保留错题记录，但标记为「已订正」，不再出现在待订正列表 */
  const wrongSet=new Set(wrongAnswers.map(a=>a.qid));
  (quizUI.answers||[]).forEach(a=>{
    if(!a || !a.correct || wrongSet.has(a.qid)) return;
    const inWrongs=(S.quizWrongs||[]).some(w=>(typeof w==='string'?w:w.qid)===a.qid);
    if(!inWrongs) return;
    if(!S.mistakeMeta[a.qid]) S.mistakeMeta[a.qid]={cause:'', note:'', ts:Date.now(), fixedAt:Date.now()};
    else { S.mistakeMeta[a.qid].fixedAt=Date.now(); S.mistakeMeta[a.qid].ts=Date.now(); }
  });
  S.quizWrongs=(S.quizWrongs||[]).slice(0,200);
  S.quizHistory.unshift(record);
  S.quizHistory=S.quizHistory.slice(0,9);
  saveState();
  viewEl.innerHTML=renderQuiz(); bindViewHandlers();
  updateChrome();
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderQuizSetup(){
  const pool=quizPoolSize(quizUI.subject);
  const eff=Math.min(quizUI.count, pool);
  const subjects=[{id:'all', short:'全科'},...SUBJECTS.map(s=>({id:s.id, short:s.short}))];
  const subBtns=subjects.map(x=>{
    const n=quizPoolSize(x.id); const on=quizUI.subject===x.id; const s=x.id==='all'?null:SUBJECT_MAP[x.id];
    return `<button type="button" class="qsub-btn ${on?'on':''}" ${s?`style="${subjStyle(x.id)}"`:''} data-action="quiz-subject" data-val="${x.id}"><b>${x.id==='all'?'全科':esc(SUBJECT_MAP[x.id].name)}</b><span>${n} 题</span></button>`;
  }).join('');
  const history=(S.quizHistory||[]).slice(0,3);
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">练习 · 检测</div>
        <h2>知识问答</h2>
        <p>每轮 5 或 10 道概念选择题，选完立即判题并给出解析；结束后生成得分、用时与错题回顾，成绩保存在本机。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${QUIZ.length}</b><span>概念题总量</span></div>
        <div class="pstat"><b>${SUBJECTS.length}</b><span>学科覆盖</span></div>
        <div class="pstat"><b>${(S.quizHistory||[]).length}</b><span>历史成绩</span></div>
      </div>
    </div>
    <div class="quiz-setup-grid">
      <section class="quiz-launch card">
        <div class="quiz-step-label">STEP 1 · 选择题区</div>
        <div class="quiz-subjects">${subBtns}</div>
        <div class="quiz-step-label">STEP 2 · 选择题量</div>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <div class="seg" role="group" aria-label="题量">
            <button type="button" class="${quizUI.count===5?'on':''}" data-action="quiz-count" data-val="5">5 题 · 快速检测</button>
            <button type="button" class="${quizUI.count===10?'on':''}" data-action="quiz-count" data-val="10">10 题 · 完整一组</button>
          </div>
          <span style="font-size:12px;color:var(--muted)">${pool<quizUI.count?`该学科共 ${pool} 题，将抽取全部 ${pool} 题`:`从 ${pool} 题中随机抽取 ${eff} 题`}</span>
        </div>
        <div class="quiz-config-row">
          <div class="quiz-config-item">
            <label>本轮设置</label>
            <div style="font-size:13.5px;font-weight:600">${quizUI.subject==='all'?'全部七科':esc(SUBJECT_MAP[quizUI.subject].name)} · ${eff} 题 · 即时解析</div>
          </div>
          <div class="quiz-start-wrap">
            <small>预计用时 <b>${eff*30} 秒</b> 左右</small>
            <button type="button" class="btn btn-primary btn-lg" data-action="quiz-start">${ic('play',17)} 开始挑战 · ${eff} 题</button>
          </div>
        </div>
      </section>
      <aside class="quiz-record card">
        <h4>上次战绩</h4>
        ${history.length ? history.map(h=>`<div class="qr-item"><span class="qr-score">${h.correct}/${h.total}</span><span class="qr-main"><b>${h.subject==='all'?'全科':esc(SUBJECT_MAP[h.subject]?.name||h.subject)} · ${Math.round(h.correct/Math.max(1,h.total)*100)}%</b><span>${esc(h.date)} · 用时 ${fmtTime(h.elapsed||0)}</span></span></div>`).join('') : `<div class="qr-empty">还没有答题记录。第一组建议选「全科 · 5 题」，先摸摸自己的概念底盘。</div>`}
        <div class="quiz-tips"><b>答题说明：</b>本模块为概念辨析单选题，每题四个选项，选中后不可更改并立即显示对错与解析；不限时但会记录总用时。退出本轮不保存成绩。</div>
      </aside>
    </div>`;
}
function renderQuizPlaying(){
  const total=quizUI.questions.length;
  const q=QUIZ.find(x=>x.id===quizUI.questions[quizUI.idx]);
  if(!q){ quizUI.phase='setup'; return renderQuizSetup(); }
  const selected=quizUI.selected; const answered=selected!=null;
  const correctCount=quizUI.answers.filter(a=>a&&a.correct).length;
  const progressPct=Math.round((quizUI.idx+(answered?1:0))/Math.max(1,total)*100);
  const options=q.options.map((opt,i)=>{
    let cls=''; let icon='';
    if(answered){
      if(i===q.answer){ cls=' correct'; icon=ic('check',18); }
      else if(i===selected){ cls=' wrong'; icon=ic('close',18); }
      else cls=' dim';
    }
    return `<button type="button" class="quiz-opt${cls}" data-action="quiz-answer" data-index="${i}" ${answered?'disabled':''}><span class="qo-letter">${LETTERS[i]}</span><span class="qo-text">${mathHTML(opt)}</span><span class="qo-icon">${icon}</span></button>`;
  }).join('');
  const ok=answered && selected===q.answer;
  const elapsed=Math.floor((Date.now()-quizUI.startTime)/1000);
  return `
    <div class="quiz-play">
      <div class="quiz-play-top">
        <button type="button" class="quiz-quit" data-action="quiz-quit">${ic('arrowLeft',14)} 退出本轮</button>
        <div>第 <b class="mono">${quizUI.idx+1}</b> / ${total} 题 · 已答对 <b class="mono">${correctCount}</b> 题</div>
        <div class="quiz-timer">${ic('clock',14)} <span id="quizTimer">${fmtTime(elapsed)}</span></div>
      </div>
      <div class="quiz-progress"><span style="width:${progressPct}%"></span></div>
      <div class="quiz-qcard card">
        <div class="quiz-qmeta">${subjectBadge(q.subject)}<span class="badge badge-soft">${mathHTML(q.kp)}</span><span class="badge badge-soft">概念辨析</span></div>
        <h3 class="quiz-stem">${mathHTML(q.stem)}</h3>
        <div class="quiz-options" role="group" aria-label="选项">${options}</div>
        ${answered?`
          <div class="quiz-explain">
            <b style="color:${ok?'var(--ok)':'var(--bad)'}">${ic(ok?'check':'close',16)} ${ok?'回答正确':'回答错误'} · 正确答案 ${LETTERS[q.answer]}．${mathHTML(q.options[q.answer])}</b>
            <p>${mathHTML(q.explanation)}</p>
          </div>`:''}
      </div>
      <div class="quiz-foot">
        ${answered?`<button type="button" class="btn btn-primary btn-lg" data-action="quiz-next">${quizUI.idx+1<total?'下一题':'查看本轮结果'} ${ic('arrowRight',17)}</button>`:`<span class="muted">${ic('bulb',14)} 点击一个选项即可提交，立即查看对错与解析</span>`}
      </div>
    </div>`;
}
function renderQuizResult(){
  const total=quizUI.questions.length;
  const correct=quizUI.answers.filter(a=>a&&a.correct).length;
  const pct=Math.round(correct/Math.max(1,total)*100);
  let title='别急，先把错题弄懂';
  if(pct>=90) title='思路很稳，继续保持';
  else if(pct>=70) title='基础扎实，再抠细节';
  else if(pct>=50) title='框架有了，回看错题';
  const subjName=quizUI.subject==='all'?'全科':SUBJECT_MAP[quizUI.subject].name;
  const review=quizUI.questions.map((qid,idx)=>{
    const q=QUIZ.find(x=>x.id===qid); const a=quizUI.answers[idx]||{selected:null,correct:false};
    const ok=a.correct;
    return `<details class="review-item" ${ok?'':'open'}>
      <summary>
        <span class="ri-mark ${ok?'ok':'bad'}">${ok?ic('check',12):ic('close',12)}</span>
        <span class="ri-stem">${idx+1}. ${mathHTML(q.stem)}</span>
        <span class="ri-ans">${a.selected==null?'未作答':LETTERS[a.selected]} → ${LETTERS[q.answer]}</span>
      </summary>
      <div class="ri-body">
        <div style="font-weight:600;color:var(--ink)">${mathHTML(q.stem)}</div>
        <div style="margin-top:5px"><b>正确答案：</b>${LETTERS[q.answer]}．${mathHTML(q.options[q.answer])}${a.selected!=null&&!ok?`　<span style="color:var(--bad)">你的选择：${LETTERS[a.selected]}．${mathHTML(q.options[a.selected])}</span>`:''}</div>
        <div class="ri-exp">${mathHTML(q.explanation)}</div>
      </div>
    </details>`;
  }).join('');
  return `
    <div class="quiz-result card">
      <div class="result-hero">
        <div class="score-ring" style="--p:${pct*3.6}deg" aria-label="得分 ${correct} / ${total}"><div><b>${correct}</b><small>/ ${total} 题</small></div></div>
        <div class="result-copy">
          <div class="eyebrow">ROUND COMPLETE / 本轮完成</div>
          <h3>${title}</h3>
          <p>${esc(subjName)} · 正确率 <b class="mono">${pct}%</b> · 用时 <b class="mono">${fmtTime(quizUI.elapsed)}</b> · 答对 <b class="mono">${correct}/${total}</b> 题。${pct<100?'下方已展开错题解析，回看一遍再开始下一组。':'全部答对，可以挑战 10 题或换一个学科。'}</p>
          <div class="result-actions">
            <button type="button" class="btn btn-primary" data-action="quiz-retry">${ic('refresh',16)} 再测一组（同设置）</button>
            <button type="button" class="btn btn-outline" data-action="quiz-setup">${ic('target',16)} 更换学科 / 题量</button>
            ${quizUI.subject!=='all'?`<button type="button" class="btn btn-outline" data-action="quiz-to-bank" data-subject="${quizUI.subject}">${ic('bank',16)} 去刷本科题目</button>`:''}
          </div>
        </div>
      </div>
      <div class="result-review">
        <h4>逐题回顾 · 错题已展开</h4>
        ${review}
      </div>
    </div>`;
}
function renderQuiz(){
  if(quizUI.phase==='playing') return renderQuizPlaying();
  if(quizUI.phase==='result') return renderQuizResult();
  return renderQuizSetup();
}

/* ---- app-lab.js ---- */
/* ================= 互动实验室：数学图像 / 物理动画 / 元素周期表 / 遗传棋盘 ================= */
const ELEMENTS = [
  {z:1,sym:'H',name:'氢',mass:'1.008',period:1,group:'ⅠA',cat:'非金属',config:'1s¹',valence:'+1、−1',note:'最轻的元素；点燃前须验纯，与 O₂ 反应的产物是 H₂O。'},
  {z:2,sym:'He',name:'氦',mass:'4.003',period:1,group:'0 族',cat:'稀有气体',config:'1s²',valence:'0',note:'化学性质稳定，可用于填充飞艇、低温超导冷却。'},
  {z:3,sym:'Li',name:'锂',mass:'6.94',period:2,group:'ⅠA',cat:'碱金属',config:'1s²2s¹',valence:'+1',note:'密度最小的金属，保存在石蜡中；锂离子电池重要材料。'},
  {z:4,sym:'Be',name:'铍',mass:'9.012',period:2,group:'ⅡA',cat:'碱土金属',config:'1s²2s²',valence:'+2',note:'轻质高强度金属，铍及其化合物有毒。'},
  {z:5,sym:'B',name:'硼',mass:'10.81',period:2,group:'ⅢA',cat:'主族金属',config:'1s²2s²2p¹',valence:'+3',note:'准金属元素；硼砂、硼酸常见，硼纤维用于复合材料。'},
  {z:6,sym:'C',name:'碳',mass:'12.011',period:2,group:'ⅣA',cat:'非金属',config:'1s²2s²2p²',valence:'+4、+2、−4',note:'同素异形体有金刚石、石墨、C₆₀等；有机化学的核心元素。'},
  {z:7,sym:'N',name:'氮',mass:'14.007',period:2,group:'ⅤA',cat:'非金属',config:'1s²2s²2p³',valence:'+5、+3、−3',note:'空气中体积分数约 78%；N₂ 键能大，性质稳定。'},
  {z:8,sym:'O',name:'氧',mass:'15.999',period:2,group:'ⅥA',cat:'非金属',config:'1s²2s²2p⁴',valence:'−2',note:'地壳中含量最多的元素；支持燃烧和呼吸。'},
  {z:9,sym:'F',name:'氟',mass:'18.998',period:2,group:'ⅦA',cat:'卤素',config:'1s²2s²2p⁵',valence:'−1',note:'非金属性最强的元素；HF 是弱酸，能腐蚀玻璃。'},
  {z:10,sym:'Ne',name:'氖',mass:'20.180',period:2,group:'0 族',cat:'稀有气体',config:'1s²2s²2p⁶',valence:'0',note:'通电发出橙红色光，用于霓虹灯。'},
  {z:11,sym:'Na',name:'钠',mass:'22.990',period:3,group:'ⅠA',cat:'碱金属',config:'[Ne]3s¹',valence:'+1',note:'保存在煤油或石蜡油中；与水剧烈反应生成 NaOH 和 H₂。'},
  {z:12,sym:'Mg',name:'镁',mass:'24.305',period:3,group:'ⅡA',cat:'碱土金属',config:'[Ne]3s²',valence:'+2',note:'燃烧发出耀眼白光，生成 MgO；镁合金密度小、强度高。'},
  {z:13,sym:'Al',name:'铝',mass:'26.982',period:3,group:'ⅢA',cat:'主族金属',config:'[Ne]3s²3p¹',valence:'+3',note:'两性金属，表面易形成致密氧化膜；常温下遇浓硫酸、浓硝酸钝化。'},
  {z:14,sym:'Si',name:'硅',mass:'28.085',period:3,group:'ⅣA',cat:'非金属',config:'[Ne]3s²3p²',valence:'+4',note:'半导体材料；SiO₂ 用于光导纤维、玻璃，不与普通酸反应但溶于 HF。'},
  {z:15,sym:'P',name:'磷',mass:'30.974',period:3,group:'ⅤA',cat:'非金属',config:'[Ne]3s²3p³',valence:'+5、+3、−3',note:'白磷剧毒、易自燃，保存在水中；红磷用于安全火柴。'},
  {z:16,sym:'S',name:'硫',mass:'32.06',period:3,group:'ⅥA',cat:'非金属',config:'[Ne]3s²3p⁴',valence:'+6、+4、−2',note:'淡黄色固体，在空气中燃烧发出淡蓝色火焰生成 SO₂；浓硫酸有吸水性、脱水性和强氧化性。'},
  {z:17,sym:'Cl',name:'氯',mass:'35.45',period:3,group:'ⅦA',cat:'卤素',config:'[Ne]3s²3p⁵',valence:'−1、+1、+5、+7',note:'黄绿色刺激性气体；氯水含 Cl₂、HClO 等，HClO 有漂白性。'},
  {z:18,sym:'Ar',name:'氩',mass:'39.95',period:3,group:'0 族',cat:'稀有气体',config:'[Ne]3s²3p⁶',valence:'0',note:'空气中最多的稀有气体，常用作焊接保护气。'},
  {z:19,sym:'K',name:'钾',mass:'39.098',period:4,group:'ⅠA',cat:'碱金属',config:'[Ar]4s¹',valence:'+1',note:'焰色试验呈紫色（透过蓝色钴玻璃观察）；比钠更活泼。'},
  {z:20,sym:'Ca',name:'钙',mass:'40.078',period:4,group:'ⅡA',cat:'碱土金属',config:'[Ar]4s²',valence:'+2',note:'焰色试验呈砖红色；骨骼和牙齿的重要成分，CaCO₃ 是石灰石、大理石主要成分。'},
  {z:26,sym:'Fe',name:'铁',mass:'55.845',period:4,group:'Ⅷ',cat:'过渡金属',config:'[Ar]3d⁶4s²',valence:'+2、+3',note:'铁在潮湿空气中易生锈；Fe³⁺ 与 KSCN 溶液显血红色，Fe²⁺ 易被氧化。'},
  {z:29,sym:'Cu',name:'铜',mass:'63.546',period:4,group:'ⅠB',cat:'过渡金属',config:'[Ar]3d¹⁰4s¹',valence:'+1、+2',note:'紫红色金属，导电导热性好；CuSO₄·5H₂O 为蓝色晶体，Cu²⁺ 溶液呈蓝色。'},
  {z:30,sym:'Zn',name:'锌',mass:'65.38',period:4,group:'ⅡB',cat:'过渡金属',config:'[Ar]3d¹⁰4s²',valence:'+2',note:'常用于镀锌防腐；与稀硫酸反应制氢气，实验室常用粗锌粒。'},
  {z:35,sym:'Br',name:'溴',mass:'79.904',period:4,group:'ⅦA',cat:'卤素',config:'[Ar]3d¹⁰4s²4p⁵',valence:'−1、+1、+5',note:'深红棕色液体，易挥发、有毒；保存在水封的试剂瓶中，溴水呈橙黄色。'},
  {z:47,sym:'Ag',name:'银',mass:'107.87',period:5,group:'ⅠB',cat:'过渡金属',config:'[Kr]4d¹⁰5s¹',valence:'+1',note:'导电导热性最好的金属；AgBr 见光易分解，用于感光材料。'},
  {z:53,sym:'I',name:'碘',mass:'126.90',period:5,group:'ⅦA',cat:'卤素',config:'[Kr]4d¹⁰5s²5p⁵',valence:'−1、+1、+5、+7',note:'紫黑色固体，易升华；遇淀粉变蓝，加碘盐中的碘以 KIO₃ 形式存在。'},
  {z:56,sym:'Ba',name:'钡',mass:'137.33',period:6,group:'ⅡA',cat:'碱土金属',config:'[Xe]6s²',valence:'+2',note:'BaSO₄ 难溶于水和酸，可作“钡餐”；可溶性钡盐有毒。'},
  {z:80,sym:'Hg',name:'汞',mass:'200.59',period:6,group:'ⅡB',cat:'过渡金属',config:'[Xe]4f¹⁴5d¹⁰6s²',valence:'+1、+2',note:'常温下唯一呈液态的金属；蒸气有毒，温度计打破后可用硫粉覆盖处理。'},
  {z:82,sym:'Pb',name:'铅',mass:'207.2',period:6,group:'ⅣA',cat:'主族金属',config:'[Xe]4f¹⁴5d¹⁰6s²6p²',valence:'+2、+4',note:'密度大、质软，用于铅蓄电池；铅及其化合物有毒，需回收处理。'}
];
const ELEMENT_COLS = {H:1,Li:1,Na:1,K:1,Be:2,Mg:2,Ca:2,Ba:2,B:13,Al:13,C:14,Si:14,N:15,P:15,O:16,S:16,F:17,Cl:17,Br:17,I:17,He:18,Ne:18,Ar:18,Fe:8,Cu:11,Zn:12,Ag:11,Hg:12,Pb:14};
const ELEMENT_SHELLS = {1:[1],2:[2],3:[2,1],4:[2,2],5:[2,3],6:[2,4],7:[2,5],8:[2,6],9:[2,7],10:[2,8],11:[2,8,1],12:[2,8,2],13:[2,8,3],14:[2,8,4],15:[2,8,5],16:[2,8,6],17:[2,8,7],18:[2,8,8],19:[2,8,8,1],20:[2,8,8,2],26:[2,8,14,2],29:[2,8,18,1],30:[2,8,18,2],35:[2,8,18,7],47:[2,8,18,18,1],53:[2,8,18,18,7],56:[2,8,18,18,8,2],80:[2,8,18,32,18,2],82:[2,8,18,32,18,4]};
const SHELL_NAMES = ['K','L','M','N','O','P'];

const LAB_TABS = [['math','数学'],['physics','物理'],['chemistry','化学'],['biology','生物'],['chinese','语文'],['english','英语'],['geography','地理']];
const MATH_PRESETS = [['quad','二次函数'],['trig','三角函数'],['explog','指对函数'],['deriv','导数与切线']];
const PHY_MODELS = [['projectile','平抛运动'],['incline','斜面受力'],['spring','弹簧振子'],['circular','圆周运动']];
const BIO_ONE = ['AA','Aa','aa'];
const BIO_TWO = ['AABB','AABb','AaBB','AaBb','AAbb','aaBB','aaBb','Aabb','aabb'];
const labUI = {
  tab:'math', mathPreset:'quad', phyModel:'projectile',
  math:{quad:{a:1,b:0,c:-2}, trig:{A:1,w:1,phi:0,k:0}, explog:{a:2}, deriv:{a:1,b:0,c:-3,d:1,x0:1}},
  phy:{projectile:{v0:10,h:20}, incline:{theta:30,m:2,mu:0.3}, spring:{A:0.8,T:2}, circular:{r:1,w:2,m:1}},
  bio:{genes:1,p1:'Aa',p2:'Aa',p1two:'AaBb',p2two:'AaBb'},
  chemCat:'all', elemZ:6, running:false, time:0, raf:null, lastTs:0
};

function labGet(path){ return path.split('.').reduce((o,k)=>o==null?undefined:o[k], labUI); }
function labSet(path,val){ const ks=path.split('.'); let o=labUI; for(let i=0;i<ks.length-1;i++) o=o[ks[i]]; o[ks[ks.length-1]]=val; }
function labNum(v,digits=1){ const n=Number(v); if(!isFinite(n)) return '—'; const s=n.toFixed(digits); return s.indexOf('.')>=0 ? s.replace(/\.?0+$/,'') : s; }
function labSign(v){ return v>=0?'+':'−'; }
function labVecStr(x,y,dx=0){ return `${x>=0?'':'−'}${Math.abs(x).toFixed(dx)}`; }

function labSlider(path,label,min,max,step,unit=''){
  const v=Number(labGet(path));
  return `<label class="lab-control"><span class="lc-head"><b>${label}</b><em data-val-for="${path}" data-suffix="${unit}">${labNum(v, step<0.1?2:1)}${unit}</em></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-lab-path="${path}"></label>`;
}

function renderLab(){
  const tabs=LAB_TABS.map(([id,label])=>`<button type="button" class="${labUI.tab===id?'on':''}" data-action="lab-tab" data-val="${id}">${label}</button>`).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">探索 · 实验室</div>
        <h2>互动实验室</h2>
        <p>七科互动实验一站操作：<b>数学</b> GeoGebra 作图、单位圆；<b>物理</b>平抛、电路与能量模型；<b>化学</b>方程式配平、平衡与滴定；<b>生物</b>遗传棋盘与中心法则；<b>语文</b>文言断句与诗歌情感；<b>英语</b>构词法与长难句；<b>地理</b>太阳高度、昼夜长短与气候图。内嵌小窗均可全屏。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>7</b><span>全学科互动</span></div>
        <div class="pstat"><b>${typeof EXT_TOOLS!=='undefined'?EXT_TOOLS.length:10}</b><span>外部仿真小窗</span></div>
        <div class="pstat"><b>${ELEMENTS.length}</b><span>常见元素</span></div>
        <div class="pstat"><b>24+</b><span>互动工具</span></div>
      </div>
    </div>
    <div class="lab-tabs lab-subject-tabs">${tabs}</div>
    <p class="lab-usage-hint">点上方学科切换实验；带「全屏」按钮的小窗可放大，本地工具直接拖动滑块或点击画布操作。</p>
    <div id="labBody">${labBodyHTML()}</div>`;
}

function labBodyHTML(){
  if(labUI.tab==='math') return labMathHTML();
  if(labUI.tab==='physics') return labPhysicsHTML();
  if(labUI.tab==='chemistry') return labChemHTML();
  if(labUI.tab==='biology') return labBioHTML();
  if(typeof labPlusHTML==='function' && ['chinese','english','geography'].includes(labUI.tab)) return labPlusHTML(labUI.tab);
  return labBioHTML();
}

/* ---------- 数学图像 ---------- */
function labMathControls(){
  const p=labUI.mathPreset;
  if(p==='quad') return labSlider('math.quad.a','二次项系数 a',-2,2,0.1)+labSlider('math.quad.b','一次项系数 b',-4,4,0.1)+labSlider('math.quad.c','常数项 c',-4,4,0.1);
  if(p==='trig') return labSlider('math.trig.A','振幅 A',0.2,3,0.1)+labSlider('math.trig.w','角频率 ω',0.5,3,0.1)+labSlider('math.trig.phi','初相 φ',-3.14,3.14,0.05)+labSlider('math.trig.k','竖直平移 k',-1,1,0.1);
  if(p==='explog') return labSlider('math.explog.a','底数 a',0.2,3,0.1);
  return labSlider('math.deriv.a','三次项 a',-1.5,1.5,0.1)+labSlider('math.deriv.b','二次项 b',-3,3,0.1)+labSlider('math.deriv.c','一次项 c',-4,4,0.1)+labSlider('math.deriv.d','常数项 d',-3,3,0.1)+labSlider('math.deriv.x0','切点横坐标 x₀',-3,3,0.1);
}
function labMathHTML(){
  return `
    ${labInlineHTML({title:'GeoGebra 作图小窗 · 函数 / 几何 / 轨迹', tip:'直接在这里输入函数、点、滑块或不等式作图；可全屏放大', tools:['geogebra'], defaultId:'geogebra'})}
    ${typeof labPlusMathHTML==='function'?labPlusMathHTML():''}`;
}
function mathReadout(){
  const p=labUI.mathPreset;
  if(p==='quad'){
    const {a,b,c}=labUI.math.quad;
    const D=b*b-4*a*c;
    let roots='—', vertex='—', axis='—', ext='—';
    if(Math.abs(a)>0.05){
      const xv=-b/(2*a), yv=c-b*b/(4*a);
      vertex=`(${labNum(xv,2)}, ${labNum(yv,2)})`; axis=`x = ${labNum(xv,2)}`;
      ext=a>0?`最小值 ${labNum(yv,2)}`:`最大值 ${labNum(yv,2)}`;
      if(D>1e-9){ const r1=(-b-Math.sqrt(D))/(2*a), r2=(-b+Math.sqrt(D))/(2*a); roots=`x₁ = ${labNum(Math.min(r1,r2),2)}，x₂ = ${labNum(Math.max(r1,r2),2)}`; }
      else if(Math.abs(D)<=1e-9) roots=`x₁ = x₂ = ${labNum(xv,2)}`;
      else roots='无实数根';
    }
    return `<div class="ro-eq"><b>y = ${labNum(a,2)}x² ${labSign(b)} ${labNum(Math.abs(b),2)}x ${labSign(c)} ${labNum(Math.abs(c),2)}</b></div>
      <div class="ro-grid"><span>开口方向</span><b>${Math.abs(a)<=0.05?'a≈0，不是二次函数':a>0?'向上':'向下'}</b><span>对称轴</span><b>${axis}</b><span>顶点</span><b>${vertex}</b><span>判别式 Δ</span><b>${labNum(D,2)}</b><span>零点</span><b>${roots}</b><span>最值</span><b>${ext}</b></div>
      <p class="ro-note">Δ 决定图像与 x 轴交点个数；对称轴 x=−b/2a；顶点纵坐标 (4ac−b²)/4a。</p>`;
  }
  if(p==='trig'){
    const {A,w,phi,k}=labUI.math.trig; const T=2*Math.PI/w;
    const x0=(-phi)/(w), x1=(Math.PI-phi)/w, x2=(2*Math.PI-phi)/w;
    return `<div class="ro-eq"><b>y = ${labNum(A,1)}sin(${labNum(w,1)}x ${labSign(phi)} ${labNum(Math.abs(phi),2)}) ${labSign(k)} ${labNum(Math.abs(k),1)}</b></div>
      <div class="ro-grid"><span>振幅</span><b>${labNum(Math.abs(A),1)}</b><span>周期 T</span><b>${labNum(T,2)}（2π/ω）</b><span>频率 f</span><b>${labNum(1/T,2)}</b><span>最大值</span><b>${labNum(A+k,1)}</b><span>最小值</span><b>${labNum(-A+k,1)}</b><span>初相</span><b>${labNum(phi,2)}</b></div>
      <p class="ro-note">五点法：令相位 ωx+φ 依次取 0、π/2、π、3π/2、2π，对应横坐标 x = (kπ/2 − φ)/ω（k=0,1,2,3,4）。与 y 轴交点：y = ${labNum(A*Math.sin(phi)+k,2)}。</p>`;
  }
  if(p==='explog'){
    let a=labUI.math.explog.a; if(Math.abs(a-1)<0.051) a=1.1;
    const mono=a>1?'在定义域上单调递增':'在定义域上单调递减';
    return `<div class="ro-eq"><b>y = ${labNum(a,1)}ˣ 与 y = log<sub>${labNum(a,1)}</sub>x</b></div>
      <div class="ro-grid"><span>底数范围</span><b>${a>1?'a > 1':'0 < a < 1'}</b><span>单调性</span><b>${mono}</b><span>指数函数定点</span><b>(0, 1)</b><span>对数函数定点</span><b>(1, 0)</b><span>相互关系</span><b>互为反函数，关于 y = x 对称</b><span>值域</span><b>指数 (0, +∞)，对数 R</b></div>
      <p class="ro-note">当 a>1 时，底数越大，第一象限内指数函数图像越靠近 y 轴；当 0<a<1 时结论相反。“a=1”不是指数函数也不是对数函数。</p>`;
  }
  const {a,b,c,d,x0}=labUI.math.deriv;
  const f=x=>a*x*x*x+b*x*x+c*x+d;
  const df=x=>3*a*x*x+2*b*x+c;
  const y0=f(x0), k=df(x0), angle=Math.atan(k)*180/Math.PI;
  const tangent=`y = ${labNum(k,3)}(x ${x0>=0?'−':'+'} ${labNum(Math.abs(x0),2)}) ${y0>=0?'+':'−'} ${labNum(Math.abs(y0),3)}`;
  return `<div class="ro-eq"><b>f(x) = ${labNum(a,1)}x³ ${labSign(b)} ${labNum(Math.abs(b),1)}x² ${labSign(c)} ${labNum(Math.abs(c),1)}x ${labSign(d)} ${labNum(Math.abs(d),1)}</b></div>
    <div class="ro-grid"><span>切点 x₀</span><b>${labNum(x0,2)}</b><span>f(x₀)</span><b>${labNum(y0,3)}</b><span>f′(x₀)</span><b>${labNum(k,3)}</b><span>切线斜率 k</span><b>${labNum(k,3)}</b><span>倾斜角</span><b>${labNum(angle,1)}°</b><span>导数公式</span><b>f′(x) = ${labNum(3*a,2)}x² ${labSign(2*b)} ${labNum(Math.abs(2*b),1)}x ${labSign(c)} ${labNum(Math.abs(c),1)}</b></div>
    <div class="ro-tangent"><span>切线方程</span><b>${tangent}</b></div>
    <p class="ro-note">导数 f′(x₀) 的几何意义就是曲线在点 (x₀, f(x₀)) 处切线的斜率。改变 x₀ 可观察切点移动时切线斜率的变化。</p>`;
}

/* ---------- 物理模型 ---------- */
function labPhysicsControls(){
  const m=labUI.phyModel;
  if(m==='projectile') return labSlider('phy.projectile.v0','水平初速度 v₀',2,20,0.5,' m/s')+labSlider('phy.projectile.h','抛出高度 h',5,80,1,' m');
  if(m==='incline') return labSlider('phy.incline.theta','斜面倾角 θ',10,60,1,'°')+labSlider('phy.incline.m','物块质量 m',1,10,0.5,' kg')+labSlider('phy.incline.mu','动摩擦因数 μ',0,1,0.02);
  if(m==='spring') return labSlider('phy.spring.A','振幅 A',0.2,1.5,0.05,' m')+labSlider('phy.spring.T','周期 T',1,4,0.1,' s');
  return labSlider('phy.circular.r','半径 r',0.5,2,0.05,' m')+labSlider('phy.circular.w','角速度 ω',0.5,4,0.1,' rad/s')+labSlider('phy.circular.m','质量 m',1,5,0.5,' kg');
}
function labPhysicsHTML(){
  const models=PHY_MODELS.map(([id,label])=>`<button type="button" class="${labUI.phyModel===id?'on':''}" data-action="lab-phy-model" data-val="${id}">${label}</button>`).join('');
  return `
    ${labInlineHTML({title:'PhET 物理仿真小窗 · 抛体 / 电路 / 能量', tip:'直接切换实验并操作，可全屏放大', tools:['phet-proj','phet-circuit','phet-energy'], defaultId:'phet-proj'})}
    <div class="lab-toolbar"><div class="seg">${models}</div><span class="lab-tip">g 取 10 m/s²；点击“开始演示”播放，可随时暂停或重置</span></div>
    <div class="lab-grid">
      <section class="lab-stage card">
        <div class="lab-stage-head"><h3 id="phyTitle">${PHY_MODELS.find(x=>x[0]===labUI.phyModel)[1]}</h3><span id="labEquation" class="lab-equation"></span></div>
        <canvas id="phyCanvas" class="lab-canvas" aria-label="物理模型动画画布"></canvas>
        <div class="lab-playbar">
          <button type="button" class="btn btn-primary" id="labPlayBtn" data-action="lab-play">${labUI.running?'暂停演示':'开始演示'}</button>
          <button type="button" class="btn btn-outline" data-action="lab-reset">重置</button>
          <span class="lab-tip" id="phyPlayHint"></span>
        </div>
      </section>
      <aside class="lab-side card">
        <h3>参数调节</h3>
        <div class="lab-controls">${labPhysicsControls()}</div>
        <div id="labReadout" class="lab-readout"></div>
      </aside>
    </div>
    ${typeof labPlusPhyHTML==='function'?labPlusPhyHTML():''}`;
}
function phyReadout(){
  const m=labUI.phyModel, g=10, t=labUI.time;
  if(m==='projectile'){
    const {v0,h}=labUI.phy.projectile; const T=Math.sqrt(2*h/g); const tc=Math.min(t,T);
    const x=v0*tc, y=0.5*g*tc*tc, vy=g*tc, v=Math.hypot(v0,vy);
    return `<div class="ro-eq"><b>x = v₀t，y = ½gt²</b></div>
      <div class="ro-grid"><span>飞行时间 t</span><b>${labNum(T,2)} s</b><span>水平射程 x</span><b>${labNum(v0*T,2)} m</b><span>当前时间 t</span><b>${labNum(tc,2)} s</b><span>下落高度 y</span><b>${labNum(y,2)} m</b><span>水平速度 vₓ</span><b>${labNum(v0,1)} m/s</b><span>竖直速度 v_y</span><b>${labNum(vy,2)} m/s</b><span>合速度 v</span><b>${labNum(v,2)} m/s</b><span>速度偏角 tanθ</span><b>${labNum(vy/v0,3)}</b></div>
      <p class="ro-note">水平方向匀速直线运动，竖直方向自由落体运动；飞行时间只由高度 h 决定，与 v₀ 无关。</p>`;
  }
  if(m==='incline'){
    const {theta,m:mass,mu}=labUI.phy.incline; const rad=theta*Math.PI/180;
    const G=mass*g, N=G*Math.cos(rad), along=G*Math.sin(rad), fmax=mu*N;
    const moving=along>fmax+1e-6; const f=moving?fmax:along; const acc=moving?g*(Math.sin(rad)-mu*Math.cos(rad)):0;
    const status=moving?'沿斜面加速下滑':'静止（处于平衡）';
    return `<div class="ro-eq"><b>${moving?'mg sinθ > μmg cosθ':'mg sinθ ≤ μmg cosθ'}</b></div>
      <div class="ro-grid"><span>重力 G = mg</span><b>${labNum(G,1)} N</b><span>支持力 N = mg cosθ</span><b>${labNum(N,2)} N</b><span>沿斜面分力 mg sinθ</span><b>${labNum(along,2)} N</b><span>最大静摩擦≈μN</span><b>${labNum(fmax,2)} N</b><span>实际摩擦力 f</span><b>${labNum(f,2)} N</b><span>加速度 a</span><b>${labNum(acc,2)} m/s²</b></div>
      <div class="ro-state ${moving?'moving':'static'}">当前状态：${status}</div>
      <p class="ro-note">θ 增大时 mg sinθ 增大、μmg cosθ 减小；当 mg sinθ 超过最大静摩擦力时物块开始下滑，滑动后 f=μN。</p>`;
  }
  if(m==='spring'){
    const {A,T}=labUI.phy.spring; const w=2*Math.PI/T; const tm=t%(2*T);
    const x=A*Math.cos(w*tm), v=-A*w*Math.sin(w*tm), acc=-w*w*x; const k=w*w; // m = 1 kg
    return `<div class="ro-eq"><b>x = A cos(ωt)，ω = 2π/T</b></div>
      <div class="ro-grid"><span>振幅 A</span><b>${labNum(A,2)} m</b><span>周期 T</span><b>${labNum(T,1)} s</b><span>角频率 ω</span><b>${labNum(w,2)} rad/s</b><span>当前位移 x</span><b>${labNum(x,2)} m</b><span>速度 v</span><b>${labNum(v,2)} m/s</b><span>加速度 a</span><b>${labNum(acc,2)} m/s²</b><span>回复力 F（取 m=1 kg）</span><b>${labNum(-k*x,2)} N</b><span>最大回复力</span><b>${labNum(k*A,2)} N</b></div>
      <p class="ro-note">简谐运动回复力 F = −kx，方向总指向平衡位置；位移最大处速度为零、加速度最大；经过平衡位置时速度最大、加速度为零。下方 x-t 图像一个周期为 2T 的窗口显示。</p>`;
  }
  const {r,w,m:mass}=labUI.phy.circular; const v=w*r, T=2*Math.PI/w, an=w*w*r, Fn=mass*an;
  return `<div class="ro-eq"><b>v = ωr，aₙ = ω²r，Fₙ = mω²r</b></div>
      <div class="ro-grid"><span>半径 r</span><b>${labNum(r,2)} m</b><span>角速度 ω</span><b>${labNum(w,1)} rad/s</b><span>周期 T</span><b>${labNum(T,2)} s</b><span>线速度 v</span><b>${labNum(v,2)} m/s</b><span>向心加速度 aₙ</span><b>${labNum(an,2)} m/s²</b><span>向心力 Fₙ</span><b>${labNum(Fn,2)} N</b></div>
      <p class="ro-note">线速度沿轨迹切线方向，向心加速度和向心力始终指向圆心；向心力是按效果命名的力，由重力、弹力、摩擦力等的合力（或分力）提供。</p>`;
}

/* ---------- 化学元素周期表 ---------- */
function labChemHTML(){
  return `
    ${labInlineHTML({title:'PhET 化学仿真小窗 · 酸碱 / 分子 / 配平 / 物态', tip:'上方切换不同实验，直接操作，可全屏放大', tools:['phet-acid','phet-molecule','phet-balance','phet-states'], defaultId:'phet-acid'})}
    ${chemPeriodicHTML()}
    ${chemToolsLabHTML()}
    ${typeof labPlusChemHTML==='function'?labPlusChemHTML():''}`;
}
function chemPeriodicHTML(){
  const cats=[['all','全部'],['非金属','非金属'],['卤素','卤素'],['稀有气体','稀有气体'],['碱金属','碱金属'],['碱土金属','碱土金属'],['主族金属','主族金属'],['过渡金属','过渡金属']];
  const curCat=labUI.chemCat||'all';
  const shown=curCat==='all'?ELEMENTS:ELEMENTS.filter(e=>e.cat===curCat);
  const chips=cats.map(([id,label])=>{
    const n=id==='all'?ELEMENTS.length:ELEMENTS.filter(e=>e.cat===id).length;
    return `<button type="button" class="${curCat===id?'on':''}" data-action="lab-chem-cat" data-val="${id}" aria-pressed="${curCat===id}">${label}<em>${n}</em></button>`;
  }).join('');
  const cell=e=>{
    const dim=curCat!=='all' && e.cat!==curCat;
    return `<button type="button" class="el-cell cat-${elClass(e.cat)} ${labUI.elemZ===e.z?'sel':''} ${dim?'dim':''}" style="grid-column:${ELEMENT_COLS[e.sym]};grid-row:${e.period}" data-action="lab-elem" data-z="${e.z}" title="${dim?'已按类别筛选，点击上方“全部”可恢复':`点击查看${e.name}的原子结构、化合价与性质`}" aria-label="${e.name} ${e.sym}，${e.cat}${dim?'，当前已筛除':''}" ${dim?'disabled aria-disabled="true"':''}><small>${e.z}</small><b>${e.sym}</b><span>${e.name}</span></button>`;
  };
  const table=`<div class="pt-scroll"><div class="pt-grid">${ELEMENTS.map(cell).join('')}</div></div>`;
  const filterNote=curCat==='all'
    ? `当前显示全部 <b>${shown.length}</b> 种元素。点击周期表中的任一元素卡片，右侧会立即显示它的原子结构、主要化合价与常见性质。`
    : `已筛选「${curCat}」，仅高亮 <b>${shown.length}</b> 种元素（其余已淡出并暂时不可点）；右侧同步显示该类别中的元素，点高亮卡片可切换。`;
  return `<section class="lab-stage card chem-periodic-card" id="chemPeriodicCard" aria-label="元素周期表与元素性质速查">
      <div class="lab-stage-head">
        <div><h3>元素周期表 · 性质速查</h3><p class="chem-card-sub">收录高中常见元素 ${ELEMENTS.length} 种，按真实周期和族排布</p></div>
        <span class="chem-count-pill">当前高亮 <b>${shown.length}</b> / ${ELEMENTS.length}</span>
      </div>
      <div class="chem-filter-row" role="group" aria-label="按元素类别筛选周期表">
        <span class="chem-filter-label">① 按类别筛选</span>
        <div class="lab-pills chem-filter-pills">${chips}</div>
        <button type="button" class="chem-reset-btn ${curCat==='all'?'is-hidden':''}" data-action="lab-chem-cat" data-val="all">显示全部</button>
      </div>
      <p class="chem-filter-hint"><span class="chem-step-tag">② 点击元素看详情</span><span class="chem-filter-note">${filterNote}</span></p>
      <div class="chem-layout">
        <div class="chem-table-wrap">
          <div class="chem-scroll-tip">左右滑动表格可查看完整周期表 →</div>
          ${table}
          <div class="pt-legend"><span><i class="cat-nonmetal"></i>非金属</span><span><i class="cat-halogen"></i>卤素</span><span><i class="cat-noble"></i>稀有气体</span><span><i class="cat-alkali"></i>碱金属</span><span><i class="cat-alkaline"></i>碱土金属</span><span><i class="cat-post"></i>主族金属</span><span><i class="cat-transition"></i>过渡金属</span></div>
        </div>
        <aside class="lab-side card elem-detail-card" id="elemDetail" aria-live="polite" aria-label="所选元素详情">${elemDetailHTML()}</aside>
      </div>
    </section>`;
}
function elClass(cat){
  return ({'非金属':'nonmetal','卤素':'halogen','稀有气体':'noble','碱金属':'alkali','碱土金属':'alkaline','主族金属':'post','过渡金属':'transition'})[cat]||'post';
}
function elemDetailHTML(){
  const e=ELEMENTS.find(x=>x.z===labUI.elemZ)||ELEMENTS[0];
  const shells=ELEMENT_SHELLS[e.z]||[];
  const shellHtml=shells.map((n,i)=>`<span class="el-shell" title="${SHELL_NAMES[i]}层 ${n} 个电子"><i>${SHELL_NAMES[i]}</i><b>${n}</b></span>`).join('');
  return `<div class="el-detail-kicker"><span>已选元素</span><em>右侧详情会随点击切换</em></div>
    <div class="el-detail-head"><span class="el-big cat-${elClass(e.cat)}"><small>${e.z}</small><b>${e.sym}</b></span><div><h3>${e.name} <small>${e.sym}</small></h3><p>${e.cat} · 第 ${e.period} 周期 ${e.group} · 相对原子质量 ${e.mass}</p></div></div>
    <div class="el-block">
      <h4>原子结构</h4>
      <div class="el-shell-diagram" aria-label="原子结构示意：核电荷数 ${e.z}，电子层排布 ${shells.join('、')}"><span class="el-nucleus">+${e.z}</span>${shellHtml}</div>
      <div class="ro-grid el-grid"><span>电子排布式</span><b>${e.config}</b><span>电子层数</span><b>${shells.length} 层（${shells.map((n,i)=>SHELL_NAMES[i]+' '+n).join('，')}）</b><span>最外层电子数</span><b>${shells[shells.length-1]}</b></div>
    </div>
    <div class="el-block">
      <h4>主要化合价</h4>
      <div class="el-valence">${e.valence}</div>
    </div>
    <div class="el-block">
      <h4>常见性质</h4>
      <p class="el-note">${e.note}</p>
    </div>
    <div class="el-tip"><b>周期表规律：</b>同周期从左到右原子半径逐渐减小（稀有气体除外）、金属性减弱非金属性增强；同主族从上到下电子层数增多、原子半径增大、金属性增强。</div>`;
}

/* ---------- 生物遗传棋盘 ---------- */
function bioGametes(genotype){
  const pairs=genotype.match(/[A-Za-z]{2}/g)||[];
  let combos=[''];
  pairs.forEach(pair=>{
    const alleles=[...new Set(pair.split(''))];
    const next=[]; combos.forEach(c=>alleles.forEach(a=>next.push(c+a))); combos=next;
  });
  return combos;
}
function bioCombine(g1,g2){
  const a=g1.split(''), b=g2.split('');
  let out='';
  for(let i=0;i<a.length;i++){
    const pair=[a[i],b[i]].sort((x,y)=>(x===x.toUpperCase()?0:1)-(y===y.toUpperCase()?0:1));
    out+=pair.join('');
  }
  return out;
}
function bioPhenotype(g){
  const pairs=g.match(/[A-Za-z]{2}/g)||[];
  return pairs.map(p=>p.split('').some(c=>c===c.toUpperCase())?p[0].toUpperCase()+'_':p.toLowerCase()).join('');
}
function ratioStr(map){
  const entries=Object.entries(map); const counts=entries.map(e=>e[1]); const gcd=counts.reduce((a,b)=>{while(b){[a,b]=[b,a%b];}return a;},counts[0]||1);
  return entries.sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${v/gcd} ${k}`).join(' : ');
}
function bioData(){
  const two=Number(labUI.bio.genes)===2;
  const p1=two?labUI.bio.p1two:labUI.bio.p1, p2=two?labUI.bio.p2two:labUI.bio.p2;
  const g1=bioGametes(p1), g2=bioGametes(p2);
  const geno={}, pheno={}; const grid=[];
  g1.forEach(a=>{ const row=[]; g2.forEach(b=>{ const child=bioCombine(a,b); row.push(child); geno[child]=(geno[child]||0)+1; const ph=bioPhenotype(child); pheno[ph]=(pheno[ph]||0)+1; }); grid.push(row); });
  return {two,p1,p2,g1,g2,grid,geno,pheno,genoRatio:ratioStr(geno),phenoRatio:ratioStr(pheno)};
}
function labBioHTML(){
  const b=labUI.bio, two=Number(b.genes)===2, d=bioData();
  const opts=(list,val)=>list.map(x=>`<option value="${x}" ${x===val?'selected':''}>${x}</option>`).join('');
  const table=`
    <div class="punnett-wrap"><table class="punnett">
      <thead><tr><th class="pt-corner">♀ \\ ♂</th>${d.g2.map(g=>`<th>${g}</th>`).join('')}</tr></thead>
      <tbody>${d.grid.map((row,i)=>`<tr><th>${d.g1[i]}</th>${row.map(c=>`<td><b>${c}</b><small>${bioPhenotype(c)}</small></td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  return `
    ${labInlineHTML({title:'PhET 生物仿真小窗 · 基因表达 / 自然选择', tip:'切换实验直接操作，可全屏放大', tools:['phet-gene','phet-natural'], defaultId:'phet-gene'})}
    <div class="lab-toolbar"><span class="lab-tip">选择基因对数与亲本基因型，自动生成配子、棋盘、子代基因型与表现型比例</span></div>
    <div class="bio-top card">
      <div class="bio-selects">
        <label><span>基因对数</span><select data-lab-select="bio" data-key="genes"><option value="1" ${!two?'selected':''}>1 对等位基因（A/a）</option><option value="2" ${two?'selected':''}>2 对等位基因（A/a、B/b）</option></select></label>
        <label><span>亲本 1 基因型</span><select data-lab-bio-parent="p1" ${two?'disabled':''}>${opts(BIO_ONE,b.p1)}</select></label>
        <label><span>亲本 2 基因型</span><select data-lab-bio-parent="p2" ${two?'disabled':''}>${opts(BIO_ONE,b.p2)}</select></label>
        ${two?`<label><span>亲本 1 基因型</span><select data-lab-bio-parent="p1two">${opts(BIO_TWO,b.p1two)}</select></label>
        <label><span>亲本 2 基因型</span><select data-lab-bio-parent="p2two">${opts(BIO_TWO,b.p2two)}</select></label>`:''}
      </div>
      <div class="bio-formula">
        <div><span>亲本组合</span><b>${d.p1} × ${d.p2}</b></div>
        <div><span>亲本 1 配子</span><b>${d.g1.join('、')}</b></div>
        <div><span>亲本 2 配子</span><b>${d.g2.join('、')}</b></div>
        <div><span>子代基因型比例</span><b>${d.genoRatio}</b></div>
        <div><span>子代表现型比例</span><b>${d.phenoRatio}</b></div>
      </div>
    </div>
    ${bioDogmaLabHTML()}
    <div class="lab-grid">
      <section class="lab-stage card">
        <div class="lab-stage-head"><h3>Punnett 棋盘</h3><span class="lab-tip">行：亲本 1 配子 · 列：亲本 2 配子 · 格内：子代基因型与表现型</span></div>
        ${table}
      </section>
      <aside class="lab-side card">
        <h3>怎么看这个棋盘</h3>
        <div class="bio-explain">
          <p><b>1. 先写配子：</b>每对等位基因分离，非同对等位基因自由组合。例如 AaBb 产生 AB、Ab、aB、ab 四种配子，比例 1:1:1:1。</p>
          <p><b>2. 再组合：</b>雌雄配子随机结合，棋盘每一格是一种受精卵基因型；相同基因型合并计数。</p>
          <p><b>3. 表现型：</b>显性基因存在即表现显性性状，用“A_”表示；只有两个隐性基因才表现隐性性状，用“aa”表示。两对基因时如 A_B_、A_bb、aaB_、aabb。</p>
          <p><b>4. 注意：</b>棋盘成立的前提是两对基因位于非同源染色体上、独立遗传且后代存活率相同；若存在基因互作或致死，比例会改变。</p>
          ${d.two&&d.p1==='AaBb'&&d.p2==='AaBb'?'<p class="bio-highlight">典型双杂合自交：基因型 9 种，表现型比例 9 : 3 : 3 : 1；纯合子占 4/16，重组类型（与亲本表现型不同）占 6/16（按双显亲本计算）。</p>':''}
        </div>
      </aside>
    </div>
    ${typeof labPlusBioHTML==='function'?labPlusBioHTML():''}`;
}

/* ---------- 渲染后与交互 ---------- */
function refreshLabBody(){
  const el=document.getElementById('labBody'); if(!el) return;
  el.innerHTML=labBodyHTML();
  labAfterRender();
}
function labAfterRender(){
  if(currentView!=='lab') return;
  if(typeof labWatchSize==='function') labWatchSize();
  const eq=document.getElementById('labEquation');
  if(labUI.tab==='math' && eq){
    const p=labUI.mathPreset;
    eq.textContent=p==='quad'?'y = ax² + bx + c':p==='trig'?'y = A sin(ωx + φ) + k':p==='explog'?'y = aˣ 与 y = logₐx':'切线斜率 = f′(x₀)';
  }
  if(labUI.tab==='physics' && eq){
    const m=labUI.phyModel;
    eq.textContent=m==='projectile'?'x = v₀t，y = ½gt²':m==='incline'?'沿斜面：mg sinθ 与 μmg cosθ':m==='spring'?'x = A cos(ωt)':'v = ωr，aₙ = ω²r';
    labSyncPlay();
  }
  if(labUI.tab==='chemistry') updateChemMass();
  if(labUI.tab==='biology') updateBioDogma();
  labUpdateReadout();
  requestAnimationFrame(()=>{
    labDraw();
  });
  if(labUI.tab==='physics' && labUI.running) labStartLoop();
  if(typeof labPlusAfterRender==='function') labPlusAfterRender();
}
function labUpdateReadout(){
  const ro=document.getElementById('labReadout');
  if(ro){
    if(labUI.tab==='math') ro.innerHTML=mathReadout();
    else if(labUI.tab==='physics') ro.innerHTML=phyReadout();
  }
}
function labSyncPlay(){
  const btn=document.getElementById('labPlayBtn');
  if(btn) btn.innerHTML=labUI.running?'暂停演示':'开始演示';
  const hint=document.getElementById('phyPlayHint');
  if(hint){
    const m=labUI.phyModel;
    hint.textContent=m==='projectile'?'动画展示轨迹与速度分解':m==='incline'?'静止时不会滑动，可调大 θ 或调小 μ':m==='spring'?'下方同步绘制 x-t 图像':m==='circular'?'观察速度与向心力的方向':'';
  }
}
function labStopLoop(){
  if(labUI.raf){ cancelAnimationFrame(labUI.raf); labUI.raf=null; }
  labUI.lastTs=0;
}
function labStartLoop(){
  if(labUI.raf) return;
  labUI.lastTs=0;
  labUI.raf=requestAnimationFrame(labTick);
}
function labTick(ts){
  if(currentView!=='lab' || labUI.tab!=='physics' || !labUI.running){ labUI.raf=null; return; }
  if(!labUI.lastTs) labUI.lastTs=ts;
  const dt=Math.min(0.05, (ts-labUI.lastTs)/1000); labUI.lastTs=ts;
  labUI.time+=dt;
  const model=labUI.phyModel;
  if(model==='projectile'){
    const T=Math.sqrt(2*labUI.phy.projectile.h/10);
    if(labUI.time>=T){ labUI.time=T; labUI.running=false; }
  } else if(model==='incline'){
    const {theta,mu}=labUI.phy.incline; const rad=theta*Math.PI/180;
    const moving=Math.sin(rad)>mu*Math.cos(rad)+1e-6;
    if(!moving){ labUI.running=false; labUI.time=0; }
    else { const a=10*(Math.sin(rad)-mu*Math.cos(rad)); const tEnd=Math.sqrt(2*7/Math.max(a,0.1)); if(labUI.time>=tEnd){ labUI.time=tEnd; labUI.running=false; } }
  }
  labUpdateReadout(); labDraw();
  if(labUI.running) labUI.raf=requestAnimationFrame(labTick);
  else { labUI.raf=null; labSyncPlay(); }
}
function handleLabClick(el, action){
  if(!action) return false;
  if(typeof handleLabxClick==='function' && handleLabxClick(el, action)) return true;
  if(typeof labPlusClick==='function' && labPlusClick(el, action)) return true;
  if(!(action.startsWith('lab-')||action.startsWith('plot-')||action.startsWith('chem-')||action.startsWith('bio-'))) return false;
  if(action==='lab-tab'){
    labStopLoop(); labUI.running=false; labUI.time=0; labUI.tab=el.dataset.val;
    renderView('lab'); return true;
  }
  if(action==='lab-math-preset'){
    labUI.mathPreset=el.dataset.val; refreshLabBody(); return true;
  }
  if(action==='lab-phy-model'){
    labStopLoop(); labUI.running=false; labUI.time=0; labUI.phyModel=el.dataset.val;
    refreshLabBody(); return true;
  }
  if(action==='lab-chem-cat'){
    const cat=el.dataset.val||'all';
    labUI.chemCat=cat;
    const picked=ELEMENTS.find(x=>x.z===labUI.elemZ);
    if(cat!=='all'){
      const pool=ELEMENTS.filter(x=>x.cat===cat);
      if(pool.length && (!picked || picked.cat!==cat)) labUI.elemZ=pool[0].z;
    }
    const oldCard=document.getElementById('chemPeriodicCard');
    if(oldCard){
      const y=oldCard.getBoundingClientRect().top;
      oldCard.outerHTML=chemPeriodicHTML();
      const card=document.getElementById('chemPeriodicCard');
      if(card){
        const sc=card.querySelector('.pt-scroll'), pickedCell=card.querySelector('.el-cell.sel');
        if(sc && pickedCell) sc.scrollLeft=Math.max(0, pickedCell.offsetLeft-(sc.clientWidth-pickedCell.offsetWidth)/2);
        if(y<0) card.scrollIntoView({block:'start'});
      }
    } else refreshLabBody();
    return true;
  }
  if(action==='lab-elem'){
    labUI.elemZ=Number(el.dataset.z);
    const det=document.getElementById('elemDetail'); if(det){
      det.innerHTML=elemDetailHTML();
      if(window.innerWidth<=900) det.scrollIntoView({behavior:'smooth',block:'center'});
    }
    document.querySelectorAll('.el-cell').forEach(c=>c.classList.toggle('sel', Number(c.dataset.z)===labUI.elemZ));
    return true;
  }
  if(action==='lab-play'){
    if(labUI.tab!=='physics') return true;
    if(!labUI.running){
      if(labUI.phyModel==='incline'){
        const {theta,mu}=labUI.phy.incline; const rad=theta*Math.PI/180;
        if(Math.sin(rad)<=mu*Math.cos(rad)+1e-6){ toast('当前 mg sinθ ≤ μmg cosθ，物块保持静止，可调大倾角 θ 或调小 μ','info'); return true; }
      }
      if(labUI.time>=labEndTime()-1e-3) labUI.time=0;
      labUI.running=true; labStartLoop();
    } else { labUI.running=false; labStopLoop(); }
    labSyncPlay(); labUpdateReadout(); labDraw();
    return true;
  }
  if(action==='lab-reset'){
    labStopLoop(); labUI.running=false; labUI.time=0;
    labSyncPlay(); labUpdateReadout(); labDraw();
    return true;
  }
  return false;
}
function labEndTime(){
  if(labUI.phyModel==='projectile') return Math.sqrt(2*labUI.phy.projectile.h/10);
  if(labUI.phyModel==='incline'){ const rad=labUI.phy.incline.theta*Math.PI/180; const a=10*(Math.sin(rad)-labUI.phy.incline.mu*Math.cos(rad)); return a>0?Math.sqrt(2*7/a):0; }
  return 0;
}
function labAfterInput(t){
  if(!t || !t.dataset) return false;
  if(typeof handleLabxInput==='function' && handleLabxInput(t)) return true;
  if(typeof labPlusInput==='function' && labPlusInput(t)) return true;
  if(!t.dataset.labPath) return false;
  const path=t.dataset.labPath, val=Number(t.value);
  labSet(path,val);
  const vv=document.querySelector(`[data-val-for="${path}"]`);
  if(vv){ const step=Number(t.step)||0.1; vv.textContent=labNum(val, step<0.1?2:1)+(vv.dataset.suffix||''); }
  const isPhy=path.startsWith('phy.');
  if(isPhy){
    if(labUI.running){ labStopLoop(); labUI.running=false; }
    labUI.time=0; labSyncPlay();
  }
  labUpdateReadout(); labDraw();
  return true;
}
function labAfterChange(t){
  if(t && t.dataset && t.dataset.labSelect==='bio'){
    labUI.bio[t.dataset.key]=t.value; refreshLabBody(); return true;
  }
  if(t && t.dataset && t.dataset.labBioParent){
    labUI.bio[t.dataset.labBioParent]=t.value; refreshLabBody(); return true;
  }
  if(typeof labPlusChange==='function' && labPlusChange(t)) return true;
  return false;
}

/* ---------- Canvas 工具 ---------- */
function labCanvas(id){
  const c=document.getElementById(id); if(!c) return null;
  const rect=c.getBoundingClientRect();
  /* 严格按当前 CSS 尺寸设置像素缓冲，避免缓冲宽高与显示尺寸不一致把正圆拉成椭圆 */
  const w=Math.round(rect.width), h=Math.round(rect.height);
  if(w<40 || h<40) return null;
  const dpr=Math.min(2, window.devicePixelRatio||1);
  const bw=Math.round(w*dpr), bh=Math.round(h*dpr);
  if(c.width!==bw || c.height!==bh){ c.width=bw; c.height=bh; }
  const ctx=c.getContext('2d'); if(!ctx) return null;
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  return {ctx,w,h};
}
let __labResizeObs=null, __labResizeRaf=0;
function labWatchSize(){
  const el=document.getElementById('labBody');
  if(!el || typeof ResizeObserver==='undefined') return;
  if(__labResizeObs) __labResizeObs.disconnect();
  __labResizeObs=new ResizeObserver(()=>{
    if(currentView!=='lab') return;
    cancelAnimationFrame(__labResizeRaf);
    __labResizeRaf=requestAnimationFrame(()=>{
      if(currentView!=='lab') return;
      if(typeof labDraw==='function') labDraw();
      if(typeof labPlusUpdate==='function') labPlusUpdate();
    });
  });
  __labResizeObs.observe(el);
}
function labArrow(ctx,x1,y1,x2,y2,color,label,lw=2.2){
  const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy); if(len<0.5) return;
  ctx.save(); ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=lw; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  const ang=Math.atan2(dy,dx), hs=Math.min(9, 4+len*0.06);
  ctx.beginPath(); ctx.moveTo(x2,y2); ctx.lineTo(x2-hs*Math.cos(ang-0.42), y2-hs*Math.sin(ang-0.42)); ctx.lineTo(x2-hs*Math.cos(ang+0.42), y2-hs*Math.sin(ang+0.42)); ctx.closePath(); ctx.fill();
  if(label){
    ctx.font='600 12px "Noto Sans SC",sans-serif';
    const tw=ctx.measureText(label).width, th=14, ux=dx/len, uy=dy/len;
    let align='center', baseline='middle', lx=x2+ux*10, ly=y2+uy*10;
    if(Math.abs(ux)>=Math.abs(uy)*0.8){
      if(ux>=0){ align='left'; lx=x2+8; } else { align='right'; lx=x2-8; }
      ly=y2+uy*6;
    } else {
      lx=x2+ux*6;
      if(uy>=0){ baseline='top'; ly=y2+8; } else { baseline='bottom'; ly=y2-8; }
    }
    const cw=codeW(ctx), ch=ctx.canvas.height/(window.devicePixelRatio||1);
    let bx=align==='left'?lx:(align==='right'?lx-tw:lx-tw/2);
    let by=baseline==='top'?ly:(baseline==='bottom'?ly-th:ly-th/2);
    if(bx<4){ bx=4; align='left'; lx=bx; }
    if(bx+tw>cw-4){ bx=cw-4-tw; align='right'; lx=bx+tw; }
    if(by<4){ by=4; baseline='top'; ly=by; }
    if(by+th>ch-4){ by=ch-4-th; baseline='bottom'; ly=by+th; }
    ctx.fillStyle='rgba(252,250,244,.9)'; ctx.beginPath(); ctx.roundRect(bx-3,by-1,tw+6,th+2,4); ctx.fill();
    ctx.fillStyle=color; ctx.textAlign=align; ctx.textBaseline=baseline; ctx.fillText(label, lx, ly);
  }
  ctx.restore();
}
function labDraw(){
  if(currentView!=='lab') return;
  if(labUI.tab==='physics') drawPhysicsLab();
}

/* ---------- 数学绘制 ---------- */
function mathToPxMapper(w,h){
  const unit=Math.min(w/13.5, h/8.6), cx=w/2, cy=h/2;
  return {unit,cx,cy,xMax:(w/2)/unit,yMax:(h/2)/unit,px:x=>cx+x*unit,py:y=>cy-y*unit};
}
function mathPlot(ctx,M,fn,color,width=2.8,dash=null){
  ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineJoin='round'; if(dash) ctx.setLineDash(dash);
  const segs=[]; let seg=[];
  for(let px=0;px<=Math.ceil(codeW(ctx));px+=2){
    const x=(px-M.cx)/M.unit; let y; try{ y=fn(x); }catch(e){ y=NaN; }
    if(isFinite(y) && Math.abs(y)<=M.yMax*5){ seg.push([px,M.py(y)]); }
    else if(seg.length){ segs.push(seg); seg=[]; }
  }
  if(seg.length) segs.push(seg);
  segs.forEach(s=>{ ctx.beginPath(); s.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); });
  ctx.restore();
}
function codeW(ctx){ return ctx.canvas.width/(window.devicePixelRatio||1); }
function mathDot(ctx,M,x,y,color,r=4.5){
  if(Math.abs(x)>M.xMax+0.2 || Math.abs(y)>M.yMax+0.2) return;
  ctx.save(); ctx.fillStyle=color; ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(M.px(x),M.py(y),r,0,Math.PI*2); ctx.fill(); ctx.stroke(); ctx.restore();
}
function drawMathLab(){
  const box=labCanvas('mathCanvas'); if(!box) return;
  const {ctx,w,h}=box; const M=mathToPxMapper(w,h);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  ctx.lineWidth=1;
  for(let x=Math.ceil(-M.xMax);x<=Math.floor(M.xMax);x++){
    ctx.strokeStyle=Math.abs(x)<0.01?'transparent':'#EEE8DA'; ctx.beginPath(); ctx.moveTo(M.px(x),0); ctx.lineTo(M.px(x),h); ctx.stroke();
  }
  for(let y=Math.ceil(-M.yMax);y<=Math.floor(M.yMax);y++){
    ctx.strokeStyle=Math.abs(y)<0.01?'transparent':'#EEE8DA'; ctx.beginPath(); ctx.moveTo(0,M.py(y)); ctx.lineTo(w,M.py(y)); ctx.stroke();
  }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4;
  ctx.beginPath(); ctx.moveTo(0,M.py(0)); ctx.lineTo(w,M.py(0)); ctx.moveTo(M.px(0),0); ctx.lineTo(M.px(0),h); ctx.stroke();
  ctx.fillStyle='#7C8880'; ctx.font='11px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='top';
  for(let x=Math.ceil(-M.xMax);x<=Math.floor(M.xMax);x++){ if(x!==0) ctx.fillText(x, M.px(x), Math.min(h-16,Math.max(4,M.py(0)+6))); }
  ctx.textAlign='right'; ctx.textBaseline='middle';
  for(let y=Math.ceil(-M.yMax);y<=Math.floor(M.yMax);y++){ if(y!==0) ctx.fillText(y, Math.max(18,M.px(0)-6), M.py(y)); }
  ctx.fillStyle='#5D6B63'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='right'; ctx.textBaseline='top'; ctx.fillText('x', w-10, Math.min(h-20,Math.max(6,M.py(0)+8))); ctx.textAlign='left'; ctx.fillText('y', Math.max(8,M.px(0)+8), 8);

  const p=labUI.mathPreset;
  const GREEN='#1D1D1F', ACCENT='#0071E3', BLUE='#3F6D90';
  if(p==='quad'){
    const {a,b,c}=labUI.math.quad;
    mathPlot(ctx,M,x=>a*x*x+b*x+c,GREEN,2.9);
    if(Math.abs(a)>0.05){
      const xv=-b/(2*a), yv=c-b*b/(4*a);
      ctx.save(); ctx.strokeStyle=BLUE; ctx.lineWidth=1.5; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(M.px(xv),0); ctx.lineTo(M.px(xv),h); ctx.stroke(); ctx.restore();
      const D=b*b-4*a*c;
      if(D>1e-9){ mathDot(ctx,M,(-b-Math.sqrt(D))/(2*a),0,ACCENT); mathDot(ctx,M,(-b+Math.sqrt(D))/(2*a),0,ACCENT); }
      else if(Math.abs(D)<=1e-9) mathDot(ctx,M,xv,0,ACCENT,5.5);
      mathDot(ctx,M,xv,yv,ACCENT,5.5);
      if(Math.abs(xv)<M.xMax && Math.abs(yv)<M.yMax){
        ctx.fillStyle=ACCENT; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom';
        ctx.fillText(`顶点 (${labNum(xv,2)}, ${labNum(yv,2)})`, M.px(xv)+9, M.py(yv)-8);
      }
    }
  } else if(p==='trig'){
    const {A,w,phi,k}=labUI.math.trig;
    ctx.save(); ctx.strokeStyle=BLUE; ctx.lineWidth=1.4; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(0,M.py(k)); ctx.lineTo(w,M.py(k)); ctx.stroke(); ctx.restore();
    mathPlot(ctx,M,x=>A*Math.sin(w*x+phi)+k,GREEN,2.9);
    const T=2*Math.PI/w;
    for(let n=0;n<3;n++){
      const x=(n*Math.PI/2-phi)/w, y=A*Math.sin(n*Math.PI/2)+k;
      if(x>=-M.xMax-0.1 && x<=M.xMax+0.1) mathDot(ctx,M,x,y,ACCENT,4);
    }
    ctx.fillStyle=ACCENT; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
    ctx.fillText(`周期 T = ${labNum(T,2)}`, 12, 12);
  } else if(p==='explog'){
    let a=labUI.math.explog.a; if(Math.abs(a-1)<0.051) a=1.1;
    ctx.save(); ctx.strokeStyle=BLUE; ctx.lineWidth=1.5; ctx.setLineDash([6,5]); ctx.beginPath(); ctx.moveTo(M.px(-M.xMax),M.py(-M.xMax)); ctx.lineTo(M.px(M.xMax),M.py(M.xMax)); ctx.stroke(); ctx.restore();
    mathPlot(ctx,M,x=>Math.pow(a,x),GREEN,2.9);
    mathPlot(ctx,M,x=>x>0?Math.log(x)/Math.log(a):NaN,ACCENT,2.9);
    mathDot(ctx,M,0,1,GREEN); mathDot(ctx,M,1,a,GREEN); mathDot(ctx,M,1,0,ACCENT); mathDot(ctx,M,a,1,ACCENT);
    ctx.font='600 13px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
    ctx.fillStyle=GREEN; ctx.fillText(`y = ${labNum(a,1)}ˣ`, 12, 12);
    ctx.fillStyle=ACCENT; ctx.fillText(`y = log${String.fromCharCode(8320)} x（底数 ${labNum(a,1)}）`, 12, 31);
  } else {
    const {a,b,c,d,x0}=labUI.math.deriv;
    const f=x=>a*x*x*x+b*x*x+c*x+d, df=x=>3*a*x*x+2*b*x+c;
    const y0=f(x0), k=df(x0);
    mathPlot(ctx,M,f,GREEN,2.9);
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,w,h); ctx.clip();
    ctx.strokeStyle=ACCENT; ctx.lineWidth=2.2; ctx.setLineDash([7,4]); ctx.beginPath();
    ctx.moveTo(M.px(x0-7),M.py(y0+k*(-7))); ctx.lineTo(M.px(x0+7),M.py(y0+k*7)); ctx.stroke(); ctx.restore();
    mathDot(ctx,M,x0,y0,ACCENT,5.5);
    ctx.save(); ctx.strokeStyle=BLUE; ctx.lineWidth=1.3; ctx.setLineDash([4,4]);
    if(Math.abs(x0)<M.xMax) { ctx.beginPath(); ctx.moveTo(M.px(x0),0); ctx.lineTo(M.px(x0),h); ctx.stroke(); }
    if(Math.abs(y0)<M.yMax) { ctx.beginPath(); ctx.moveTo(0,M.py(y0)); ctx.lineTo(w,M.py(y0)); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle=ACCENT; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom';
    ctx.fillText(`切点 (${labNum(x0,2)}, ${labNum(y0,2)})，k = ${labNum(k,2)}`, Math.min(w-230,M.px(x0)+10), Math.max(34,M.py(y0)-8));
  }
}

/* ---------- 物理绘制 ---------- */
function drawPhysicsLab(){
  const box=labCanvas('phyCanvas'); if(!box) return;
  const {ctx,w,h}=box; ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const m=labUI.phyModel;
  if(m==='projectile') drawProjectile(ctx,w,h);
  else if(m==='incline') drawIncline(ctx,w,h);
  else if(m==='spring') drawSpring(ctx,w,h);
  else drawCircular(ctx,w,h);
}
function drawProjectile(ctx,w,h){
  const {v0,h:H}=labUI.phy.projectile, g=10, T=Math.sqrt(2*H/g), xMax=v0*T;
  const left=58,right=30,top=28,bottom=44, plotW=w-left-right, plotH=h-top-bottom;
  const scale=Math.min(plotW/Math.max(xMax*1.12,1), plotH/Math.max(H*1.12,1));
  const ox=left, oy=top+plotH, px=x=>ox+x*scale, py=y=>oy-y*scale;
  ctx.strokeStyle='#D9D2C2'; ctx.lineWidth=1.2;
  for(let i=0;i<=5;i++){ const y=oy-i*plotH/5; ctx.beginPath(); ctx.moveTo(ox-6,y); ctx.lineTo(w-right,y); ctx.stroke(); }
  ctx.strokeStyle='#8B948D'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(ox-14,oy); ctx.lineTo(w-right+8,oy); ctx.stroke();
  ctx.strokeStyle='#B98635'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(ox-14,py(H)); ctx.lineTo(ox+16,py(H)); ctx.moveTo(ox,py(H)); ctx.lineTo(ox,oy); ctx.stroke();
  ctx.fillStyle='#6A766E'; ctx.font='11px "DM Mono",monospace'; ctx.textAlign='left'; ctx.textBaseline='bottom';
  ctx.fillText(`${labNum(H,0)} m`, ox-12, py(H)-8); ctx.textAlign='right'; ctx.fillText(`${labNum(xMax,1)} m`, w-right, oy-8);
  ctx.save(); ctx.strokeStyle='#B7B0A2'; ctx.lineWidth=1.6; ctx.setLineDash([5,5]); ctx.beginPath();
  for(let px0=0;px0<=plotW;px0+=4){ const tt=(px0/plotW)*T; const x=v0*tt, y=H-0.5*g*tt*tt; px0?ctx.lineTo(px(x),py(y)):ctx.moveTo(px(x),py(y)); }
  ctx.stroke(); ctx.restore();
  const tc=Math.max(0,Math.min(labUI.time,T)); const xt=v0*tc, yt=H-0.5*g*tc*tc;
  ctx.save(); ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.6; ctx.beginPath();
  const steps=Math.max(2,Math.round(80*tc/T));
  for(let i=0;i<=steps;i++){ const tt=tc*i/steps, x=v0*tt, y=H-0.5*g*tt*tt; i?ctx.lineTo(px(x),py(y)):ctx.moveTo(px(x),py(y)); }
  ctx.stroke(); ctx.restore();
  const bx=px(xt), by=py(yt);
  ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(bx,by,7,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  const vx=v0, vy=g*tc, v=Math.hypot(vx,vy); const arrowScale=64/Math.max(v0,g*T/2,1);
  labArrow(ctx,bx,by,bx+vx*arrowScale,by,'#3F6D90','v₀',2.2);
  if(vy>0.01){
    labArrow(ctx,bx,by,bx,by+vy*arrowScale,'#B98635','v_y',2.2);
    labArrow(ctx,bx,by,bx+vx*arrowScale,by+vy*arrowScale,'#0071E3',`v=${labNum(v,1)}`,2.4);
  }
  ctx.fillStyle='#9A9588'; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('水平：匀速直线运动', 12, 10);
  ctx.fillText('竖直：自由落体运动', 12, 26);
}
function drawIncline(ctx,w,h){
  const {theta,mu}=labUI.phy.incline; const rad=theta*Math.PI/180, sin=Math.sin(rad), cos=Math.cos(rad);
  const left=66, baseY=h-62, maxW=Math.min(w-170,560), maxH=h-142;
  let baseW=maxW, height=baseW*Math.tan(rad);
  if(height>maxH){ height=maxH; baseW=height/Math.tan(rad); }
  const A={x:left,y:baseY}, B={x:left+baseW,y:baseY-height};
  ctx.fillStyle='rgba(29,29,31,.05)'; ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.lineTo(B.x,baseY); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.lineTo(B.x,baseY); ctx.closePath(); ctx.stroke();
  ctx.strokeStyle='#8B948D'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(left-10,baseY); ctx.lineTo(Math.min(w-18,B.x+58),baseY); ctx.stroke();
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.arc(A.x,A.y,34,-rad,0); ctx.stroke();
  ctx.fillStyle='#0071E3'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(`θ=${theta}°`, A.x+40, A.y-10);
  const Lpx=Math.hypot(B.x-A.x,B.y-A.y);
  /* 沿斜面向上为 uUp，向下为 uDown；外法线 n 指向斜面外侧（左上） */
  const uUp={x:cos,y:-sin}, uDown={x:-cos,y:sin}, n={x:-sin,y:-cos};
  const G=labUI.phy.incline.m*10, N=G*cos, along=G*sin, fmax=mu*N, moving=along>fmax+1e-6;
  const f=moving?fmax:along, acc=moving?10*(sin-mu*cos):0;
  const margin=Math.min(34, Math.max(24, Lpx*0.18)), travelMax=Math.max(0, Lpx-2*margin);
  const frac=moving?Math.min(1, 0.5*acc*labUI.time*labUI.time/7):0;
  const sx=B.x+uDown.x*(margin+frac*travelMax), sy=B.y+uDown.y*(margin+frac*travelMax);
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(-rad);
  ctx.fillStyle='#1D1D1F'; ctx.beginPath(); ctx.roundRect(-24,-32,48,32,5); ctx.fill();
  ctx.fillStyle='#F8F1E1'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('m', 0,-16);
  ctx.restore();
  const bcx=sx+n.x*16, bcy=sy+n.y*16;
  const fs=70/Math.max(G,1), fs2=Math.max(fs, 12/Math.max(along,0.1));
  labArrow(ctx,bcx,bcy,bcx,bcy+G*fs,'#3F6D90',`G=${labNum(G,1)}N`,2.3);
  labArrow(ctx,bcx,bcy,bcx+n.x*N*fs,bcy+n.y*N*fs,'#2D7C59',`N=${labNum(N,1)}N`,2.3);
  if(f>0.05) labArrow(ctx,bcx,bcy,bcx+uUp.x*f*fs2,bcy+uUp.y*f*fs2,'#0071E3',`f=${labNum(f,1)}N`,2.3);
  if(acc>0.05){
    const ax0=sx+uDown.x*30+n.x*8, ay0=sy+uDown.y*30+n.y*8;
    labArrow(ctx,ax0,ay0,ax0+uDown.x*42,ay0+uDown.y*42,'#B98635',`a=${labNum(acc,1)} m/s²`,2.2);
  }
  ctx.fillStyle=moving?'#0071E3':'#2D7C59'; ctx.font='600 12.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText(moving?'mg sinθ > μmg cosθ → 加速下滑':'mg sinθ ≤ μmg cosθ → 保持静止', 12, 12);
  ctx.fillStyle='#6A766E'; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.fillText('力的示意图：G 竖直向下，N 垂直斜面，f 沿斜面向上（或运动趋势相反方向）', 12, 32);
}
function drawSpring(ctx,w,h){
  const {A,T}=labUI.phy.spring; const omega=2*Math.PI/T; const t=labUI.time%(2*T);
  const topH=h*0.47; const wallX=54, eqX=w*0.54, cy=topH*0.55;
  const pxPerM=Math.min(118, Math.max(58,(w*0.34)/1.6));
  const massW=46, massH=38; const cx=eqX+A*Math.cos(omega*t)*pxPerM;
  ctx.save(); ctx.strokeStyle='#D9D2C2'; ctx.lineWidth=1.2; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(eqX,20); ctx.lineTo(eqX,h-42); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#1D1D1F'; ctx.fillRect(wallX-12,22,12,topH-66);
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=1.4; for(let yy=28;yy<topH-52;yy+=9){ ctx.beginPath(); ctx.moveTo(wallX-12,yy); ctx.lineTo(wallX-22,yy+7); ctx.stroke(); }
  const springStart=wallX, springEnd=cx-massW/2;
  ctx.strokeStyle='#8B948D'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(springStart,cy);
  const coils=14, span=springEnd-springStart;
  for(let i=1;i<=coils;i++){ const xx=springStart+span*(i/coils); const off=(i===coils)?0:((i%2?1:-1)*8); ctx.lineTo(xx,cy+off); }
  ctx.stroke();
  ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.roundRect(cx-massW/2,cy-massH/2,massW,massH,7); ctx.fill();
  ctx.fillStyle='#FFFFFF'; ctx.font='700 13px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('m', cx, cy+1);
  const springChip=(txt,x,y,color,font='600 11px "Noto Sans SC",sans-serif')=>{
    ctx.save(); ctx.font=font; ctx.textAlign='center'; ctx.textBaseline='middle';
    const tw=ctx.measureText(txt).width;
    let bx=Math.max(4,Math.min(w-4-tw-6,x-tw/2-3));
    ctx.fillStyle='rgba(252,250,244,.94)'; ctx.strokeStyle='rgba(217,210,194,.8)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.roundRect(bx,y-8,tw+6,16,4); ctx.fill(); ctx.stroke();
    ctx.fillStyle=color; ctx.fillText(txt, bx+3+tw/2, y); ctx.restore();
  };
  springChip('平衡位置 O', eqX, topH-31, '#5D6B63');
  const disp=(cx-eqX)/pxPerM;
  if(Math.abs(cx-eqX)>2){
    const yLine=topH-3, x0=eqX, x1=cx, xm=(x0+x1)/2;
    ctx.strokeStyle='#B98635'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(x0,yLine); ctx.lineTo(x1,yLine); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0,yLine-4); ctx.lineTo(x0,yLine+4); ctx.moveTo(x1,yLine-4); ctx.lineTo(x1,yLine+4); ctx.stroke();
    springChip(`x = ${labNum(disp,2)} m`, xm, topH-14, '#8B5A17', '11px "DM Mono",monospace');
  }
  ctx.fillStyle='#0071E3'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(`弹簧振子：x = A cos(ωt)，A = ${labNum(A,2)} m，T = ${labNum(T,1)} s`, 12, 10);
  /* x-t 图 */
  const gx0=62, gx1=w-28, gy0=topH+24, gy1=h-42, gcy=(gy0+gy1)/2, gh=(gy1-gy0)/2;
  ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1;
  for(let i=0;i<=4;i++){ const yy=gy0+i*(gy1-gy0)/4; ctx.beginPath(); ctx.moveTo(gx0,yy); ctx.lineTo(gx1,yy); ctx.stroke(); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(gx0,gcy); ctx.lineTo(gx1,gcy); ctx.moveTo(gx0,gy0); ctx.lineTo(gx0,gy1); ctx.stroke();
  ctx.fillStyle='#7C8880'; ctx.font='11px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText('0',gx0,gy1+6); ctx.fillText('T',gx0+(gx1-gx0)/2,gy1+6); ctx.fillText('2T',gx1,gy1+6);
  ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(`+${labNum(A,1)}`, gx0-6, gy0+6); ctx.fillText('0', gx0-6, gcy); ctx.fillText(`−${labNum(A,1)}`, gx0-6, gy1-6);
  ctx.save(); ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.4; ctx.beginPath();
  for(let px0=0;px0<=gx1-gx0;px0+=2){ const tt=(px0/(gx1-gx0))*2*T; const xx=A*Math.cos(omega*tt); const X=gx0+px0, Y=gcy-(xx/A)*gh; px0?ctx.lineTo(X,Y):ctx.moveTo(X,Y); }
  ctx.stroke(); ctx.restore();
  const tmod=t; const xx=A*Math.cos(omega*tmod); const MX=gx0+(tmod/(2*T))*(gx1-gx0), MY=gcy-(xx/A)*gh;
  ctx.save(); ctx.strokeStyle='#0071E3'; ctx.lineWidth=1.3; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(MX,gy0); ctx.lineTo(MX,gy1); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(MX,MY,5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=1.8; ctx.stroke();
}
function drawCircular(ctx,w,h){
  const {r,w:omega,m}=labUI.phy.circular; const cx=w/2, cy=h*0.5, Rpx=Math.min(w*0.28,h*0.34);
  const theta=omega*labUI.time; const px=cx+Rpx*Math.cos(theta), py=cy+Rpx*Math.sin(theta);
  ctx.save(); ctx.strokeStyle='#D9D2C2'; ctx.lineWidth=1.4; ctx.setLineDash([6,5]); ctx.beginPath(); ctx.arc(cx,cy,Rpx,0,Math.PI*2); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#8B948D'; ctx.beginPath(); ctx.arc(cx,cy,3.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#6A766E'; ctx.font='11px "DM Mono",monospace'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('O', cx+6, cy+5);
  ctx.strokeStyle='#3F6D90'; ctx.lineWidth=1.6; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(px,py); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=6; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(cx,cy,Rpx,Math.max(0,theta-0.7),theta); ctx.stroke();
  ctx.fillStyle='#1D1D1F'; ctx.beginPath(); ctx.arc(px,py,8,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  const v=omega*r, an=omega*omega*r, ar=54; const vx=-Math.sin(theta), vy=Math.cos(theta);
  /* 用径向/切向单位向量排布 aₙ 与 r 标签：分居半径两侧，互不压盖 */
  const erx=Math.cos(theta), ery=Math.sin(theta);
  const chipLab=(txt,x,y,color,align='center',baseline='middle',font='600 11.5px "Noto Sans SC",sans-serif')=>{
    ctx.save(); ctx.font=font; ctx.textAlign='left'; ctx.textBaseline='middle';
    const tw=ctx.measureText(txt).width;
    let bx=align==='center'?x-tw/2:(align==='right'?x-tw:x), by=baseline==='middle'?y-7:(baseline==='top'?y:y-15);
    if(bx<4) bx=4; if(bx+tw>w-4) bx=w-4-tw; if(by<4) by=4; if(by+15>h-4) by=h-4-15;
    ctx.fillStyle='rgba(252,250,244,.92)'; ctx.strokeStyle='rgba(217,210,194,.75)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.roundRect(bx-3,by-1,tw+6,16,4); ctx.fill(); ctx.stroke();
    ctx.fillStyle=color; ctx.fillText(txt, bx, by+8); ctx.restore();
  };
  /* 半径标签放在半径 42% 处并沿切向偏移，避开向心加速度箭头 */
  const rfrac=0.42, rlx=cx+(px-cx)*rfrac, rly=cy+(py-cy)*rfrac;
  chipLab(`r=${labNum(r,2)} m`, rlx-ery*15, rly+erx*15, '#3F6D90');
  /* 速度箭头（切线方向） */
  labArrow(ctx,px,py,px+vx*ar,py+vy*ar,'#3F6D90',`v=${labNum(v,2)} m/s`,2.4);
  /* 向心加速度箭头：不直接写标签，单独放在箭头尖端另一侧 */
  const atx=px-erx*ar*0.82, aty=py-ery*ar*0.82;
  labArrow(ctx,px,py,atx,aty,'#0071E3','',2.4);
  chipLab(`aₙ=${labNum(an,2)} m/s²`, atx+ery*17-erx*6, aty-erx*17-ery*6, '#0071E3');
  ctx.fillStyle='#6A766E'; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText('v 沿轨迹切线方向；aₙ 与向心力始终指向圆心', 12, 12);
  ctx.fillText(`向心力 Fₙ = mω²r = ${labNum(m*an,2)} N（m = ${labNum(m,1)} kg）`, 12, 30);
}

/* ---- app-labx.js ---- */
/* ================= 进阶实验室：表达式绘图 / 化学配平 / 中心法则 / 外部小窗 ================= */
/* 说明：全部计算在浏览器本机完成；外部工具仅作为可选小窗，不依赖它才能使用本站。 */

/* ---------- 1. 数学表达式解析器（递归下降，不执行任意脚本） ---------- */
function plotTokenize(src){
  const names=['asin','acos','atan','sqrt','sin','cos','tan','abs','log','ln','exp','pi','x','e'];
  const out=[]; let i=0;
  while(i<src.length){
    const ch=src[i];
    if(/[0-9.]/.test(ch)){
      let j=i, dot=false;
      while(j<src.length && (/[0-9]/.test(src[j]) || (src[j]==='.' && !dot))){ if(src[j]==='.') dot=true; j++; }
      const raw=src.slice(i,j);
      if(raw==='.' || !isFinite(Number(raw))) throw new Error('数字格式有误：'+raw);
      out.push({t:'num',v:Number(raw)}); i=j;
    } else if(/[a-z]/.test(ch)){
      const rest=src.slice(i); const nm=names.find(n=>rest.startsWith(n));
      if(!nm) throw new Error('无法识别的符号：'+rest.slice(0,6));
      out.push({t:'id',v:nm}); i+=nm.length;
    } else if('+-*/^()'.includes(ch)){
      out.push({t:ch}); i++;
    } else {
      throw new Error('不支持的字符：'+ch);
    }
  }
  return out;
}
function evalMathNode(n,x){
  if(n.op==='num') return n.v;
  if(n.op==='x') return x;
  if(n.op==='neg') return -evalMathNode(n.a,x);
  const a=evalMathNode(n.a,x);
  if(n.op==='+') return a+evalMathNode(n.b,x);
  if(n.op==='-') return a-evalMathNode(n.b,x);
  if(n.op==='*') return a*evalMathNode(n.b,x);
  if(n.op==='/') return a/evalMathNode(n.b,x);
  if(n.op==='^') return Math.pow(a,evalMathNode(n.b,x));
  if(n.op==='call'){
    switch(n.fn){
      case 'sin': return Math.sin(a);
      case 'cos': return Math.cos(a);
      case 'tan': return Math.tan(a);
      case 'asin': return Math.asin(a);
      case 'acos': return Math.acos(a);
      case 'atan': return Math.atan(a);
      case 'sqrt': return Math.sqrt(a);
      case 'abs': return Math.abs(a);
      case 'ln': return Math.log(a);
      case 'log': return Math.log10(a);
      case 'exp': return Math.exp(a);
    }
  }
  return NaN;
}
function compileMathExpr(src){
  let s=String(src==null?'':src).trim().toLowerCase();
  s=s.replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'pi')
     .replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s+/g,'');
  s=s.replace(/^y=/,'').replace(/^f\(x\)=/,'');
  if(!s) throw new Error('请输入函数表达式');
  if(s.length>80) throw new Error('表达式过长（最多 80 个字符）');
  const toks=plotTokenize(s); let pos=0;
  const peek=()=>toks[pos];
  const startsPrimary=tk=>tk && (tk.t==='num'||tk.t==='id'||tk.t==='(');
  function parseExpr(){
    let node=parseTerm();
    while(peek() && (peek().t==='+'||peek().t==='-')){ const op=toks[pos++].t; node={op,a:node,b:parseTerm()}; }
    return node;
  }
  function parseTerm(){
    let node=parseUnary();
    while(peek()){
      const tk=peek();
      if(tk.t==='*'||tk.t==='/'){ const op=toks[pos++].t; node={op,a:node,b:parseUnary()}; }
      else if(startsPrimary(tk)){ node={op:'*',a:node,b:parseUnary()}; }
      else break;
    }
    return node;
  }
  function parseUnary(){
    if(peek() && (peek().t==='-'||peek().t==='+')){ const op=toks[pos++].t; return op==='-'?{op:'neg',a:parseUnary()}:parseUnary(); }
    return parsePower();
  }
  function parsePower(){
    const base=parsePrimary();
    if(peek() && peek().t==='^'){ pos++; return {op:'^',a:base,b:parseUnary()}; }
    return base;
  }
  function parsePrimary(){
    const tk=toks[pos++];
    if(!tk) throw new Error('表达式不完整');
    if(tk.t==='num') return {op:'num',v:tk.v};
    if(tk.t==='('){ const n=parseExpr(); if(!peek()||peek().t!==')') throw new Error('括号不匹配'); pos++; return n; }
    if(tk.t==='id'){
      const name=tk.v;
      if(name==='x') return {op:'x'};
      if(name==='pi') return {op:'num',v:Math.PI};
      if(name==='e') return {op:'num',v:Math.E};
      if(['sin','cos','tan','asin','acos','atan','sqrt','abs','log','ln','exp'].includes(name)){
        if(!peek()||peek().t!=='(') throw new Error(name+' 后需要括号，例如 '+name+'(x)');
        pos++; const arg=parseExpr();
        if(!peek()||peek().t!==')') throw new Error('括号不匹配');
        pos++; return {op:'call',fn:name,a:arg};
      }
      throw new Error('未知符号：'+name);
    }
    throw new Error('无法解析：'+tk.t);
  }
  const ast=parseExpr();
  if(pos<toks.length) throw new Error('表达式中有多余内容');
  return x=>evalMathNode(ast,x);
}

/* ---------- 2. 自定义表达式绘图器 ---------- */
const plotUI={ f:'x^2 - 2*x - 3', g:'', xmin:-10, xmax:10, ymin:-10, ymax:10, autoY:true, trace:null, _lastInfoKey:'' };
const PLOT_EXAMPLES=[
  ['x^2 - 2*x - 3','二次函数'],['sin(x)','正弦'],['2*sin(x)*cos(x)','倍角'],['exp(x)','指数'],
  ['ln(x)','对数'],['abs(x) - 2','绝对值'],['1/x','反比例'],['sin(x)/x','sinc']
];
const PLOT_PAD={l:54,r:18,t:18,b:38};
function plotEsc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function plotFmt(v,d=3){ if(!isFinite(v)) return '—'; const s=Number(v).toFixed(d); return s.replace(/\.?0+$/,'') || '0'; }
function plotGetFn(key){
  const src=key==='f'?plotUI.f:plotUI.g;
  if(!String(src||'').trim()) return {fn:null,err:''};
  const cacheKey=plotUI[key+'_ck'];
  if(cacheKey===src && plotUI[key+'_fn']) return {fn:plotUI[key+'_fn'],err:''};
  try{ const fn=compileMathExpr(src); plotUI[key+'_fn']=fn; plotUI[key+'_ck']=src; return {fn,err:''}; }
  catch(e){ plotUI[key+'_fn']=null; plotUI[key+'_ck']=src; return {fn:null,err:e.message}; }
}
function plotAutoYRange(f,g){
  const vals=[];
  for(const fn of [f,g]){
    if(!fn) continue;
    for(let i=0;i<=400;i++){
      const x=plotUI.xmin+(plotUI.xmax-plotUI.xmin)*i/400;
      let y; try{ y=fn(x); }catch(e){ y=NaN; }
      if(isFinite(y) && Math.abs(y)<1e6) vals.push(y);
    }
  }
  if(!vals.length) return [-10,10];
  vals.sort((a,b)=>a-b);
  const lo=vals[Math.floor(vals.length*0.02)], hi=vals[Math.floor(vals.length*0.98)];
  let span=hi-lo;
  if(span<1e-6){ span=Math.max(2,Math.abs(lo)*0.5+1); }
  const pad=Math.max(0.35,span*0.16);
  return [lo-pad, hi+pad];
}
function plotNiceStep(span,target){
  const raw=span/target; if(!(raw>0)) return 1;
  const pow=Math.pow(10,Math.floor(Math.log10(raw))); const n=raw/pow;
  const f=n<=1?1:n<=2?2:n<=5?5:10;
  return f*pow;
}
function plotTick(v,step){
  const dec=Math.min(5,Math.max(0,-Math.floor(Math.log10(step))+ (step<1?0:0)));
  const txt=Number(v).toFixed(dec); return txt==='-0'?'0':txt;
}
function plotSyncRangeInputs(){
  const set=(id,v)=>{ const el=document.getElementById(id); if(el && document.activeElement!==el) el.value=plotFmt(v,3); };
  set('plotXmin',plotUI.xmin); set('plotXmax',plotUI.xmax); set('plotYmin',plotUI.ymin); set('plotYmax',plotUI.ymax);
}
function plotLabHTML(){
  const f=plotGetFn('f'), g=plotGetFn('g');
  const ex=PLOT_EXAMPLES.map(([expr,label])=>`<button type="button" data-action="plot-example" data-f="${plotEsc(expr)}">${label}</button>`).join('');
  return `
  <section class="plot-card card" id="plotCard">
    <div class="plot-head">
      <div><h3>表达式绘图器 · 任意函数直接画</h3><p>不只 4 个预设：输入自己的函数表达式，实时得到准确图像、零点、函数值与导数。支持 <code>sin cos tan asin acos atan sqrt abs ln log exp</code> 与 <code>pi</code>、<code>x^2</code>、<code>2x</code>（隐式乘法）。</p></div>
      <div class="plot-head-actions"><button type="button" class="btn btn-soft btn-sm" data-action="plot-fullscreen" id="plotFullBtn">⤢ 全屏作图</button><button type="button" class="btn btn-soft btn-sm" data-action="lab-ext-open">同时打开 GeoGebra / Desmos 小窗</button></div>
    </div>
    <div class="plot-inputs">
      <label><span class="plot-lfn" style="color:#1D1D1F">f(x) =</span><input id="plotExpr" type="text" value="${plotEsc(plotUI.f)}" placeholder="例如 x^2 - 2*x - 3" autocomplete="off" spellcheck="false" aria-label="函数 f(x) 表达式"></label>
      <label><span class="plot-lfn" style="color:#3F6D90">g(x) =</span><input id="plotExpr2" type="text" value="${plotEsc(plotUI.g)}" placeholder="可选：再画一条曲线" autocomplete="off" spellcheck="false" aria-label="函数 g(x) 表达式（可选）"></label>
    </div>
    <div class="plot-examples"><span>快速示例：</span>${ex}</div>
    <div class="plot-grid">
      <div class="plot-stage">
        <canvas id="plotCanvas" class="plot-canvas" aria-label="自定义函数图像"></canvas>
        <div id="plotTrace" class="plot-trace">把鼠标移到图像上，可读取该点的 x、f(x) 与导数 f′(x)</div>
      </div>
      <aside class="plot-side">
        <div class="plot-side-block">
          <h4>视图范围</h4>
          <div class="plot-range"><label>x 从<input id="plotXmin" type="number" step="0.5" value="${plotFmt(plotUI.xmin,3)}"></label><label>到<input id="plotXmax" type="number" step="0.5" value="${plotFmt(plotUI.xmax,3)}"></label></div>
          <div class="plot-range"><label>y 从<input id="plotYmin" type="number" step="0.5" value="${plotFmt(plotUI.ymin,3)}"></label><label>到<input id="plotYmax" type="number" step="0.5" value="${plotFmt(plotUI.ymax,3)}"></label></div>
          <div class="plot-btns"><button type="button" class="btn btn-primary btn-sm" data-action="plot-draw">重绘</button><button type="button" class="btn btn-soft btn-sm" data-action="plot-auto-y">Y 轴自适应</button><button type="button" class="btn btn-soft btn-sm" data-action="plot-zoom" data-dir="in">放大</button><button type="button" class="btn btn-soft btn-sm" data-action="plot-zoom" data-dir="out">缩小</button><button type="button" class="btn btn-soft btn-sm" data-action="plot-reset">重置</button></div>
        </div>
        <div class="plot-side-block">
          <h4>图像分析（f）</h4>
          <div id="plotRoots" class="plot-roots">${f.err?`<span class="plot-err">表达式有误：${plotEsc(f.err)}</span>`:'正在分析…'}</div>
        </div>
        <div class="plot-side-block plot-help">
          <h4>使用提示</h4>
          <p>鼠标移到图上实时读数；滚轮缩放 x 轴。定义域外的点（如 <code>ln(x)</code> 的 x≤0、<code>sqrt(x)</code> 的 x&lt;0）会自动断开。多条曲线可用来观察交点与对称关系。</p>
        </div>
      </aside>
    </div>
    <div class="plot-gallery">
      <div><b>常见图像速记</b><span>${g.fn?'已同时绘制 g(x)，两条曲线的交点可结合两边表达式联立求解。':'一次函数直线；二次函数抛物线（看 a、对称轴、Δ）；指数爆炸/衰减；对数增长缓慢；正弦波浪；y=|x| 折线；y=1/x 双曲线。'}</span></div>
    </div>
  </section>`;
}
function drawCustomPlot(){
  const c=document.getElementById('plotCanvas'); if(!c) return;
  const box=labCanvas('plotCanvas'); if(!box) return;
  const {ctx,w,h}=box;
  const L=PLOT_PAD.l,R=PLOT_PAD.r,T=PLOT_PAD.t,B=PLOT_PAD.b;
  const pw=Math.max(40,w-L-R), ph=Math.max(40,h-T-B);
  const f=plotGetFn('f'), g=plotGetFn('g');
  if(!(plotUI.xmin<plotUI.xmax)){ plotUI.xmin=-10; plotUI.xmax=10; }
  if(plotUI.autoY){
    const yr=plotAutoYRange(f.fn,g.fn);
    plotUI.ymin=yr[0]; plotUI.ymax=yr[1];
    const yi=document.getElementById('plotYmin'), ya=document.getElementById('plotYmax');
    if(yi && document.activeElement!==yi) yi.value=plotFmt(plotUI.ymin,3);
    if(ya && document.activeElement!==ya) ya.value=plotFmt(plotUI.ymax,3);
  }
  if(!(plotUI.ymin<plotUI.ymax)){ plotUI.ymin=-10; plotUI.ymax=10; }
  const X=x=>L+(x-plotUI.xmin)/(plotUI.xmax-plotUI.xmin)*pw;
  const Y=y=>T+(plotUI.ymax-y)/(plotUI.ymax-plotUI.ymin)*ph;
  const xstep=plotNiceStep(plotUI.xmax-plotUI.xmin,9), ystep=plotNiceStep(plotUI.ymax-plotUI.ymin,7);
  // 网格
  ctx.save(); ctx.lineWidth=1;
  const x0=Math.ceil(plotUI.xmin/xstep)*xstep, x1=Math.floor(plotUI.xmax/xstep)*xstep;
  for(let x=x0; x<=x1+xstep*0.001; x+=xstep){
    const px=X(x); ctx.strokeStyle=Math.abs(x)<xstep*0.001?'transparent':'#ECE6D8';
    ctx.beginPath(); ctx.moveTo(px,T); ctx.lineTo(px,T+ph); ctx.stroke();
  }
  const y0=Math.ceil(plotUI.ymin/ystep)*ystep, y1=Math.floor(plotUI.ymax/ystep)*ystep;
  for(let y=y0; y<=y1+ystep*0.001; y+=ystep){
    const py=Y(y); ctx.strokeStyle=Math.abs(y)<ystep*0.001?'transparent':'#ECE6D8';
    ctx.beginPath(); ctx.moveTo(L,py); ctx.lineTo(L+pw,py); ctx.stroke();
  }
  // 坐标轴
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4;
  const axisY=(0>=plotUI.ymin && 0<=plotUI.ymax)?Y(0):T+ph;
  const axisX=(0>=plotUI.xmin && 0<=plotUI.xmax)?X(0):L;
  if(0>=plotUI.ymin && 0<=plotUI.ymax){ ctx.beginPath(); ctx.moveTo(L,Y(0)); ctx.lineTo(L+pw,Y(0)); ctx.stroke(); }
  if(0>=plotUI.xmin && 0<=plotUI.xmax){ ctx.beginPath(); ctx.moveTo(X(0),T); ctx.lineTo(X(0),T+ph); ctx.stroke(); }
  // 刻度文字
  ctx.fillStyle='#74827A'; ctx.font='11px "DM Mono",monospace';
  ctx.textAlign='center'; ctx.textBaseline='top';
  for(let x=x0; x<=x1+xstep*0.001; x+=xstep){
    if(Math.abs(x)<xstep*0.001 && 0>=plotUI.ymin && 0<=plotUI.ymax) continue;
    ctx.fillText(plotTick(x,xstep), X(x), Math.min(h-16,axisY+6));
  }
  ctx.textAlign='right'; ctx.textBaseline='middle';
  for(let y=y0; y<=y1+ystep*0.001; y+=ystep){
    if(Math.abs(y)<ystep*0.001 && 0>=plotUI.xmin && 0<=plotUI.xmax) continue;
    ctx.fillText(plotTick(y,ystep), Math.max(L-6,axisX-6), Y(y));
  }
  // 轴名
  ctx.fillStyle='#5D6B63'; ctx.font='600 12px "Noto Sans SC",sans-serif';
  ctx.textAlign='right'; ctx.textBaseline='top'; ctx.fillText('x',L+pw,h-18);
  ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('y',Math.max(4,axisX+7),T+1);
  // 曲线
  ctx.save(); ctx.beginPath(); ctx.rect(L,T,pw,ph); ctx.clip();
  const drawCurve=(fn,color,width)=>{
    if(!fn) return;
    ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineJoin='round'; ctx.lineCap='round';
    const N=Math.max(700,Math.round(pw*2));
    ctx.beginPath(); let pen=false, prevPy=null;
    for(let i=0;i<=N;i++){
      const x=plotUI.xmin+(plotUI.xmax-plotUI.xmin)*i/N;
      let y; try{ y=fn(x); }catch(e){ y=NaN; }
      if(!isFinite(y)){ pen=false; prevPy=null; continue; }
      const py=Y(y);
      if(pen && prevPy!=null && Math.abs(py-prevPy)>ph*1.8){ pen=false; }
      if(!pen){ ctx.moveTo(X(x),py); pen=true; } else { ctx.lineTo(X(x),py); }
      prevPy=py;
    }
    ctx.stroke(); ctx.restore();
  };
  drawCurve(f.fn,'#1D1D1F',2.7);
  drawCurve(g.fn,'#3F6D90',2.4);
  // 追踪点
  if(plotUI.trace!=null && plotUI.trace>=plotUI.xmin && plotUI.trace<=plotUI.xmax){
    const tx=plotUI.trace, px=X(tx);
    ctx.strokeStyle='rgba(194,85,50,.6)'; ctx.lineWidth=1.2; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(px,T); ctx.lineTo(px,T+ph); ctx.stroke(); ctx.setLineDash([]);
    for(const [fn,color] of [[f.fn,'#0071E3'],[g.fn,'#3F6D90']]){
      if(!fn) continue; let ty; try{ ty=fn(tx); }catch(e){ ty=NaN; }
      if(isFinite(ty) && ty>=plotUI.ymin && ty<=plotUI.ymax){
        ctx.fillStyle=color; ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(px,Y(ty),4.2,0,Math.PI*2); ctx.fill(); ctx.stroke();
      }
    }
  }
  ctx.restore();
  // 错误信息
  const err=f.err||g.err;
  if(err){
    ctx.fillStyle='rgba(252,250,244,.9)'; ctx.fillRect(L+12,T+12,Math.min(pw-24,340),34);
    ctx.fillStyle='#B23A2A'; ctx.font='600 13px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle';
    ctx.fillText('表达式有误：'+(err||''), L+22, T+29);
  }
  // 信息面板与追踪读数
  const key=[plotUI.f,plotUI.g,plotUI.xmin,plotUI.xmax,plotUI.ymin,plotUI.ymax,plotUI.autoY].join('|');
  if(plotUI._lastInfoKey!==key){ plotUI._lastInfoKey=key; plotUpdateInfo(f,g); }
  plotUpdateTrace(f,g);
}
function plotUpdateInfo(f,g){
  const rootsEl=document.getElementById('plotRoots'); if(!rootsEl) return;
  if(f.err){ rootsEl.innerHTML=`<span class="plot-err">f(x) 表达式有误：${plotEsc(f.err)}</span>`; return; }
  const roots=plotFindRoots(f.fn,plotUI.xmin,plotUI.xmax);
  let html=`<p class="plot-root-line">在区间 [${plotFmt(plotUI.xmin,2)}, ${plotFmt(plotUI.xmax,2)}] 上搜索到 <b>${roots.length}</b> 个变号零点${roots.length>=6?'（仅显示前 6 个）':''}：</p>`;
  html+=roots.length?`<p class="plot-root-vals">${roots.map((r,i)=>`x<sub>${i+1}</sub> ≈ ${plotFmt(r,3)}`).join('　')}</p>`:'<p class="plot-root-vals">该区间内未检测到变号零点（相切零点或区间外零点需结合解方程判断）。</p>';
  html+=`<p class="plot-note">零点由图像数值搜索得到，仅作直观辅助；精确值请用因式分解、求根公式或导数分析。</p>`;
  rootsEl.innerHTML=html;
}
function plotFindRoots(fn,xmin,xmax){
  if(!fn) return [];
  const roots=[]; const N=1400; let px=xmin, py=fn(xmin);
  for(let i=1;i<=N;i++){
    const x=xmin+(xmax-xmin)*i/N; let y; try{ y=fn(x); }catch(e){ y=NaN; }
    if(!isFinite(y)){ px=x; py=NaN; continue; }
    if(isFinite(py)){
      if(y===0 && roots.length<6) roots.push(x);
      else if(py*y<0 && Math.abs(py)<1e4 && Math.abs(y)<1e4){
        let a=px,b=x,fa=py;
        for(let k=0;k<42;k++){ const m=(a+b)/2; const fm=fn(m); if(!isFinite(fm)) break; if(fa*fm<=0){ b=m; } else { a=m; fa=fm; } }
        const r=(a+b)/2; const fr=Math.abs(fn(r));
        if(fr<1e-3 && !roots.some(z=>Math.abs(z-r)<1e-3) && roots.length<6) roots.push(r);
      }
    }
    px=x; py=y;
  }
  return roots.sort((a,b)=>a-b).slice(0,6);
}
function plotUpdateTrace(f,g){
  const el=document.getElementById('plotTrace'); if(!el) return;
  if(plotUI.trace==null){ el.textContent='把鼠标移到图像上，可读取该点的 x、f(x) 与导数 f′(x)'; return; }
  const x=plotUI.trace;
  const read=(fn,label)=>{
    if(!fn) return '';
    let y; try{ y=fn(x); }catch(e){ y=NaN; }
    if(!isFinite(y)) return `${label}(${plotFmt(x,3)}) 无定义`;
    const hh=Math.max(1e-5,Math.abs(x)*1e-5);
    let y1,y2; try{ y1=fn(x+hh); y2=fn(x-hh); }catch(e){}
    const d=(isFinite(y1)&&isFinite(y2))?(y1-y2)/(2*hh):NaN;
    return `${label}(${plotFmt(x,3)}) = ${plotFmt(y,3)}，${label}′(${plotFmt(x,3)}) ≈ ${plotFmt(d,3)}`;
  };
  el.textContent=`x = ${plotFmt(x,3)}　${read(f.fn,'f')}${g.fn?'　'+read(g.fn,'g'):''}`;
}
function plotZoom(factor){
  const mid=(plotUI.xmin+plotUI.xmax)/2, half=(plotUI.xmax-plotUI.xmin)*factor/2;
  plotUI.xmin=mid-half; plotUI.xmax=mid+half; plotUI.autoY=true; plotUI._lastInfoKey=''; plotSyncRangeInputs(); drawCustomPlot();
}
function bindPlotCanvas(){
  const c=document.getElementById('plotCanvas'); if(!c || c.dataset.bound==='1') return;
  c.dataset.bound='1';
  const getX=e=>{
    const r=c.getBoundingClientRect(); const L=PLOT_PAD.l, R=PLOT_PAD.r;
    const px=Math.min(Math.max(e.clientX-r.left, L), Math.max(L+1, r.width-R));
    return plotUI.xmin+(px-L)/Math.max(1,(r.width-L-R))*(plotUI.xmax-plotUI.xmin);
  };
  c.addEventListener('mousemove',e=>{ plotUI.trace=getX(e); drawCustomPlot(); });
  c.addEventListener('mouseleave',()=>{ plotUI.trace=null; drawCustomPlot(); });
  c.addEventListener('wheel',e=>{
    e.preventDefault();
    const x=getX(e); const factor=e.deltaY>0?1.18:1/1.18;
    const span=plotUI.xmax-plotUI.xmin;
    plotUI.xmin=x-(x-plotUI.xmin)*factor; plotUI.xmax=x+(plotUI.xmax-x)*factor;
    if(plotUI.xmax-plotUI.xmin<0.05){ plotUI.xmin=x-span*0.025; plotUI.xmax=x+span*0.025; }
    plotUI.autoY=true; plotUI.trace=null; plotUI._lastInfoKey=''; plotSyncRangeInputs(); drawCustomPlot();
  },{passive:false});
}

/* ---------- 3. 化学方程式配平器（有理数高斯消元） ---------- */
function fracGcd(a,b){ a=a<0n?-a:a; b=b<0n?-b:b; while(b){ const t=a%b; a=b; b=t; } return a||1n; }
function fr(n,d=1n){ if(d===0n) throw new Error('分母为零'); if(d<0n){ n=-n; d=-d; } const g=fracGcd(n,d); return {n:n/g,d:d/g}; }
function frAdd(a,b){ return fr(a.n*b.d+b.n*a.d, a.d*b.d); }
function frSub(a,b){ return fr(a.n*b.d-b.n*a.d, a.d*b.d); }
function frMul(a,b){ return fr(a.n*b.n, a.d*b.d); }
function frDiv(a,b){ if(b.n===0n) throw new Error('除以零'); return fr(a.n*b.d, a.d*b.n); }
const CHEM_VALID=/^[A-Z][A-Za-z0-9()]*$/;
function parseFormula(input){
  let s=String(input||'').trim().replace(/\((s|g|l|aq)\)$/i,'').replace(/[↑↓]/g,'');
  if(!s) throw new Error('化学式为空');
  s=s.replace(/\s+/g,'');
  if(/[·*.\u30fb\u2219]/.test(s)){
    const total={};
    for(const seg of s.split(/[·*.\u30fb\u2219]/).filter(Boolean)){
      const mm=/^(\d+)(?=[A-Z(])/.exec(seg);
      const mul=mm?Number(mm[1]):1; const body=mm?seg.slice(mm[0].length):seg;
      const sub=parseFormula(body);
      for(const el in sub) total[el]=(total[el]||0)+sub[el]*mul;
    }
    return total;
  }
  let i=0;
  function group(stop){
    const counts={};
    while(i<s.length && s[i]!==stop){
      if(s[i]==='('){
        i++; const sub=group(')');
        if(i>=s.length || s[i]!==')') throw new Error('括号不匹配：'+input);
        i++;
        let j=i; while(j<s.length && /[0-9]/.test(s[j])) j++;
        const mul=j>i?parseInt(s.slice(i,j),10):1; i=j;
        for(const k in sub) counts[k]=(counts[k]||0)+sub[k]*mul;
      } else {
        const m=/^[A-Z][a-z]?/.exec(s.slice(i));
        if(!m) throw new Error('化学式无法识别：'+input);
        const el=m[0]; i+=el.length;
        let j=i; while(j<s.length && /[0-9]/.test(s[j])) j++;
        const num=j>i?parseInt(s.slice(i,j),10):1; i=j;
        if(!(num>0)) throw new Error('下标有误：'+input);
        counts[el]=(counts[el]||0)+num;
      }
    }
    if(stop && s[i]!==stop) throw new Error('括号不匹配：'+input);
    return counts;
  }
  const c=group(null);
  if(i!==s.length) throw new Error('化学式无法识别：'+input);
  return c;
}
function chemCleanSpecies(sp){
  let s=String(sp||'').trim().replace(/[↑↓]/g,'');
  s=s.replace(/^(\d+)\s*/,'');
  s=s.replace(/\((s|g|l|aq)\)$/i,'');
  return s.trim();
}
function balanceChemicalEquation(raw){
  let s=String(raw||'').trim();
  if(!s) return {ok:false,error:'请输入一个化学方程式，例如 Fe2O3 + CO -> Fe + CO2'};
  s=s.replace(/[→⟶⇌]/g,'->').replace(/[＝=]/g,'->').replace(/—+/g,'->').replace(/->+/g,'->');
  const parts=s.split('->');
  if(parts.length!==2) return {ok:false,error:'请用“->”或“→”把反应物和生成物分开，例如 H2 + O2 -> H2O'};
  const side=(str)=>{
    const arr=str.split('+').map(chemCleanSpecies).filter(Boolean);
    if(!arr.length) throw new Error('反应物或生成物为空');
    if(arr.length>8) throw new Error('物质种数过多（最多 8 种）');
    return arr;
  };
  let left,right;
  try{ left=side(parts[0]); right=side(parts[1]); }catch(e){ return {ok:false,error:e.message}; }
  const species=left.concat(right);
  let speciesCounts;
  try{ speciesCounts=species.map(sp=>parseFormula(sp)); }catch(e){ return {ok:false,error:e.message+'（暂不支持离子方程式与带电荷微粒）'}; }
  const elements=[...new Set(speciesCounts.flatMap(c=>Object.keys(c)))];
  const n=species.length, reactN=left.length, m=elements.length;
  if(m===0 || n<2) return {ok:false,error:'物种或元素不足'};
  let M;
  try{
    M=elements.map(el=>species.map((sp,ci)=>{
      const cnt=speciesCounts[ci][el]||0;
      return fr(BigInt((ci<reactN?1:-1)*cnt));
    }));
  }catch(e){ return {ok:false,error:'构建守恒方程失败'}; }
  let row=0; const pivots=[];
  for(let col=0; col<n && row<m; col++){
    let piv=-1; for(let r=row;r<m;r++) if(M[r][col].n!==0n){ piv=r; break; }
    if(piv<0) continue;
    [M[row],M[piv]]=[M[piv],M[row]];
    const pv=M[row][col];
    for(let c=0;c<n;c++) M[row][c]=frDiv(M[row][c],pv);
    for(let r=0;r<m;r++){
      if(r!==row && M[r][col].n!==0n){ const fac=M[r][col]; for(let c=0;c<n;c++) M[r][c]=frSub(M[r][c],frMul(fac,M[row][c])); }
    }
    pivots.push(col); row++;
  }
  const free=[]; for(let c=0;c<n;c++) if(!pivots.includes(c)) free.push(c);
  if(!free.length) return {ok:false,error:'未能配平：元素守恒方程组可能不相容，请检查化学式是否写错'};
  const sols=[];
  for(const fcol of free.slice(0,5)){
    const x=new Array(n).fill(null); x[fcol]=fr(1n);
    for(let ri=pivots.length-1; ri>=0; ri--){
      const pc=pivots[ri]; let sum=fr(0n);
      for(let c=pc+1;c<n;c++) if(x[c]) sum=frAdd(sum,frMul(M[ri][c],x[c]));
      x[pc]=fr(-sum.n,sum.d);
    }
    if(x.some(v=>!v || v.n===0n)) continue;
    if(x.every(v=>v.n<0n)) x.forEach(v=>{ v.n=-v.n; });
    if(!x.every(v=>v.n>0n)) continue;
    let L=1n; x.forEach(v=>{ L=L*v.d/fracGcd(L,v.d); });
    let ints=x.map(v=>v.n*(L/v.d));
    let g=ints.reduce((a,b)=>fracGcd(a,b)); ints=ints.map(v=>v/g);
    sols.push(ints.map(v=>Number(v)));
  }
  if(!sols.length) return {ok:false,error:'没有找到全部为正整数的配平系数。请检查化学式或反应是否守恒（本工具不处理离子方程式）。'};
  sols.sort((a,b)=>Math.max(...a)-Math.max(...b));
  const coef=sols[0];
  const build=(arr,offset)=>arr.map((sp,k)=>{ const c=coef[offset+k]; return `${c===1?'':c}${sp}`; }).join(' + ');
  const expr=`${build(left,0)} = ${build(right,left.length)}`;
  const note=sols.length>1?'提示：该骨架方程式存在多组独立配平（如 C + O2 → CO/CO2 这类情况），下面给出其中系数最小的一组；请结合题意补充条件。':'';
  return {ok:true,expr,coef,left,right,note};
}
function chemExamples(){
  return [
    ['Fe2O3 + CO -> Fe + CO2','高炉炼铁'],
    ['KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O','高锰酸钾与浓盐酸'],
    ['NH3 + O2 -> NO + H2O','氨的催化氧化'],
    ['Cu + HNO3 -> Cu(NO3)2 + NO + H2O','铜与稀硝酸'],
    ['Na2O2 + H2O -> NaOH + O2','过氧化钠与水'],
    ['C2H5OH + O2 -> CO2 + H2O','乙醇燃烧']
  ];
}
/* 按高中化学常用相对原子质量取值，方便与手算、考试结果对照 */
const ATOMIC_MASS={H:1,He:4,Li:7,Be:9,B:11,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Cr:52,Mn:55,Fe:56,Ni:59,Cu:64,Zn:65,Br:80,Ag:108,Sn:119,I:127,Ba:137,Hg:201,Pb:207};
function chemEscape(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function chemFormat(n,d=3){ if(!isFinite(n)) return '—'; const s=Number(n).toFixed(d); return s.replace(/\.?0+$/,'') || '0'; }
function formulaMolarMass(input){
  let s=String(input||'').trim().replace(/\s+/g,'');
  if(!s) throw new Error('请输入化学式');
  const segs=s.split(/[·*.\u30fb\u2219]/).filter(Boolean);
  let total=0, known=true, missing='';
  for(const seg of segs){
    let mult=1, body=seg;
    const m=/^(\d+)(.*)$/.exec(seg); if(m && !/^[A-Z]/.test(seg)){ mult=Number(m[1]); body=m[2]; }
    const counts=parseFormula(body);
    for(const el in counts){
      if(ATOMIC_MASS[el]==null){ known=false; missing=el; }
      else total+=ATOMIC_MASS[el]*counts[el]*mult;
    }
  }
  if(!known) throw new Error('暂未收录元素 '+missing+' 的相对原子质量');
  return total;
}
function chemToolsLabHTML(){
  const ex=chemExamples().map(([eq,label])=>`<button type="button" data-action="chem-balance-ex" data-eq="${chemEscape(eq)}" title="${chemEscape(eq)}">${label}</button>`).join('');
  return `
  <div class="chem-tools-grid">
    <section class="chem-tool card">
      <div class="lab-stage-head"><h3>化学方程式配平器</h3><span class="lab-tip">元素守恒 · 有理数精确求解</span></div>
      <div class="chem-bal-row"><input id="chemEqInput" type="text" value="Fe2O3 + CO -> Fe + CO2" placeholder="例如 Fe2O3 + CO -> Fe + CO2" autocomplete="off" spellcheck="false" aria-label="待配平的化学方程式"><button type="button" class="btn btn-primary btn-sm" data-action="chem-balance-run">配平</button></div>
      <div class="chem-bal-examples"><span>常考示例：</span>${ex}</div>
      <div id="chemBalResult" class="chem-bal-result"><span class="muted">输入骨架方程式后点击“配平”，结果会显示在这里。</span></div>
      <p class="chem-note">支持常见中性物质的化学式、括号与结晶水（如 CuSO4·5H2O）；输入格式用 <code>+</code> 连接物质、<code>-></code> 或 <code>→</code> 连接反应物与生成物。暂不支持离子方程式和带电荷微粒。</p>
    </section>
    <section class="chem-tool card">
      <div class="lab-stage-head"><h3>摩尔质量与物质的量换算</h3><span class="lab-tip">输入化学式与质量，自动换算</span></div>
      <div class="chem-mass-row">
        <label><span>化学式</span><input id="chemMassFormula" type="text" value="H2SO4" autocomplete="off" spellcheck="false" aria-label="化学式"></label>
        <label><span>质量 m / g</span><input id="chemMassGram" type="number" step="0.1" value="9.8" aria-label="质量（克）"></label>
      </div>
      <div id="chemMassResult" class="chem-mass-result"><span class="muted">输入化学式与质量开始计算。</span></div>
      <p class="chem-note">M 由各元素相对原子质量求和（采用高中常用值：H 1、C 12、N 14、O 16、S 32、Cl 35.5、Fe 56、Cu 64 等）；n = m / M；N = n × 6.02×10²³；标准状况下气体体积 V = n × 22.4 L（仅当该物质在标况下为气体时适用）。</p>
    </section>
  </div>`;
}
function chemSci(n){
  if(!isFinite(n)) return '—';
  if(n===0) return '0';
  if(Math.abs(n)>=1e5 || Math.abs(n)<1e-3){
    const parts=n.toExponential(3).split('e');
    const mant=parts[0].replace(/\.?0+$/,'');
    const exp=Number(parts[1]);
    const sup=String(exp).replace('-','⁻').replace(/[0-9]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
    return `${mant}×10${sup}`;
  }
  return chemFormat(n,4);
}
const STP_GASES=new Set(['H2','O2','N2','Cl2','F2','CO2','CO','NH3','CH4','SO2','NO','NO2','HCl','H2S','C2H4','C2H2','He','Ne','Ar','Kr','Xe','CH3Cl','HCHO']);
function isStpGas(formula){
  const s=String(formula||'').trim().replace(/\s+/g,'').replace(/\((s|g|l|aq)\)$/i,'');
  if(/[·*.\u30fb\u2219]/.test(s)) return false;
  return STP_GASES.has(s);
}
function updateChemMass(){
  const out=document.getElementById('chemMassResult'); if(!out) return;
  const fEl=document.getElementById('chemMassFormula'), gEl=document.getElementById('chemMassGram');
  if(!fEl||!gEl) return;
  const formula=fEl.value.trim(), mass=Number(gEl.value);
  if(!formula){ out.innerHTML='<span class="chem-err">请输入化学式。</span>'; return; }
  let M; try{ M=formulaMolarMass(formula); }catch(e){ out.innerHTML=`<span class="chem-err">${chemEscape(e.message)}</span>`; return; }
  if(!(mass>=0) || !isFinite(mass)){ out.innerHTML='<span class="chem-err">质量需为非负数字。</span>'; return; }
  const n=mass/M, N=n*6.02e23, V=n*22.4;
  const gas=isStpGas(formula);
  const volHtml=gas?`<b>${chemFormat(V,3)} L</b>`:`<b class="chem-muted-val">不适用（标况下不是气体）</b>`;
  out.innerHTML=`<div class="ro-eq"><b>M(${chemEscape(formula)}) = ${chemFormat(M,3)} g/mol</b></div>
    <div class="ro-grid chem-mass-grid">
      <span>相对分子质量</span><b>${chemFormat(M,3)}</b>
      <span>物质的量 n = m/M</span><b>${chemFormat(n,4)} mol</b>
      <span>粒子数 N = n·N_A</span><b>${chemSci(N)} 个</b>
      <span>标况气体体积 V = n×22.4</span>${volHtml}
    </div>
    <p class="ro-note">计算式：n = ${chemFormat(mass,3)} g ÷ ${chemFormat(M,3)} g/mol = ${chemFormat(n,4)} mol；N = n × 6.02×10²³ mol⁻¹${gas?`；V = ${chemFormat(n,4)} mol × 22.4 L/mol = ${chemFormat(V,3)} L`:''}。标况体积只适用于标准状况（0℃、101 kPa）下的气体，固体、液体或水溶液不能套用 22.4 L/mol。</p>`;
}
function runChemBalance(raw, outId='chemBalResult'){
  const out=document.getElementById(outId); if(!out) return;
  const r=balanceChemicalEquation(raw);
  if(!r.ok){ out.innerHTML=`<span class="chem-err">${chemEscape(r.error)}</span>`; return; }
  out.innerHTML=`<div class="chem-eq-out">${chemEscape(r.expr)}</div>
    <div class="chem-coef-list">${r.left.map((sp,k)=>`${sp}：<b>${r.coef[k]}</b>`).join('　')}　|　${r.right.map((sp,k)=>`${sp}：<b>${r.coef[r.left.length+k]}</b>`).join('　')}</div>
    ${r.note?`<p class="chem-warn">${chemEscape(r.note)}</p>`:''}
    <p class="ro-note">配平依据：反应前后各元素原子个数守恒；系数已化为最简正整数比（1 省略不写）。</p>`;
}

/* ---------- 4. 生物中心法则工具 ---------- */
const CODON_TABLE={};
(function(){
  const rows=[
    ['TTT','TTC','F','苯丙氨酸'],['TTA','TTG','L','亮氨酸'],['CTT','CTC','CTA','CTG','L','亮氨酸'],['ATT','ATC','ATA','ATG','I','异亮氨酸/甲硫氨酸'],
    ['GTT','GTC','GTA','GTG','V','缬氨酸'],['TCT','TCC','TCA','TCG','S','丝氨酸'],['CCT','CCC','CCA','CCG','P','脯氨酸'],
    ['ACT','ACC','ACA','ACG','T','苏氨酸'],['GCT','GCC','GCA','GCG','A','丙氨酸'],['TAT','TAC','Y','酪氨酸'],
    ['CAT','CAC','H','组氨酸'],['CAA','CAG','Q','谷氨酰胺'],['AAT','AAC','N','天冬酰胺'],['AAA','AAG','K','赖氨酸'],
    ['GAT','GAC','D','天冬氨酸'],['GAA','GAG','E','谷氨酸'],['TGT','TGC','C','半胱氨酸'],['TGG','W','色氨酸'],
    ['CGT','CGC','CGA','CGG','R','精氨酸'],['AGT','AGC','S','丝氨酸'],['AGA','AGG','R','精氨酸'],['GGT','GGC','GGA','GGG','G','甘氨酸']
  ];
  rows.forEach(row=>{
    if(row.length===6){ for(let k=0;k<4;k++) CODON_TABLE[row[k]]={one:row[4],name:row[5],stop:false}; }
    else if(row.length===3){ CODON_TABLE[row[0]]={one:row[1],name:row[2],stop:false}; }
    else if(row.length===4){ CODON_TABLE[row[0]]={one:row[2],name:row[3],stop:false}; CODON_TABLE[row[1]]={one:row[2],name:row[3],stop:false}; }
    else if(row.length===5){ CODON_TABLE[row[0]]={one:row[1],name:row[2],stop:false}; }
  });
  CODON_TABLE['TAA']={one:'—',name:'终止密码子',stop:true}; CODON_TABLE['TAG']={one:'—',name:'终止密码子',stop:true}; CODON_TABLE['TGA']={one:'—',name:'终止密码子',stop:true};
  CODON_TABLE['ATG']={one:'M',name:'甲硫氨酸（起始）',stop:false};
  CODON_TABLE['ATT']={one:'I',name:'异亮氨酸',stop:false}; CODON_TABLE['ATC']={one:'I',name:'异亮氨酸',stop:false}; CODON_TABLE['ATA']={one:'I',name:'异亮氨酸',stop:false};
})();
function bioDogmaExamples(){
  return [['ATG GCT TAC GGG TAA','示例 1：含终止密码子'],['ATG GAG CTG TTC CGT TGA','示例 2：更长的肽链'],['ATG TTT TTC GGT TGG TAG','示例 3：色氨酸与终止']];
}
function bioDogmaLabHTML(){
  const ex=bioDogmaExamples().map(([seq,label])=>`<button type="button" data-action="bio-dogma-ex" data-seq="${chemEscape(seq)}">${label}</button>`).join('');
  return `
  <section class="dogma-card card">
    <div class="lab-stage-head"><h3>中心法则工具 · DNA → mRNA → 氨基酸</h3><span class="lab-tip">输入编码链，自动转录与翻译</span></div>
    <div class="dogma-controls">
      <label><span>DNA 编码链（非模板链，5'→3'，只写 A/T/G/C，可带空格）</span><input id="bioDnaInput" type="text" value="ATG GCT TAC GGG TAA" autocomplete="off" spellcheck="false" aria-label="DNA 编码链序列"></label>
      <button type="button" class="btn btn-primary btn-sm" data-action="bio-dogma-run">转录并翻译</button>
    </div>
    <div class="dogma-examples"><span>示例：</span>${ex}</div>
    <div id="bioDogmaResult" class="dogma-result"><span class="muted">正在生成结果…</span></div>
    <p class="chem-note">约定：DNA 编码链（非模板链）与 mRNA 序列一致，只是 T 换成 U；模板链与编码链互补。翻译按 mRNA 上每 3 个相邻碱基（密码子）查标准遗传密码表，从 5' 端开始，遇到终止密码子停止。本站按高中教材常用规则展示，不涉及内含子剪接、密码子偏好性等大学内容。</p>
  </section>`;
}
function updateBioDogma(){
  const input=document.getElementById('bioDnaInput'), out=document.getElementById('bioDogmaResult');
  if(!input||!out) return;
  const raw=input.value;
  const dna=raw.toUpperCase().replace(/U/g,'T').replace(/[^ATCG]/g,'');
  if(!dna){ out.innerHTML='<span class="chem-err">请输入由 A、T、G、C 组成的 DNA 序列。</span>'; return; }
  if(dna.length>180){ out.innerHTML='<span class="chem-err">序列过长（最多 180 个碱基），请截取需要翻译的片段。</span>'; return; }
  const comp={A:'T',T:'A',C:'G',G:'C'};
  const template=[...dna].map(b=>comp[b]).join('');
  const mrna=[...dna].map(b=>b==='T'?'U':b).join('');
  const codons=[]; let stopped=false;
  for(let i=0;i+2<dna.length;i+=3){
    const codon=mrna.slice(i,i+3);
    const info=CODON_TABLE[codon.replace(/U/g,'T')]||{one:'?',name:'未收录',stop:false};
    const after=stopped;
    codons.push({codon,aa:info.name,one:info.one,stop:info.stop,after});
    if(info.stop) stopped=true;
  }
  const peptide=codons.filter(c=>!c.stop && !c.after).map(c=>c.aa.replace('（起始）','')).join(' — ');
  const left=dna.length%3;
  const rows=codons.map((c,i)=>`<span class="codon-chip ${c.stop?'stop':''} ${c.after?'after':''}" title="${c.aa}"><em>${i+1}</em><b>${c.codon}</b><small>${c.stop?'终止':c.aa}</small></span>`).join('');
  out.innerHTML=`
    <div class="dogma-strands">
      <div><span>DNA 编码链</span><b class="seq">5'-${dna.replace(/(.{10})/g,'$1 ').trim()}-3'</b></div>
      <div><span>DNA 模板链</span><b class="seq">3'-${template.replace(/(.{10})/g,'$1 ').trim()}-5'</b></div>
      <div><span>mRNA</span><b class="seq mrna">5'-${mrna.replace(/(.{10})/g,'$1 ').trim()}-3'</b></div>
    </div>
    <div class="codon-stream">${rows}</div>
    <div class="dogma-summary">
      <div><span>密码子数</span><b>${codons.length} 个</b></div>
      <div><span>氨基酸数（终止前）</span><b>${codons.filter(c=>!c.stop && !c.after).length} 个</b></div>
      <div><span>肽链（氨基酸序列）</span><b>${peptide || '未起始翻译'}</b></div>
      ${left?`<div class="dogma-warn"><span>末尾剩余</span><b>${left} 个碱基不构成完整密码子，未翻译</b></div>`:''}
    </div>`;
}

/* ---------- 5. 外部工具：实验室各科内嵌小窗（GeoGebra / PhET） ---------- */
/* Desmos 已移除（无法稳定嵌入）；以下地址均已验证可 iframe 加载，全部支持站内全屏 */
const EXT_TOOLS=[
  {id:'geogebra',name:'GeoGebra 绘图',url:'https://www.geogebra.org/graphing?embed',note:'GeoGebra 图形计算器：输入函数、点、滑块、不等式，右侧同步显示图像；适合函数、解析几何、导数与轨迹作图。'},
  {id:'phet-proj',name:'平抛/斜抛运动',url:'https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_zh_CN.html',note:'PhET 抛体运动：可调整初速度、角度、质量、空气阻力与重力，观察轨迹、速度矢量、最高点与落点。'},
  {id:'phet-circuit',name:'直流电路搭建',url:'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_zh_CN.html',note:'PhET 直流电路：连接电池、电阻、灯泡、开关与电流表，验证欧姆定律、串联分压与并联分流。'},
  {id:'phet-energy',name:'能量滑板公园',url:'https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park_zh_CN.html',note:'PhET 能量滑板：观察动能、重力势能、弹性势能与热能的转化，理解机械能守恒条件与能量耗散。'},
  {id:'phet-acid',name:'酸碱溶液 pH',url:'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions_zh_CN.html',note:'PhET 酸碱溶液：观察不同浓度强酸/弱酸中 H₃O⁺、OH⁻ 粒子与 pH，比较导电性、中和反应与稀释规律。'},
  {id:'phet-molecule',name:'搭建分子',url:'https://phet.colorado.edu/sims/html/build-a-molecule/latest/build-a-molecule_zh_CN.html',note:'PhET 搭建分子：用原子拼出 H₂O、NH₃、CH₄、CO₂ 等分子，观察原子数、分子形状与化学式。'},
  {id:'phet-balance',name:'配平化学方程式',url:'https://phet.colorado.edu/sims/html/balancing-chemical-equations/latest/balancing-chemical-equations_zh_CN.html',note:'PhET 方程式配平：通过天平与系数调节，直观理解质量守恒与配平系数。'},
  {id:'phet-states',name:'物质状态与相变',url:'https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_zh_CN.html',note:'PhET 物质状态：改变温度与压强，观察粒子间距、运动与固液气三态及相变过程。'},
  {id:'phet-gene',name:'基因表达基础',url:'https://phet.colorado.edu/sims/html/gene-expression-essentials/latest/gene-expression-essentials_zh_CN.html',note:'PhET 基因表达：观察 DNA 转录为 mRNA、mRNA 在核糖体上翻译为蛋白质，以及基因开关对性状的影响。'},
  {id:'phet-natural',name:'自然选择',url:'https://phet.colorado.edu/sims/html/natural-selection/latest/natural-selection_zh_CN.html',note:'PhET 自然选择：调整突变、选择压力与环境，观察种群基因频率与表现型比例的变化。'}
];
function getLabwTool(id){ return EXT_TOOLS.find(t=>t.id===id) || null; }
function labInlineHTML(opts){
  const o = opts || {};
  const tools = (o.tools || []).map(getLabwTool).filter(Boolean);
  if(!tools.length) return '';
  const first = getLabwTool(o.defaultId) || tools[0];
  const tabs = tools.length > 1 ? `<div class="labw-tools">${tools.map(t=>`<button type="button" class="${t.id===first.id?'on':''}" data-action="labw-switch" data-tool="${t.id}">${plusEscape(t.name)}</button>`).join('')}</div>` : '';
  return `
  <section class="labw card" data-labw-card data-labw-cur="${first.id}">
    <div class="labw-head">
      <div><h3>${plusEscape(o.title || first.name)}</h3><span>${plusEscape(o.tip || '站内直接操作，支持全屏放大')}</span></div>
      <div class="labw-actions">
        <button type="button" class="btn btn-soft btn-sm" data-action="labw-reload" title="重新加载当前小窗">↻ 刷新</button>
        <button type="button" class="btn btn-outline btn-sm" data-action="labw-full" data-labw-full aria-pressed="false">⛶ 全屏放大</button>
      </div>
    </div>
    ${tabs}
    <div class="labw-frame-wrap"><iframe class="labw-frame" data-labw-frame title="${plusEscape(o.title || first.name)}" loading="eager" referrerpolicy="no-referrer" allow="fullscreen" src="${first.url}"></iframe></div>
    <div class="labw-foot"><span data-labw-note>${plusEscape(first.note)}</span><span class="labw-tip">小窗由第三方提供，加载速度取决于网络；点“全屏放大”可铺满整屏（Esc 退出）</span></div>
  </section>`;
}
function labwSetTool(card, id){
  const tool = getLabwTool(id); if(card && tool){
    card.dataset.labwCur = tool.id;
    const frame = card.querySelector('[data-labw-frame]'); if(frame) frame.src = tool.url;
    const note = card.querySelector('[data-labw-note]'); if(note) note.textContent = tool.note;
    card.querySelectorAll('[data-action="labw-switch"]').forEach(b=>b.classList.toggle('on', b.dataset.tool===tool.id));
  }
}
function labwBtnState(card, on){
  const btn = card && card.querySelector('[data-labw-full]'); if(!btn) return;
  btn.textContent = on ? '⤡ 退出全屏（Esc）' : '⛶ 全屏放大';
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
}
function labwExitFull(card){
  if(!card) return;
  card.classList.remove('is-full'); card.dataset.nativeFull = '0';
  document.body.classList.remove('labw-full-open');
  labwBtnState(card, false);
  if(document.fullscreenElement === card && document.exitFullscreen){
    try{ const p = document.exitFullscreen(); if(p && p.catch) p.catch(()=>{}); }catch(e){}
  }
}
function toggleLabWindowFull(card){
  if(!card) return;
  const on = !card.classList.contains('is-full');
  if(!on){ labwExitFull(card); return; }
  document.querySelectorAll('.labw.is-full').forEach(c=>{ if(c!==card) labwExitFull(c); });
  card.classList.add('is-full'); document.body.classList.add('labw-full-open'); labwBtnState(card, true);
  card.dataset.nativeFull = '0';
  if(card.requestFullscreen){
    try{
      const p = card.requestFullscreen({navigationUI:'hide'});
      if(p && p.then) p.then(()=>{ card.dataset.nativeFull='1'; }).catch(()=>{ card.dataset.nativeFull='0'; });
    }catch(e){ card.dataset.nativeFull='0'; }
  }
}
let labwEventsBound = false;
function initLabWindows(){
  if(labwEventsBound) return; labwEventsBound = true;
  document.addEventListener('fullscreenchange', ()=>{
    document.querySelectorAll('.labw').forEach(card=>{
      if(document.fullscreenElement === card){
        card.dataset.nativeFull = '1';
        if(!card.classList.contains('is-full')){ card.classList.add('is-full'); document.body.classList.add('labw-full-open'); labwBtnState(card,true); }
      } else if(card.dataset.nativeFull === '1'){
        card.classList.remove('is-full'); card.dataset.nativeFull = '0';
        if(!document.querySelector('.labw.is-full')) document.body.classList.remove('labw-full-open');
        labwBtnState(card,false);
      }
    });
  });
  document.addEventListener('keydown', e=>{
    if(e.key !== 'Escape') return;
    const any = document.querySelector('.labw.is-full');
    if(any){ e.preventDefault(); labwExitFull(any); }
  });
}
function extToolById(id){ return EXT_TOOLS.find(t=>t.id===id)||EXT_TOOLS[0]; }
let extFsSyncing=false;
function extFullBtnState(on){
  const btn=document.getElementById('extFull'); if(!btn) return;
  btn.textContent=on?'⤡ 退出全屏（Esc）':'⛶ 全屏放大';
  btn.title=on?'退出全屏（Esc）':'放大到全屏（支持浏览器全屏，Esc 退出）';
  btn.setAttribute('aria-label',on?'退出全屏':'全屏显示外部工具');
  btn.setAttribute('aria-pressed',on?'true':'false');
}
function openExtTool(id='geogebra'){
  const ov=document.getElementById('extOverlay'); if(!ov) return;
  const tabs=document.getElementById('extTabs'); const frame=document.getElementById('extFrame');
  const note=document.getElementById('extNote'); const link=document.getElementById('extOpenNew');
  if(!tabs||!frame) return;
  const wasHidden=ov.hidden;
  const tool=extToolById(id);
  tabs.innerHTML=EXT_TOOLS.map(t=>`<button type="button" class="${t.id===tool.id?'on':''}" data-ext="${t.id}">${t.name}</button>`).join('');
  frame.src=tool.url; if(note) note.textContent=tool.note;
  if(link) link.href=tool.url;
  ov.hidden=false; document.body.classList.add('ext-open');
  if(wasHidden) setExtFull(false,{fromNative:true});
  if(!wasHidden && !ov.classList.contains('is-full')) extFullBtnState(false);
}
function setExtFull(on, opts){
  opts=opts||{};
  const ov=document.getElementById('extOverlay'); const panel=document.getElementById('extPanel');
  if(!ov || !panel) return;
  const want=!!on;
  ov.classList.toggle('is-full', want); panel.classList.toggle('is-full', want);
  document.body.classList.toggle('ext-full-open', want);
  extFullBtnState(want);
  if(want && !opts.fromNative){
    ov.dataset.nativeFull='0';
    if(ov.requestFullscreen && document.fullscreenElement!==ov){
      try{
        const p=ov.requestFullscreen({navigationUI:'hide'});
        if(p && p.then){ p.then(()=>{ ov.dataset.nativeFull='1'; }).catch(()=>{ ov.dataset.nativeFull='0'; }); }
      }catch(e){ ov.dataset.nativeFull='0'; }
    }
  }
  if(!want && !opts.fromNative){
    ov.dataset.nativeFull='0';
    if(document.fullscreenElement===ov && document.exitFullscreen){
      try{ const p=document.exitFullscreen(); if(p && p.catch) p.catch(()=>{}); }catch(e){}
    }
  }
  /* 等浏览器完成布局后通知画布类工具重绘（外窗本身为 iframe，这里主要保证滚动锁定） */
  setTimeout(()=>{ const f=document.getElementById('extFrame'); if(f && want) f.focus && f.focus({preventScroll:true}); }, 30);
}
function toggleExtFull(){
  const ov=document.getElementById('extOverlay'); if(!ov || ov.hidden) return;
  setExtFull(!ov.classList.contains('is-full'));
}
function closeExtTool(){
  const ov=document.getElementById('extOverlay'); if(!ov || ov.hidden) return;
  setExtFull(false);
  ov.hidden=true; document.body.classList.remove('ext-open');
  const frame=document.getElementById('extFrame'); if(frame) frame.src='about:blank';
}
function setPlotFull(on){
  const card=document.getElementById('plotCard'); const btn=document.getElementById('plotFullBtn');
  document.body.classList.toggle('plot-full-open', !!on);
  if(!card){ return; }
  if(on){
    if(!card._homeMarker){
      const marker=document.createComment('plotCardHome');
      card.parentElement.insertBefore(marker, card);
      card._homeMarker=marker;
      document.body.appendChild(card);
    }
    if(!card._fullDelegation){
      card._fullDelegation=true;
      const inFull=()=>card.classList.contains('is-full');
      card.addEventListener('click',e=>{ if(inFull() && typeof onViewClick==='function') onViewClick(e); });
      card.addEventListener('input',e=>{ if(inFull() && typeof onViewInput==='function') onViewInput(e); });
      card.addEventListener('change',e=>{ if(inFull() && typeof onViewChange==='function') onViewChange(e); });
    }
  } else if(card._homeMarker){
    const marker=card._homeMarker;
    if(marker.parentElement) marker.parentElement.insertBefore(card, marker);
    else document.querySelector('.view')?.appendChild(card);
    marker.remove(); card._homeMarker=null;
  }
  card.classList.toggle('is-full', !!on);
  if(btn){ btn.textContent=on?'⤡ 退出全屏':'⤢ 全屏作图'; btn.setAttribute('aria-pressed', on?'true':'false'); }
  setTimeout(()=>{ drawCustomPlot(); }, 40);
}
function togglePlotFull(){
  const card=document.getElementById('plotCard'); if(!card) return;
  setPlotFull(!card.classList.contains('is-full'));
}
function closePlotFull(){
  const card=document.getElementById('plotCard');
  if(card && card.classList.contains('is-full')) togglePlotFull();
}
function initExtOverlay(){
  const ov=document.getElementById('extOverlay'); if(!ov || ov.dataset.bound==='1') return;
  ov.dataset.bound='1';
  document.getElementById('extClose')?.addEventListener('click',closeExtTool);
  document.getElementById('extFull')?.addEventListener('click',e=>{ e.stopPropagation(); toggleExtFull(); });
  ov.addEventListener('click',e=>{
    if(e.target===ov) closeExtTool();
    const tab=e.target.closest ? e.target.closest('[data-ext]') : null;
    if(tab) openExtTool(tab.dataset.ext);
  });
  document.addEventListener('fullscreenchange',()=>{
    if(extFsSyncing) return;
    const o=document.getElementById('extOverlay'); if(!o || o.hidden) return;
    const native=document.fullscreenElement===o;
    if(native){
      o.dataset.nativeFull='1';
      if(!o.classList.contains('is-full')){ extFsSyncing=true; setExtFull(true,{fromNative:true}); extFsSyncing=false; }
    } else if(o.dataset.nativeFull==='1'){
      o.dataset.nativeFull='0';
      if(o.classList.contains('is-full')){ extFsSyncing=true; setExtFull(false,{fromNative:true}); extFsSyncing=false; }
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape') return;
    const o=document.getElementById('extOverlay'); if(!o || o.hidden) return;
    if(o.classList.contains('is-full')){ e.preventDefault(); setExtFull(false); }
    else { e.preventDefault(); closeExtTool(); }
  });
}
/* ---------- 6. 事件钩子（由 app-lab.js 调用） ---------- */
function handleLabxClick(el, action){
  if(action==='lab-ext-open'){ openExtTool('geogebra'); return true; }
  if(action==='labw-switch'){ labwSetTool(el.closest('.labw'), el.dataset.tool); return true; }
  if(action==='labw-full'){ toggleLabWindowFull(el.closest('.labw')); return true; }
  if(action==='labw-reload'){ const card=el.closest('.labw'); const f=card&&card.querySelector('[data-labw-frame]'); if(f) f.src=f.src; return true; }
  if(action==='plot-fullscreen'){ togglePlotFull(); return true; }
  if(action==='plot-draw'){
    const fe=document.getElementById('plotExpr'), ge=document.getElementById('plotExpr2');
    if(fe) plotUI.f=fe.value; if(ge) plotUI.g=ge.value;
    plotUI.autoY=true; plotUI.trace=null; plotUI._lastInfoKey=''; drawCustomPlot(); return true;
  }
  if(action==='plot-example'){
    plotUI.f=el.dataset.f||''; plotUI.g=''; plotUI.autoY=true; plotUI.trace=null; plotUI._lastInfoKey='';
    const fe=document.getElementById('plotExpr'); if(fe) fe.value=plotUI.f;
    const ge=document.getElementById('plotExpr2'); if(ge) ge.value='';
    drawCustomPlot(); return true;
  }
  if(action==='plot-reset'){
    plotUI.xmin=-10; plotUI.xmax=10; plotUI.ymin=-10; plotUI.ymax=10; plotUI.autoY=true; plotUI.trace=null; plotUI._lastInfoKey='';
    plotSyncRangeInputs(); drawCustomPlot(); return true;
  }
  if(action==='plot-auto-y'){ plotUI.autoY=true; plotUI._lastInfoKey=''; drawCustomPlot(); return true; }
  if(action==='plot-zoom'){ plotZoom(el.dataset.dir==='in'?0.8:1.25); return true; }
  if(action==='chem-balance-run'){
    const inp=document.getElementById('chemEqInput'); runChemBalance(inp?inp.value:''); return true;
  }
  if(action==='chem-balance-ex'){
    const inp=document.getElementById('chemEqInput'); if(inp) inp.value=el.dataset.eq||''; runChemBalance(el.dataset.eq||''); return true;
  }
  if(action==='bio-dogma-run'){ updateBioDogma(); return true; }
  if(action==='bio-dogma-ex'){
    const inp=document.getElementById('bioDnaInput'); if(inp) inp.value=el.dataset.seq||''; updateBioDogma(); return true;
  }
  return false;
}
function handleLabxInput(t){
  if(!t || !t.id) return false;
  if(t.id==='plotExpr' || t.id==='plotExpr2'){
    if(t.id==='plotExpr') plotUI.f=t.value; else plotUI.g=t.value;
    plotUI.trace=null; plotUI._lastInfoKey=''; drawCustomPlot(); return true;
  }
  if(['plotXmin','plotXmax','plotYmin','plotYmax'].includes(t.id)){
    const v=Number(t.value); if(!isFinite(v)) return true;
    if(t.id==='plotXmin'){ if(v<parseFloat(document.getElementById('plotXmax').value)) plotUI.xmin=v; }
    if(t.id==='plotXmax'){ if(v>parseFloat(document.getElementById('plotXmin').value)) plotUI.xmax=v; }
    if(t.id==='plotYmin'){ plotUI.ymin=v; plotUI.autoY=false; }
    if(t.id==='plotYmax'){ plotUI.ymax=v; plotUI.autoY=false; }
    if(t.id==='plotXmin'||t.id==='plotXmax') plotUI.autoY=true;
    plotUI._lastInfoKey=''; drawCustomPlot(); return true;
  }
  if(t.id==='chemMassFormula' || t.id==='chemMassGram'){ updateChemMass(); return true; }
  if(t.id==='bioDnaInput'){ updateBioDogma(); return true; }
  return false;
}
window.__labx = { compileMathExpr, balanceChemicalEquation, formulaMolarMass, CODON_TABLE, parseFormula, ATOMIC_MASS };


/* ---- app-lab-plus.js ---- */
/* ================= 互动实验室扩展：七科互动工具（语文/英语/地理 + 数学/物理/化学/生物加强） ================= */
const labPlusUI = {
  math: {
    angle: 30,
    simMode: 'coin', coin: {heads: 0, tails: 0}, dice: [0,0,0,0,0,0]
  },
  phy: {
    v: 3, B: 0.5, k: 2, run: true, t: 0,
    m1: 1, m2: 2, v1: 4, v2: 0, e: 1,
    circE: 6, circR: 1, circRload: 5
  },
  chem: {cA: 0.1, vA: 20, cB: 0.1, vB: 0, eqA: 0.8, eqB: 0.4, eqT: 400},
  bio: {light: 600, co2: 60, temp: 25,
        enzyme: 'amylase', enT: 37, enPH: 6.8,
        popN0: 20, popR: 0.5, popK: 1000, popT: 8},
  geo: {lat: 30, day: 172, hour: 12, quizIdx: 0, picked: -1, answered: false, zoneHour: 12, zoneLon: 120},
  cn: {judgeIdx: 0, marks: {}, checked: false, msg: '', poemIdx: 0},
  en: {root: 'vis', prefix: 'in-', suffix: '-ible', sentIdx: 0, sentReveal: false, chunkIdx: -1, gramIdx: 0, gramPick: -1}
};
function plusGet(path){ return path.split('.').reduce((o,k)=>o==null?undefined:o[k], labPlusUI); }
function plusSet(path,val){ const ks=path.split('.'); let o=labPlusUI; for(let i=0;i<ks.length-1;i++) o=o[ks[i]]; o[ks[ks.length-1]]=val; }
function plusEscape(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function plusDateStr(n){
  const md=[31,28,31,30,31,30,31,31,30,31,30,31]; let d=Math.max(1,Math.min(365,Math.round(Number(n)||1))), m=0;
  while(d>md[m]){ d-=md[m]; m++; }
  return (m+1)+'月'+d+'日';
}
function plusClock(h){
  let t=((Number(h)%24)+24)%24; let hh=Math.floor(t), mm=Math.round((t-hh)*60); if(mm===60){mm=0;hh=(hh+1)%24;}
  return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0');
}
function plusValText(path,v,step,unit){
  if(path==='geo.day') return plusDateStr(v);
  if(path==='geo.hour') return plusClock(v);
  if(path==='geo.zoneHour') return plusClock(v);
  if(path==='geo.zoneLon') return plusLonText(v);
  return labNum(v, step<0.1?2:1)+(unit||'');
}
function plusSlider(path,label,min,max,step,unit=''){
  const v=Number(plusGet(path));
  return `<label class="lab-control"><span class="lc-head"><b>${label}</b><em data-plus-val="${path}" data-suffix="${plusEscape(unit)}">${plusValText(path,v,step,unit)}</em></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-plus-path="${path}"></label>`;
}

/* ================= 数学加练：单位圆 + 随机模拟 ================= */
function labPlusMathHTML(){
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>单位圆与三角函数线</h3><span class="lab-tip">拖动角度，观察 sin / cos / tan 的几何意义与符号变化</span></div>
      <div class="plus-split">
        <canvas id="plusUnitCanvas" class="lab-canvas plus-canvas" aria-label="单位圆与三角函数线画布"></canvas>
        <div class="plus-side">
          ${plusSlider('math.angle','角 α',0,360,1,'°')}
          <div id="plusMathUnitReadout" class="plus-readout"></div>
          <p class="plus-note">单位圆半径 r=1：终边与单位圆交于 P(cos α, sin α)。sin α 是 P 的纵坐标（绿色竖线），cos α 是横坐标（橙色横线），tan α = sin α / cos α（蓝线，α≠90°+k·180°）。</p>
        </div>
      </div>
    </section>
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>随机模拟实验室</h3><span class="lab-tip">用大量重复试验体会“频率稳定于概率”</span></div>
      <div class="plus-tabs">
        <button type="button" class="${labPlusUI.math.simMode==='coin'?'on':''}" data-action="lab-plus-sim-mode" data-mode="coin">抛硬币</button>
        <button type="button" class="${labPlusUI.math.simMode==='dice'?'on':''}" data-action="lab-plus-sim-mode" data-mode="dice">掷骰子</button>
      </div>
      <canvas id="plusMathSimCanvas" class="lab-canvas plus-canvas small" aria-label="随机模拟频率柱状图画布"></canvas>
      <div class="plus-btn-row">
        <button type="button" class="btn btn-primary btn-sm" data-action="lab-plus-sim-run" data-n="10">模拟 10 次</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="lab-plus-sim-run" data-n="100">100 次</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="lab-plus-sim-run" data-n="1000">1000 次</button>
        <button type="button" class="btn btn-soft btn-sm" data-action="lab-plus-sim-reset">清零</button>
      </div>
      <div id="plusMathSimReadout" class="plus-readout"></div>
    </section>
  </div>`;
}
function plusUnitReadout(){
  const deg=Number(labPlusUI.math.angle), rad=deg*Math.PI/180;
  const sn=Math.sin(rad), cs=Math.cos(rad), tn=Math.abs(cs)<1e-9?null:Math.tan(rad);
  const quad = (deg%360===0||deg%360===90||deg%360===180||deg%360===270) ? '坐标轴' : (deg<90?'第一象限':deg<180?'第二象限':deg<270?'第三象限':'第四象限');
  return `<div class="ro-eq"><b>α = ${labNum(deg,0)}° = ${labNum(rad,3)} rad</b></div>
    <div class="ro-grid"><span>终边位置</span><b>${quad}</b><span>P(cos α, sin α)</span><b>(${labNum(cs,3)}, ${labNum(sn,3)})</b><span>sin α</span><b>${labNum(sn,3)}</b><span>cos α</span><b>${labNum(cs,3)}</b><span>tan α</span><b>${tn==null?'不存在（cos α=0）':labNum(tn,3)}</b><span>符号规律</span><b>一全正、二正弦、三正切、四余弦</b></div>
    <p class="ro-note">特殊角：30°(1/2, √3/2)、45°(√2/2, √2/2)、60°(√3/2, 1/2)；单位圆上点的坐标就是相应角的余弦值和正弦值。</p>`;
}
function plusSimReadout(){
  const m=labPlusUI.math.simMode;
  if(m==='coin'){
    const h=labPlusUI.math.coin.heads, t=labPlusUI.math.coin.tails, n=h+t;
    const fh=n?h/n:0, ft=n?t/n:0, se=n?Math.sqrt(0.25/n):0;
    return `<div class="ro-grid"><span>总试验次数 n</span><b>${n}</b><span>正面次数 / 频率</span><b>${h} / ${labNum(fh*100,1)}%</b><span>反面次数 / 频率</span><b>${t} / ${labNum(ft*100,1)}%</b><span>理论概率</span><b>正面 50% · 反面 50%</b><span>频率标准差 √(0.25/n)</span><b>${labNum(se*100,2)}%</b></div>
      <p class="ro-note">随着试验次数增加，正反面频率会在 50% 附近摆动并逐渐稳定；频率不是概率，但大量重复试验时频率可近似估计概率。</p>`;
  }
  const arr=labPlusUI.math.dice, n=arr.reduce((a,b)=>a+b,0);
  return `<div class="ro-grid"><span>总试验次数 n</span><b>${n}</b>${arr.map((c,i)=>`<span>点数 ${i+1}</span><b>${c} 次 / ${labNum(n?c/n*100:0,1)}%</b>`).join('')}<span>理论概率</span><b>每个点数 1/6 ≈ 16.67%</b></div>
    <p class="ro-note">骰子各面出现频率会围绕 16.67% 波动；样本量越大，波动通常越小，但频率仍具有随机性。</p>`;
}
function plusDrawUnit(){
  const box=labCanvas('plusUnitCanvas'); if(!box) return;
  const {ctx,w,h}=box;
  /* 用等比例坐标系绘制：x、y 方向同一像素比例，圆不会被拉伸为椭圆 */
  const R=Math.max(44, Math.min((w-96)/2.95, (h-66)/2.85));
  const cx=Math.round(w*0.46), cy=Math.round(h*0.53);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const X=x=>cx+x*R, Y=y=>cy-y*R;
  const chip=(txt,x,y,color,align='left',baseline='middle',font='600 11.5px "Noto Sans SC",sans-serif')=>{
    ctx.save(); ctx.font=font; ctx.textAlign=align; ctx.textBaseline=baseline;
    const m=ctx.measureText(txt), tw=m.width, th=14;
    let bx=x; if(align==='center') bx=x-tw/2; else if(align==='right') bx=x-tw;
    let by=y-th/2; if(baseline==='bottom') by=y-th; else if(baseline==='top') by=y;
    ctx.fillStyle='rgba(252,250,244,.88)'; ctx.beginPath(); ctx.roundRect(bx-3,by-1,tw+6,th+2,4); ctx.fill();
    ctx.fillStyle=color; ctx.fillText(txt,x,y); ctx.restore();
  };
  /* 网格 */
  ctx.save(); ctx.strokeStyle='#EEE8DA'; ctx.lineWidth=1; ctx.setLineDash([3,4]);
  [-1,1].forEach(v=>{
    ctx.beginPath(); ctx.moveTo(X(v),Y(-1.22)); ctx.lineTo(X(v),Y(1.22)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(-1.22),Y(v)); ctx.lineTo(X(1.22),Y(v)); ctx.stroke();
  });
  ctx.restore();
  /* 坐标轴与箭头 */
  const axL=X(-1.38), axR=X(1.38), ayT=Y(1.32), ayB=Y(-1.32);
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.5; ctx.beginPath();
  ctx.moveTo(axL,cy); ctx.lineTo(axR,cy); ctx.moveTo(cx,ayB); ctx.lineTo(cx,ayT); ctx.stroke();
  ctx.fillStyle='#7C8880';
  ctx.beginPath(); ctx.moveTo(axR+1,cy); ctx.lineTo(axR-7,cy-4); ctx.lineTo(axR-7,cy+4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx,ayT-1); ctx.lineTo(cx-4,ayT+7); ctx.lineTo(cx+4,ayT+7); ctx.closePath(); ctx.fill();
  /* 刻度与轴名：轴名放在空白边缘，刻度紧贴轴但互不遮挡 */
  ctx.fillStyle='#7C8880'; ctx.font='11px "DM Mono",monospace';
  ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText('1',X(1),cy+7); ctx.fillText('−1',X(-1),cy+7);
  ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText('1',cx-8,Y(1)-1); ctx.fillText('−1',cx-8,Y(-1)+1);
  ctx.font='600 12px "DM Mono",monospace'; ctx.fillStyle='#5D6B63';
  ctx.textAlign='right'; ctx.textBaseline='bottom'; ctx.fillText('x', w-10, cy-7);
  ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('y', cx+10, 8);
  /* 单位圆 */
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.2; ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke();
  const deg=(Number(labPlusUI.math.angle)%360+360)%360, rad=deg*Math.PI/180;
  const cs=Math.cos(rad), sn=Math.sin(rad), px=X(cs), py=Y(sn);
  /* 角扇形与角度标签 */
  const arcR=Math.min(40,R*0.36);
  ctx.save(); ctx.fillStyle='rgba(29,29,31,.08)'; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,arcR,0,-rad,true); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.arc(cx,cy,arcR,0,-rad,true); ctx.stroke(); ctx.restore();
  const lr=arcR+18, lx=cx+lr*Math.cos(rad/2), ly=cy-lr*Math.sin(rad/2);
  chip(`α=${labNum(deg,0)}°`, Math.max(30,Math.min(w-30,lx)), Math.max(24,Math.min(h-18,ly)), '#1D1D1F', 'center', 'middle', '600 11.5px "Noto Sans SC",sans-serif');
  /* 终边 */
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(px,py); ctx.stroke();
  /* cos 线（橙色横线，从原点到 x 轴投影） */
  ctx.save(); ctx.strokeStyle='#0071E3'; ctx.lineWidth=4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(px,cy); ctx.stroke(); ctx.restore();
  /* sin 线（绿色竖线） */
  ctx.save(); ctx.strokeStyle='#2D7C59'; ctx.lineWidth=4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(px,cy); ctx.lineTo(px,py); ctx.stroke(); ctx.restore();
  /* 先把 P 点标签的位置和占位矩形算出来，再给 tan α 标签做避让 */
  const pTxt=`P(${labNum(cs,2)}, ${labNum(sn,2)})`;
  ctx.save(); ctx.font='600 11px "DM Mono",monospace'; const ptw=ctx.measureText(pTxt).width; ctx.restore();
  let pAlign,pX;
  if(cs>=0){
    if(px+9+ptw <= w-8){ pAlign='left'; pX=px+9; }
    else { pAlign='right'; pX=Math.max(6+ptw, px-9); }
  } else {
    if(px-9-ptw >= 6){ pAlign='right'; pX=px-9; }
    else { pAlign='left'; pX=Math.min(w-6-ptw, px+9); }
  }
  let pBaseline='bottom', pY=py-9;
  if(py<46){ pBaseline='top'; pY=py+9; }
  else if(sn>=0){ pBaseline='bottom'; pY=py-9; if(pY-14<22){ pBaseline='top'; pY=py+9; } }
  else { pBaseline='top'; pY=py+9; if(pY+14>h-6){ pBaseline='bottom'; pY=py-9; } }
  const pLeft=pAlign==='left'?pX:pX-ptw, pTop=pBaseline==='bottom'?pY-14:pY;
  const pRect={x:pLeft-4,y:pTop-2,w:ptw+8,h:18};
  /* tan 线，在 x=1 处（越界时截断并标注） */
  if(Math.abs(cs)>0.08){
    const tan=sn/cs, tanClamp=Math.max(-2.25,Math.min(2.25,tan)), ty=Y(tanClamp);
    ctx.save(); ctx.strokeStyle='#3F6D90'; ctx.lineWidth=2; ctx.setLineDash([6,4]); ctx.beginPath(); ctx.moveTo(X(1),cy); ctx.lineTo(X(1),ty); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(X(1),ty); ctx.stroke(); ctx.restore();
    const tw=38, candObj=[];
    const pushCand=(align,x,y)=>{
      const l=align==='left'?x:x-tw;
      if(l<4 || l+tw>w-4 || y-9<20 || y+9>h-4) return;
      const rect={x:l-2,y:y-8,w:tw+4,h:16};
      const hit=!(rect.x+rect.w<pRect.x || rect.x>pRect.x+pRect.w || rect.y+rect.h<pRect.y || rect.y>pRect.y+pRect.h);
      candObj.push({align,x,y,hit});
    };
    [18,-18,34,-34,52,-52].forEach(off=>{
      const y=Math.max(26,Math.min(h-16, ty+(sn>=0?off:-off)));
      pushCand('left', X(1)+7, y);
      pushCand('right', X(1)-7, y);
    });
    const pick=candObj.find(c=>!c.hit) || candObj[0] || {align:'left',x:Math.min(w-48,X(1)+6),y:Math.max(26,Math.min(h-16,ty+18))};
    chip('tan α', pick.x, pick.y, '#3F6D90', pick.align, 'middle', '600 11px "DM Mono",monospace');
  }
  /* 点 P 与标签 */
  ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(px,py,5.5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  chip(pTxt, pX, pY, '#1D1D1F', pAlign, pBaseline, '600 11px "DM Mono",monospace');
  /* sin 标签：在竖线外侧，靠近边缘时放左侧 */
  if(Math.abs(sn)>=0.06){
    const rightRoom=(w-8)-(px+7)>48 && cs<0.82;
    const sx=px+(rightRoom?7:-7), sy=Math.max(24,Math.min(h-18,(py+cy)/2));
    chip('sin α', sx, sy, '#2D7C59', rightRoom?'left':'right', 'middle', '600 11px "Noto Sans SC",sans-serif');
  }
  /* cos 标签：放在横线中段，给坐标轴刻度让位 */
  if(Math.abs(cs)>=0.06){
    const mx=(cx+px)/2, my=cy+(sn>=0?9:-9);
    chip('cos α', Math.max(28,Math.min(w-28,mx)), my, '#0071E3', 'center', sn>=0?'top':'bottom', '600 11px "Noto Sans SC",sans-serif');
  }
}

function plusDrawMathSim(){
  const box=labCanvas('plusMathSimCanvas'); if(!box) return;
  const {ctx,w,h}=box; ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const coin=labPlusUI.math.simMode==='coin';
  const labels=coin?['正面','反面']:['1','2','3','4','5','6'];
  const vals=coin?[labPlusUI.math.coin.heads, labPlusUI.math.coin.tails]:labPlusUI.math.dice;
  const n=vals.reduce((a,b)=>a+b,0), theoretical=coin?0.5:1/6;
  const padL=48,padR=22,padT=26,padB=34, pw=w-padL-padR, ph=h-padT-padB;
  const maxV=Math.max(1, ...vals.map(v=>n?v/n:0), theoretical);
  const yMax=Math.min(1, Math.max(0.5, maxV*1.18));
  ctx.strokeStyle='#D9D2C2'; ctx.lineWidth=1; ctx.font='11px "DM Mono",monospace'; ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle';
  for(let i=0;i<=4;i++){ const y=padT+ph*i/4; ctx.beginPath(); ctx.moveTo(padL,y); ctx.lineTo(w-padR,y); ctx.stroke(); ctx.textAlign='right'; ctx.fillText(labNum((1-i/4)*yMax*100,0)+'%', padL-6, y); }
  const bw=pw/vals.length; const barW=Math.min(74,bw*0.55);
  vals.forEach((v,i)=>{
    const frac=n?v/n:0; const bh=frac/yMax*ph; const bx=padL+i*bw+bw/2, by=padT+ph-bh;
    const grad=ctx.createLinearGradient(0,by,0,padT+ph); grad.addColorStop(0,coin?(i===0?'#0071E3':'#3F6D90'):'#1D1D1F'); grad.addColorStop(1,'rgba(29,29,31,.22)');
    ctx.fillStyle=grad; ctx.beginPath(); ctx.roundRect(bx-barW/2,by,barW,bh,6); ctx.fill();
    ctx.fillStyle='#5D6B63'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(labels[i],bx,padT+ph+7);
    if(n) { ctx.fillStyle='#0071E3'; ctx.font='600 11px "DM Mono",monospace'; ctx.textBaseline='bottom'; ctx.fillText(labNum(frac*100,1)+'%', bx, by-3); }
  });
  const ty=padT+ph-theoretical/yMax*ph;
  ctx.save(); ctx.strokeStyle='#B98635'; ctx.lineWidth=1.8; ctx.setLineDash([6,4]); ctx.beginPath(); ctx.moveTo(padL-4,ty); ctx.lineTo(w-padR,ty); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#8B5A17'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='right'; ctx.textBaseline='bottom'; ctx.fillText('理论概率 '+(coin?'50%':'16.67%'), w-padR-4, ty-4);
  if(!n){
    const msg='点下方按钮开始模拟';
    ctx.font='600 13px "Noto Sans SC",sans-serif';
    const tw=ctx.measureText(msg).width, mx=w/2, my=padT+ph/2;
    ctx.fillStyle='rgba(252,250,244,.96)'; ctx.strokeStyle='#E2DAC8'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.roundRect(mx-tw/2-9, my-13, tw+18, 26, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#8B5A17'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(msg, mx, my);
  }
}

/* ================= 物理加练：磁场圆周运动 + 动量守恒碰撞 ================= */
function labPlusPhyHTML(){
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>带电粒子在匀强磁场中的圆周运动</h3><span class="lab-tip">B 垂直纸面向里 · 正电荷 · 只受洛伦兹力</span></div>
      <div class="plus-split">
        <canvas id="plusChargeCanvas" class="lab-canvas plus-canvas" aria-label="带电粒子磁场偏转动画"></canvas>
        <div class="plus-side">
          ${plusSlider('phy.v','速度 v',1,5,0.1,' ×10⁶ m/s')}
          ${plusSlider('phy.B','磁感应强度 B',0.2,1,0.05,' T')}
          ${plusSlider('phy.k','比荷 q/m',1,5,0.1,' ×10⁷ C/kg')}
          <div class="plus-btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="plusPhyPlayBtn" data-action="lab-plus-phy-play">${labPlusUI.phy.run?'暂停动画':'继续动画'}</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="lab-plus-phy-reset">重置位置</button>
          </div>
          <div id="plusChargeReadout" class="plus-readout"></div>
        </div>
      </div>
    </section>
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>一维碰撞 · 动量守恒计算器</h3><span class="lab-tip">规定向右为正方向；e=1 为弹性碰撞，e=0 为完全非弹性碰撞</span></div>
      <div class="plus-controls-grid">
        ${plusSlider('phy.m1','m₁ / kg',0.5,5,0.1,' kg')}
        ${plusSlider('phy.v1','v₁ / (m/s)',-5,5,0.1,' m/s')}
        ${plusSlider('phy.m2','m₂ / kg',0.5,5,0.1,' kg')}
        ${plusSlider('phy.v2','v₂ / (m/s)',-5,5,0.1,' m/s')}
        ${plusSlider('phy.e','恢复系数 e',0,1,0.05)}
      </div>
      <div id="plusCollReadout" class="plus-readout"></div>
      <p class="plus-note">公式：v₁′ = [(m₁−e·m₂)v₁ + (1+e)m₂v₂]/(m₁+m₂)，v₂′ = [(m₂−e·m₁)v₂ + (1+e)m₁v₁]/(m₁+m₂)。弹性碰撞（e=1）动能守恒；完全非弹性碰撞（e=0）两物体共速，动能损失最大；一般碰撞 0≤e≤1，动能减少。</p>
    </section>
  </div>
  ${labPlusPhyCircuitHTML()}`;
}
function labPlusPhyCircuitHTML(){
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>闭合电路欧姆定律 · 路端电压与输出功率</h3><span class="lab-tip">电源电动势 E、内阻 r 固定；拖动外电阻 R 观察电流、路端电压和输出功率变化</span></div>
      <div class="plus-split">
        <canvas id="plusCircuitCanvas" class="lab-canvas plus-canvas" aria-label="闭合电路与输出功率曲线"></canvas>
        <div class="plus-side">
          ${plusSlider('phy.circE','电源电动势 E',1,24,0.5,' V')}
          ${plusSlider('phy.circR','电源内阻 r',0.2,5,0.1,' Ω')}
          ${plusSlider('phy.circRload','外电阻 R',0.2,30,0.2,' Ω')}
          <div id="plusCircuitReadout" class="plus-readout"></div>
          <p class="plus-note">核心关系：I = E/(R+r)，路端电压 U = E − Ir = IR；电源总功率 P总 = EI，输出功率 P出 = I²R，内耗功率 P内 = I²r，效率 η = R/(R+r)。当 R = r 时输出功率最大，P出max = E²/(4r)，此时效率只有 50%；R 增大时 U 增大、I 减小，但输出功率先增后减。</p>
        </div>
      </div>
    </section>
  </div>`;
}
function plusCircuitCalc(E,r,R){
  const I=E/(r+R), U=I*R, Pout=I*I*R, Ptotal=E*I, Pr=I*I*r, eta=R/(r+R)*100;
  return {I,U,Pout,Ptotal,Pr,eta,Pmax:E*E/(4*r)};
}
function plusCircuitReadout(){
  const p=labPlusUI.phy; const {circE:E,circR:r,circRload:R}=p; const c=plusCircuitCalc(E,r,R);
  const rel=Math.abs(R-r)<0.15?'R≈r：输出功率接近最大值':(R<r?'R<r：输出功率随 R 增大而增大':'R>r：输出功率随 R 增大而减小');
  return `<div class="ro-eq"><b>I = ${labNum(c.I,3)} A　|　U = ${labNum(c.U,2)} V　|　P出 = ${labNum(c.Pout,2)} W</b></div>
    <div class="ro-grid"><span>电路电流 I = E/(R+r)</span><b>${labNum(c.I,3)} A</b><span>路端电压 U = E − Ir</span><b>${labNum(c.U,2)} V</b><span>电源总功率 P总 = EI</span><b>${labNum(c.Ptotal,2)} W</b><span>输出功率 P出 = I²R</span><b>${labNum(c.Pout,2)} W</b><span>内耗功率 P内 = I²r</span><b>${labNum(c.Pr,2)} W</b><span>电源效率 η = R/(R+r)</span><b>${labNum(c.eta,1)}%</b><span>最大输出功率 E²/(4r)</span><b>${labNum(c.Pmax,2)} W（R = r = ${labNum(r,1)} Ω 时）</b><span>当前状态</span><b>${rel}</b></div>
    <p class="ro-note">串联电路中电流处处相等；外电阻 R 越大，总电阻越大，电流越小，内电压 Ir 越小，所以路端电压 U = E − Ir 越大。注意“电源最大输出功率”与“最大效率”不是同一条件：R=r 时输出功率最大但效率仅 50%，R→∞ 时效率趋近 100% 而输出功率趋近 0。</p>`;
}
function plusDrawCircuit(){
  const box=labCanvas('plusCircuitCanvas'); if(!box) return;
  const {ctx,w,h}=box; const p=labPlusUI.phy; const {circE:E,circR:r,circRload:R}=p; const c=plusCircuitCalc(E,r,R);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const horiz = w >= 640;
  const circuitW = horiz ? w*0.40 : w;
  const circuitH = horiz ? h : Math.max(172, h*0.46);
  /* ---------- 电路示意 ---------- */
  const x1=Math.max(52, Math.min(circuitW*0.20, circuitW-150));
  const x2=Math.min(circuitW-30, Math.max(x1+180, circuitW*0.82));
  const topY=horiz?86:82, botY=horiz?h-48:circuitH-16;
  const rcx=(x1+x2)/2, rw=Math.min(88, Math.max(54, (x2-x1)*0.34)), rh=24;
  /* 标题 */
  ctx.fillStyle='#3E4A44'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText(`闭合电路 · E=${labNum(E,1)} V，r=${labNum(r,1)} Ω，外电阻 R=${labNum(R,1)} Ω`, 12, 10);
  /* 导线：顶部在电阻处断开，左侧在电源两极处断开 */
  const by=topY+(botY-topY)*0.54; /* 电池中心 */
  ctx.strokeStyle='#3E4A44'; ctx.lineWidth=2.4; ctx.lineJoin='round'; ctx.lineCap='round';
  ctx.beginPath();
  ctx.moveTo(x1,topY); ctx.lineTo(rcx-rw/2,topY);
  ctx.moveTo(rcx+rw/2,topY); ctx.lineTo(x2,topY);
  ctx.lineTo(x2,botY); ctx.lineTo(x1,botY); ctx.lineTo(x1,by+9);
  ctx.moveTo(x1,by-9); ctx.lineTo(x1,topY);
  ctx.stroke();
  /* 电阻 R */
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(rcx-rw/2, topY-rh/2, rw, rh);
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.4; ctx.strokeRect(rcx-rw/2, topY-rh/2, rw, rh);
  ctx.fillStyle='#1D1D1F'; ctx.font='600 13px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('R', rcx, topY+1);
  /* 标准电池符号（竖直支路）：长线为正极、短粗线为负极 */
  ctx.save();
  ctx.strokeStyle='#0071E3'; ctx.lineCap='butt';
  ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(x1-17,by-9); ctx.lineTo(x1+17,by-9); ctx.stroke();      /* 正极：长而细 */
  ctx.lineWidth=4.8; ctx.beginPath(); ctx.moveTo(x1-9,by+9); ctx.lineTo(x1+9,by+9); ctx.stroke();         /* 负极：短而粗 */
  ctx.restore();
  ctx.fillStyle='#0071E3'; ctx.font='700 13px "DM Mono",monospace'; ctx.textAlign='left'; ctx.textBaseline='middle';
  ctx.fillText('+', x1+20, by-10); ctx.fillText('−', x1+20, by+11);
  ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.fillStyle='#0071E3';
  ctx.fillText(`E=${labNum(E,1)} V`, x1+38, by-10); ctx.fillText(`r=${labNum(r,1)} Ω`, x1+38, by+11);
  /* 路端电压 U 标注（电阻上方） */
  ctx.fillStyle='#8B5A17'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom';
  ctx.fillText(`路端电压 U = ${labNum(c.U,2)} V`, rcx, topY-rh/2-10);
  /* 电流方向箭头：外电路从正极（上）出发，经 R 向右，再沿右侧向下、底边向左回到负极 */
  const topAx=Math.min(x2-12, rcx+rw/2+30);
  ctx.fillStyle='#3F6D90'; ctx.strokeStyle='#3F6D90'; ctx.lineWidth=2; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(topAx-14,topY); ctx.lineTo(topAx+12,topY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(topAx+16,topY); ctx.lineTo(topAx+7,topY-5); ctx.lineTo(topAx+7,topY+5); ctx.closePath(); ctx.fill();
  ctx.font='600 11.5px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='top';
  ctx.fillText(`I = ${labNum(c.I,2)} A`, topAx-2, topY+8);
  const botAx=Math.max(x2-62, rcx+28);
  ctx.beginPath(); ctx.moveTo(botAx+24,botY); ctx.lineTo(botAx-4,botY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(botAx-10,botY); ctx.lineTo(botAx-1,botY-5); ctx.lineTo(botAx-1,botY+5); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#3F6D90'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom';
  ctx.fillText('外电路电流方向', botAx+2, botY-7);
  if(!horiz){ ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(12,circuitH+4); ctx.lineTo(w-12,circuitH+4); ctx.stroke(); }
  /* ---------- P出-R 曲线 ---------- */
  const gx = horiz ? circuitW+34 : 40, gy = horiz ? 40 : circuitH+24;
  const gw = horiz ? w-gx-16 : w-gx-16, gh = horiz ? h-gy-42 : h-gy-38;
  const Rmax=Math.max(20, Math.ceil(Math.max(R*1.4, r*5)/5)*5), PmaxScale=Math.max(1e-6, c.Pmax*1.45);
  const X=rv=>gx+rv/Rmax*gw, Y=pv=>gy+gh-pv/PmaxScale*gh;
  ctx.fillStyle='#F8F6EF'; ctx.fillRect(gx,gy,gw,gh);
  ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.font='10.5px "DM Mono",monospace';
  for(let k=0;k<=4;k++){
    const y=gy+gh*k/4; ctx.beginPath(); ctx.moveTo(gx,y); ctx.lineTo(gx+gw,y); ctx.stroke();
    ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(labNum(PmaxScale*(1-k/4),1), gx-6, y);
  }
  for(let k=0;k<=4;k++){
    const x=gx+gw*k/4; ctx.strokeStyle='rgba(232,225,210,.7)'; ctx.beginPath(); ctx.moveTo(x,gy); ctx.lineTo(x,gy+gh); ctx.stroke();
    ctx.fillStyle='#7C8880'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(labNum(Rmax*k/4,0), x, gy+gh+6);
  }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(gx,gy); ctx.lineTo(gx,gy+gh); ctx.lineTo(gx+gw,gy+gh); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText('输出功率 P出 / W 随外电阻 R / Ω 的变化', gx+gw/2, gy-7);
  /* 曲线 */
  ctx.save(); ctx.beginPath(); ctx.rect(gx,gy,gw,gh); ctx.clip();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.6; ctx.beginPath();
  for(let k=0;k<=240;k++){ const rv=Rmax*k/240; const pv=E*E*rv/Math.pow(rv+r,2); const px=X(rv), py=Y(pv); k?ctx.lineTo(px,py):ctx.moveTo(px,py); }
  ctx.stroke(); ctx.restore();
  /* 最大功率点 R=r */
  if(r<=Rmax){
    const mx=X(r), my=Y(c.Pmax);
    ctx.save(); ctx.strokeStyle='rgba(0,113,227,.5)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(mx,gy); ctx.lineTo(mx,my); ctx.lineTo(gx,my); ctx.stroke(); ctx.restore();
    ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(mx,my,4.5,0,Math.PI*2); ctx.fill();
    const mTxt=`R=r 时 P出max=${labNum(c.Pmax,2)} W`;
    ctx.font='600 10.5px "Noto Sans SC",sans-serif';
    const tw=ctx.measureText(mTxt).width, mRight=mx+7+tw<=gx+gw-4;
    const mX=mRight?mx+7:Math.max(gx+4,mx-7-tw), mY=Math.max(gy+4, my-16);
    ctx.fillStyle='rgba(248,246,239,.86)'; ctx.fillRect(mX-2,mY-2,tw+4,17);
    ctx.fillStyle='#0071E3'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(mTxt, mX, mY);
  }
  /* 当前工作点与读数标签固定在图的右下角，避免随曲线重叠 */
  const cx=X(Math.min(R,Rmax)), cy=Y(c.Pout);
  ctx.fillStyle='#3F6D90'; ctx.beginPath(); ctx.arc(cx,cy,5.5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  const cTxt=`R=${labNum(R,1)} Ω → P出=${labNum(c.Pout,2)} W`;
  ctx.font='600 10.5px "Noto Sans SC",sans-serif';
  const cw=ctx.measureText(cTxt).width, cX=gx+gw-cw-6, cY=gy+gh-20;
  ctx.fillStyle='rgba(248,246,239,.9)'; ctx.beginPath(); ctx.roundRect(cX-5,cY-2,cw+10,18,5); ctx.fill();
  ctx.fillStyle='#3F6D90'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(cTxt, cX, cY);
}

function plusChargeReadout(){
  const p=labPlusUI.phy; const r=0.1*p.v/(p.k*p.B), T=2*Math.PI/(10*p.k*p.B);
  return `<div class="ro-eq"><b>r = mv/(qB)，T = 2πm/(qB)</b></div>
    <div class="ro-grid"><span>轨道半径 r</span><b>${labNum(r,3)} m</b><span>周期 T</span><b>${labNum(T,3)} μs</b><span>速度 v</span><b>${labNum(p.v,1)}×10⁶ m/s</b><span>磁感应强度 B</span><b>${labNum(p.B,2)} T</b><span>比荷 q/m</span><b>${labNum(p.k,1)}×10⁷ C/kg</b><span>洛伦兹力方向</span><b>始终指向圆心，不做功</b></div>
    <p class="ro-note">粒子速度大小不变、方向时刻改变；轨道半径 r = mv/(qB)，周期 T = 2πm/(qB) 与速度大小无关。改变 v 只改变半径，改变 B 或比荷会同时改变半径和周期。</p>`;
}
function plusCollReadout(){
  const p=labPlusUI.phy; const {m1,m2,v1,v2,e}=p;
  const p0=m1*v1+m2*v2, v1p=((m1-e*m2)*v1+(1+e)*m2*v2)/(m1+m2), v2p=((m2-e*m1)*v2+(1+e)*m1*v1)/(m1+m2);
  const p1=m1*v1p+m2*v2p, E0=0.5*m1*v1*v1+0.5*m2*v2*v2, E1=0.5*m1*v1p*v1p+0.5*m2*v2p*v2p, dE=E0-E1;
  const typ=e<0.01?'完全非弹性碰撞':(e>0.99?'弹性碰撞':'非弹性碰撞');
  return `<div class="ro-eq"><b>碰前总动量 p₀ = ${labNum(p0,2)} kg·m/s；碰后总动量 p′ = ${labNum(p1,2)} kg·m/s</b></div>
    <div class="ro-grid"><span>碰撞类型</span><b>${typ}（e=${labNum(e,2)}）</b><span>碰前：m₁v₁ / m₂v₂</span><b>${labNum(m1*v1,2)} / ${labNum(m2*v2,2)} kg·m/s</b><span>碰后速度 v₁′</span><b>${labNum(v1p,2)} m/s</b><span>碰后速度 v₂′</span><b>${labNum(v2p,2)} m/s</b><span>碰前动能 E₀</span><b>${labNum(E0,2)} J</b><span>碰后动能 E′</span><b>${labNum(E1,2)} J</b><span>动能损失 ΔE</span><b>${labNum(dE,2)} J</b></div>
    <p class="ro-note">一维碰撞中系统动量守恒（p₀ = p′）；是否满足“碰后不能穿越”还要看实际情景。恢复系数 e = −(v₂′−v₁′)/(v₂−v₁)，弹性碰撞 e=1，完全非弹性碰撞 e=0。</p>`;
}
let plusRaf=null, plusLast=0;
function plusStartLoop(){
  if(plusRaf) return;
  plusLast=0; plusRaf=requestAnimationFrame(plusTick);
}
function plusTick(ts){
  if(currentView!=='lab' || labUI.tab!=='physics' || !document.getElementById('plusChargeCanvas') || !labPlusUI.phy.run){ plusRaf=null; return; }
  if(!plusLast) plusLast=ts;
  const dt=Math.min(0.05,(ts-plusLast)/1000); plusLast=ts;
  labPlusUI.phy.t+=dt;
  plusDrawCharge();
  plusRaf=requestAnimationFrame(plusTick);
}
function plusDrawCharge(){
  const box=labCanvas('plusChargeCanvas'); if(!box) return;
  const {ctx,w,h}=box; const p=labPlusUI.phy;
  const bg=ctx.createLinearGradient(0,0,0,h); bg.addColorStop(0,'#F8F6EF'); bg.addColorStop(1,'#F1EDE1'); ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);
  /* 磁场符号 × */
  ctx.strokeStyle='rgba(63,109,144,.28)'; ctx.lineWidth=1.2;
  const step=34; for(let x=18;x<w;x+=step){ for(let y=18;y<h;y+=step){ ctx.beginPath(); ctx.moveTo(x-4,y-4); ctx.lineTo(x+4,y+4); ctx.moveTo(x+4,y-4); ctx.lineTo(x-4,y+4); ctx.stroke(); } }
  const cx=w*0.52, cy=h*0.48, R=Math.min(w*0.27,h*0.34);
  ctx.strokeStyle='#C7BFAE'; ctx.lineWidth=1.6; ctx.setLineDash([6,5]); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle='#8B948D'; ctx.beginPath(); ctx.arc(cx,cy,4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#6A766E'; ctx.font='11px "DM Mono",monospace'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('O', cx+6, cy+5);
  const theta=-p.t*1.15 - Math.PI*0.5; /* 从底部进入，沿逆时针转动 */
  const px=cx+R*Math.cos(theta), py=cy+R*Math.sin(theta);
  /* 半径虚线 */
  ctx.save(); ctx.strokeStyle='#3F6D90'; ctx.lineWidth=1.5; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(px,py); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#3F6D90'; ctx.font='600 11.5px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText('r', (cx+px)/2+6, (cy+py)/2-4);
  /* 已走过的弧 */
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=3.5; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(cx,cy,R,theta-0.9,theta); ctx.stroke();
  /* 粒子 */
  ctx.fillStyle='#1D1D1F'; ctx.beginPath(); ctx.arc(px,py,9,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2.2; ctx.stroke();
  ctx.fillStyle='#FFFFFF'; ctx.font='700 11px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('+', px, py+0.5);
  /* 速度按切线方向（逆时针） */
  const vx=-Math.sin(theta), vy=Math.cos(theta); const L=52;
  labArrow(ctx,px,py,px+vx*L,py+vy*L,'#3F6D90','v',2.4);
  labArrow(ctx,px,py,px-Math.cos(theta)*L*0.82,py-Math.sin(theta)*L*0.82,'#0071E3','F',2.4);
  ctx.fillStyle='#5D6B63'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText('匀强磁场 B：垂直纸面向里（×）', 12, 10);
  ctx.fillStyle='#8B5A17'; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.fillText(`r = ${labNum(0.1*p.v/(p.k*p.B),2)} m · T = ${labNum(2*Math.PI/(10*p.k*p.B),2)} μs`, 12, 28);
  ctx.fillStyle='#6A766E'; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.fillText('洛伦兹力 F 垂直于 v 且指向圆心', 12, h-22);
}

/* ================= 化学加练：强酸强碱中和滴定曲线 ================= */
function labPlusChemHTML(){
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>强酸强碱中和滴定曲线 · pH 实时计算</h3><span class="lab-tip">常温 25℃，忽略溶液混合体积变化</span></div>
      <div class="plus-split">
        <canvas id="plusTitCanvas" class="lab-canvas plus-canvas" aria-label="酸碱中和滴定 pH 曲线"></canvas>
        <div class="plus-side">
          ${plusSlider('chem.cA','待测强酸浓度 c酸',0.05,0.5,0.01,' mol/L')}
          ${plusSlider('chem.vA','待测酸体积 V酸',10,40,1,' mL')}
          ${plusSlider('chem.cB','滴定用强碱浓度 c碱',0.05,0.5,0.01,' mol/L')}
          ${plusSlider('chem.vB','已加入碱体积 V碱',0,60,0.5,' mL')}
          <div id="plusTitReadout" class="plus-readout"></div>
          <p class="plus-note">计算原理：n(H⁺) = c酸V酸，n(OH⁻) = c碱V碱。恰好完全中和时 V碱 = c酸V酸 / c碱，此时 pH = 7（25℃）。酸过量按剩余 H⁺ 算 pH，碱过量按剩余 OH⁻ 先算 pOH 再换算 pH = 14 − pOH。曲线突跃范围与指示剂选择是本工具的重点。</p>
        </div>
      </div>
    </section>
  </div>
  ${labPlusChemEqHTML()}`;
}
function labPlusChemEqHTML(){
  return `
  <div class="plus-grid single" style="margin-top:18px">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>化学平衡移动 · 浓度商 Q 与平衡常数 K</h3><span class="lab-tip">反应：N₂O₄(g) ⇌ 2NO₂(g)　ΔH = +57 kJ/mol（吸热）</span></div>
      <div class="plus-split">
        <canvas id="plusEqCanvas" class="lab-canvas plus-canvas" aria-label="化学平衡 Q 与 K 对比及能量变化"></canvas>
        <div class="plus-side">
          ${plusSlider('chem.eqA','c(N₂O₄)',0.05,2,0.05,' mol/L')}
          ${plusSlider('chem.eqB','c(NO₂)',0.05,1.5,0.05,' mol/L')}
          ${plusSlider('chem.eqT','温度 T',300,700,5,' K')}
          <div id="plusEqReadout" class="plus-readout"></div>
          <p class="plus-note">浓度商 Q = c²(NO₂)/c(N₂O₄)。Q &lt; K：反应正向进行（v正 &gt; v逆）；Q = K：达到平衡；Q &gt; K：反应逆向进行（v逆 &gt; v正）。该反应吸热，升高温度 K 增大（用范特霍夫关系估算，K(298 K) 取 0.010，仅作教学模型）。</p>
        </div>
      </div>
    </section>
  </div>`;
}
function plusEqCalc(cA,cB,T){
  const K298=0.010, dH=57000, R=8.314;
  const K=K298*Math.exp(-dH/R*(1/T-1/298.15));
  const Q=(cB*cB)/Math.max(cA,1e-9);
  const ratio=Q/K;
  const dG=R*T*Math.log(ratio)/1000;
  const state=Math.abs(ratio-1)<0.04?'≈ 平衡状态':(ratio<1?'正向移动（正向反应占优）':'逆向移动（逆向反应占优）');
  return {K,Q,ratio,dG,state};
}
function plusEqReadout(){
  const c=labPlusUI.chem; const r=plusEqCalc(c.eqA,c.eqB,c.eqT);
  return `<div class="ro-eq"><b>Q = ${labNum(r.Q,4)}　vs　K = ${labNum(r.K,4)}　→　${r.state}</b></div>
    <div class="ro-grid"><span>浓度商 Q = c²(NO₂)/c(N₂O₄)</span><b>${labNum(r.Q,4)}</b><span>平衡常数 K（${labNum(c.eqT,0)} K）</span><b>${labNum(r.K,4)}</b><span>Q / K</span><b>${labNum(r.ratio,3)}</b><span>移动方向</span><b>${r.state}</b><span>ΔG ≈ RT ln(Q/K)</span><b>${r.dG>0?'+':''}${labNum(r.dG,2)} kJ/mol</b><span>温度影响</span><b>吸热反应，升温平衡正向移动、K 增大；降温 K 减小</b></div>
    <p class="ro-note">勒夏特列原理：改变影响平衡的一个条件（浓度、温度、压强），平衡向能够减弱这种改变的方向移动。注意：平衡常数 K 只与温度有关，改变浓度或压强不会改变 K，但会改变 Q，从而引起平衡移动。</p>`;
}
function plusDrawEq(){
  const box=labCanvas('plusEqCanvas'); if(!box) return;
  const {ctx,w,h}=box; const c=labPlusUI.chem, r=plusEqCalc(c.eqA,c.eqB,c.eqT);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const horiz=w>=620;
  const lw=horiz?w*0.46:w, lh=horiz?h:h*0.48;
  const chipText=(txt,x,y,color,align='left',baseline='middle',font='600 10.5px "Noto Sans SC",sans-serif')=>{
    ctx.save(); ctx.font=font; ctx.textAlign=align; ctx.textBaseline=baseline;
    const tw=ctx.measureText(txt).width;
    const bx=align==='center'?x-tw/2:(align==='right'?x-tw:x);
    const by=baseline==='middle'?y-8:(baseline==='top'?y-1:y-14);
    ctx.fillStyle='rgba(252,250,244,.88)'; ctx.beginPath(); ctx.roundRect(bx-3,by,tw+6,16,4); ctx.fill();
    ctx.fillStyle=color; ctx.fillText(txt,x,y); ctx.restore();
  };
  /* 能量—反应进程示意 */
  const L=46, Rm=18, Tp=26, Bm=36, pw=lw-L-Rm, ph=lh-Tp-Bm;
  const X=prog=>L+prog*pw;
  const Ereact=Tp+ph*0.70, Eprod=Tp+ph*0.34, Ets=Tp+ph*0.12;
  ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; for(let k=0;k<=3;k++){ const y=Tp+ph*k/3; ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(lw-Rm,y); ctx.stroke(); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(L,Tp); ctx.lineTo(L,Tp+ph); ctx.lineTo(lw-Rm,Tp+ph); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText('反应进程 →', L+pw/2, Tp+ph+24);
  ctx.save(); ctx.translate(13,Tp+ph/2); ctx.rotate(-Math.PI/2); ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('能量', 0, 0); ctx.restore();
  ctx.beginPath(); ctx.moveTo(X(0.06),Ereact); ctx.lineTo(X(0.34),Ereact); ctx.bezierCurveTo(X(0.41),Ereact,X(0.45),Ets,X(0.5),Ets); ctx.bezierCurveTo(X(0.55),Ets,X(0.59),Eprod,X(0.68),Eprod); ctx.lineTo(X(0.94),Eprod);
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.8; ctx.stroke();
  chipText('N₂O₄(g)', X(0.08), Ereact-8, '#1D1D1F', 'left', 'bottom');
  chipText('2NO₂(g)', X(0.81), Eprod+9, '#1D1D1F', 'center', 'top');
  chipText('ΔH = +57 kJ/mol（吸热）', L+8, Tp+5, '#0071E3', 'left', 'top', '600 10px "Noto Sans SC",sans-serif');
  chipText('正反应活化能', X(0.5), Ets-8, '#8B5A17', 'center', 'bottom', '10.5px "Noto Sans SC",sans-serif');
  /* Q/K 移动方向条：整条渐变 + 当前位置圆点，文字放在条下方深色区（避免浅底白字不可见） */
  const bx=L+6, by=Tp+ph-22, bw=pw-12, bh=7;
  const frac=Math.max(0,Math.min(1, r.ratio/(r.ratio+1)));
  const grd=ctx.createLinearGradient(bx,0,bx+bw,0); grd.addColorStop(0,'#3F6D90'); grd.addColorStop(0.5,'#2D7C59'); grd.addColorStop(1,'#0071E3');
  ctx.fillStyle='#F1EDE1'; ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,4); ctx.fill();
  ctx.fillStyle=grd; ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,4); ctx.fill();
  const mx=Math.max(bx+6,Math.min(bx+bw-6,bx+bw*frac));
  ctx.fillStyle='#FFFFFF'; ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(mx,by+bh/2,5,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.font='600 9.5px "Noto Sans SC",sans-serif'; ctx.textBaseline='top';
  ctx.fillStyle='#2F5E82'; ctx.textAlign='left'; ctx.fillText('Q < K · 正向', bx+2, by+bh+5);
  ctx.fillStyle='#B34A27'; ctx.textAlign='right'; ctx.fillText('逆向 · Q > K', bx+bw-2, by+bh+5);
  if(!horiz){ ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(12,lh+4); ctx.lineTo(w-12,lh+4); ctx.stroke(); }
  /* 右侧 Q/K 柱状对比 */
  const gx=horiz?lw+8:14, gy=horiz?26:lh+16, gw=horiz?w-lw-22:w-28, gh=horiz?h-58:h-lh-36;
  ctx.fillStyle='#F8F6EF'; ctx.beginPath(); ctx.roundRect(gx,gy,gw,gh,10); ctx.fill();
  const maxV=Math.max(r.K,r.Q)*1.2 || 1, baseY=gy+gh-32, topY0=gy+30;
  const barW=Math.min(56,gw*0.24), xq=gx+gw*0.30, xk=gx+gw*0.70;
  ctx.fillStyle='#3E4A44'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText('浓度商 Q 与平衡常数 K 对比', gx+gw/2, gy+22);
  [[r.Q,xq,'Q','#3F6D90'],[r.K,xk,'K','#0071E3']].forEach(([val,x,label,col])=>{
    const bh=Math.max(3,val/maxV*(baseY-topY0));
    const g=ctx.createLinearGradient(0,baseY-bh,0,baseY); g.addColorStop(0,col); g.addColorStop(1,'rgba(63,109,144,.18)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.roundRect(x-barW/2,baseY-bh,barW,bh,5); ctx.fill();
    ctx.fillStyle=col; ctx.font='700 12px "DM Mono",monospace'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(labNum(val,4), x, baseY-bh-4);
    ctx.fillStyle='#5D6B63'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(label, x, baseY+7);
  });
  ctx.strokeStyle='#B7B0A2'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(gx+12,baseY); ctx.lineTo(gx+gw-12,baseY); ctx.stroke();
  ctx.fillStyle=r.ratio<1?'#1D1D1F':(r.ratio>1.04?'#0071E3':'#8B5A17'); ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(r.state, gx+gw/2, gy+gh-6);
}
function plusTitPH(vB, cA, vA, cB){
  const nA=cA*vA, nB=cB*vB, vt=vA+vB;
  if(vt<=0) return 7;
  const diff=nA-nB;
  if(Math.abs(diff)<1e-9) return 7;
  if(diff>0){ const h=diff/vt; return -Math.log10(Math.max(h,1e-15)); }
  const oh=(-diff)/vt; return 14+Math.log10(Math.max(oh,1e-15));
}
function plusTitReadout(){
  const c=labPlusUI.chem; const {cA,vA,cB,vB}=c;
  const veq=cA*vA/cB, ph=plusTitPH(vB,cA,vA,cB);
  const nA=cA*vA, nB=cB*vB, diff=nA-nB;
  let status='未到滴定终点';
  if(Math.abs(vB-veq)<0.26) status='恰好完全中和（滴定终点）';
  else if(vB>veq) status='碱过量（超过终点）';
  const pct=Math.min(100, vB/Math.max(veq*1.5,1)*100);
  return `<div class="ro-eq"><b>pH = ${labNum(ph,2)}　|　V(碱) = ${labNum(vB,1)} mL，V(等) = ${labNum(veq,2)} mL</b></div>
    <div class="ro-grid"><span>酸的物质的量 n(H⁺)</span><b>${labNum(nA,3)} mmol</b><span>加入碱的物质的量 n(OH⁻)</span><b>${labNum(nB,3)} mmol</b><span>剩余 H⁺ 或 OH⁻</span><b>${Math.abs(diff)<1e-9?'0（恰好中和）':(diff>0?labNum(diff,3)+' mmol H⁺':'−'+labNum(-diff,3)+' mmol，即 OH⁻ 过量')}</b><span>当前状态</span><b>${status}</b><span>溶液总体积</span><b>${labNum(vA+vB,1)} mL</b><span>建议指示剂</span><b>酚酞（8.2~10.0）或甲基橙（3.1~4.4）</b></div>
    <p class="ro-note">强酸滴定强碱或强碱滴定强酸，突跃范围较宽，酚酞和甲基橙都可作指示剂；若用甲基橙，终点附近颜色由红变橙（碱滴定酸）或由黄变橙（酸滴定碱），以半分钟内不恢复为准。</p>`;
}
function plusDrawTit(){
  const box=labCanvas('plusTitCanvas'); if(!box) return;
  const {ctx,w,h}=box; const c=labPlusUI.chem;
  const padL=50,padR=24,padT=28,padB=38, pw=w-padL-padR, ph=h-padT-padB;
  const vMax=Math.max(40, Math.ceil((c.cA*c.vA/c.cB*1.8)/10)*10);
  const X=v=>padL+v/vMax*pw, Y=ph=>padT+(14-ph)/14*ph0();
  function ph0(){ return h-padT-padB; }
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.font='11px "DM Mono",monospace'; ctx.fillStyle='#7C8880';
  for(let ph=0;ph<=14;ph+=2){ const y=Y(ph); ctx.beginPath(); ctx.moveTo(padL,y); ctx.lineTo(w-padR,y); ctx.stroke(); ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(String(ph), padL-6, y); }
  for(let v=0;v<=vMax;v+=vMax/6){ const x=X(v); ctx.strokeStyle='rgba(232,225,210,.7)'; ctx.beginPath(); ctx.moveTo(x,padT); ctx.lineTo(x,padT+ph); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(labNum(v,0), x, padT+ph+7); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(padL,padT); ctx.lineTo(padL,padT+ph); ctx.lineTo(w-padR,padT+ph); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.fillText('加入强碱体积 V / mL', padL+pw/2, h-16); ctx.save(); ctx.translate(14,padT+ph/2); ctx.rotate(-Math.PI/2); ctx.textAlign='center'; ctx.fillText('pH',0,0); ctx.restore();
  /* 7 中性参考线 */
  ctx.save(); ctx.setLineDash([5,5]); ctx.strokeStyle='#B7B0A2'; ctx.beginPath(); ctx.moveTo(padL,Y(7)); ctx.lineTo(w-padR,Y(7)); ctx.stroke(); ctx.restore();
  /* 曲线 */
  ctx.save(); ctx.beginPath(); ctx.rect(padL,padT,pw,ph); ctx.clip(); ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.8; ctx.lineJoin='round'; ctx.beginPath();
  let first=true; for(let v=0;v<=vMax+1e-6;v+=vMax/700){ const ph=plusTitPH(v,c.cA,c.vA,c.cB); const x=X(v), y=Y(ph); if(first){ctx.moveTo(x,y);first=false;} else ctx.lineTo(x,y); } ctx.stroke(); ctx.restore();
  /* 等当点 */
  const veq=c.cA*c.vA/c.cB; if(veq<=vMax){ const ex=X(veq), ey=Y(7); ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(ex,ey,5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke(); ctx.fillStyle='#0071E3'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom'; ctx.fillText(`等当点 V=${labNum(veq,1)} mL`, Math.min(w-126,ex+8), ey-7); }
  /* 当前点 */
  const vc=Math.min(c.vB,vMax), pc=plusTitPH(c.vB,c.cA,c.vA,c.cB), cx=X(vc), cy=Y(pc);
  ctx.save(); ctx.strokeStyle='rgba(194,85,50,.45)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,padT); ctx.lineTo(cx,padT+ph); ctx.moveTo(padL,cy); ctx.lineTo(w-padR,cy); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(cx,cy,7,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2.4; ctx.stroke();
  ctx.fillStyle='#0071E3'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(`当前 pH=${labNum(pc,2)}`, Math.min(w-118,cx+10), Math.max(padT+12,cy-12));
}

/* ================= 生物加练：光合作用影响因素曲线 ================= */
function labPlusBioHTML(){
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>光合作用影响因素 · 光响应曲线</h3><span class="lab-tip">总光合 = 光照与 CO₂ 限制；净光合 = 总光合 − 呼吸消耗</span></div>
      <div class="plus-split">
        <canvas id="plusPhotoCanvas" class="lab-canvas plus-canvas" aria-label="光合作用光响应曲线"></canvas>
        <div class="plus-side">
          ${plusSlider('bio.light','光照强度 L',0,2000,25,' lx*')}
          ${plusSlider('bio.co2','CO₂ 浓度相对值 C',0,100,1,'')}
          ${plusSlider('bio.temp','温度 T',5,40,1,'℃')}
          <div id="plusPhotoReadout" class="plus-readout"></div>
          <p class="plus-note">曲线按教学模型计算：总光合 ≈ Pmax(T)×L/(L+K_L)×C/(C+K_C)，呼吸速率随温度升高而增强（Q10≈2）。*光照强度为便于演示采用的相对刻度。重点：光补偿点处净光合为 0；光饱和点后限制因素主要是 CO₂ 浓度或温度。</p>
        </div>
      </div>
    </section>
  </div>
  ${labPlusBioEnzymeHTML()}
  ${labPlusBioPopHTML()}`;
}
const ENZYMES={
  amylase:{name:'唾液淀粉酶',optPH:6.8,txt:'最适 pH 约 6.8，最适温度约 37℃；过酸、过碱或高温会使酶空间结构破坏而永久失活。'},
  pepsin:{name:'胃蛋白酶',optPH:2.0,txt:'最适 pH 约 1.5–2.2，耐酸；进入小肠后 pH 升高会失活。'},
  trypsin:{name:'胰蛋白酶',optPH:8.0,txt:'最适 pH 约 7.8–8.5，偏碱性；由胰腺分泌、在小肠中发挥作用。'}
};
function labPlusBioEnzymeHTML(){
  const cur=ENZYMES[labPlusUI.bio.enzyme]||ENZYMES.amylase;
  const btns=Object.keys(ENZYMES).map(k=>`<button type="button" class="${labPlusUI.bio.enzyme===k?'on':''}" data-action="lab-plus-enzyme" data-val="${k}">${ENZYMES[k].name}</button>`).join('');
  return `
  <div class="plus-grid single" style="margin-top:18px">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>酶活性影响因素 · 温度与 pH 曲线</h3><span class="lab-tip">选择酶种类，拖动温度与 pH，观察活性中心变化</span></div>
      <div class="lab-tabs" style="margin-bottom:14px">${btns}</div>
      <div class="plus-split">
        <canvas id="plusEnzymeCanvas" class="lab-canvas plus-canvas" aria-label="酶活性随温度和 pH 变化曲线"></canvas>
        <div class="plus-side">
          ${plusSlider('bio.enT','温度 T',0,60,1,'℃')}
          ${plusSlider('bio.enPH','pH',0,14,0.1,'')}
          <div id="plusEnzymeReadout" class="plus-readout"></div>
          <p class="plus-note">${cur.txt} 曲线为教学示意：温度过低时酶活性受抑制但空间结构未破坏，回温后活性可恢复；温度过高、过酸或过碱会破坏酶的空间结构，导致不可逆失活。</p>
        </div>
      </div>
    </section>
  </div>`;
}
function plusEnzymeCalc(T,pH,kind){
  const opt=(ENZYMES[kind]||ENZYMES.amylase).optPH;
  let tf;
  if(T<=0 || T>=58) tf=0;
  else tf=Math.exp(-Math.pow((T-37)/11.5,2));
  const pf=Math.exp(-Math.pow((pH-opt)/1.25,2));
  const act=Math.max(0,Math.min(100,tf*pf*100));
  return {act,tf:tf*100,pf:pf*100,optPH:opt};
}
function plusEnzymeReadout(){
  const b=labPlusUI.bio; const e=ENZYMES[b.enzyme]||ENZYMES.amylase; const r=plusEnzymeCalc(b.enT,b.enPH,b.enzyme);
  let state=r.act>=70?'活性较高（接近最适条件）':(r.act>=20?'活性受一定程度抑制':'活性很低或已失活');
  if(b.enT>=55) state='高温使酶空间结构破坏，不可逆失活';
  else if(b.enT<=5) state='低温抑制酶活性，但空间结构未破坏（可恢复）';
  else if(Math.abs(b.enPH-r.optPH)>2.2) state='pH 偏离最适范围较大，酶可能不可逆失活';
  return `<div class="ro-eq"><b>${e.name}　|　相对活性 ≈ ${labNum(r.act,1)}%</b></div>
    <div class="ro-grid"><span>酶种类</span><b>${e.name}</b><span>最适 pH</span><b>${Number(r.optPH).toFixed(1)}</b><span>最适温度（示意）</span><b>约 37℃</b><span>温度因子</span><b>${labNum(r.tf,1)}%</b><span>pH 因子</span><b>${labNum(r.pf,1)}%</b><span>当前状态</span><b>${state}</b></div>
    <p class="ro-note">酶的作用机理是降低化学反应的活化能；酶具有高效性、专一性和作用条件较温和的特点。低温只是抑制活性，适合保存酶；高温、强酸、强碱会破坏酶的空间结构导致变性失活。</p>`;
}
function plusDrawEnzyme(){
  const box=labCanvas('plusEnzymeCanvas'); if(!box) return;
  const {ctx,w,h}=box; const b=labPlusUI.bio; const e=ENZYMES[b.enzyme]||ENZYMES.amylase; const cur=plusEnzymeCalc(b.enT,b.enPH,b.enzyme);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const horiz=w>=620;
  const panels=horiz?[
    {x:34,y:32,w:w*0.48-16,h:h-62,title:'温度对酶活性的影响',xmin:0,xmax:60,xlab:'温度 / ℃',fn:x=>plusEnzymeCalc(x,e.optPH,b.enzyme).act,cur:b.enT,curVal:cur.act,color:'#0071E3',opt:37},
    {x:w*0.52,y:32,w:w*0.48-28,h:h-62,title:'pH 对酶活性的影响',xmin:0,xmax:14,xlab:'pH',fn:x=>plusEnzymeCalc(37,x,b.enzyme).act,cur:b.enPH,curVal:cur.act,color:'#3F6D90',opt:e.optPH}
  ]:[
    {x:38,y:30,w:w-62,h:h*0.5-44,title:'温度对酶活性的影响',xmin:0,xmax:60,xlab:'温度 / ℃',fn:x=>plusEnzymeCalc(x,e.optPH,b.enzyme).act,cur:b.enT,curVal:cur.act,color:'#0071E3',opt:37},
    {x:38,y:h*0.5+20,w:w-62,h:h*0.5-52,title:'pH 对酶活性的影响',xmin:0,xmax:14,xlab:'pH',fn:x=>plusEnzymeCalc(37,x,b.enzyme).act,cur:b.enPH,curVal:cur.act,color:'#3F6D90',opt:e.optPH}
  ];
  panels.forEach(P=>{
    const X=v=>P.x+v/(P.xmax-P.xmin)*P.w, Y=v=>P.y+P.h-v/110*P.h;
    ctx.fillStyle='#F8F6EF'; ctx.fillRect(P.x,P.y,P.w,P.h);
    ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.font='10.5px "DM Mono",monospace';
    for(let k=0;k<=4;k++){ const y=Y(k/4*100); ctx.beginPath(); ctx.moveTo(P.x,y); ctx.lineTo(P.x+P.w,y); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText((k*25)+'%', P.x-5, y); }
    const ticks=P.xmax===60?[0,15,30,45,60]:[0,2,4,6,7,8,10,12,14];
    ticks.forEach(v=>{ const x=X(v); ctx.strokeStyle='rgba(232,225,210,.7)'; ctx.beginPath(); ctx.moveTo(x,P.y); ctx.lineTo(x,P.y+P.h); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(v), x, P.y+P.h+5); });
    ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(P.x,P.y); ctx.lineTo(P.x,P.y+P.h); ctx.lineTo(P.x+P.w,P.y+P.h); ctx.stroke();
    ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(P.title, P.x, P.y-18);
    ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.fillText(P.xlab, P.x+P.w/2, P.y+P.h+23);
    ctx.save(); ctx.beginPath(); ctx.rect(P.x,P.y,P.w,P.h); ctx.clip();
    ctx.strokeStyle=P.color; ctx.lineWidth=2.6; ctx.beginPath();
    const N=200; for(let k=0;k<=N;k++){ const xv=P.xmin+(P.xmax-P.xmin)*k/N; const px=X(xv), py=Y(P.fn(xv)); k?ctx.lineTo(px,py):ctx.moveTo(px,py); }
    ctx.stroke(); ctx.restore();
    /* 最适点与当前点 */
    const ox=X(P.opt), oy=Y(100); ctx.save(); ctx.strokeStyle='rgba(139,148,141,.55)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(ox,P.y); ctx.lineTo(ox,P.y+P.h); ctx.stroke(); ctx.restore();
    /* 最适条件标注放在每个小图左上角，避免压住峰值曲线 */
    const optTxt=P.xmax===60?'最适约 37℃':'最适 pH '+labNum(P.opt,1);
    ctx.save(); ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
    const otw=ctx.measureText(optTxt).width;
    ctx.fillStyle='rgba(248,246,239,.88)'; ctx.beginPath(); ctx.roundRect(P.x+6,P.y+5,otw+8,15,4); ctx.fill();
    ctx.fillStyle='#8B5A17'; ctx.fillText(optTxt, P.x+10, P.y+7); ctx.restore();
    const cx=X(Math.max(P.xmin,Math.min(P.xmax,P.cur))), cy=Y(P.curVal);
    ctx.fillStyle=P.color; ctx.beginPath(); ctx.arc(cx,cy,5.5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  });
}
/* ================= 生物新增：种群增长模型（J 型 / S 型） ================= */
function labPlusBioPopHTML(){
  return `
  <div class="plus-grid single" style="margin-top:18px">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>种群增长模型 · J 型与 S 型曲线</h3><span class="lab-tip">比较理想条件（J 型）与资源有限（S 型 logistic）种群数量变化</span></div>
      <div class="plus-split">
        <canvas id="plusPopCanvas" class="lab-canvas plus-canvas" aria-label="种群增长 J 型与 S 型曲线"></canvas>
        <div class="plus-side">
          ${plusSlider('bio.popN0','初始数量 N₀',1,100,1,'')}
          ${plusSlider('bio.popR','增长率参数 r',0.05,1,0.01,' /年')}
          ${plusSlider('bio.popK','环境容纳量 K',200,2000,20,'')}
          ${plusSlider('bio.popT','观察时间 t',0,30,1,' 年')}
          <div id="plusPopReadout" class="plus-readout"></div>
          <p class="plus-note">J 型：N(t) = N₀·λᵗ（理想条件：食物空间充足、无敌害、气候适宜），增长率保持不变。S 型：N(t) = K/[1 + ((K−N₀)/N₀)e^(−rt)]（资源有限），种群数量达到 K/2 时增长速率最大（约 rK/4），达到 K 后增长速率降为 0。K 值受环境资源、空间与天敌等因素影响，会随环境改变。</p>
        </div>
      </div>
    </section>
  </div>`;
}
function plusPopCalc(N0,r,K,t){
  const N=K/(1+((K-N0)/Math.max(N0,1))*Math.exp(-r*t));
  const J=N0*Math.exp(r*t);
  const rate=r*N*(1-N/K);
  return {N,J,rate,K,Nhalf:K/2,tHalf:Math.max(0,Math.log((K-N0)/Math.max(N0,1))/r)};
}
function plusPopReadout(){
  const b=labPlusUI.bio; const r=plusPopCalc(b.popN0,b.popR,b.popK,b.popT);
  const fmtPop=v=>v>=1e8?(v/1e8).toFixed(2)+' 亿':(v>=1e4?(v/1e4).toFixed(2)+' 万':labNum(v,1));
  const phase=r.N < r.K*0.05?'增长初期（近似 J 型）':(Math.abs(r.N-r.K/2)<r.K*0.08?'接近 K/2：增长速率最大':'接近环境容纳量 K：增长趋缓');
  return `<div class="ro-eq"><b>t = ${labNum(b.popT,0)} 年：S 型 N ≈ ${labNum(r.N,1)}　|　J 型 N ≈ ${fmtPop(r.J)}</b></div>
    <div class="ro-grid"><span>S 型（logistic）种群数量</span><b>${labNum(r.N,1)}</b><span>J 型（理想条件）数量</span><b>${fmtPop(r.J)}</b><span>环境容纳量 K</span><b>${labNum(r.K,0)}</b><span>当前增长速率 rN(1−N/K)</span><b>${labNum(r.rate,2)} /年</b><span>K/2 时的最大增长速率 rK/4</span><b>${labNum(b.popR*b.popK/4,2)} /年</b><span>达到 K/2 所需时间</span><b>约 ${labNum(r.tHalf,1)} 年</b><span>所处阶段</span><b>${phase}</b></div>
    <p class="ro-note">S 型曲线增长速率先增大后减小，在 N=K/2 时最大；渔业捕捞常在资源量高于 K/2 后捕捞，使剩余量保持在 K/2 附近以获得最大持续产量。J 型实验中实验室条件（培养空间、营养有限）往往很快转为 S 型。</p>`;
}
function plusDrawPop(){
  const box=labCanvas('plusPopCanvas'); if(!box) return;
  const {ctx,w,h}=box; const b=labPlusUI.bio;
  const niceStep=v=>{ if(!(v>0)) return 1; const p=Math.pow(10,Math.floor(Math.log10(v))); const n=v/p; return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p; };
  const topNeed=Math.max(b.popK*1.55, b.popN0*1.6, 2);
  const step=niceStep(topNeed/4), Nmax=step*4;
  const L=58,Rm=22,Tp=30,Bm=42, pw=w-L-Rm, ph=h-Tp-Bm;
  const X=t=>L+t/30*pw, Y=n=>Tp+ph-n/Nmax*ph;
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#E8E1D2'; ctx.lineWidth=1; ctx.font='10.5px "DM Mono",monospace';
  for(let k=0;k<=4;k++){
    const y=Tp+ph*k/4, val=Nmax*(1-k/4);
    ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(w-Rm,y); ctx.stroke();
    ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(String(Math.round(val)), L-7, y);
  }
  for(let t=0;t<=30;t+=5){ const x=X(t); ctx.strokeStyle='rgba(232,225,210,.6)'; ctx.beginPath(); ctx.moveTo(x,Tp); ctx.lineTo(x,Tp+ph); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(t+'年', x, Tp+ph+7); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(L,Tp); ctx.lineTo(L,Tp+ph); ctx.lineTo(w-Rm,Tp+ph); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.fillText('时间 t / 年', L+pw/2, h-16); ctx.save(); ctx.translate(14,Tp+ph/2); ctx.rotate(-Math.PI/2); ctx.fillText('种群数量 N',0,0); ctx.restore();
  /* 曲线裁剪区：J 型超过纵轴范围的部分直接截断，避免把 S 型压成一条贴底直线 */
  ctx.save(); ctx.beginPath(); ctx.rect(L,Tp,pw,ph); ctx.clip();
  ctx.strokeStyle='rgba(194,85,50,.7)'; ctx.lineWidth=2.2; ctx.setLineDash([7,5]); ctx.beginPath();
  for(let k=0;k<=480;k++){ const t=k/16, n=b.popN0*Math.exp(b.popR*t); const px=X(t), py=Y(n); k?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke();
  ctx.setLineDash([]); ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.8; ctx.beginPath();
  for(let k=0;k<=240;k++){ const t=k/8; const n=b.popK/(1+((b.popK-b.popN0)/Math.max(1,b.popN0))*Math.exp(-b.popR*t)); const px=X(t), py=Y(n); k?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke();
  ctx.restore();
  /* K 线与 K/2 线（标签上下错开并加浅底） */
  const ky=Y(b.popK); ctx.save(); ctx.strokeStyle='#3F6D90'; ctx.lineWidth=1.5; ctx.setLineDash([6,4]); ctx.beginPath(); ctx.moveTo(L,ky); ctx.lineTo(w-Rm,ky); ctx.stroke(); ctx.restore();
  const kTxt='环境容纳量 K = '+labNum(b.popK,0);
  ctx.save(); ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom';
  const ktw=ctx.measureText(kTxt).width; ctx.fillStyle='rgba(252,250,244,.86)'; ctx.beginPath(); ctx.roundRect(L+4,ky-18,ktw+8,16,4); ctx.fill();
  ctx.fillStyle='#3F6D90'; ctx.fillText(kTxt, L+8, ky-5); ctx.restore();
  const hy=Y(b.popK/2); ctx.save(); ctx.strokeStyle='rgba(185,134,53,.75)'; ctx.lineWidth=1.2; ctx.setLineDash([3,4]); ctx.beginPath(); ctx.moveTo(L,hy); ctx.lineTo(w-Rm,hy); ctx.stroke(); ctx.restore();
  const hTxt='K/2（增长速率最大）';
  ctx.save(); ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  const htw=ctx.measureText(hTxt).width; ctx.fillStyle='rgba(252,250,244,.86)'; ctx.beginPath(); ctx.roundRect(L+4,hy+3,htw+8,15,4); ctx.fill();
  ctx.fillStyle='#8B5A17'; ctx.fillText(hTxt, L+8, hy+5); ctx.restore();
  /* 图例：放在左上空白区，加浅底避免与网格/曲线互相干扰 */
  const legX=L+8, legY=Tp+5;
  ctx.fillStyle='rgba(252,250,244,.9)'; ctx.strokeStyle='rgba(217,210,194,.8)'; ctx.lineWidth=1;
  ctx.beginPath(); ctx.roundRect(legX-4,legY-2,148,38,6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(legX+2,legY+9); ctx.lineTo(legX+22,legY+9); ctx.stroke();
  ctx.fillStyle='#1D1D1F'; ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText('S 型（资源有限）', legX+28, legY+9);
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=2; ctx.setLineDash([5,4]); ctx.beginPath(); ctx.moveTo(legX+2,legY+26); ctx.lineTo(legX+22,legY+26); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle='#0071E3'; ctx.fillText('J 型（理想条件）', legX+28, legY+26);
  /* 当前点与标签 */
  const cur=plusPopCalc(b.popN0,b.popR,b.popK,b.popT);
  const cx=X(b.popT), cy=Y(cur.N); ctx.save(); ctx.strokeStyle='rgba(27,74,60,.4)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,Tp); ctx.lineTo(cx,Tp+ph); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#1D1D1F'; ctx.beginPath(); ctx.arc(cx,cy,6,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
  const curTxt=`S 型此刻 N = ${labNum(cur.N,1)}`;
  ctx.save(); ctx.font='600 11px "Noto Sans SC",sans-serif';
  const ctw=ctx.measureText(curTxt).width;
  let cAlign='left', cX=cx+9;
  if(cX+ctw>w-Rm-4){ cAlign='right'; cX=cx-9; }
  let cBase='bottom', cY=cy-10;
  if(cY-14<Tp+4){ cBase='top'; cY=cy+10; }
  cX=Math.max(L+4,Math.min(w-4,cX));
  const cLeft=cAlign==='left'?cX:cX-ctw, cTop=cBase==='bottom'?cY-14:cY;
  ctx.fillStyle='rgba(252,250,244,.92)'; ctx.beginPath(); ctx.roundRect(cLeft-4,cTop-2,ctw+8,17,5); ctx.fill();
  ctx.fillStyle='#1D1D1F'; ctx.textAlign=cAlign; ctx.textBaseline=cBase; ctx.fillText(curTxt, cX, cY); ctx.restore();
}
function plusPhotoCalc(L,C,T){
  const pmax=14*Math.exp(-Math.pow((T-28)/10,2));
  const gross=pmax*(L/(L+180))*(C/(C+30));
  const resp=1.2*Math.pow(2,(T-20)/10);
  const net=gross-resp;
  const denom=pmax*(C/(C+30));
  const Lcomp=denom>resp+1e-6 ? 180*resp/(denom-resp) : null;
  const Lsat=1620;
  return {pmax,gross,resp,net,Lcomp,Lsat};
}
function plusPhotoReadout(){
  const b=labPlusUI.bio; const r=plusPhotoCalc(b.light,b.co2,b.temp);
  const state = r.net>0 ? '净光合 > 0：有机物积累' : (Math.abs(r.net)<0.05?'净光合 = 0：处于光补偿点':'净光合 < 0：呼吸大于光合，有机物消耗');
  return `<div class="ro-eq"><b>总光合 ${labNum(r.gross,2)}　−　呼吸 ${labNum(r.resp,2)}　=　净光合 ${labNum(r.net,2)}</b></div>
    <div class="ro-grid"><span>总光合速率</span><b>${labNum(r.gross,2)}</b><span>呼吸速率</span><b>${labNum(r.resp,2)}</b><span>净光合速率</span><b>${labNum(r.net,2)}</b><span>光补偿点</span><b>${r.Lcomp==null?'当前条件下不能补偿':labNum(r.Lcomp,0)+' lx*'}</b><span>光饱和点（达 90% 最大）</span><b>约 ${labNum(r.Lsat,0)} lx*</b><span>当前状态</span><b>${state}</b></div>
    <p class="ro-note">温度主要影响酶活性：超过最适温度后总光合下降，但呼吸仍在增强，因此净光合下降更快。CO₂ 浓度很低时，即使光照很强，总光合也受 CO₂ 限制。</p>`;
}
function plusDrawPhoto(){
  const box=labCanvas('plusPhotoCanvas'); if(!box) return;
  const {ctx,w,h}=box; const b=labPlusUI.bio;
  const narrow=w<560;
  const padL=50,padR=22,padT=narrow?48:30,padB=38, pw=w-padL-padR, ph=h-padT-padB;
  const Lmax=2000;
  const r0=plusPhotoCalc(0,b.co2,b.temp), r1=plusPhotoCalc(Lmax,b.co2,b.temp);
  let yLo=Math.min(0,r0.net,r1.net)-1.5, yHi=Math.max(16,r1.gross+1.5);
  const Y=v=>padT+(yHi-v)/(yHi-yLo)*ph, X=L=>padL+L/Lmax*pw;
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  ctx.font='11px "DM Mono",monospace';
  const stepY=(yHi-yLo)>18?3:2;
  for(let v=Math.ceil(yLo/stepY)*stepY;v<=yHi;v+=stepY){ const y=Y(v); ctx.strokeStyle=Math.abs(v)<0.01?'#9A9588':'#E8E1D2'; ctx.lineWidth=Math.abs(v)<0.01?1.4:1; ctx.beginPath(); ctx.moveTo(padL,y); ctx.lineTo(w-padR,y); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(labNum(v,0), padL-6, y); }
  for(let L=0;L<=Lmax;L+=400){ const x=X(L); ctx.strokeStyle='rgba(232,225,210,.65)'; ctx.beginPath(); ctx.moveTo(x,padT); ctx.lineTo(x,padT+ph); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(L), x, padT+ph+7); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(padL,padT); ctx.lineTo(padL,padT+ph); ctx.lineTo(w-padR,padT+ph); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.fillText('光照强度 / lx*', padL+pw/2, h-16); ctx.save(); ctx.translate(14,padT+ph/2); ctx.rotate(-Math.PI/2); ctx.fillText('CO₂ 吸收 / 释放速率（相对值）',0,0); ctx.restore();
  /* 曲线 */
  const plot=(fn,color,dash)=>{ ctx.save(); if(dash) ctx.setLineDash(dash); ctx.strokeStyle=color; ctx.lineWidth=2.8; ctx.lineJoin='round'; ctx.beginPath(); let first=true; for(let L=0;L<=Lmax;L+=20){ const y=Y(fn(plusPhotoCalc(L,b.co2,b.temp))); const x=X(L); if(first){ctx.moveTo(x,y);first=false;} else ctx.lineTo(x,y); } ctx.stroke(); ctx.restore(); };
  plot(r=>r.gross,'#2D7C59',[7,4]);
  plot(r=>r.net,'#0071E3',null);
  /* 呼吸水平线（负值） */
  const respY=Y(-r0.resp); ctx.save(); ctx.strokeStyle='#3F6D90'; ctx.lineWidth=1.8; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(padL,respY); ctx.lineTo(w-padR,respY); ctx.stroke(); ctx.restore();
  ctx.fillStyle='#3F6D90'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='right'; ctx.textBaseline='bottom'; ctx.fillText(`呼吸速率 ≈ ${labNum(r0.resp,2)}`, w-padR-6, respY-4);
  /* 光补偿点标注画在点上方并加浅底，避开呼吸速率文字 */
  if(r0.Lcomp!=null && r0.Lcomp<=Lmax){
    const lx=X(r0.Lcomp), ly=Y(0);
    ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(lx,ly,4.5,0,Math.PI*2); ctx.fill();
    const cTxt='光补偿点';
    ctx.save(); ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textBaseline='bottom';
    const ctw=ctx.measureText(cTxt).width;
    let cAlign='left', cX=lx+8;
    if(cX+ctw>w-padR-4){ cAlign='right'; cX=lx-8; }
    const cLeft=cAlign==='left'?cX:cX-ctw;
    ctx.fillStyle='rgba(252,250,244,.9)'; ctx.beginPath(); ctx.roundRect(cLeft-4,ly-18,ctw+8,16,4); ctx.fill();
    ctx.fillStyle='#0071E3'; ctx.textAlign=cAlign; ctx.fillText(cTxt, cX, ly-6); ctx.restore();
  }
  /* 当前点 */
  const cur=plusPhotoCalc(b.light,b.co2,b.temp), cx=X(b.light);
  ctx.save(); ctx.strokeStyle='rgba(194,85,50,.45)'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,padT); ctx.lineTo(cx,padT+ph); ctx.stroke(); ctx.restore();
  [[cur.gross,'#2D7C59'],[cur.net,'#0071E3']].forEach(([val,col])=>{ const cy=Y(val); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(cx,cy,6.5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke(); });
  ctx.fillStyle='#1D1D1F'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(`当前 L=${b.light} lx*，C=${b.co2}，T=${b.temp}℃`, padL+8, narrow?8:padT-20);
  ctx.font='600 10.5px "Noto Sans SC",sans-serif';
  if(narrow){
    ctx.fillStyle='#2D7C59'; ctx.fillText('—— 总光合', padL+8, 25);
    ctx.fillStyle='#0071E3'; ctx.fillText('—— 净光合', padL+88, 25);
  } else {
    ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left';
    ctx.fillStyle='#2D7C59'; ctx.fillText('—— 总光合', w-116, padT-20); ctx.fillStyle='#0071E3'; ctx.fillText('—— 净光合', w-116, padT-4);
  }
}

/* ================= 语文互动：文言断句工坊 + 诗歌情感曲线 ================= */
const CN_JUDGE=[
  {source:'韩愈《师说》', parts:['师者','所以传道受业解惑也','人非生而知之者','孰能无惑'],
   trans:'老师，是用来传授道理、教授学业、解答疑难问题的人。人不是生下来就懂得道理的，谁能没有疑惑？',
   tip:'“师者，所以传道受业解惑也”是判断句，“……者，……也”表判断；“所以”在这里表示“用来……的”；“孰”是疑问代词“谁”。'},
  {source:'荀子《劝学》', parts:['积土成山','风雨兴焉','积水成渊','蛟龙生焉','积善成德','而神明自得','圣心备焉'],
   trans:'堆积泥土成为高山，风雨就从这里兴起；汇聚水流成为深渊，蛟龙就从这里产生；积累善行养成高尚品德，那么非凡的智慧自然就获得了，圣人的心境也就具备了。',
   tip:'“焉”是兼词，相当于“于此”（从这里/在这里）；“而”表承接；三个“积……”构成排比，断句时可借助对称结构。'},
  {source:'司马迁《鸿门宴》', parts:['项王曰','壮士','赐之卮酒','则与斗卮酒','哙拜谢','起','立而饮之'],
   trans:'项王说：“壮士！赐他一杯酒。”（左右）就给了他一大杯酒。樊哙拜谢，起身，站着把酒喝了。',
   tip:'“曰”后是直接引语，应在“壮士”后停顿；“则”领起承接动作；“起”是独立动作，前后都要断开；“立而饮之”中“立”作状语，“而”表修饰，不断开。'},
  {source:'苏轼《赤壁赋》', parts:['况吾与子渔樵于江渚之上','侣鱼虾而友麋鹿','驾一叶之扁舟','举匏樽以相属'],
   trans:'何况我同你在江边沙洲上捕鱼砍柴，以鱼虾为伴侣、以麋鹿为朋友，驾着这一叶小舟，举起杯盏互相劝酒。',
   tip:'“侣”“友”是名词的意动用法，“以……为伴侣/朋友”；“于江渚之上”是状语后置；“以”在“举匏樽以相属”中表目的或承接。'},
  {source:'司马迁《廉颇蔺相如列传》', parts:['秦王坐章台见相如','相如奉璧奏秦王','秦王大喜','传以示美人及左右','左右皆呼万岁'],
   trans:'秦王坐在章台上接见蔺相如。相如捧着和氏璧献奏给秦王。秦王非常高兴，把璧传给嫔妃和侍从看，侍从们都高呼万岁。',
   tip:'“坐章台”是“坐（于）章台”，省略介词；“传以示”中“以”后省略宾语“之”（璧）；“左右”指侍从，作主语。'},
  {source:'杜牧《阿房宫赋》', parts:['灭六国者六国也','非秦也','族秦者秦也','非天下也'],
   trans:'灭亡六国的是六国自己，不是秦国；灭掉秦国的是秦国自己，不是天下人。',
   tip:'四个分句都是“……者，……也”判断句；“族”是名词作动词，意为“灭族”；“非……也”构成否定判断。'}
];
function cnJudgeItem(){ return CN_JUDGE[labPlusUI.cn.judgeIdx] || CN_JUDGE[0]; }
function cnJudgeAnswers(item){
  const out=[]; let acc=0;
  for(let k=0;k<item.parts.length-1;k++){ acc += Array.from(item.parts[k]).length; out.push(acc); }
  return out;
}
function cnJudgeCharsHTML(){
  const c=labPlusUI.cn, item=cnJudgeItem(), chars=Array.from(item.parts.join('')), ans=cnJudgeAnswers(item), checked=c.checked;
  let html='';
  chars.forEach((ch,i)=>{
    html += `<span class="cn-char">${plusEscape(ch)}</span>`;
    if(i < chars.length-1){
      const pos=i+1, sel=!!c.marks[pos], ok=ans.includes(pos);
      let cls='cn-gap' + (sel?' on':'');
      if(checked){ if(sel && ok) cls+=' ok'; else if(sel && !ok) cls+=' wrong'; else if(!sel && ok) cls+=' miss'; }
      html += `<button type="button" class="${cls}" data-action="lab-cn-gap" data-pos="${pos}" aria-label="在第 ${pos} 字后断句" title="点击在此断句/取消">${sel?'／':'·'}</button>`;
    }
  });
  return html;
}
function cnJudgeFeedback(item){
  const c=labPlusUI.cn;
  if(c.msg) return `<div class="plus-feedback ${c.ok===true?'ok':(c.ok===false?'err':'')}">${c.msg}</div>`;
  return `<div class="plus-feedback">点击字与字之间的“·”添加或取消断句斜线“／”，完成后点“检查断句”。正确断句共 ${cnJudgeAnswers(item).length} 处。</div>`;
}
function labPlusChineseHTML(){
  const c=labPlusUI.cn, item=cnJudgeItem(), poems=CN_POEMS, poem=poems[c.poemIdx%poems.length];
  const jbtns=CN_JUDGE.map((x,i)=>`<button type="button" class="${c.judgeIdx===i?'on':''}" data-action="lab-cn-jidx" data-idx="${i}">${i+1}. ${plusEscape(x.source.replace(/^.*《/,'《'))}</button>`).join('');
  const pbtns=CN_POEMS.map((x,i)=>`<button type="button" class="${c.poemIdx===i?'on':''}" data-action="lab-cn-poem" data-idx="${i}">${plusEscape(x.title)} · ${plusEscape(x.author)}</button>`).join('');
  const lineRows=poem.lines.map((ln,i)=>`<li><span class="cn-pm-no">${i+1}</span><div><b>${plusEscape(ln.text)}</b><small>${plusEscape(ln.image)}　·　${plusEscape(ln.skill)}</small></div><em style="color:${ln.score>=7?'#0071E3':(ln.score>=5?'#B98635':'#3F6D90')}">${ln.score}</em></li>`).join('');
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>文言断句工坊 · 先断句，再核对语法标志</h3><span class="lab-tip">共 ${CN_JUDGE.length} 则课内名篇 · 点击字间圆点添加“／”</span></div>
      <div class="lab-tabs cn-judge-tabs">${jbtns}</div>
      <div class="cn-judge-source">${plusEscape(item.source)}</div>
      <div class="cn-sentence" id="cnJudgeSentence">${cnJudgeCharsHTML()}</div>
      <div class="plus-btn-row">
        <button type="button" class="btn btn-primary btn-sm" data-action="lab-cn-check">检查断句</button>
        <button type="button" class="btn btn-outline btn-sm" data-action="lab-cn-show">显示参考答案</button>
        <button type="button" class="btn btn-soft btn-sm" data-action="lab-cn-reset">清空重断</button>
      </div>
      <div id="cnJudgeFeedback">${cnJudgeFeedback(item)}</div>
      <div class="cn-judge-tip"><b>断句提示：</b>${plusEscape(item.tip)}</div>
      <div class="cn-judge-trans"><b>参考译文：</b>${plusEscape(item.trans)}</div>
      <p class="plus-note">文言断句先抓“曰、云、言”等对话标志，再找名词代词作主语宾语，利用“……者，……也”等判断句式、对称排比与虚词“而、以、于、焉”的位置辅助判断。名句默写、文言实词速查与文言词类活用/句式判断已移至「知识问答」。</p>
    </section>
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>诗歌情感曲线 · 逐句看情感起伏</h3><span class="lab-tip">1 = 低沉收敛，10 = 高昂奔放（教学参考，非唯一解读）</span></div>
      <div class="lab-tabs">${pbtns}</div>
      <div class="plus-split">
        <canvas id="plusCnPoemCanvas" class="lab-canvas plus-canvas" aria-label="诗歌逐句情感曲线"></canvas>
        <div class="plus-side">
          <div class="cn-poem-head"><b>${plusEscape(poem.title)}</b><span>${plusEscape(poem.author)} · ${plusEscape(poem.form)}</span></div>
          <p class="cn-poem-note">${plusEscape(poem.note)}</p>
          <ol class="cn-poem-lines">${lineRows}</ol>
          <p class="plus-note">读诗时把“意象 → 手法 → 情感”连成一条线：曲线下降处往往对应写景转向抒情或由乐转悲，曲线回升处常出现自我宽慰、历史回望或情感高潮。考试答题要引用原句并指出具体意象与手法，不能只贴情感标签。</p>
        </div>
      </div>
    </section>
  </div>`;
}
const CN_POEMS=[
  {title:'登高',author:'杜甫',form:'七言律诗',note:'前两联写夔州秋景，后两联由悲秋、羁旅、多病写到忧国伤时，情感沉郁顿挫，低回往复。',
   lines:[
    {text:'风急天高猿啸哀，渚清沙白鸟飞回。',score:3.2,image:'风、天、猿、渚、沙、鸟',skill:'视听结合、动静相衬'},
    {text:'无边落木萧萧下，不尽长江滚滚来。',score:2.6,image:'落木、长江',skill:'对偶、借景抒情、以壮景写哀情'},
    {text:'万里悲秋常作客，百年多病独登台。',score:1.8,image:'秋、客、病、台',skill:'八层悲意叠加、直抒胸臆'},
    {text:'艰难苦恨繁霜鬓，潦倒新停浊酒杯。',score:1.3,image:'霜鬓、浊酒',skill:'细节描写、忧国伤时'}
  ]},
  {title:'将进酒',author:'李白',form:'古体诗（节选）',note:'情感大起大落：叹人生短暂而悲，继而自信豪迈，最后借酒放歌，悲慨与狂放交织。',
   lines:[
    {text:'君不见黄河之水天上来，奔流到海不复回。',score:6.0,image:'黄河、天上来、海',skill:'夸张、起兴、空间夸张'},
    {text:'君不见高堂明镜悲白发，朝如青丝暮成雪。',score:2.5,image:'明镜、白发、青丝、雪',skill:'夸张、比喻、时间对比'},
    {text:'天生我材必有用，千金散尽还复来。',score:9.0,image:'我材、千金',skill:'直抒胸臆、用典、自信豪迈'},
    {text:'烹羊宰牛且为乐，会须一饮三百杯。',score:9.6,image:'烹羊宰牛、酒',skill:'夸张、动作描写、宴饮狂欢'},
    {text:'钟鼓馔玉不足贵，但愿长醉不复醒。',score:7.2,image:'钟鼓馔玉、醉',skill:'对比、借酒浇愁'},
    {text:'呼儿将出换美酒，与尔同销万古愁。',score:8.4,image:'美酒、万古愁',skill:'呼告、夸张、以乐写愁'}
  ]},
  {title:'念奴娇·赤壁怀古',author:'苏轼',form:'宋词（节选）',note:'上阕由赤壁壮景追怀周瑜，下阕自比早生华发，由豪迈转入旷达自解。',
   lines:[
    {text:'大江东去，浪淘尽，千古风流人物。',score:8.6,image:'大江、浪、风流人物',skill:'起兴、借古抒情、时空开阔'},
    {text:'乱石穿空，惊涛拍岸，卷起千堆雪。',score:9.4,image:'乱石、惊涛、雪',skill:'夸张、比喻、视听结合'},
    {text:'江山如画，一时多少豪杰。',score:8.2,image:'江山、豪杰',skill:'承上启下、直抒赞叹'},
    {text:'羽扇纶巾，谈笑间，樯橹灰飞烟灭。',score:9.0,image:'羽扇纶巾、樯橹',skill:'借代、对比、侧面烘托'},
    {text:'故国神游，多情应笑我，早生华发。',score:4.0,image:'故国、华发',skill:'倒装、自嘲、情感转折'},
    {text:'人生如梦，一尊还酹江月。',score:6.2,image:'人生、江月、酒',skill:'比喻、旷达排遣、以景结情'}
  ]},
  {title:'山居秋暝',author:'王维',form:'五言律诗',note:'诗中有画：雨后秋山清幽明净，尾联借“王孙自可留”表达归隐山林的志趣，情感恬淡平和。',
   lines:[
    {text:'空山新雨后，天气晚来秋。',score:6.4,image:'空山、新雨、秋',skill:'点题、营造清幽意境'},
    {text:'明月松间照，清泉石上流。',score:7.6,image:'明月、松、清泉、石',skill:'动静结合、对偶、诗中有画'},
    {text:'竹喧归浣女，莲动下渔舟。',score:7.2,image:'竹、浣女、莲、渔舟',skill:'以动衬静、视听结合'},
    {text:'随意春芳歇，王孙自可留。',score:8.0,image:'春芳、王孙',skill:'用典（《楚辞》）、卒章显志、归隐之乐'}
  ]}
];
function plusDrawCnPoem(){
  const box=labCanvas('plusCnPoemCanvas'); if(!box) return;
  const {ctx,w,h}=box; const poem=CN_POEMS[labPlusUI.cn.poemIdx%CN_POEMS.length];
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const L=46,Rm=24,Tp=38,Bm=42,pw=w-L-Rm,ph=h-Tp-Bm;
  const X=i=>L+(poem.lines.length<=1?0.5:i/(poem.lines.length-1))*pw, Y=s=>Tp+(10-s)/10*ph;
  ctx.strokeStyle='#EEE8DA'; ctx.lineWidth=1; ctx.font='10.5px "DM Mono",monospace';
  for(let s=2;s<=10;s+=2){ const y=Y(s); ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(w-Rm,y); ctx.stroke(); ctx.fillStyle='#7C8880'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(String(s), L-6, y); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(L,Tp); ctx.lineTo(L,Tp+ph); ctx.lineTo(w-Rm,Tp+ph); ctx.stroke();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText('逐句推进 →', L+pw/2, Tp+ph+24);
  ctx.save(); ctx.translate(14,Tp+ph/2); ctx.rotate(-Math.PI/2); ctx.textBaseline='middle'; ctx.fillText('情感强度（1 低沉—10 高昂）',0,0); ctx.restore();
  ctx.fillStyle='#3E4A44'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(`${poem.title} · ${poem.author}　逐句情感曲线（教学参考）`, L, 10);
  /* 渐变填充 */
  const grad=ctx.createLinearGradient(0,Tp,0,Tp+ph); grad.addColorStop(0,'rgba(194,85,50,.20)'); grad.addColorStop(1,'rgba(63,109,144,.04)');
  ctx.beginPath(); poem.lines.forEach((ln,i)=>{ const x=X(i), y=Y(ln.score); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.lineTo(X(poem.lines.length-1),Tp+ph); ctx.lineTo(X(0),Tp+ph); ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
  /* 折线 */
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=2.8; ctx.lineJoin='round'; ctx.beginPath();
  poem.lines.forEach((ln,i)=>{ const x=X(i), y=Y(ln.score); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
  /* 先画所有数据点 */
  poem.lines.forEach((ln,i)=>{ const x=X(i), y=Y(ln.score); ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(x,y,5.4,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke(); });
  /* 数值标签：首末点向内避让、加浅底；句序标签单独一行 */
  const lastIdx=poem.lines.length-1;
  poem.lines.forEach((ln,i)=>{
    const x=X(i), y=Y(ln.score), valTxt=labNum(ln.score,1);
    ctx.save(); ctx.font='700 11px "DM Mono",monospace';
    const vw=ctx.measureText(valTxt).width;
    let vAlign=i===0?'left':(i===lastIdx?'right':'center');
    let vX=i===0?x+8:(i===lastIdx?x-8:x);
    let vBase='bottom', vY=y-9;
    if(vY-13<Tp+2){ vBase='top'; vY=y+8; }
    if(vAlign==='left' && vX+vw>w-5){ vAlign='right'; vX=x-8; }
    if(vAlign==='right' && vX-vw<5){ vAlign='left'; vX=x+8; }
    const vl=vAlign==='left'?vX:(vAlign==='right'?vX-vw:vX-vw/2);
    const vt=vBase==='bottom'?vY-13:vY;
    ctx.fillStyle='rgba(252,250,244,.92)'; ctx.beginPath(); ctx.roundRect(vl-3,vt-1,vw+6,15,4); ctx.fill();
    ctx.fillStyle='#0071E3'; ctx.textAlign=vAlign; ctx.textBaseline=vBase; ctx.fillText(valTxt, vX, vY); ctx.restore();
    ctx.fillStyle='#6A766E'; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText('第'+(i+1)+'句', x, Tp+ph+7);
  });
}

/* ================= 英语互动：构词法实验室 + 长难句拆解 ================= */
const EN_ROOTS=[
  {key:'vis', label:'vis / vid（看）', entries:[
    {prefix:'', suffix:'-ible', word:'visible', formula:'vis + -ible', pos:'adj.', meaning:'看得见的；明显的', sentence:'The stars are clearly visible on a clear night.', cn:'晴朗的夜晚，星星清晰可见。', note:'-ible / -able 是形容词后缀，表示“可……的、能……的”。'},
    {prefix:'in-', suffix:'-ible', word:'invisible', formula:'in- + vis + -ible', pos:'adj.', meaning:'看不见的；隐形的', sentence:'Air is invisible, but we cannot live without it.', cn:'空气是看不见的，但离开它我们无法生存。', note:'in- 是表示否定的前缀（在 m、p、b 前常变为 im-）。'},
    {prefix:'', suffix:'-ion', word:'vision', formula:'vis + -ion → vision', pos:'n.', meaning:'视力；视野；愿景', sentence:'Good light protects your vision when you read.', cn:'阅读时良好的光线能保护你的视力。', note:'-ion / -tion 常构成抽象名词，表示行为、状态或结果。'}
  ]},
  {key:'port', label:'port（拿、运）', entries:[
    {prefix:'trans-', suffix:'', word:'transport', formula:'trans- + port', pos:'v. / n.', meaning:'运输；交通工具', sentence:'Trains transport large numbers of passengers every day.', cn:'火车每天运送大量乘客。', note:'trans- 表示“穿过、转移”。'},
    {prefix:'', suffix:'-able', word:'portable', formula:'port + -able', pos:'adj.', meaning:'便携式的；可携带的', sentence:'This portable charger fits easily into my pocket.', cn:'这个便携式充电器很容易放进我的口袋。', note:'动词 + -able 表示“可以被……的”。'},
    {prefix:'im-', suffix:'', word:'import', formula:'im- + port', pos:'v. / n.', meaning:'进口；输入', sentence:'China imports a large amount of soybeans each year.', cn:'中国每年进口大量大豆。', note:'im- 表示“进入、向内”，与 export（出口）相对。'},
    {prefix:'ex-', suffix:'', word:'export', formula:'ex- + port', pos:'v. / n.', meaning:'出口；输出', sentence:'The company plans to export its products to Europe.', cn:'这家公司计划把产品出口到欧洲。', note:'ex- 表示“向外、出去”。'}
  ]},
  {key:'spect', label:'spect（看）', entries:[
    {prefix:'in-', suffix:'', word:'inspect', formula:'in- + spect', pos:'v.', meaning:'检查；视察', sentence:'Workers inspect the machines before the factory starts.', cn:'工厂开工前，工人们检查机器。', note:'in-（向内）+ spect（看）→ 向里面看 → 检查。'},
    {prefix:'re-', suffix:'', word:'respect', formula:'re- + spect', pos:'v. / n.', meaning:'尊敬；尊重', sentence:'We should respect different opinions in a discussion.', cn:'讨论中我们应该尊重不同的意见。', note:'re- 表示“再次、回”，重新看待 → 尊重。'},
    {prefix:'pro-', suffix:'', word:'prospect', formula:'pro- + spect', pos:'n.', meaning:'前景；可能性', sentence:'The prospect of studying abroad excites her.', cn:'出国留学的前景让她很兴奋。', note:'pro- 表示“向前”，向前看 → 前景。'},
    {prefix:'in-', suffix:'-ion', word:'inspection', formula:'in- + spect + -ion → inspection', pos:'n.', meaning:'检查；视察', sentence:'A careful inspection revealed a small crack in the wall.', cn:'仔细检查后发现墙上有一道小裂缝。', note:'动词 inspect 加 -ion 构成名词，注意拼写由 spect 变为 spect + ion。'}
  ]},
  {key:'struct', label:'struct（建造）', entries:[
    {prefix:'con-', suffix:'', word:'construct', formula:'con- + struct', pos:'v.', meaning:'建造；构建', sentence:'Engineers plan to construct a new bridge across the river.', cn:'工程师计划在这条河上建造一座新桥。', note:'con- 表示“共同、一起”，一起搭建 → 建造。'},
    {prefix:'con-', suffix:'-ion', word:'construction', formula:'con- + struct + -ion', pos:'n.', meaning:'建设；建筑物', sentence:'The new library is still under construction.', cn:'新图书馆仍在建设中。', note:'under construction 是固定搭配，意为“正在建设中”。'},
    {prefix:'', suffix:'-ure', word:'structure', formula:'struct + -ure', pos:'n. / v.', meaning:'结构；组织；构建', sentence:'The structure of the essay should be clear and logical.', cn:'这篇文章的结构应当清晰而有逻辑。', note:'-ure 是名词后缀，表示结果或状态。'},
    {prefix:'re-', suffix:'-ure', word:'restructure', formula:'re- + struct + -ure', pos:'v.', meaning:'重组；调整结构', sentence:'The company decided to restructure its sales team.', cn:'公司决定重组销售团队。', note:'re- 表示“重新、再次”。'}
  ]},
  {key:'dict', label:'dict / dic（说）', entries:[
    {prefix:'pre-', suffix:'', word:'predict', formula:'pre- + dict', pos:'v.', meaning:'预测；预言', sentence:'Scientists cannot predict earthquakes with complete accuracy yet.', cn:'科学家目前还不能完全准确地预测地震。', note:'pre- 表示“在……之前”，提前说 → 预测。'},
    {prefix:'pre-', suffix:'-ion', word:'prediction', formula:'pre- + dict + -ion', pos:'n.', meaning:'预测；预言', sentence:'Her prediction about the exam topic turned out to be right.', cn:'她对考试题目的预测结果是对的。', note:'动词加 -ion 变名词，注意 predict → prediction。'},
    {prefix:'', suffix:'-ation', word:'dictation', formula:'dict + -ation', pos:'n.', meaning:'听写；口述', sentence:'We have an English dictation every Friday morning.', cn:'我们每周五早上都有英语听写。', note:'dict（说）+ -ation → 说出来的内容 → 听写、口述。'}
  ]},
  {key:'scrib', label:'scrib / script（写）', entries:[
    {prefix:'de-', suffix:'-e', word:'describe', formula:'de- + scrib + -e → describe', pos:'v.', meaning:'描述；描写', sentence:'Can you describe what you saw on your way to school?', cn:'你能描述一下上学路上看到的情景吗？', note:'de- 表示“向下、完全”，写下来 → 描述；名词是 description。'},
    {prefix:'de-', suffix:'-ion', word:'description', formula:'de- + script + -ion → description', pos:'n.', meaning:'描述；描写', sentence:'The travel guide gives a detailed description of the old town.', cn:'这本旅行指南详细描述了这座古镇。', note:'describe 的名词形式是 description，词根由 scrib 变为 script。'},
    {prefix:'pre-', suffix:'-e', word:'prescribe', formula:'pre- + scrib + -e → prescribe', pos:'v.', meaning:'开（药方）；规定', sentence:'The doctor will prescribe some medicine for your cough.', cn:'医生会给你开一些治咳嗽的药。', note:'pre-（预先）+ scrib（写）→ 预先写下 → 开处方、规定；名词 prescription。'},
    {prefix:'sub-', suffix:'-e', word:'subscribe', formula:'sub- + scrib + -e → subscribe', pos:'v.', meaning:'订阅；赞同', sentence:'I subscribe to a science magazine for teenagers.', cn:'我订阅了一本面向青少年的科学杂志。', note:'sub- 表示“在下面”，在下面签名 → 订阅、签署同意。'}
  ]},
  {key:'form', label:'form（形状、形成）', entries:[
    {prefix:'re-', suffix:'', word:'reform', formula:'re- + form', pos:'v. / n.', meaning:'改革；重新形成', sentence:'The school plans to reform its evaluation system.', cn:'学校计划改革其评价制度。', note:'re- 表示“重新”，重新塑形 → 改革。'},
    {prefix:'in-', suffix:'', word:'inform', formula:'in- + form', pos:'v.', meaning:'通知；告知', sentence:'Please inform us of any change in your schedule.', cn:'如果你的日程有任何变化，请通知我们。', note:'inform sb. of sth. 是常用搭配，意为“把某事告知某人”。'},
    {prefix:'', suffix:'-al', word:'formal', formula:'form + -al', pos:'adj.', meaning:'正式的；正规的', sentence:'You should wear formal clothes to the interview.', cn:'面试时你应该穿正式服装。', note:'-al 是形容词后缀，表示“……的”。'},
    {prefix:'in-', suffix:'-ation', word:'information', formula:'in- + form + -ation → information', pos:'n.', meaning:'信息；资料', sentence:'The website provides useful information about college applications.', cn:'这个网站提供有用的大学申请信息。', note:'information 是不可数名词，不能说 an information；动词形式是 inform。'}
  ]},
  {key:'happy', label:'happy（快乐）', entries:[
    {prefix:'un-', suffix:'', word:'unhappy', formula:'un- + happy', pos:'adj.', meaning:'不快乐的；不满意的', sentence:'He felt unhappy because he missed the train.', cn:'他因为错过了火车而感到不开心。', note:'un- 是最常见的否定前缀之一。'},
    {prefix:'', suffix:'-ness', word:'happiness', formula:'happy + -ness → happiness', pos:'n.', meaning:'幸福；快乐', sentence:'Happiness often comes from small acts of kindness.', cn:'幸福常常来自小小的善举。', note:'以辅音字母 + y 结尾的形容词变名词时，常把 y 变 i 再加 -ness。'},
    {prefix:'', suffix:'-ly', word:'happily', formula:'happy + -ly → happily', pos:'adv.', meaning:'快乐地；幸福地', sentence:'The children played happily in the garden.', cn:'孩子们在花园里快乐地玩耍。', note:'以辅音字母 + y 结尾的形容词变副词时，把 y 变 i 再加 -ly。'}
  ]}
];
const EN_NO_PREFIX='（不加前缀）', EN_NO_SUFFIX='（不加后缀）';
function enRootObj(){ return EN_ROOTS.find(r=>r.key===labPlusUI.en.root) || EN_ROOTS[0]; }
function enEntry(){
  const r=enRootObj(), e=labPlusUI.en;
  return r.entries.find(x=>(x.prefix||'')===(e.prefix||'') && (x.suffix||'')===(e.suffix||'')) || null;
}
const EN_SENTENCES=[
  {sentence:'The scientists who studied the samples found that the water contained tiny amounts of plastic.',
   cn:'研究这些样本的科学家发现，水中含有微量的塑料颗粒。',
   chunks:[
     {text:'The scientists', role:'主语（名词短语）', note:'主句的主语，动作 found 的发出者；中心词是 scientists，The 是限定词。', trunk:true},
     {text:'who studied the samples', role:'定语从句', note:'修饰先行词 the scientists；关系代词 who 在从句中作主语，studied 是谓语，the samples 是宾语。', trunk:false},
     {text:'found', role:'主句谓语动词', note:'一般过去时，表示“发现”；它是主句的核心谓语，后面带宾语从句。', trunk:true},
     {text:'that the water contained tiny amounts of plastic', role:'宾语从句', note:'作 found 的宾语；连接词 that 不作成分，从句主语 the water，谓语 contained，宾语 tiny amounts of plastic。', trunk:true}
   ]},
  {sentence:'Although the task seemed difficult at first, the students, encouraged by their teacher, managed to finish it on time.',
   cn:'尽管这项任务起初看起来很难，但在老师的鼓励下，学生们设法按时完成了它。',
   chunks:[
     {text:'Although the task seemed difficult at first', role:'让步状语从句', note:'Although 引导让步状语从句，意为“尽管”；从句主语 the task，系动词 seemed，表语 difficult。', trunk:false},
     {text:'the students', role:'主句主语', note:'主句动作 managed 的执行者；注意不要被插入的过去分词短语干扰。', trunk:true},
     {text:'encouraged by their teacher', role:'过去分词短语（后置定语/状语）', note:'补充说明 the students 的状态“受到老师鼓励”，逻辑主语是 the students；可还原为非限制性定语从句 who were encouraged by their teacher。', trunk:false},
     {text:'managed', role:'主句谓语动词', note:'manage to do sth. 表示“设法做成某事”，强调结果成功。', trunk:true},
     {text:'to finish it on time', role:'动词不定式短语作宾语', note:'作 managed 的宾语；it 指代 the task，on time 表示“按时”。', trunk:true}
   ]},
  {sentence:'What matters most is not how much you know but how you use what you know.',
   cn:'最重要的不是你懂多少，而是你如何运用你所懂的知识。',
   chunks:[
     {text:'What matters most', role:'主语从句', note:'What 引导主语从句并在从句中作主语，matters 是谓语，most 是状语；整个从句作主句主语。', trunk:true},
     {text:'is', role:'系动词', note:'连接主语从句和表语部分。', trunk:true},
     {text:'not how much you know', role:'表语从句（并列结构前项）', note:'not... but... 连接两个并列的表语从句；how much 引导表语从句，you 是主语，know 是谓语。', trunk:true},
     {text:'but how you use what you know', role:'表语从句（并列结构后项）', note:'与前面的 not how much... 构成 not... but... 并列；其中 what you know 是 use 的宾语从句。', trunk:true}
   ]}
];
/* ---------- 英语：语法填空单句集训 ---------- */
const EN_GRAMMAR=[
  {tag:'非谓语动词', stem:'The novel ______ by the young writer has become a bestseller.', options:['writing','written','to write','writes'], answer:1, explain:'句子已有谓语 has become，空处作后置定语。novel 与 write 是被动关系且动作已完成，用过去分词 written。'},
  {tag:'非谓语动词', stem:'______ from the top of the tower, the city looks like a huge model.', options:['Seeing','Seen','To see','See'], answer:1, explain:'句子主语 the city 与 see 是被动关系，用过去分词 Seen 作状语；不能选 Seeing，因为“城市”不能主动“看”。'},
  {tag:'强调句', stem:'It was not until midnight ______ he came back.', options:['that','when','which','where'], answer:0, explain:'这是“It was not until... that...”强调句型，强调时间状语 not until midnight，连接词固定用 that。'},
  {tag:'时态', stem:'By the time we arrived, the meeting ______.', options:['has ended','had ended','would end','ends'], answer:1, explain:'“过去的过去”用过去完成时 had done；by the time + 一般过去时，主句通常用过去完成时。'},
  {tag:'虚拟语气', stem:'I would rather you ______ tomorrow.', options:['come','came','will come','have come'], answer:1, explain:'would rather 后接宾语从句，表示对现在或将来情况的愿望时，从句谓语用一般过去时（虚拟语气）；即使有 tomorrow 也用 came。'},
  {tag:'倒装句', stem:'Hardly ______ the station when the train left.', options:['I had reached','had I reached','I have reached','have I reached'], answer:1, explain:'Hardly 位于句首时主句用部分倒装；固定句型 Hardly... when... 表示“一……就……”，主句用过去完成时，故用 had I reached。'},
  {tag:'定语从句', stem:'The reason ______ he was late was that he missed the bus.', options:['which','why','that','what'], answer:1, explain:'先行词 reason 在从句中作原因状语，用关系副词 why（= for which）；从句主语 he、谓语 was late，成分完整。'},
  {tag:'让步状语从句', stem:'______ hard he tried, he could not open the door.', options:['However','Whatever','Whenever','Wherever'], answer:0, explain:'However + 形容词/副词 + 主谓，表示“无论多么……”，However hard he tried = No matter how hard he tried。'}
];


function enGramHTML(){
  const e=labPlusUI.en, item=EN_GRAMMAR[e.gramIdx%EN_GRAMMAR.length], picked=e.gramPick, answered=picked>=0;
  const tabs=EN_GRAMMAR.map((x,i)=>`<button type="button" class="${e.gramIdx===i?'on':''}" data-action="lab-en-gram-idx" data-idx="${i}">${i+1}</button>`).join('');
  const opts=item.options.map((o,i)=>{
    let cls=''; if(answered){ if(i===item.answer) cls='correct'; else if(i===picked) cls='wrong'; }
    return `<button type="button" class="${cls}" data-action="lab-en-gram-opt" data-idx="${i}" ${answered?'disabled':''}>${String.fromCharCode(65+i)}. ${plusEscape(o)}</button>`;
  }).join('');
  const fb=answered
    ? (picked===item.answer ? `<b>回答正确：</b>${plusEscape(item.explain)}` : `<b>回答有误，正确答案是「${plusEscape(item.options[item.answer])}」。</b>${plusEscape(item.explain)}`)
    : '先读句子，判断空格所需的词性、时态或句式，再点击选项。';
  return `<section class="plus-card card" style="margin-top:16px">
    <div class="lab-stage-head"><h3>语法填空 · 单句集训</h3><span class="lab-tip">共 ${EN_GRAMMAR.length} 题 · 覆盖非谓语、时态、虚拟、倒装、定语从句</span></div>
    <div class="lab-tabs">${tabs}</div>
    <div class="gram-box"><div class="gram-source">考点：${plusEscape(item.tag)}</div><div class="gram-sentence en-gram-stem">${plusEscape(item.stem)}</div></div>
    <div class="clim-options">${opts}</div>
    <div class="plus-feedback ${answered?(picked===item.answer?'ok':'err'):''}">${fb}</div>
    <div class="plus-btn-row"><button type="button" class="btn btn-primary btn-sm" data-action="lab-en-gram-next">下一题</button></div>
  </section>`;
}

function labPlusEnglishHTML(){
  const e=labPlusUI.en, root=enRootObj(), entry=enEntry();
  const prefixes=Array.from(new Set([EN_NO_PREFIX, ...root.entries.map(x=>x.prefix||EN_NO_PREFIX)]));
  const suffixes=Array.from(new Set([EN_NO_SUFFIX, ...root.entries.map(x=>x.suffix||EN_NO_SUFFIX)]));
  const curPrefix=e.prefix||'', curSuffix=e.suffix||'';
  const rbtns=EN_ROOTS.map(r=>`<button type="button" class="${r.key===e.root?'on':''}" data-action="lab-en-root" data-val="${r.key}">${plusEscape(r.label)}</button>`).join('');
  const pbtns=prefixes.map(p=>{ const val=p===EN_NO_PREFIX?'':p; return `<button type="button" class="${curPrefix===val?'on':''}" data-action="lab-en-prefix" data-val="${plusEscape(val)}">${plusEscape(p)}</button>`; }).join('');
  const sbtns=suffixes.map(s=>{ const val=s===EN_NO_SUFFIX?'':s; return `<button type="button" class="${curSuffix===val?'on':''}" data-action="lab-en-suffix" data-val="${plusEscape(val)}">${plusEscape(s)}</button>`; }).join('');
  const wordCard=entry?`
    <div class="en-word-card">
      <div class="en-word-main"><b>${plusEscape(entry.word)}</b><span>${plusEscape(entry.pos)}</span></div>
      <div class="en-word-formula"><code>${plusEscape(entry.formula)}</code><b>${plusEscape(entry.word)}</b></div>
      <p class="en-word-meaning"><b>释义：</b>${plusEscape(entry.meaning)}</p>
      <p class="en-word-sent"><b>例句：</b>${plusEscape(entry.sentence)}<br><span>${plusEscape(entry.cn)}</span></p>
      <p class="en-word-note"><b>构词提示：</b>${plusEscape(entry.note)}</p>
    </div>`:`
    <div class="plus-feedback err">“${plusEscape((curPrefix||'不加前缀')+' + '+root.label.split('（')[0]+' + '+(curSuffix||'不加后缀'))}”不是本词根的常见搭配。请换一个前缀或后缀，或查看下方本词根的全部常见派生词。</div>
    <div class="en-valid-list"><b>本词根可构成的常见词：</b>${root.entries.map(x=>`<span>${plusEscape(x.prefix||'')}${plusEscape(root.key)}${plusEscape(x.suffix||'')} → <b>${plusEscape(x.word)}</b></span>`).join('')}</div>`;
  /* 长难句 */
  const s=EN_SENTENCES[e.sentIdx%EN_SENTENCES.length];
  const chunkBtns=s.chunks.map((ch,i)=>`<button type="button" class="en-chunk ${e.chunkIdx===i?'active':''} ${(e.sentReveal&&ch.trunk)?'trunk':''}" data-action="lab-en-chunk" data-idx="${i}">${plusEscape(ch.text)}</button>`).join('<span class="en-chunk-sep"> </span>');
  const active= e.chunkIdx>=0 ? s.chunks[e.chunkIdx] : null;
  const trunkChips=s.chunks.filter(c=>c.trunk).map(c=>`<span>${plusEscape(c.text)}</span>`).join('<i> + </i>');
  const sentTabs=EN_SENTENCES.map((x,i)=>`<button type="button" class="${e.sentIdx===i?'on':''}" data-action="lab-en-sent" data-idx="${i}">长难句 ${i+1}</button>`).join('');
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>构词法实验室 · 前缀 + 词根 + 后缀拼词</h3><span class="lab-tip">先选词根，再组合前缀和后缀，实时生成常见派生词与例句</span></div>
      <div class="lab-tabs">${rbtns}</div>
      <div class="enf-builder">
        <div class="enf-group"><span>① 前缀</span><div class="enf-pills">${pbtns}</div></div>
        <div class="enf-group"><span>② 后缀</span><div class="enf-pills">${sbtns}</div></div>
      </div>
      ${wordCard}
      <p class="plus-note">高考语言运用和阅读高频考查派生词：先识别词根意义，再看前缀改变词义（否定 un-/in-/im-、再次 re-、向前 pro-、向外 ex-）、后缀改变词性（-ible/-able/-al 形容词，-ion/-ation/-ment/-ness 名词，-ly 副词）。拼写变化（y→i、去 e、加连接字母）要结合例词记忆。</p>
    </section>
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>长难句拆解实验室 · 找主干、切从句</h3><span class="lab-tip">点击句中任意成分查看语法作用，再点“显示主干”核对主谓宾</span></div>
      <div class="lab-tabs">${sentTabs}</div>
      <div class="en-sentence-box">${chunkBtns}</div>
      <div class="plus-btn-row">
        <button type="button" class="btn btn-primary btn-sm" data-action="lab-en-reveal">${e.sentReveal?'隐藏主干':'显示主干'}</button>
        ${active?`<button type="button" class="btn btn-soft btn-sm" data-action="lab-en-chunk-clear">收起成分解析</button>`:''}
      </div>
      ${e.sentReveal?`<div class="en-trunk-box"><b>句子主干：</b>${trunkChips}</div>`:''}
      ${active?`<div class="en-chunk-detail"><b>${plusEscape(active.role)}</b><span>${plusEscape(active.note)}</span></div>`:''}
      <div class="en-sent-cn"><b>参考译文：</b>${plusEscape(s.cn)}</div>
      <p class="plus-note">长难句拆解三步：①先找主句谓语动词，确定主句主语和宾语；②用括号括出从句、非谓语短语、介词短语等修饰成分；③逐层判断每个成分修饰谁、作什么成分。注意插入语和倒装句不要打乱主干判断。</p>
    </section>
    ${typeof enTenseHTML==='function'?enTenseHTML():''}
  </div>`;
}

/* ================= 地理图表：太阳高度/昼夜长短 + 气候统计图判读 ================= */
const PLUS_CLIMATES=[
  {name:'热带雨林气候', temp:[27,27,27,27,27,27,27,27,27,27,27,27], prec:[210,160,180,190,170,160,160,170,170,180,250,240], note:'终年高温多雨，最冷月均温 >15℃，各月降水量都较大；主要分布于赤道附近，受赤道低气压带控制。'},
  {name:'地中海气候', temp:[8,9,11,14,18,22,25,25,21,17,12,9], prec:[80,75,65,55,35,20,12,25,60,95,115,100], note:'夏季炎热干燥、冬季温和多雨；雨热不同期，分布于南北纬 30°~40° 大陆西岸，受副热带高气压带与西风带交替控制。'},
  {name:'温带季风气候', temp:[-4,-1,6,14,20,24,26,25,20,13,5,-2], prec:[3,5,10,25,40,75,180,160,60,25,8,4], note:'夏季高温多雨、冬季寒冷干燥；最冷月均温 <0℃，降水集中在 7、8 月，分布于亚欧大陆东岸。'},
  {name:'亚热带季风气候', temp:[4,6,10,16,21,25,28,28,24,19,12,6], prec:[50,60,85,105,120,200,155,145,90,55,50,40], note:'夏季高温多雨、冬季温和少雨；最冷月均温 0~15℃，雨热同期，分布于大陆东岸。'},
  {name:'温带海洋性气候', temp:[5,5,7,9,12,15,18,18,15,11,8,6], prec:[55,45,42,45,50,48,45,50,55,65,65,58], note:'终年温和湿润，最冷月均温 >0℃、最热月 <20℃，各月降水分配均匀；分布于南北纬 40°~60° 大陆西岸，受西风带与暖流影响。'},
  {name:'热带沙漠气候', temp:[14,16,20,25,29,31,32,32,29,26,21,16], prec:[3,1,1,1,0,0,0,0,0,1,2,4], note:'终年炎热干燥，降水稀少；分布于南北回归线附近大陆内部和西岸，受副热带高气压带或信风带控制。'}
];
function plusSolarCalc(latDeg, N, hour){
  const declDeg=23.44*Math.sin(2*Math.PI*(284+N)/365);
  const phi=latDeg*Math.PI/180, dec=declDeg*Math.PI/180;
  const cosH0=-Math.tan(phi)*Math.tan(dec);
  let polar='none', dayLen=0, sunrise=12, sunset=12;
  if(cosH0<=-1){ polar='day'; dayLen=24; sunrise=0; sunset=24; }
  else if(cosH0>=1){ polar='night'; dayLen=0; }
  else { const H0=Math.acos(cosH0); dayLen=2*H0*12/Math.PI; sunrise=12-dayLen/2; sunset=12+dayLen/2; }
  const noonAlt=90-Math.abs(latDeg-declDeg);
  const H=(hour-12)*15*Math.PI/180;
  const sinAlt=Math.sin(phi)*Math.sin(dec)+Math.cos(phi)*Math.cos(dec)*Math.cos(H);
  const alt=Math.asin(Math.max(-1,Math.min(1,sinAlt)))*180/Math.PI;
  return {declDeg,polar,dayLen,sunrise,sunset,noonAlt,alt};
}
/* ---------- 地理：地方时与区时换算 ---------- */
function plusLonText(lon){
  const v=Math.round(Number(lon)||0);
  if(v===0) return '0°（本初子午线）';
  return Math.abs(v)+'°'+(v>0?'E（东经）':'W（西经）');
}
function plusTimeByMinutes(total){
  let m=Math.round(Number(total)||0);
  const day=m<0?-1:(m>=1440?1:0);
  m=((m%1440)+1440)%1440;
  const hh=Math.floor(m/60), mm=m%60;
  return {time:String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'), day:day<0?'前一日':day>0?'次日':'当日'};
}
function plusZoneCalc(){
  const h=Number(labPlusUI.geo.zoneHour), lon=Number(labPlusUI.geo.zoneLon);
  const zoneNo=Math.max(-12,Math.min(12,Math.round(lon/15)));
  const zoneName=zoneNo===0?'中时区（零时区）':(zoneNo>0?'东'+zoneNo+'区':'西'+(-zoneNo)+'区');
  const diffMin=Math.round((lon-120)*4);
  const local=plusTimeByMinutes(h*60+diffMin);
  const zone=plusTimeByMinutes(h*60+(zoneNo-8)*60);
  return {h,lon,zoneNo,zoneName,central:zoneNo*15,diffMin,local,zone};
}
const PLUS_WORLD_CLOCKS=[['北京','UTC+8',0],['东京','UTC+9',1],['悉尼','UTC+10',2],['伦敦','UTC+0',-8],['巴黎','UTC+1',-7],['莫斯科','UTC+3',-5],['纽约','UTC−5',-13],['洛杉矶','UTC−8',-16]];
function plusZoneReadout(){
  const z=plusZoneCalc(), absMin=Math.abs(z.diffMin);
  const diffTxt=absMin===0?'0 分钟（同为 120°E，地方时相同）':`${Math.floor(absMin/60)} 小时 ${absMin%60} 分`;
  const dir=(z.lon-120)>0?'目标地在 120°E 以东，地方时相加':(z.lon-120<0?'目标地在 120°E 以西，地方时相减':'与北京时间经度相同');
  const clocks=PLUS_WORLD_CLOCKS.map(([name,tz,off])=>{
    const t=plusTimeByMinutes(z.h*60+off*60);
    return `<div class="zone-clock ${name==='北京'?'home':''}"><span>${name}</span><small>${tz}</small><b>${t.time}</b><em>${t.day}</em></div>`;
  }).join('');
  return `<div class="ro-eq"><b>目标地地方时：${z.local.day} ${z.local.time}　|　所在时区区时：${z.zone.day} ${z.zone.time}</b></div>
    <div class="ro-grid">
      <span>已知北京时间（120°E）</span><b>${plusClock(z.h)}（当日）</b>
      <span>目标地经度 / 所在时区</span><b>${plusLonText(z.lon)} · ${z.zoneName}（中央经线 ${z.central}°）</b>
      <span>经度差与地方时差</span><b>${Math.round(Math.abs(z.lon-120))}° → ${diffTxt}</b>
      <span>换算方向</span><b>${dir}</b>
      <span>地方时（按经度）</span><b>${z.local.day} ${z.local.time}</b>
      <span>区时（按中央经线）</span><b>${z.zone.day} ${z.zone.time}</b>
    </div>
    <div class="zone-clock-grid">${clocks}</div>
    <p class="ro-note">经度每相差 15° 地方时相差 1 小时，1° 相差 4 分钟；东边时间早，西边时间晚，计算时“东加西减”。区时以该时区中央经线（15°×时区号）的地方时为准，相邻时区相差 1 小时。世界时钟按北京时间等比例换算，不考虑夏令时。</p>`;
}
function plusGeoZoneHTML(){
  return `
  <div class="plus-grid single" style="margin-top:18px">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>地方时 · 区时换算器</h3><span class="lab-tip">拖动北京时间与目标经度，实时比较地方时、区时和世界主要城市时间</span></div>
      <div class="plus-split">
        <div class="zone-side">
          ${plusSlider('geo.zoneHour','已知北京时间',0,24,0.25,'')}
          ${plusSlider('geo.zoneLon','目标地经度（东经为正）',-180,180,1,'')}
          <div class="zone-major">
            <button type="button" class="zone-chip" data-action="lab-geo-zone-lon" data-lon="120">北京 120°E</button>
            <button type="button" class="zone-chip" data-action="lab-geo-zone-lon" data-lon="0">伦敦 0°</button>
            <button type="button" class="zone-chip" data-action="lab-geo-zone-lon" data-lon="-74">纽约 74°W</button>
            <button type="button" class="zone-chip" data-action="lab-geo-zone-lon" data-lon="151">悉尼 151°E</button>
            <button type="button" class="zone-chip" data-action="lab-geo-zone-lon" data-lon="116">东八区 116°E</button>
          </div>
          <p class="plus-note">做题三步：①求经度差（同经度区相减、异侧相加）；②把经度差换算成时间差（15°=1 小时，1°=4 分钟）；③东加西减且“东早西晚”。区时先判断时区（经度÷15°，四舍五入），再按“时区号之差”计算。</p>
        </div>
        <div id="plusZoneReadout" class="plus-readout zone-readout">${plusZoneReadout()}</div>
      </div>
    </section>
  </div>`;
}

function plusGeoClimateHTML(){
  const g=labPlusUI.geo, item=PLUS_CLIMATES[g.quizIdx%PLUS_CLIMATES.length], picked=g.picked, answered=g.answered;
  const opts=['热带雨林气候','地中海气候','温带季风气候','亚热带季风气候','温带海洋性气候','热带沙漠气候'];
  const btns=opts.map((name,i)=>{
    let cls=''; if(answered){ if(name===item.name) cls='correct'; else if(i===picked) cls='wrong'; }
    return `<button type="button" class="${cls}" data-action="lab-geo-clim-opt" data-idx="${i}" ${answered?'disabled':''}>${name}</button>`;
  }).join('');
  const fb=answered ? (opts[picked]===item.name ? `回答正确：${plusEscape(item.name)}。${plusEscape(item.note)}` : `回答有误：正确类型是「${plusEscape(item.name)}」。${plusEscape(item.note)}`) : '先读图：横轴为月份，左轴为气温（折线），右轴为降水量（柱状）。用“以温定带、以水定型”判断气候类型。';
  return `
  <section class="plus-card card" id="plusGeoClimCard">
    <div class="lab-stage-head"><h3>气候统计图判读训练</h3><span class="lab-tip">第 ${g.quizIdx%PLUS_CLIMATES.length+1} / ${PLUS_CLIMATES.length} 题 · 气温曲线 + 降水柱状图</span></div>
    <div class="plus-split">
      <canvas id="plusClimCanvas" class="lab-canvas plus-canvas" aria-label="气候统计图（气温曲线和降水柱状图）"></canvas>
      <div class="plus-side">
        <div class="clim-options">${btns}</div>
        <div class="plus-feedback ${answered?(opts[picked]===item.name?'ok':'err'):''}">${fb}</div>
        <div class="plus-btn-row"><button type="button" class="btn btn-primary btn-sm" data-action="lab-geo-clim-next">${g.quizIdx%PLUS_CLIMATES.length===PLUS_CLIMATES.length-1?'回到第 1 题':'下一题'}</button></div>
        <p class="plus-note">判读步骤：①看最热月与最冷月出现月份，确定南北半球；②看最冷月均温定温度带（>15℃ 热带，0~15℃ 亚热带/温带海洋，<0℃ 温带）；③看降水季节分配与总量定具体类型。</p>
      </div>
    </div>
  </section>`;
}
function labPlusGeoHTML(){
  const g=labPlusUI.geo;
  return `
  <div class="plus-grid single">
    <section class="plus-card card">
      <div class="lab-stage-head"><h3>太阳高度与昼夜长短模拟器</h3><span class="lab-tip">拖动纬度、日期和地方时，观察昼夜长短、正午太阳高度与太阳视运动</span></div>
      <div class="plus-split">
        <canvas id="plusSolarCanvas" class="lab-canvas plus-canvas" aria-label="太阳视运动与昼夜长短画布"></canvas>
        <div class="plus-side">
          ${plusSlider('geo.lat','纬度 φ（北纬为正）',-66.5,66.5,0.5,'°')}
          ${plusSlider('geo.day','日期（年内第几天）',1,365,1,'')}
          ${plusSlider('geo.hour','地方时',0,24,0.25,'')}
          <div id="plusGeoReadout" class="plus-readout"></div>
          <p class="plus-note">正午太阳高度 H = 90° − |φ − δ|（同半球取差、异半球取和，纬度取绝对值），δ 为太阳直射点纬度，夏至约 +23.5°、冬至约 −23.5°、二分日约 0°。晨昏线、极昼极夜范围随直射点移动而变化。</p>
        </div>
      </div>
    </section>
  </div>
  ${plusGeoClimateHTML()}
  ${plusGeoZoneHTML()}`;
}
function plusGeoReadout(){
  const g=labPlusUI.geo; const r=plusSolarCalc(g.lat,g.day,g.hour);
  const dayText=r.polar==='day'?'极昼（24 小时白昼）':(r.polar==='night'?'极夜（0 小时白昼）':`${labNum(r.dayLen,2)} 小时`);
  const state = r.alt>0 ? '白昼，太阳位于地平线以上' : '黑夜，太阳位于地平线以下';
  const noon = r.noonAlt>0 ? `${labNum(r.noonAlt,1)}°` : '太阳终日不升（正午太阳高度 <0°）';
  const rise = r.dayLen>0 && r.dayLen<24 ? plusClock(r.sunrise)+' / '+plusClock(r.sunset) : (r.polar==='day'?'—（极昼）':'—（极夜）');
  return `<div class="ro-eq"><b>${plusDateStr(g.day)} · 纬度 ${labNum(g.lat,1)}° · 地方时 ${plusClock(g.hour)}</b></div>
    <div class="ro-grid"><span>太阳直射点纬度 δ</span><b>${labNum(r.declDeg,1)}°</b><span>昼长</span><b>${dayText}</b><span>日出 / 日落（地方时）</span><b>${rise}</b><span>正午太阳高度</span><b>${noon}</b><span>当前太阳高度</span><b>${labNum(r.alt,1)}°</b><span>当前昼夜状态</span><b>${state}</b></div>
    <p class="ro-note">${g.lat>=0?'北':'南'}半球中纬度：${r.declDeg>g.lat?'太阳直射点在本侧，正午太阳高度较大；':''}直射点所在半球昼长夜短，且纬度越高昼越长。${Math.abs(g.lat)>66.5?'高纬地区会出现极昼/极夜现象。':''}</p>`;
}
function plusDrawSolar(){
  const box=labCanvas('plusSolarCanvas'); if(!box) return;
  const {ctx,w,h}=box; const g=labPlusUI.geo, r=plusSolarCalc(g.lat,g.day,g.hour);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  const left=58,right=26,top=60,bottom=48, pw=w-left-right;
  const horizon=top+(h-top-bottom)*0.72;
  const skyTop=top;
  const altToY=alt=>horizon - Math.max(0,Math.min(90,alt))/90*(horizon-skyTop-18);
  /* 天空背景（昼/夜色调随当前太阳高度） */
  const dayFactor=Math.max(0,Math.min(1,(r.alt+8)/30));
  const sky=ctx.createLinearGradient(0,skyTop,0,horizon);
  sky.addColorStop(0,`rgba(${Math.round(60+120*dayFactor)},${Math.round(112+80*dayFactor)},${Math.round(174+30*dayFactor)},${0.55+0.25*dayFactor})`);
  sky.addColorStop(1,`rgba(${Math.round(196+40*dayFactor)},${Math.round(206+30*dayFactor)},${Math.round(210)},${0.45+0.15*dayFactor})`);
  ctx.fillStyle=sky; ctx.fillRect(left,skyTop,pw,horizon-skyTop);
  /* 地面 */
  ctx.fillStyle='#EFE8D8'; ctx.fillRect(left,horizon,pw,h-horizon-bottom+12);
  ctx.strokeStyle='#8B948D'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(left-10,horizon); ctx.lineTo(w-right+12,horizon); ctx.stroke();
  /* 太阳高度刻度（独立放在左侧留白，不与图内标签重叠） */
  ctx.save();
  ctx.fillStyle='#6A766E'; ctx.font='10.5px "DM Mono",monospace'; ctx.textAlign='right'; ctx.textBaseline='middle';
  [0,30,60,90].forEach(a=>{ const y=altToY(a); ctx.strokeStyle='#B7B0A2'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(left-4,y); ctx.lineTo(left,y); ctx.stroke(); ctx.fillStyle='#6A766E'; ctx.fillText(a+'°', left-8, y); });
  ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillStyle='#5D6B63';
  ctx.fillText('太阳高度', 6, 56);
  ctx.restore();
  ctx.fillStyle='#5D6B63'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText('地平线', left+pw/2, horizon+8);
  ctx.textAlign='left'; ctx.fillText('东', left+4, horizon+8); ctx.textAlign='right'; ctx.fillText('西', w-right-4, horizon+8);
  /* 太阳视运动轨迹（从日出到日落） */
  const hourToX=hr=>left + Math.max(0,Math.min(1,(hr-r.sunrise)/Math.max(r.dayLen,0.001)))*pw;
  if(r.dayLen>0){
    ctx.save(); ctx.beginPath(); ctx.rect(left,skyTop,pw,horizon-skyTop); ctx.clip();
    let first=true;
    for(let hr=0;hr<=24;hr+=0.25){ const rr=plusSolarCalc(g.lat,g.day,hr); const x=hourToX(hr), y=altToY(rr.alt); if(rr.alt<-8) { first=true; continue; } if(first){ ctx.moveTo(x,y); first=false; } else ctx.lineTo(x,y); }
    ctx.strokeStyle='rgba(185,134,53,.75)'; ctx.lineWidth=2; ctx.setLineDash([3,5]); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.setLineDash([3,5]); ctx.strokeStyle='#B98635'; ctx.lineWidth=2; ctx.beginPath();
    let started=false; for(let hr=0;hr<=24;hr+=0.25){ const rr=plusSolarCalc(g.lat,g.day,hr); if(rr.alt<0){ started=false; continue; } const x=hourToX(hr), y=altToY(rr.alt); if(!started){ ctx.moveTo(x,y); started=true; } else ctx.lineTo(x,y); }
    ctx.stroke(); ctx.restore();
  }
  /* 当前太阳位置 */
  if(r.alt>-5){
    let xf;
    if(r.dayLen>=24||r.dayLen<=0){ xf=(g.hour-6)/12; } else { xf=(g.hour-r.sunrise)/r.dayLen; }
    xf=Math.max(0.06,Math.min(0.94,xf));
    const x=left+xf*pw, y=altToY(r.alt);
    ctx.save(); ctx.strokeStyle='rgba(194,85,50,.35)'; ctx.lineWidth=1.4; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(x,horizon); ctx.lineTo(x,y); ctx.stroke(); ctx.restore();
    const grd=ctx.createRadialGradient(x,y,2,x,y,26); grd.addColorStop(0,'rgba(242,176,74,1)'); grd.addColorStop(0.45,'rgba(242,176,74,.55)'); grd.addColorStop(1,'rgba(242,176,74,0)'); ctx.fillStyle=grd; ctx.beginPath(); ctx.arc(x,y,26,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#E89A2E'; ctx.beginPath(); ctx.arc(x,y,9,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.stroke();
    const sTxt=`太阳高度 ${labNum(r.alt,1)}°`;
    ctx.font='600 11.5px "Noto Sans SC",sans-serif';
    const stw=ctx.measureText(sTxt).width, sx=Math.max(left+stw/2+6,Math.min(w-right-stw/2-6,x));
    const sy=Math.max(skyTop+24,Math.min(horizon-8,(y<horizon-70)?y+34:y-14));
    ctx.fillStyle='rgba(252,250,244,.82)'; ctx.beginPath(); ctx.roundRect(sx-stw/2-5,sy-15,stw+10,19,5); ctx.fill();
    ctx.fillStyle='#8B5A17'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(sTxt, sx, sy);
  } else {
    ctx.fillStyle='#4B5B73'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('夜半球：太阳位于地平线以下', left+pw/2, skyTop+(horizon-skyTop)*0.35);
  }
  /* 顶部读数（独立底条，避免与太阳位置标签重叠） */
  ctx.save();
  ctx.fillStyle='rgba(252,250,244,.94)'; ctx.strokeStyle='rgba(217,210,194,.9)'; ctx.lineWidth=1;
  ctx.beginPath(); ctx.roundRect(8,8,w-16,42,9); ctx.fill(); ctx.stroke();
  ctx.fillStyle='#3E4A44'; ctx.font='600 11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText(`${plusDateStr(g.day)} · 纬度 ${labNum(g.lat,1)}° · 太阳直射点 ${labNum(r.declDeg,1)}°`, 20, 13);
  ctx.fillStyle='#6A766E'; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.fillText(`昼长 ${r.polar==='day'?'24':r.polar==='night'?'0':labNum(r.dayLen,1)} 小时 · 正午太阳高度 ${r.noonAlt>0?labNum(r.noonAlt,1)+'°':'太阳不升'}`, 20, 31);
  ctx.restore();
}
function plusDrawClimate(){
  const box=labCanvas('plusClimCanvas'); if(!box) return;
  const {ctx,w,h}=box; const item=PLUS_CLIMATES[labPlusUI.geo.quizIdx%PLUS_CLIMATES.length];
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h);
  /* 左右各留出刻度空间，顶部留出双轴标题，避免轴名/刻度/月份相互压盖 */
  const left=50,right=58,top=48,bottom=36, pw=w-left-right, ph=h-top-bottom;
  const tMin=-15,tMax=35, pMax=350;
  const X=i=>left+(i+0.5)/12*pw, Yt=t=>top+(tMax-t)/(tMax-tMin)*ph, Yp=p=>top+ph-p/pMax*ph;
  ctx.font='10.5px "DM Mono",monospace';
  for(let t=-10;t<=30;t+=10){ const y=Yt(t); ctx.strokeStyle='#EEE8DA'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(w-right,y); ctx.stroke(); ctx.fillStyle='#0071E3'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(t+'℃', left-7, y); ctx.fillStyle='#7C8880'; }
  for(let p=0;p<=300;p+=100){ const y=Yp(p); ctx.fillStyle='#3F6D90'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(String(p), w-right+7, y); }
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.4; ctx.beginPath();
  ctx.moveTo(left,top); ctx.lineTo(left,top+ph); ctx.lineTo(w-right,top+ph); ctx.lineTo(w-right,top); ctx.stroke();
  /* 双轴标题放在图框上方同一行，左右分置 */
  ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textBaseline='bottom';
  ctx.fillStyle='#0071E3'; ctx.textAlign='left'; ctx.fillText('气温 / ℃（左轴）', left-2, top-7);
  ctx.fillStyle='#3F6D90'; ctx.textAlign='right'; ctx.fillText('降水量 / mm（右轴）', w-right+2, top-7);
  /* 降水柱 */
  const bw=Math.min(22,pw/12*0.54);
  item.prec.forEach((p,i)=>{ const x=X(i), y=Yp(p), bh=top+ph-y; const g=ctx.createLinearGradient(0,y,0,top+ph); g.addColorStop(0,'#4E86AE'); g.addColorStop(1,'rgba(78,134,174,.35)'); ctx.fillStyle=g; ctx.beginPath(); ctx.roundRect(x-bw/2,y,Math.max(1,bw),bh,3); ctx.fill(); });
  /* 气温折线 */
  ctx.save(); ctx.strokeStyle='#0071E3'; ctx.lineWidth=2.6; ctx.lineJoin='round'; ctx.beginPath(); item.temp.forEach((t,i)=>{ const x=X(i), y=Yt(t); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
  item.temp.forEach((t,i)=>{ ctx.fillStyle='#0071E3'; ctx.beginPath(); ctx.arc(X(i),Yt(t),3.2,0,Math.PI*2); ctx.fill(); }); ctx.restore();
  /* 月份 */
  ctx.fillStyle='#6A766E'; ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top';
  const step=pw>=300?1:2;
  for(let i=0;i<12;i+=step) ctx.fillText((i+1)+'月', X(i), top+ph+7);
}

function plusDrawAll(){
  if(currentView!=='lab') return;
  if(labUI.tab==='math'){ plusDrawUnit(); plusDrawMathSim(); }
  else if(labUI.tab==='physics'){ plusDrawCharge(); plusDrawCircuit(); }
  else if(labUI.tab==='chemistry'){ plusDrawTit(); plusDrawEq(); }
  else if(labUI.tab==='biology'){ plusDrawPhoto(); plusDrawEnzyme(); plusDrawPop(); }
  else if(labUI.tab==='chinese'){ plusDrawCnPoem(); }
  else if(labUI.tab==='geography'){ plusDrawSolar(); plusDrawClimate(); }
}
function labPlusUpdate(){
  if(currentView!=='lab') return;
  if(labUI.tab==='math'){ const u=document.getElementById('plusMathUnitReadout'); if(u) u.innerHTML=plusUnitReadout(); const s=document.getElementById('plusMathSimReadout'); if(s) s.innerHTML=plusSimReadout(); }
  if(labUI.tab==='physics'){
    const c=document.getElementById('plusChargeReadout'); if(c) c.innerHTML=plusChargeReadout();
    const k=document.getElementById('plusCollReadout'); if(k) k.innerHTML=plusCollReadout();
    const cc=document.getElementById('plusCircuitReadout'); if(cc) cc.innerHTML=plusCircuitReadout();
    const btn=document.getElementById('plusPhyPlayBtn'); if(btn) btn.textContent=labPlusUI.phy.run?'暂停动画':'继续动画';
  }
  if(labUI.tab==='chemistry'){ const t=document.getElementById('plusTitReadout'); if(t) t.innerHTML=plusTitReadout(); const q=document.getElementById('plusEqReadout'); if(q) q.innerHTML=plusEqReadout(); }
  if(labUI.tab==='biology'){
    const p=document.getElementById('plusPhotoReadout'); if(p) p.innerHTML=plusPhotoReadout();
    const e=document.getElementById('plusEnzymeReadout'); if(e) e.innerHTML=plusEnzymeReadout();
    const pop=document.getElementById('plusPopReadout'); if(pop) pop.innerHTML=plusPopReadout();
  }
  if(labUI.tab==='geography'){ const g=document.getElementById('plusGeoReadout'); if(g) g.innerHTML=plusGeoReadout(); const z=document.getElementById('plusZoneReadout'); if(z) z.innerHTML=plusZoneReadout(); }
  plusDrawAll();
}
function labPlusHTML(tab){
  if(tab==='chinese') return labPlusChineseHTML();
  if(tab==='english') return labPlusEnglishHTML();
  if(tab==='geography') return labPlusGeoHTML();
  return '';
}
function labPlusAfterRender(){
  if(currentView!=='lab') return;
  requestAnimationFrame(()=>{
    labPlusUpdate();
    if(labUI.tab==='physics' && labPlusUI.phy.run) plusStartLoop();
  });
}
function plusSetDisplay(path,val){
  const el=document.querySelector(`[data-plus-val="${path}"]`);
  if(!el) return;
  const input=document.querySelector(`[data-plus-path="${path}"]`);
  const step=Number(input&&input.step)||0.1;
  const unit=el.dataset.suffix||'';
  el.textContent=plusValText(path,val,step,unit);
}
function labPlusInput(t){
  if(!t || !t.dataset) return false;
  if(t.dataset.plusPath){
    const path=t.dataset.plusPath, val=Number(t.value); if(!isFinite(val)) return true;
    plusSet(path,val);
    const vv=document.querySelector(`[data-plus-val="${path}"]`);
    if(vv){ const unit=vv.dataset.suffix||''; vv.textContent=plusValText(path,val,Number(t.step)||0.1,unit); }
    labPlusUpdate();
    return true;
  }
  return false;
}
function labPlusChange(t){
  if(t && t.id==='plusEnzymeSelect'){
    labPlusUI.bio.enzyme=t.value; labPlusUpdate(); return true;
  }
  return false;
}
function plusUpdateCnJudgeDom(){
  const c=labPlusUI.cn, item=cnJudgeItem();
  const sEl=document.getElementById('cnJudgeSentence'); if(sEl) sEl.innerHTML=cnJudgeCharsHTML();
  const fEl=document.getElementById('cnJudgeFeedback'); if(fEl) fEl.innerHTML=cnJudgeFeedback(item);
}
function labPlusClick(el, action){
  if(!action) return false;
  /* ---------- 数学模拟 ---------- */
  if(action==='lab-plus-sim-mode'){
    labPlusUI.math.simMode=el.dataset.mode==='dice'?'dice':'coin';
    document.querySelectorAll('[data-action="lab-plus-sim-mode"]').forEach(b=>b.classList.toggle('on', b.dataset.mode===labPlusUI.math.simMode));
    labPlusUpdate(); return true;
  }
  if(action==='lab-plus-sim-run'){
    const n=Math.max(1,Math.min(5000,Number(el.dataset.n)||100));
    const m=labPlusUI.math;
    if(m.simMode==='coin'){ for(let i=0;i<n;i++){ if(Math.random()<0.5) m.coin.heads++; else m.coin.tails++; } }
    else { for(let i=0;i<n;i++){ m.dice[Math.floor(Math.random()*6)]++; } }
    labPlusUpdate(); toast('已模拟 '+n+' 次，观察频率变化', 'check'); return true;
  }
  if(action==='lab-plus-sim-reset'){
    labPlusUI.math.coin={heads:0,tails:0}; labPlusUI.math.dice=[0,0,0,0,0,0];
    labPlusUpdate(); return true;
  }
  /* ---------- 物理动画控制 ---------- */
  if(action==='lab-plus-phy-play'){
    labPlusUI.phy.run=!labPlusUI.phy.run;
    const btn=document.getElementById('plusPhyPlayBtn'); if(btn) btn.textContent=labPlusUI.phy.run?'暂停动画':'继续动画';
    if(labPlusUI.phy.run) plusStartLoop(); labPlusUpdate(); return true;
  }
  if(action==='lab-plus-phy-reset'){ labPlusUI.phy.t=0; plusDrawCharge(); return true; }
  /* ---------- 生物：酶种类切换（局部更新，不重载上方 PhET 小窗） ---------- */
  if(action==='lab-plus-enzyme'){
    const val=el.dataset.val || 'amylase'; if(!ENZYMES[val]) return true;
    labPlusUI.bio.enzyme=val;
    document.querySelectorAll('[data-action="lab-plus-enzyme"]').forEach(b=>b.classList.toggle('on', b.dataset.val===val));
    labPlusUpdate(); return true;
  }
  /* ---------- 语文：文言断句 ---------- */
  if(action==='lab-cn-jidx'){
    labPlusUI.cn.judgeIdx=Number(el.dataset.idx)||0; labPlusUI.cn.marks={}; labPlusUI.cn.checked=false; labPlusUI.cn.msg=''; labPlusUI.cn.ok=null;
    refreshLabBody(); return true;
  }
  if(action==='lab-cn-gap'){
    const pos=Number(el.dataset.pos); if(!pos) return true;
    const m=labPlusUI.cn.marks;
    if(m[pos]) delete m[pos]; else m[pos]=true;
    labPlusUI.cn.checked=false; labPlusUI.cn.msg=''; labPlusUI.cn.ok=null;
    plusUpdateCnJudgeDom(); return true;
  }
  if(action==='lab-cn-check'){
    const c=labPlusUI.cn, item=cnJudgeItem(), ans=cnJudgeAnswers(item), sel=Object.keys(c.marks).map(Number).filter(k=>c.marks[k]).sort((a,b)=>a-b);
    if(!sel.length){ c.msg='还没有添加任何断句：先点击字与字之间的圆点“·”标出停顿，再检查。'; c.checked=false; c.ok=null; plusUpdateCnJudgeDom(); return true; }
    const ok=sel.length===ans.length && sel.every((v,i)=>v===ans[i]);
    c.checked=true; c.ok=ok; c.msg=(ok?'回答正确！':'还有偏差：正确断句为 ' + ans.length + ' 处，你标了 ' + sel.length + ' 处。')+' 参考答案：<b>'+plusEscape(item.parts.join(' ／ '))+'</b><br>'+plusEscape(item.tip);
    plusUpdateCnJudgeDom(); return true;
  }
  if(action==='lab-cn-show'){
    const c=labPlusUI.cn, item=cnJudgeItem(), ans=cnJudgeAnswers(item);
    c.marks={}; ans.forEach(p=>{ c.marks[p]=true; }); c.checked=true; c.ok=null;
    c.msg='参考答案：<b>'+plusEscape(item.parts.join(' ／ '))+'</b><br>'+plusEscape(item.tip);
    plusUpdateCnJudgeDom(); return true;
  }
  if(action==='lab-cn-reset'){
    labPlusUI.cn.marks={}; labPlusUI.cn.checked=false; labPlusUI.cn.msg=''; labPlusUI.cn.ok=null; plusUpdateCnJudgeDom(); return true;
  }
  if(action==='lab-cn-poem'){
    labPlusUI.cn.poemIdx=Number(el.dataset.idx)||0; refreshLabBody(); return true;
  }
  /* ---------- 英语：构词法 ---------- */
  if(action==='lab-en-root'){
    const val=el.dataset.val || 'vis'; const r=EN_ROOTS.find(x=>x.key===val); if(!r) return true;
    const e=labPlusUI.en; e.root=r.key; const f=r.entries[0]; e.prefix=f.prefix||''; e.suffix=f.suffix||'';
    refreshLabBody(); return true;
  }
  if(action==='lab-en-prefix'){
    labPlusUI.en.prefix=el.dataset.val||'';
    refreshLabBody(); return true;
  }
  if(action==='lab-en-suffix'){
    labPlusUI.en.suffix=el.dataset.val||'';
    refreshLabBody(); return true;
  }
  /* ---------- 英语：长难句 ---------- */
  if(action==='lab-en-sent'){
    const e=labPlusUI.en; e.sentIdx=Number(el.dataset.idx)||0; e.chunkIdx=-1; e.sentReveal=false; refreshLabBody(); return true;
  }
  if(action==='lab-en-chunk'){
    const idx=Number(el.dataset.idx); const e=labPlusUI.en; e.chunkIdx=(e.chunkIdx===idx)?-1:idx; refreshLabBody(); return true;
  }
  if(action==='lab-en-reveal'){ labPlusUI.en.sentReveal=!labPlusUI.en.sentReveal; refreshLabBody(); return true; }
  if(action==='lab-en-chunk-clear'){ labPlusUI.en.chunkIdx=-1; refreshLabBody(); return true; }
  /* ---------- 英语：时态时间轴 ---------- */
  if(action==='lab-en-tense'){
    const list=(window.__labLang&&window.__labLang.EN_TENSES)||[]; if(!list.length) return true;
    labPlusUI.en.tenseIdx=(Number(el.dataset.idx)||0)%list.length; refreshLabBody(); return true;
  }
  if(action==='lab-en-tense-next'){
    const list=(window.__labLang&&window.__labLang.EN_TENSES)||[]; if(!list.length) return true;
    labPlusUI.en.tenseIdx=((labPlusUI.en.tenseIdx||0)+1)%list.length; refreshLabBody(); return true;
  }
  /* ---------- 英语：语法填空 ---------- */
  if(action==='lab-en-gram-idx'){
    labPlusUI.en.gramIdx=Number(el.dataset.idx)||0; labPlusUI.en.gramPick=-1; refreshLabBody(); return true;
  }
  if(action==='lab-en-gram-opt'){
    if(labPlusUI.en.gramPick>=0) return true;
    labPlusUI.en.gramPick=Number(el.dataset.idx)||0; refreshLabBody(); return true;
  }
  if(action==='lab-en-gram-next'){
    labPlusUI.en.gramIdx=(labPlusUI.en.gramIdx+1)%EN_GRAMMAR.length; labPlusUI.en.gramPick=-1; refreshLabBody(); return true;
  }
  /* ---------- 地理：地方时换算快捷按钮 ---------- */
  if(action==='lab-geo-zone-lon'){
    const lon=Number(el.dataset.lon)||0; labPlusUI.geo.zoneLon=lon;
    const inp=document.querySelector('[data-plus-path="geo.zoneLon"]'); if(inp) inp.value=lon;
    plusSetDisplay('geo.zoneLon',lon); labPlusUpdate(); return true;
  }
  /* ---------- 地理气候判读 ---------- */
  if(action==='lab-geo-clim-opt'){
    labPlusUI.geo.picked=Number(el.dataset.idx)||0; labPlusUI.geo.answered=true;
    refreshLabBody(); return true;
  }
  if(action==='lab-geo-clim-next'){
    labPlusUI.geo.quizIdx=(labPlusUI.geo.quizIdx+1)%PLUS_CLIMATES.length; labPlusUI.geo.picked=-1; labPlusUI.geo.answered=false;
    refreshLabBody(); return true;
  }
  return false;
}
window.__labPlus = {plusSolarCalc, plusTitPH, plusPhotoCalc, plusCircuitCalc, plusEqCalc, plusEnzymeCalc, plusPopCalc, CN_JUDGE, CN_POEMS, EN_ROOTS, EN_SENTENCES, PLUS_CLIMATES};


/* ---- app-lab-lang.js ---- */
/* ================= 语文 / 英语互动实验室扩充内容 ================= */
(function(){
  /* ---------- 语文：文言断句（新增 13 则 → 共 19 则，覆盖高中课内主干篇目） ---------- */
  CN_JUDGE.push(
    {source:'苏洵《六国论》', parts:['六国破灭','非兵不利','战不善','弊在赂秦'],
     trans:'六国灭亡，不是因为武器不锋利、仗打得不好，弊端在于用土地贿赂秦国。',
     tip:'“非”领起两个并列分句，“非兵不利”“战不善”之间可断；末句“弊在赂秦”用判断语气收束全句，因果清晰。'},
    {source:'贾谊《过秦论》', parts:['斩木为兵','揭竿为旗','天下云集响应','赢粮而景从'],
     trans:'砍下树木作武器，举起竹竿当旗帜，天下百姓像云一样聚集、像回声一样响应，背着粮食像影子一样跟随。',
     tip:'“斩木为兵”“揭竿为旗”是对偶，“天下云集响应”与“赢粮而景从”并列；断句时抓住对称结构和主谓关系。'},
    {source:'李密《陈情表》', parts:['臣无祖母','无以至今日','祖母无臣','无以终余年'],
     trans:'我没有祖母，就没有办法活到今天；祖母没有我，就没有办法度过余生。',
     tip:'“臣无祖母”与“祖母无臣”结构对称，“无以至今日”与“无以终余年”对举；“无以”是固定结构，意为“没有用来……的办法”。'},
    {source:'王羲之《兰亭集序》', parts:['仰观宇宙之大','俯察品类之盛','所以游目骋怀','足以极视听之娱','信可乐也'],
     trans:'抬头观看宇宙的广阔，低头细察万物的繁盛，用来纵目观赏、舒展胸怀，足以尽情享受视听的乐趣，实在是快乐啊。',
     tip:'“仰观……”“俯察……”对偶；“所以”在这里表“用来……”；“信”是副词“实在、确实”；“也”收束判断。'},
    {source:'陶渊明《归去来兮辞》', parts:['悟已往之不谏','知来者之可追','实迷途其未远','觉今是而昨非'],
     trans:'我明白过去的错误已经不可挽回，知道未来的事情还可以补救。走入迷途其实还不算远，已经觉悟到如今做得对而过去做错了。',
     tip:'“悟……/知……”“实……/觉……”两两对举；“之”用于主谓之间取消句子独立性；“谏”意为“挽回、纠正”。'},
    {source:'王勃《滕王阁序》', parts:['落霞与孤鹜齐飞','秋水共长天一色','渔舟唱晚','响穷彭蠡之滨','雁阵惊寒','声断衡阳之浦'],
     trans:'落霞与孤雁一起飞翔，秋水和长天连成一片。傍晚渔船传来歌声，响彻彭蠡湖畔；寒夜里大雁阵阵惊鸣，声音到衡阳水滨才消失。',
     tip:'“落霞……/秋水……”对偶，“渔舟唱晚”与“雁阵惊寒”结构对举，后句“响穷……”“声断……”分别承接前句；“之滨”“之浦”前不断。'},
    {source:'庄子《逍遥游》', parts:['北冥有鱼','其名为鲲','鲲之大','不知其几千里也'],
     trans:'北海有一条鱼，它的名字叫鲲。鲲的身体巨大，不知道有几千里。',
     tip:'“其名为鲲”是对鲲的说明，前后可断；“鲲之大”中“之”取消句子独立性，语意未完，不能在其后断开。'},
    {source:'白居易《琵琶行》', parts:['大弦嘈嘈如急雨','小弦切切如私语','嘈嘈切切错杂弹','大珠小珠落玉盘'],
     trans:'大弦声音沉浊如同急雨，小弦声音轻细如同私语；粗重和轻柔的声音交错弹奏，就像大珠小珠落进玉盘。',
     tip:'“大弦……/小弦……”对偶，“嘈嘈切切错杂弹”总写，末句以比喻收束；七言诗句可按“二二三”节奏在句意完整处断开。'},
    {source:'司马迁《屈原列传》', parts:['屈平疾王听之不聪也','谗谄之蔽明也','邪曲之害公也','方正之不容也','故忧愁幽思而作离骚'],
     trans:'屈原痛心楚王听察不敏，谗谄小人蒙蔽君主、遮蔽光明，邪恶小人损害公正，端方正直的人不被容纳，所以忧愁深思而写下《离骚》。',
     tip:'前四句以“也”收尾构成排比，“……之……也”结构紧密；“故”领起结果，前面四个原因句各自独立。'},
    {source:'魏征《谏太宗十思疏》', parts:['求木之长者','必固其根本','欲流之远者','必浚其泉源','思国之安者','必积其德义'],
     trans:'想要树木长得高大，一定要使它的根稳固；想要水流得远，一定要疏通它的源泉；想要国家安定，一定要积累它的道德仁义。',
     tip:'三组“求/欲/思……者，必……”排比对照，断句时抓“者”后的停顿和“必”领起的分句，不能把“之”字结构拆散。'},
    {source:'归有光《项脊轩志》', parts:['庭有枇杷树','吾妻死之年所手植也','今已亭亭如盖矣'],
     trans:'庭院中有一棵枇杷树，是我妻子去世那年她亲手栽种的，现在已经高高挺立、枝叶繁茂像车盖一样了。',
     tip:'“吾妻死之年所手植也”是判断句，“……也”收尾，句子较长但语意完整；“今”领起时间转折，前后应断开。'},
    {source:'姚鼐《登泰山记》', parts:['苍山负雪','明烛天南','望晚日照城郭','汶水徂徕如画','而半山居雾若带然'],
     trans:'青黑色的山上覆盖着白雪，雪光照亮南面的天空。远望傍晚的阳光映照城郭，汶水和徂徕山宛如图画，半山腰停留的云雾像一条带子。',
     tip:'“苍山负雪”“明烛天南”两个四字句先写近景，“望……”领起远景，“而”领起最后一句；写景句多按观察顺序断句。'},
    {source:'李斯《谏逐客书》', parts:['是以泰山不让土壤','故能成其大','河海不择细流','故能就其深','王者不却众庶','故能明其德'],
     trans:'因此泰山不拒绝泥土，所以能成就它的高大；河海不挑剔细小的水流，所以能成就它的深广；君王不拒绝百姓，所以能显明他的德行。',
     tip:'三组“是以/……，故能……”排比论证，每组内部“条件—结果”完整；“让”“择”“却”均为“拒绝、舍弃”之意。'}
  );

  /* ---------- 语文：诗歌情感曲线（新增 8 首 → 共 12 首） ---------- */
  CN_POEMS.push(
    {title:'蜀相',author:'杜甫',form:'七言律诗',note:'前两联写武侯祠的肃穆春景，后两联追怀诸葛亮功业并痛惜其志未竟，情感由敬仰转入沉痛。',
     lines:[
       {text:'丞相祠堂何处寻，锦官城外柏森森。',score:4.6,image:'丞相祠堂、柏森森',skill:'设问开篇、渲染肃穆氛围'},
       {text:'映阶碧草自春色，隔叶黄鹂空好音。',score:3.0,image:'碧草、黄鹂',skill:'以乐景衬哀情、炼字“自”“空”'},
       {text:'三顾频烦天下计，两朝开济老臣心。',score:7.6,image:'三顾、两朝',skill:'概括功业、对仗工整、崇敬'},
       {text:'出师未捷身先死，长使英雄泪满襟。',score:1.8,image:'出师、泪',skill:'直抒痛惜、借古伤今'}
     ]},
    {title:'水调歌头·明月几时有',author:'苏轼',form:'宋词（节选）',note:'中秋望月，由仕途失意的孤独与矛盾，转入对人生离合的哲理思考，最后以美好祝愿收束，旷达超脱。',
     lines:[
       {text:'明月几时有？把酒问青天。',score:6.2,image:'明月、酒、青天',skill:'设问、浪漫想象'},
       {text:'我欲乘风归去，又恐琼楼玉宇，高处不胜寒。',score:4.0,image:'琼楼玉宇、高处',skill:'想象、矛盾心理'},
       {text:'人有悲欢离合，月有阴晴圆缺，此事古难全。',score:7.2,image:'月、人',skill:'对举说理、由情入理'},
       {text:'但愿人长久，千里共婵娟。',score:9.2,image:'婵娟、千里',skill:'直抒祝愿、旷达豁达'}
     ]},
    {title:'永遇乐·京口北固亭怀古',author:'辛弃疾',form:'宋词（节选）',note:'登亭怀古，连用孙权、刘裕、廉颇等典故，既有对英雄功业的向往，也有对南宋朝廷偏安和自己壮志难酬的悲愤。',
     lines:[
       {text:'千古江山，英雄无觅，孙仲谋处。',score:7.0,image:'千古江山、英雄',skill:'借古抒怀、时空开阔'},
       {text:'想当年，金戈铁马，气吞万里如虎。',score:9.3,image:'金戈铁马、虎',skill:'夸张、比喻、豪迈雄壮'},
       {text:'四十三年，望中犹记，烽火扬州路。',score:4.8,image:'四十三年、烽火',skill:'今昔对照、家国之痛'},
       {text:'凭谁问：廉颇老矣，尚能饭否？',score:2.8,image:'廉颇、饭',skill:'用典、反问、悲愤自嘲'}
     ]},
    {title:'声声慢·寻寻觅觅',author:'李清照',form:'宋词（节选）',note:'开篇十四个叠字写尽孤寂凄凉，借秋雁、黄花、梧桐、细雨等意象层层叠加，末句“怎一个愁字了得”总收全篇。',
     lines:[
       {text:'寻寻觅觅，冷冷清清，凄凄惨惨戚戚。',score:1.6,image:'寻觅、冷清',skill:'叠词、由动作到环境再到心境'},
       {text:'雁过也，正伤心，却是旧时相识。',score:2.2,image:'雁',skill:'借雁传书典故、触景伤情'},
       {text:'满地黄花堆积，憔悴损，如今有谁堪摘？',score:1.9,image:'黄花、憔悴',skill:'借物自怜、反问'},
       {text:'梧桐更兼细雨，到黄昏、点点滴滴。',score:1.2,image:'梧桐、细雨、黄昏',skill:'意象叠加、听觉描写'},
       {text:'这次第，怎一个愁字了得！',score:2.9,image:'愁',skill:'直抒胸臆、反问收束'}
     ]},
    {title:'短歌行',author:'曹操',form:'古体诗（节选）',note:'由感叹人生短促起笔，反复抒发求贤若渴之情，末以周公吐哺自励，展现统一天下的雄心与胸襟，情感由低沉转为高昂。',
     lines:[
       {text:'对酒当歌，人生几何！譬如朝露，去日苦多。',score:3.6,image:'酒、朝露',skill:'比喻、叹人生短暂'},
       {text:'青青子衿，悠悠我心。但为君故，沉吟至今。',score:6.2,image:'子衿',skill:'化用《诗经》、思贤'},
       {text:'月明星稀，乌鹊南飞。绕树三匝，何枝可依？',score:4.8,image:'明月、乌鹊、树',skill:'比兴、设问'},
       {text:'山不厌高，海不厌深。周公吐哺，天下归心。',score:9.3,image:'山、海、周公',skill:'用典、比喻、抱负昂扬'}
     ]},
    {title:'归园田居（其一）',author:'陶渊明',form:'五言古诗（节选）',note:'写弃官归田的志向与田园生活的宁静自由，语言平淡自然，情感由对官场的厌倦转向归隐后的欣喜满足。',
     lines:[
       {text:'少无适俗韵，性本爱丘山。',score:6.6,image:'丘山',skill:'直抒本性、对比伏笔'},
       {text:'羁鸟恋旧林，池鱼思故渊。',score:4.2,image:'羁鸟、池鱼',skill:'比喻、思归'},
       {text:'开荒南野际，守拙归园田。',score:7.4,image:'南野、园田',skill:'叙事、点明题旨'},
       {text:'久在樊笼里，复得返自然。',score:9.1,image:'樊笼、自然',skill:'比喻、对比、如释重负'}
     ]},
    {title:'行路难（其一）',author:'李白',form:'古体诗（节选）',note:'面对盛宴却停杯投箸，以冰塞黄河、雪满太行象征仕途艰难，最后用宗悫“长风破浪”典故重振信心，情感大起大落。',
     lines:[
       {text:'金樽清酒斗十千，玉盘珍羞直万钱。',score:5.6,image:'金樽、玉盘',skill:'夸张、乐景铺垫'},
       {text:'停杯投箸不能食，拔剑四顾心茫然。',score:2.0,image:'杯、箸、剑',skill:'动作细节、转折苦闷'},
       {text:'欲渡黄河冰塞川，将登太行雪满山。',score:1.8,image:'黄河冰、太行雪',skill:'象征、对偶'},
       {text:'长风破浪会有时，直挂云帆济沧海。',score:9.5,image:'长风、云帆、沧海',skill:'用典、乐观豪迈'}
     ]},
    {title:'茅屋为秋风所破歌',author:'杜甫',form:'古体诗（节选）',note:'由秋风破屋、长夜沾湿的切身之苦，推及天下寒士，发出“大庇天下寒士”的呼告，情感由个人困顿升华为忧国忧民的博大胸怀。',
     lines:[
       {text:'八月秋高风怒号，卷我屋上三重茅。',score:3.4,image:'秋风、茅草',skill:'拟人、起势迅猛'},
       {text:'布衾多年冷似铁，娇儿恶卧踏里裂。',score:1.8,image:'布衾、娇儿',skill:'比喻、细节写困顿'},
       {text:'安得广厦千万间，大庇天下寒士俱欢颜！',score:9.4,image:'广厦、寒士',skill:'呼告、想象、推己及人'},
       {text:'何时眼前突兀见此屋，吾庐独破受冻死亦足！',score:9.1,image:'吾庐独破',skill:'对比、舍己为人、主题升华'}
     ]}
  );

  /* ---------- 英语：构词法新增 9 组词根（约 35 个高考高频词） ---------- */
  EN_ROOTS.push(
    {key:'duc', label:'duc / duct（引导）', entries:[
      {prefix:'intro-', suffix:'-e', word:'introduce', formula:'intro- + duc + -e', pos:'v.', meaning:'介绍；引入', sentence:'Let me introduce my new deskmate to you.', cn:'让我把我的新同桌介绍给你。', note:'intro- 表示“向内、进入”，把……引进 → 介绍、引入。'},
      {prefix:'pro-', suffix:'-e', word:'produce', formula:'pro- + duc + -e', pos:'v.', meaning:'生产；产生', sentence:'The factory produces more than 1,000 bicycles a month.', cn:'这家工厂每月生产一千多辆自行车。', note:'pro- 表示“向前”，向前引出 → 生产、产生；名词 product。'},
      {prefix:'re-', suffix:'-e', word:'reduce', formula:'re- + duc + -e', pos:'v.', meaning:'减少；降低', sentence:'Walking to school can help reduce air pollution.', cn:'步行上学有助于减少空气污染。', note:'re- 表示“向后、回”，往回引 → 减少、降低；名词 reduction。'},
      {prefix:'con-', suffix:'', word:'conduct', formula:'con- + duct', pos:'v. / n.', meaning:'实施；引导；行为', sentence:'Our school will conduct a survey on students’ reading habits.', cn:'我们学校将开展一项关于学生阅读习惯的调查。', note:'con- 表示“共同、一起”，共同引导 → 实施、指挥；名词 conductor 指挥/导体。'}
    ]},
    {key:'ject', label:'ject（投、掷）', entries:[
      {prefix:'re-', suffix:'', word:'reject', formula:'re- + ject', pos:'v.', meaning:'拒绝；不接受', sentence:'The editor rejected the article because it lacked evidence.', cn:'编辑拒绝采用这篇文章，因为它缺少证据。', note:'re- 表示“向后”，投回去 → 拒绝、驳回。'},
      {prefix:'pro-', suffix:'', word:'project', formula:'pro- + ject', pos:'v. / n.', meaning:'把……投影；投射；项目', sentence:'The teacher projected the map onto the screen.', cn:'老师把地图投影到屏幕上。', note:'pro- 表示“向前”，向前投 → 投射、规划；名词 projection 投影、预测。'},
      {prefix:'in-', suffix:'', word:'inject', formula:'in- + ject', pos:'v.', meaning:'注射；注入', sentence:'The nurse injected the medicine into his arm.', cn:'护士把药注射到他的手臂里。', note:'in- 表示“向内”，向里面投 → 注入、注射；名词 injection。'},
      {prefix:'sub-', suffix:'', word:'subject', formula:'sub- + ject', pos:'n. / adj.', meaning:'学科；主题；受……支配的', sentence:'Physics is one of my favourite subjects.', cn:'物理是我最喜欢的学科之一。', note:'sub- 表示“在下面”，放在下面 → 使承受、支配；subject to 意为“易受……影响的”。'}
    ]},
    {key:'tract', label:'tract（拉、引）', entries:[
      {prefix:'at-', suffix:'', word:'attract', formula:'at- + tract', pos:'v.', meaning:'吸引', sentence:'The science exhibition attracted hundreds of visitors.', cn:'这场科技展览吸引了数百名参观者。', note:'at- 表示“向、去”（ad- 的变体），把注意力拉向自己 → 吸引；名词 attraction。'},
      {prefix:'con-', suffix:'', word:'contract', formula:'con- + tract', pos:'v. / n.', meaning:'收缩；合同', sentence:'When the temperature drops, the metal contracts.', cn:'温度下降时，金属会收缩。', note:'con- 表示“共同、一起”，往一起拉 → 收缩、订约；名词 contract 合同。'},
      {prefix:'dis-', suffix:'', word:'distract', formula:'dis- + tract', pos:'v.', meaning:'使分心；转移注意力', sentence:'Don’t let your phone distract you while you are studying.', cn:'学习时别让手机分散你的注意力。', note:'dis- 表示“离开”，把注意力拉开 → 分心；形容词 distracting 令人分心的。'},
      {prefix:'ex-', suffix:'', word:'extract', formula:'ex- + tract', pos:'v.', meaning:'提取；抽出；摘录', sentence:'Scientists can extract useful chemicals from plant waste.', cn:'科学家能从植物废料中提取有用化学物质。', note:'ex- 表示“向外、出来”，向外拉 → 提取、拔出；名词 extract 摘录、提取物。'}
    ]},
    {key:'press', label:'press（压）', entries:[
      {prefix:'ex-', suffix:'', word:'express', formula:'ex- + press', pos:'v.', meaning:'表达；表示', sentence:'Clear and polite words can express your ideas better.', cn:'清晰有礼貌的语言能更好地表达你的想法。', note:'ex- 表示“向外”，把心中的想法压出来 → 表达；名词 expression 表达、表情。'},
      {prefix:'im-', suffix:'', word:'impress', formula:'im- + press', pos:'v.', meaning:'给……留下深刻印象', sentence:'Her speech impressed all the students present.', cn:'她的演讲给在场的所有学生留下了深刻印象。', note:'im- 表示“进入、向内”，压入心里 → 留下印象；形容词 impressive 令人印象深刻的。'},
      {prefix:'de-', suffix:'', word:'depress', formula:'de- + press', pos:'v.', meaning:'使沮丧；压下', sentence:'The long period of rainy weather depressed everyone.', cn:'漫长的雨季让每个人都郁郁寡欢。', note:'de- 表示“向下”，把情绪压下去 → 使沮丧；形容词 depressed 沮丧的。'},
      {prefix:'', suffix:'-ure', word:'pressure', formula:'press + -ure', pos:'n.', meaning:'压力；压强', sentence:'Students should learn to deal with pressure in a healthy way.', cn:'学生应该学会用健康的方式应对压力。', note:'-ure 是名词后缀；under pressure 表示“在压力下”。'}
    ]},
    {key:'solv', label:'solv / solut（松开、解开）', entries:[
      {prefix:'', suffix:'-e', word:'solve', formula:'solv + -e', pos:'v.', meaning:'解决；解答', sentence:'We worked together to solve the difficult problem.', cn:'我们一起努力解决了这道难题。', note:'把缠绕的问题“松开” → 解开、解决；名词 solution。'},
      {prefix:'', suffix:'-ion', word:'solution', formula:'solut + -ion', pos:'n.', meaning:'解决办法；溶液', sentence:'The team finally found a practical solution to the water shortage.', cn:'团队终于找到了解决缺水问题的可行办法。', note:'solve 的名词形式是 solution；注意既可以表示“解决办法”，也可以表示化学中的“溶液”。'},
      {prefix:'re-', suffix:'-e', word:'resolve', formula:'re- + solv + -e', pos:'v.', meaning:'解决；决心', sentence:'She resolved to practise speaking English every morning.', cn:'她下定决心每天早上练习说英语。', note:'re- 表示“重新、加强”，解开难题、下定决心；名词 resolution 决心、决议。'},
      {prefix:'ab-', suffix:'-e', word:'absolute', formula:'ab- + solut + -e', pos:'adj.', meaning:'绝对的；完全的', sentence:'There is no absolute answer to this open question.', cn:'这道开放题没有绝对唯一的答案。', note:'ab- 表示“离开”，松开束缚 → 不受限制的、绝对的；副词 absolutely 绝对地、完全地。'}
    ]},
    {key:'tain', label:'tain / ten（握住、保持）', entries:[
      {prefix:'con-', suffix:'', word:'contain', formula:'con- + tain', pos:'v.', meaning:'包含；容纳', sentence:'The box contains old letters and photos.', cn:'盒子里装着旧信件和照片。', note:'con- 表示“共同、完全”，一起握住 → 包含、容纳；名词 container 容器。'},
      {prefix:'ob-', suffix:'', word:'obtain', formula:'ob- + tain', pos:'v.', meaning:'获得；得到', sentence:'You can obtain more information from the school website.', cn:'你可以从学校网站获得更多信息。', note:'ob- 表示“朝向、加强”，努力握住 → 获得。'},
      {prefix:'re-', suffix:'', word:'retain', formula:'re- + tain', pos:'v.', meaning:'保留；保持', sentence:'Good notes help you retain what you have learned.', cn:'好的笔记能帮助你记住所学内容。', note:'re- 表示“向后、再”，握住不放 → 保留、记住。'},
      {prefix:'sus-', suffix:'', word:'sustain', formula:'sus- + tain', pos:'v.', meaning:'维持；支撑；持续', sentence:'Solar energy can help sustain the development of the town.', cn:'太阳能有助于维持这个小镇的发展。', note:'sus- 表示“在下面”，从下面托住 → 支撑、维持；形容词 sustainable 可持续的。'}
    ]},
    {key:'graph', label:'graph / gram（写、画）', entries:[
      {prefix:'photo-', suffix:'', word:'photograph', formula:'photo- + graph', pos:'n. / v.', meaning:'照片；拍照', sentence:'He took a photograph of the sunrise over the sea.', cn:'他拍了一张海上日出的照片。', note:'photo- 表示“光”，用光画下来 → 照片；口语常缩写为 photo。'},
      {prefix:'para-', suffix:'', word:'paragraph', formula:'para- + graph', pos:'n.', meaning:'段落', sentence:'The first paragraph introduces the main topic of the passage.', cn:'第一段介绍了文章的主题。', note:'para- 表示“在旁边”，写在一起的一段文字 → 段落。'},
      {prefix:'tele-', suffix:'', word:'telegram', formula:'tele- + gram', pos:'n.', meaning:'电报', sentence:'Before mobile phones appeared, people often sent telegrams.', cn:'手机出现之前，人们常常发送电报。', note:'tele- 表示“远”，从远处写来的文字 → 电报；telephone 则是“远处传来的声音”。'},
      {prefix:'pro-', suffix:'', word:'programme', formula:'pro- + gram + -me', pos:'n.', meaning:'节目；计划；程序', sentence:'The school radio station has a new music programme.', cn:'校园广播站有一档新的音乐节目。', note:'pro- 表示“事先、向前”，事先写出的安排 → 计划、节目、程序；美式拼写 program。'}
    ]},
    {key:'mot', label:'mot / mov（移动）', entries:[
      {prefix:'', suffix:'-ion', word:'motion', formula:'mot + -ion', pos:'n.', meaning:'运动；动作', sentence:'The law of motion explains why a ball stops rolling.', cn:'运动定律解释了球为什么会停止滚动。', note:'mot 表示“移动”，-ion 构成名词 → 运动；动词 move。'},
      {prefix:'pro-', suffix:'-e', word:'promote', formula:'pro- + mot + -e', pos:'v.', meaning:'促进；推广；晋升', sentence:'Reading widely can promote the development of thinking skills.', cn:'广泛阅读能够促进思维能力的发展。', note:'pro- 表示“向前”，使向前移动 → 促进、推广；名词 promotion。'},
      {prefix:'re-', suffix:'-e', word:'remove', formula:'re- + mov + -e', pos:'v.', meaning:'移开；去除', sentence:'Please remove your umbrella before entering the library.', cn:'进入图书馆前请收好雨伞。', note:'re- 表示“离开、回”，移走 → 移开、去除；名词 removal。'},
      {prefix:'e-', suffix:'-ion', word:'emotion', formula:'e- + mot + -ion', pos:'n.', meaning:'情感；情绪', sentence:'Music can express emotions that words cannot describe.', cn:'音乐能表达语言无法描述的情感。', note:'e- 表示“向外”，内心向外涌动的感觉 → 情感；形容词 emotional 情感的、情绪激动的。'}
    ]},
    {key:'cred', label:'cred（相信）', entries:[
      {prefix:'', suffix:'-it', word:'credit', formula:'cred + -it', pos:'n.', meaning:'信用；赞扬；学分', sentence:'She deserves credit for organizing the charity sale.', cn:'她组织这次义卖值得称赞。', note:'cred 表示“相信”，值得相信 → 信用、功劳；give sb. credit for 因……赞扬某人。'},
      {prefix:'', suffix:'-ible', word:'credible', formula:'cred + -ible', pos:'adj.', meaning:'可信的；可靠的', sentence:'The report is credible because it is based on reliable data.', cn:'这份报告可信，因为它建立在可靠的数据之上。', note:'-ible 表示“可以……的”，可以相信的 → 可信的；名词 credibility。'},
      {prefix:'in-', suffix:'-ible', word:'incredible', formula:'in- + cred + -ible', pos:'adj.', meaning:'难以置信的；极好的', sentence:'The view from the top of the mountain was incredible.', cn:'山顶的景色美得令人难以置信。', note:'in- 表否定，不能相信的 → 难以置信的，口语中常表示“太棒了”。'}
    ]}
  );

  /* ---------- 英语：长难句拆解（新增 9 句 → 共 12 句，覆盖高中核心句法） ---------- */
  EN_SENTENCES.push(
    {sentence:'Not until he returned home did he realize that he had left his keys in the office.',
     cn:'直到回到家，他才意识到自己把钥匙落在了办公室。',
     chunks:[
       {text:'Not until he returned home', role:'时间状语（not until 位于句首）', note:'Not until + 从句置于句首时，主句要用部分倒装；这里表示“直到……才……”。', trunk:false},
       {text:'did he realize', role:'主句谓语（部分倒装）', note:'助动词 did 提到主语 he 之前，构成部分倒装；realize 是实义动词原形。', trunk:true},
       {text:'that he had left his keys in the office', role:'宾语从句', note:'that 引导宾语从句，不作成分；从句用过去完成时 had left，表示“过去的过去”（丢钥匙发生在意识到之前）。', trunk:true}
     ]},
    {sentence:'It was the teacher’s encouragement that gave Maya the confidence to perform on stage.',
     cn:'正是老师的鼓励给了玛雅登台表演的自信。',
     chunks:[
       {text:'It was', role:'强调句结构（主句部分）', note:'强调句型：It is/was + 被强调部分 + that/who + 其他。去掉 It was...that 后原句仍完整。', trunk:true},
       {text:'the teacher’s encouragement', role:'被强调部分（主语）', note:'被强调的是主语“老师的鼓励”，所以连接词用 that（也可用 which，但指物更常见 that）。', trunk:true},
       {text:'that', role:'强调句连接词', note:'强调句中的 that 不充当成分，只起连接作用，不能换成 when 或 where。', trunk:true},
       {text:'gave Maya the confidence to perform on stage', role:'谓语 + 双宾语 + 不定式定语', note:'give sb. sth. 结构；the confidence to do sth. 中 to perform 是后置定语，修饰 confidence。', trunk:true}
     ]},
    {sentence:'Having finished all her homework, Lily went out for a walk with her dog.',
     cn:'做完所有作业后，莉莉带着她的狗出去散步了。',
     chunks:[
       {text:'Having finished all her homework', role:'现在分词完成式作时间状语', note:'having done 表示动作发生在主句谓语之前；逻辑主语是 Lily，与 finish 是主动关系。', trunk:false},
       {text:'Lily', role:'主句主语', note:'必须与分词短语的逻辑主语一致，都是 Lily。', trunk:true},
       {text:'went out for a walk', role:'主句谓语', note:'go out for a walk 意为“出去散步”。', trunk:true},
       {text:'with her dog', role:'介词短语作伴随状语', note:'with + 名词表示伴随情况，说明散步时带着狗。', trunk:false}
     ]},
    {sentence:'What surprised us most was that he solved the problem in only five minutes.',
     cn:'最让我们惊讶的是，他仅用五分钟就解决了这个问题。',
     chunks:[
       {text:'What surprised us most', role:'主语从句', note:'What 引导主语从句并在从句中作主语，surprised 是谓语，us 是宾语，most 是程度状语。', trunk:true},
       {text:'was', role:'系动词', note:'连接主语从句和表语从句，构成主系表结构。', trunk:true},
       {text:'that he solved the problem in only five minutes', role:'表语从句', note:'that 引导表语从句，不作成分；从句主语 he，谓语 solved，宾语 the problem，in only five minutes 是时间状语。', trunk:true}
     ]},
    {sentence:'The old house in which the writer grew up has been turned into a small museum.',
     cn:'那位作家成长的那座老房子已经被改造成了一座小型博物馆。',
     chunks:[
       {text:'The old house', role:'主句主语', note:'主句谈论的对象是 the old house，谓语是 has been turned into。', trunk:true},
       {text:'in which the writer grew up', role:'定语从句（介词 + 关系代词）', note:'先行词是 the old house，还原为 the writer grew up in the old house；介词提前后指物只能用 which，不能用 that。', trunk:false},
       {text:'has been turned into', role:'主句谓语（现在完成时被动语态）', note:'现在完成时表示过去发生的动作对现在造成影响；被动语态由 has been + 过去分词构成。', trunk:true},
       {text:'a small museum', role:'主语补足语', note:'主动结构 turn the house into a museum，变为被动后 a small museum 保留在谓语后作主语补足语。', trunk:true}
     ]},
    {sentence:'If I had known the traffic would be so heavy, I would have left for the airport earlier.',
     cn:'如果我早知道交通会这么拥堵，我就会更早出发去机场了。',
     chunks:[
       {text:'If I had known', role:'条件状语从句（与过去事实相反）', note:'对过去情况的虚拟：从句用 had done；事实上“我”当时并不知道。', trunk:false},
       {text:'the traffic would be so heavy', role:'宾语从句', note:'作 known 的宾语；主句为过去视角，从句用过去将来时 would be 表示“将会很拥堵”。', trunk:false},
       {text:'I would have left for the airport earlier', role:'主句（虚拟语气）', note:'与过去事实相反的主句用 would/could/might have done；leave for 意为“动身前往”。', trunk:true}
     ]},
    {sentence:'Weather permitting, we will hold the sports meeting on the playground tomorrow.',
     cn:'如果天气允许，我们明天将在操场上举行运动会。',
     chunks:[
       {text:'Weather permitting', role:'独立主格结构（表示条件）', note:'名词 Weather 作 permitting 的逻辑主语，独立于主句主语 we；相当于 If weather permits。', trunk:false},
       {text:'we', role:'主句主语', note:'主句动作 hold 的执行者。', trunk:true},
       {text:'will hold', role:'主句谓语', note:'一般将来时，表示明天要举行的动作。', trunk:true},
       {text:'the sports meeting', role:'宾语', note:'hold the sports meeting 意为“举行运动会”。', trunk:true},
       {text:'on the playground tomorrow', role:'地点状语 + 时间状语', note:'地点在前、时间在后，是英语中多个状语排列的常见顺序。', trunk:false}
     ]},
    {sentence:'The news that our school team had won the championship spread quickly across the city.',
     cn:'我们校队获得冠军的消息迅速传遍了全城。',
     chunks:[
       {text:'The news', role:'主句主语', note:'主句的核心名词，谓语是 spread。', trunk:true},
       {text:'that our school team had won the championship', role:'同位语从句', note:'that 引导同位语从句，解释说明 news 的具体内容；that 不作成分但不能省略。从句用过去完成时表示夺冠发生在消息传播之前。', trunk:false},
       {text:'spread', role:'主句谓语', note:'spread 的过去式仍是 spread；此处意为“传播”。', trunk:true},
       {text:'quickly across the city', role:'方式状语 + 地点状语', note:'quickly 修饰 spread，across the city 表示传播的范围。', trunk:false}
     ]},
    {sentence:'Although the work was difficult, so well did the team work together that they finished it ahead of time.',
     cn:'尽管这项工作很艰巨，但团队配合得如此出色，以至于提前完成了任务。',
     chunks:[
       {text:'Although the work was difficult', role:'让步状语从句', note:'Although 引导让步状语从句，表示“尽管”，不能与 but 连用。', trunk:false},
       {text:'so well', role:'程度状语（前置）', note:'so + 副词置于句首，构成 so...that... 结果状语从句的倒装结构。', trunk:false},
       {text:'did the team work together', role:'主句（部分倒装）', note:'so + 副词位于句首时，主句用部分倒装：助动词 did 提到主语 the team 前，work 用原形。', trunk:true},
       {text:'that they finished it ahead of time', role:'结果状语从句', note:'so...that... 意为“如此……以至于……”；ahead of time 意为“提前”。', trunk:false}
     ]}
  );

  /* ---------- 英语：时态时间轴（互动可视化，不属于知识问答） ---------- */
  const EN_TENSES = [
    {name:'一般现在时', form:'do / does（be → am/is/are）', use:'经常性、习惯性动作；客观事实与普遍真理；按时刻表将要发生的事。', marker:'always / usually / every day / on Sundays', ex:'The sun rises in the east.', cn:'太阳从东方升起。', err:'主语是第三人称单数时，动词别忘了加 -s/-es；客观真理即使在主句过去时的宾语从句中仍用一般现在时。', year:-1, pos:0.28, span:'习惯'},
    {name:'一般过去时', form:'did（be → was/were）', use:'过去某一时间发生的动作或存在的状态；过去经常性、习惯性动作。', marker:'yesterday / last week / in 2020 / ago', ex:'We visited the science museum last Friday.', cn:'上周五我们参观了科技馆。', err:'注意不规则动词过去式；与现在无关的过去事情不要误用现在完成时。', year:-2, pos:0.12, span:'过去'},
    {name:'一般将来时', form:'will do / be going to do / be to do', use:'将来要发生的动作、计划或预测；will 表意愿或临时决定，be going to 表计划或有迹象的预测。', marker:'tomorrow / next year / in two days / soon', ex:'The concert will start at seven tomorrow evening.', cn:'音乐会将于明晚七点开始。', err:'主将从现：时间、条件状语从句中用一般现在时代替一般将来时。', year:1, pos:0.55, span:'将来'},
    {name:'现在进行时', form:'am / is / are + doing', use:'说话时正在进行的动作；现阶段正在持续的动作；按计划即将发生的动作（go, come, leave 等）。', marker:'now / at the moment / Look! / Listen!', ex:'The students are planting trees on the hill now.', cn:'学生们现在正在山坡上植树。', err:'瞬间动词（like, know, belong, hear 等）通常不用进行时；注意现在分词拼写变化。', year:-1, pos:0.30, span:'进行'},
    {name:'过去进行时', form:'was / were + doing', use:'过去某一时刻或某段时间正在进行的动作；常用于 on-the-spot 描写，为另一个过去动作提供背景。', marker:'at eight last night / while / when', ex:'I was doing my homework when the phone rang.', cn:'电话响的时候我正在做作业。', err:'when 常接短暂动作（一般过去时），while 常接持续动作（过去进行时）。', year:-2, pos:0.13, span:'过去进行'},
    {name:'现在完成时', form:'have / has + done', use:'过去发生的动作对现在造成的影响或结果；从过去持续到现在的动作或状态（常与 for/since 连用）；到目前为止的经历。', marker:'already / yet / just / ever / never / since / for / so far', ex:'I have learned English for ten years.', cn:'我学英语已经十年了。', err:'不与明确的过去时间状语（yesterday, in 2019）连用；非延续性动词不能直接与一段时间连用，如“他去世三年了”不能说 He has died for three years。', year:-1, pos:0.38, span:'过去→现在'},
    {name:'过去完成时', form:'had + done', use:'过去某一时间或动作之前已经完成的事，即“过去的过去”；常与 by the end of last term, by the time + 一般过去时连用。', marker:'by the end of last term / by the time / before / already', ex:'By the time we got to the station, the train had left.', cn:'我们到达车站时，火车已经开走了。', err:'必须有过去时间参照点才用过去完成时；两个过去动作按时间先后排序，先发生的用过去完成时。', year:-2.3, pos:0.05, span:'过去之前'},
    {name:'现在完成进行时', form:'have / has been + doing', use:'从过去开始一直持续到现在的动作，并可能继续下去；强调动作的持续性和亲历感。', marker:'for + 一段时间 / since / all day / recently', ex:'She has been preparing for the speech contest since Monday.', cn:'自周一起，她一直在准备演讲比赛。', err:'强调“一直在做”用现在完成进行时；如果强调已经完成的结果，用现在完成时。', year:-1, pos:0.42, span:'持续到现在'},
    {name:'过去将来时', form:'would do / was(were) going to do', use:'从过去某一时间看将要发生的动作或计划；常用于宾语从句或间接引语中。', marker:'the next day / the following week / in two days（过去视角）', ex:'He said he would take part in the volunteer activity.', cn:'他说他将参加这项志愿活动。', err:'主句是过去时，宾语从句表将来要用过去将来时，不能用 will；注意上下文时间参照点。', year:-0.2, pos:0.66, span:'过去看将来'}
  ];
  window.__labLang = { CN_JUDGE, CN_POEMS, EN_ROOTS, EN_SENTENCES, EN_TENSES };
})();

/* 英语时态时间轴：选择时态，查看时间位置、结构、用法与易错点 */
function enTenseHTML(){
  const list = (window.__labLang && window.__labLang.EN_TENSES) || [];
  if(!list.length) return '';
  const idx = (labPlusUI.en.tenseIdx || 0) % list.length;
  const t = list[idx];
  const tabs = list.map((x,i)=>`<button type="button" class="${idx===i?'on':''}" data-action="lab-en-tense" data-idx="${i}">${plusEscape(x.name)}</button>`).join('');
  const left = Math.max(0, Math.min(88, t.pos * 100));
  return `<section class="plus-card card" style="margin-top:16px">
    <div class="lab-stage-head"><h3>时态时间轴实验室 · 在时间轴上理解英语时态</h3><span class="lab-tip">共 ${list.length} 种高考核心时态 · 先看时间参照，再选形式</span></div>
    <div class="lab-tabs">${tabs}</div>
    <div class="en-tense-track" aria-label="时态时间轴">
      <div class="en-tense-line"></div>
      <div class="en-tense-dot" style="left:${left}%"><span>${plusEscape(t.span)}</span></div>
      <div class="en-tense-axis"><span>过去</span><span>现在</span><span>将来</span></div>
    </div>
    <div class="gram-box">
      <div class="gram-source">${plusEscape(t.name)}　·　构成：${plusEscape(t.form)}</div>
      <div class="gram-sentence">${plusEscape(t.ex)}<br><span style="color:var(--muted);font-size:13px">${plusEscape(t.cn)}</span></div>
    </div>
    <div class="plus-feedback ok"><b>用法：</b>${plusEscape(t.use)}<br><b>常见时间标志：</b>${plusEscape(t.marker)}</div>
    <div class="plus-feedback err"><b>易错提醒：</b>${plusEscape(t.err)}</div>
    <div class="plus-btn-row"><button type="button" class="btn btn-primary btn-sm" data-action="lab-en-tense-next">下一个时态</button></div>
  </section>`;
}


/* ---- app-solver.js ---- */
/* ================= AI 解题工坊：本地物理题识别 → 数值求解 → 轨迹 / 图像 ================= */
/* 不联网、不上传题目；按本地物理模型和正则参数抽取运行。识别结果与图象仅作学习辅助。 */

const SOLVER_SAMPLES=[
  {key:'projectile',label:'平抛压轴',text:'如图所示，一质量 m=1 kg 的小球从离地面高 h=20 m 的平台边缘以初速度 v0=10 m/s 水平抛出，不计空气阻力，取 g=10 m/s²。求小球落到水平地面所用的时间、落地点到平台边缘的水平距离以及落地时速度的大小和方向。'},
  {key:'oblique',label:'斜抛',text:'在水平地面上以初速度 v0=20 m/s、抛射角 θ=45° 斜向上抛出一小球，不计空气阻力，g 取 10 m/s²。求小球在空中运动的时间、水平射程和上升的最大高度。'},
  {key:'incline',label:'斜面',text:'质量 m=2 kg 的物块从倾角 θ=30° 的固定斜面顶端由静止下滑，物块与斜面间的动摩擦因数 μ=0.3，斜面长 L=7 m，g 取 10 m/s²。求物块下滑的加速度、滑到底端的时间和到达底端时的速度大小。'},
  {key:'circular',label:'圆周',text:'质量 m=1 kg 的小球在水平面内做匀速圆周运动，轨道半径 r=1 m，线速度大小 v=2 m/s。求小球运动的角速度、周期、向心加速度和向心力的大小。'},
  {key:'magnetic',label:'磁场偏转',text:'一个电荷量 q=1.6×10^-19 C、质量 m=9.1×10^-31 kg 的带电粒子以速度 v=1.0×10^6 m/s 垂直射入磁感应强度 B=0.01 T 的匀强磁场中，磁场方向垂直纸面向里。粒子在磁场中做匀速圆周运动，求轨迹半径、周期和洛伦兹力的大小。'},
  {key:'electric',label:'电场偏转',text:'质量 m=9.1×10^-31 kg、电荷量 q=1.6×10^-19 C 的电子以初速度 v0=1.0×10^7 m/s 沿两平行金属板的中轴线射入匀强电场，板间电压 U=10 V，板间距离 d=0.02 m，板长 L=0.1 m，不计重力。求电子在电场中的加速度、运动时间、偏转位移和离开电场时的偏转角。'},
  {key:'spring',label:'弹簧振子',text:'质量 m=1 kg 的物块与劲度系数 k=100 N/m 的轻质弹簧组成弹簧振子，振幅 A=0.1 m，在水平光滑面上做简谐运动。求振动周期、角频率、最大速度和最大加速度。'},
  {key:'kinematics',label:'匀变速',text:'一物体以初速度 v0=10 m/s 在水平面上做匀加速直线运动，加速度 a=2 m/s²，运动时间 t=5 s。求物体的位移和末速度。'}
];
function solverUiInit(){
  return {text:SOLVER_SAMPLES[0].text, model:null, params:null, missing:[], result:null, ran:false};
}
const SOLVER_UI=solverUiInit();

/* ---------- 数值与文本解析工具 ---------- */
const SOL_NUM_SRC='([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:\\s*(?:[×xX*]\\s*10\\s*(?:\\^|⁻|−)?\\s*[+-−]?\\s*\\d+|[eE][+-]?\\d+))?)';
const SOL_LEN_SCALE={km:1000,千米:1000,m:1,米:1,dm:0.1,分米:0.1,cm:0.01,厘米:0.01,mm:0.001,毫米:0.001};
const SOL_CHARGE_SCALE={c:1,库仑:1,库:1,e:1.602e-19};
function solParseNum(s){
  if(s==null) return null;
  let t=String(s).trim(); if(!t) return null;
  t=t.replace(/\s+/g,'').replace(/[⁻−–—]/g,'-').replace(/[×xX*]10/,'e').replace(/\^/g,'');
  const n=Number(t); return isFinite(n)?n:null;
}
function solFind(text, patterns, scales){
  for(const pat of patterns){
    let m;
    try{ m=new RegExp(pat,'i').exec(text); }catch(e){ continue; }
    if(m){
      if(m[1]==null || String(m[1]).trim()==='') continue;
      const v=solParseNum(m[1]); if(v==null) continue;
      if(m[2] && scales){ const k=String(m[2]).toLowerCase(); if(scales[k]!=null) return v*scales[k]; }
      return v;
    }
  }
  return null;
}
function solSup(n){
  const map={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  return String(n).split('').map(ch=>map[ch]||ch).join('');
}
function solTrim(s){ return String(s).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,''); }
function solFmt(v,d=3){
  const n=Number(v); if(v==null || !isFinite(n)) return '—';
  const a=Math.abs(n);
  if(a!==0 && (a<1e-3 || a>=1e5)){
    const parts=n.toExponential(Math.max(0,d-1)).split('e');
    return `${solTrim(parts[0])}×10${solSup(parseInt(parts[1],10))}`;
  }
  return solTrim(n.toFixed(d));
}
function solInputVal(v){
  const n=Number(v); if(!isFinite(n)) return '';
  const a=Math.abs(n);
  if(a!==0 && (a<1e-3 || a>=1e5)) return n.toExponential(4).replace(/\.?0+e/,'e');
  return solTrim(n.toFixed(8));
}
function solDeg(rad){ return rad*180/Math.PI; }
function solRad(deg){ return deg*Math.PI/180; }

/* ---------- 模型配置 ---------- */
const SOLVER_MODELS={
  projectile:{
    name:'平抛运动', desc:'水平抛出，竖直自由落体 + 水平匀速',
    params:[
      {key:'v0',label:'初速度 v₀',unit:'m/s',def:10,step:'any'},
      {key:'h',label:'抛出点高度 h',unit:'m',def:20,step:'any'},
      {key:'g',label:'重力加速度 g',unit:'m/s²',def:10,step:'any'}
    ],
    required:['v0','h']
  },
  oblique:{
    name:'斜抛运动', desc:'初速度与水平方向成 θ 角，分解为水平匀速与竖直竖直上抛',
    params:[
      {key:'v0',label:'初速度 v₀',unit:'m/s',def:20,step:'any'},
      {key:'theta',label:'抛射角 θ',unit:'°',def:45,step:'any'},
      {key:'h0',label:'抛出点离地高度 h₀',unit:'m',def:0,step:'any'},
      {key:'g',label:'重力加速度 g',unit:'m/s²',def:10,step:'any'}
    ],
    required:['v0','theta']
  },
  incline:{
    name:'斜面下滑', desc:'沿固定斜面由静止下滑，受力分析 + 牛顿第二定律',
    params:[
      {key:'theta',label:'斜面倾角 θ',unit:'°',def:30,step:'any'},
      {key:'mu',label:'动摩擦因数 μ',unit:'',def:0.3,step:'any'},
      {key:'m',label:'物块质量 m',unit:'kg',def:2,step:'any'},
      {key:'L',label:'斜面长度 L',unit:'m',def:7,step:'any'},
      {key:'g',label:'重力加速度 g',unit:'m/s²',def:10,step:'any'}
    ],
    required:['theta','mu']
  },
  circular:{
    name:'匀速圆周运动', desc:'线速度、角速度、周期与向心力的关系',
    params:[
      {key:'r',label:'轨道半径 r',unit:'m',def:1,step:'any'},
      {key:'v',label:'线速度 v',unit:'m/s',def:2,step:'any'},
      {key:'m',label:'质量 m',unit:'kg',def:1,step:'any'}
    ],
    required:['r','v']
  },
  magnetic:{
    name:'带电粒子在匀强磁场中偏转', desc:'洛伦兹力提供向心力，轨迹为圆弧',
    params:[
      {key:'q',label:'电荷量 q',unit:'C',def:1.6e-19,step:'any'},
      {key:'m',label:'质量 m',unit:'kg',def:9.1e-31,step:'any'},
      {key:'v',label:'入射速度 v',unit:'m/s',def:1e6,step:'any'},
      {key:'B',label:'磁感应强度 B',unit:'T',def:0.01,step:'any'},
      {key:'alpha',label:'偏转角 α（可选）',unit:'°',def:90,step:'any'}
    ],
    required:['q','m','v','B']
  },
  electric:{
    name:'带电粒子在偏转电场中的运动', desc:'类平抛：沿初速度方向匀速，沿电场方向匀加速',
    params:[
      {key:'q',label:'电荷量 q',unit:'C',def:1.6e-19,step:'any'},
      {key:'m',label:'质量 m',unit:'kg',def:9.1e-31,step:'any'},
      {key:'v0',label:'初速度 v₀',unit:'m/s',def:1e7,step:'any'},
      {key:'U',label:'板间电压 U',unit:'V',def:100,step:'any'},
      {key:'d',label:'板间距离 d',unit:'m',def:0.02,step:'any'},
      {key:'L',label:'板长 L',unit:'m',def:0.1,step:'any'}
    ],
    required:['v0','U','d','L']
  },
  spring:{
    name:'弹簧振子（简谐运动）', desc:'回复力 F=-kx，周期由 m、k 决定',
    params:[
      {key:'m',label:'振子质量 m',unit:'kg',def:1,step:'any'},
      {key:'k',label:'劲度系数 k',unit:'N/m',def:100,step:'any'},
      {key:'A',label:'振幅 A',unit:'m',def:0.1,step:'any'}
    ],
    required:['m','k','A']
  },
  kinematics:{
    name:'匀变速直线运动', desc:'v=v₀+at，x=v₀t+½at²',
    params:[
      {key:'v0',label:'初速度 v₀',unit:'m/s',def:10,step:'any'},
      {key:'a',label:'加速度 a',unit:'m/s²',def:2,step:'any'},
      {key:'t',label:'运动时间 t',unit:'s',def:5,step:'any'}
    ],
    required:['v0','a','t']
  }
};
function solverParamDefs(model){ return (SOLVER_MODELS[model]||{params:[]}).params; }
function solverParamDef(model,key){ return solverParamDefs(model).find(p=>p.key===key)||{label:key,unit:''}; }

/* ---------- 模型识别 ---------- */
function detectPhysicsModel(raw){
  const t=String(raw||'');
  if(!t.trim()) return null;
  const hasCharge=/(电荷|电量|电荷量|电子|质子|α粒子|氦核|带电粒子|带正电|带负电|q\s*[=＝]|电量\s*q)/i.test(t);
  if(/(磁场|洛伦兹|磁感应|回旋加速|匀强磁场)/.test(t) && hasCharge && /(磁感应强度|磁场方向|B\s*[=＝]|垂直.*磁场|射入.*磁场)/i.test(t)) return 'magnetic';
  if(/(电场|场强|极板|偏转电压|电势差|平行金属板)/.test(t) && hasCharge) return 'electric';
  if(/(斜面|沿斜面|斜坡|倾角)/.test(t)) return 'incline';
  if(/(弹簧|振子|劲度系数|简谐运动|简谐振动)/.test(t)) return 'spring';
  if(/(斜抛|斜向上|斜向下|抛射角|仰角|斜向抛出)/.test(t)) return 'oblique';
  if(/(与水平方向成|跟水平方向成|与水平面成).{0,12}(?:角|°|度).{0,10}(?:抛出|射出|抛出|飞出)/.test(t) && /(抛出|抛体|射出)/.test(t)) return 'oblique';
  if(/(平抛|水平抛出|水平抛|水平飞出|水平射出|水平飞离|沿水平方向抛出|沿水平方向飞出)/.test(t)) return 'projectile';
  if(/(圆周运动|匀速圆周|向心|角速度|圆锥摆|转盘|细绳.*小球.*转动)/.test(t)) return 'circular';
  if(/(匀加速|匀减速|匀变速|加速度|自由落体|初速度|运动时间|刹车)/.test(t) && /(速度|位移|时间|加速度|运动)/.test(t)) return 'kinematics';
  return null;
}

/* ---------- 参数抽取 ---------- */
function solExtractParams(model, raw){
  const t=String(raw||'');
  const p={}, found={};
  const set=(key,v)=>{ if(v!=null && isFinite(v)){ p[key]=v; found[key]=true; } };
  const speed=(extra)=>{
    const arr=[];
    if(extra) arr.push(extra + '\\s*(?:大小)?\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:m/s|m·s⁻¹|米每秒|米/秒)');
    arr.push(
      '(?:初速度|线速度|速率|速度)\\s*(?:大小)?\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:m/s|m·s⁻¹|m/s²|米每秒|米/秒)',
      '(?:初速度\\s*)?(?:v[₀0]?|V[₀0]?)\\s*(?:大小)?\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:m/s|m·s⁻¹|米每秒|米/秒)',
      '(?:以|用)\\s*' + SOL_NUM_SRC + '\\s*(?:m/s|米每秒|米/秒)',
      SOL_NUM_SRC + '\\s*(?:m/s|米每秒|米/秒)\\s*(?:的)?(?:初)?速度'
    );
    return solFind(t, arr);
  };
  const length=(prefixes)=>solFind(t, prefixes.map(pf=>pf + '\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(km|cm|mm|m|千米|厘米|毫米|米)'), SOL_LEN_SCALE);
  const angle=(prefix)=>solFind(t, [prefix + '\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(°|度|rad|弧度)?'], null);
  const angleRad=(rawAngle, unitText)=>{};
  function findAngle(prefixes){
    for(const pf of prefixes){
      const m=new RegExp(pf + '\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(°|度|rad|弧度)?','i').exec(t);
      if(m){ let v=solParseNum(m[1]); if(v==null) continue; if(m[2] && /rad|弧度/i.test(m[2])) v=solDeg(v); return v; }
    }
    return null;
  }
  const mass=()=>solFind(t, ['(?:物块质量|小球质量|粒子质量|电子质量|物体的质量|质量|m)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(kg|g|千克|克)'], {kg:1,千克:1,g:0.001,克:0.001});
  const charge=()=>solFind(t, ['(?:电荷量|带电量|电量|电荷|q)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(C|库仑|库|e)?'], SOL_CHARGE_SCALE);
  const gravity=()=>{
    const m=/(?:重力加速度|g)\\s*(?:取|为|是|=|:|：)?\\s*(9\.8|10)(?!\\d)/i.exec(t);
    return m?solParseNum(m[1]):null;
  };
  if(model==='projectile'){
    set('v0',speed()); set('h',length(['(?:离地高度|距地面高度|离地面高度|下落高度|平台高度|高度|距地面|离地面|高|h|H)']));
    if(p.h==null){
      const h2=solFind(t, ['(?:从|在|距|离)\\s*' + SOL_NUM_SRC + '\\s*(km|cm|mm|m|千米|厘米|毫米|米)\\s*(?:高|高处|高的)'], SOL_LEN_SCALE);
      set('h',h2);
    }
    set('g',gravity());
  } else if(model==='oblique'){
    set('v0',speed()); set('theta',findAngle(['(?:抛射角|仰角|与水平方向成|跟水平方向成|与水平方向夹角|与水平面成|倾角|θ)']));
    if(p.theta==null){
      const m=/(\d+(?:\.\d+)?)\s*(?:°|度)\s*(?:角)?\s*(?:斜向上|斜向下|斜向|抛出|射出)/.exec(t);
      if(m) set('theta',solParseNum(m[1]));
    }
    const h0=length(['(?:抛出点高度|抛出点离地高度|离地高度|距地面高度|平台高度|初高度|h0|h₀)']);
    set('h0',h0!=null?h0:null);
    set('g',gravity());
  } else if(model==='incline'){
    set('theta',findAngle(['(?:斜面倾角|倾角|夹角|角度|θ)']));
    if(p.theta==null){ const m=/(\d+(?:\.\d+)?)\s*(?:°|度)/.exec(t); if(m) set('theta',solParseNum(m[1])); }
    set('mu',solFind(t, ['(?:动摩擦因数|摩擦因数|摩擦系数|μ|u)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC]));
    set('m',mass());
    set('L',length(['(?:斜面长度|斜面长|斜坡长|斜面长为|长度|L)']));
    set('g',gravity());
  } else if(model==='circular'){
    set('r',length(['(?:轨道半径|运动半径|圆周半径|半径|r|R)']));
    set('v',speed('(?:线速度|速率|速度|v)'));
    if(p.v==null){
      const om=solFind(t, ['(?:角速度|ω)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:rad/s|弧度/秒)?']);
      if(om!=null && p.r!=null && !found.r){ set('v', om*p.r); }
      else if(om!=null && p.r!=null){ set('v', om*p.r); }
    }
    set('m',mass());
  } else if(model==='magnetic'){
    const isElectron=/电子/.test(t), isProton=/质子/.test(t), isAlpha=/α粒子|氦核/.test(t);
    if(isElectron){ p.q=1.6e-19; p.m=9.1e-31; }
    else if(isProton){ p.q=1.6e-19; p.m=1.67e-27; }
    else if(isAlpha){ p.q=3.2e-19; p.m=6.64e-27; }
    set('q',charge()); set('m',mass()); set('v',speed());
    set('B',solFind(t, ['(?:磁感应强度|磁感应|B)\\s*(?:大小)?\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(T|特斯拉)?'], {t:1,特斯拉:1}));
    const alpha=findAngle(['(?:偏转角|转过|偏转角度|圆心角|α)']);
    set('alpha',alpha);
    if(p.alpha==null){ const m=/(?:转过|偏转|圆弧对应的圆心角为?)\s*(\d+(?:\.\d+)?)\s*(?:°|度)/.exec(t); if(m) set('alpha',solParseNum(m[1])); }
  } else if(model==='electric'){
    const isElectron=/电子/.test(t), isProton=/质子/.test(t), isAlpha=/α粒子|氦核/.test(t);
    if(isElectron){ p.q=1.6e-19; p.m=9.1e-31; }
    else if(isProton){ p.q=1.6e-19; p.m=1.67e-27; }
    else if(isAlpha){ p.q=3.2e-19; p.m=6.64e-27; }
    set('q',charge()); set('m',mass()); set('v0',speed());
    const U=solFind(t, ['(?:板间电压|偏转电压|电压|电势差|U)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(V|伏|伏特)?'], {v:1,伏:1,伏特:1});
    const d=length(['(?:两板间距离|板间距离|极板间距|两极板间距|板间距|间距|d)']);
    const L=length(['(?:金属板长|极板长度|极板长|板长|板长度|L)']);
    const E=solFind(t, ['(?:电场强度|场强|E)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(V/m|N/C|伏/米|牛/库)?'], null);
    set('U',U); set('d',d); set('L',L);
    if(p.U==null && E!=null && p.d!=null) set('U',E*p.d);
    else if(p.U==null && E!=null) set('U',E*0.02);
  } else if(model==='spring'){
    set('m',mass());
    set('k',solFind(t, ['(?:劲度系数|弹簧劲度系数|k)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:N/m|牛/米)?']));
    set('A',length(['(?:振幅|A)']));
  } else if(model==='kinematics'){
    const free=/自由落体/.test(t), fromRest=/由静止|从静止|静止开始/.test(t);
    set('v0',speed());
    if(p.v0==null && (fromRest||free)){ p.v0=0; found.v0=true; }
    set('a',solFind(t, ['(?:加速度|a)\\s*(?:大小)?\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(?:m/s²|m/s2|m·s⁻²|米每二次方秒|米/秒²)?']));
    set('t',solFind(t, [
      '(?:运动时间|经过的时间|所用时间|经历时间|时间|历时)\\s*(?:为|是|=|:|：)?\\s*' + SOL_NUM_SRC + '\\s*(s|秒)?',
      '(?:t)\\s*(?:=|：|:)\\s*' + SOL_NUM_SRC + '\\s*(s|秒)',
      '(?:运动|经过|历时)\\s*' + SOL_NUM_SRC + '\\s*(s|秒)'
    ], {s:1,秒:1}));
    if(free){
      const h=length(['(?:下落高度|距地面高度|高度|高|h)']);
      if(h!=null && p.a==null) set('a',gravity()||10);
      if(h!=null && p.t==null && p.a!=null && p.a>0) set('t',Math.sqrt(2*h/p.a));
    }
  }
  const defs=solverParamDefs(model), params={}, missing=[];
  const req=(SOLVER_MODELS[model]&&SOLVER_MODELS[model].required)||[];
  defs.forEach(d=>{
    if(p[d.key]!=null && isFinite(p[d.key])) params[d.key]=p[d.key];
    else { params[d.key]=d.def; if(req.includes(d.key)) missing.push(d.key); }
  });
  return {params, missing};
}

/* ---------- 各模型求解 ---------- */
function solResultError(msg){ return {ok:false,error:msg}; }
function solverSolveModel(model, params){
  const P=params;
  if(model==='projectile'){
    const {v0,h,g}=P;
    if(!(v0>0)||!(h>0)||!(g>0)) return solResultError('初速度 v₀、高度 h、重力加速度 g 都需要大于 0。');
    const t=Math.sqrt(2*h/g), R=v0*t, vy=g*t, v=Math.hypot(v0,vy), ang=solDeg(Math.atan2(vy,v0));
    const traj=[]; for(let i=0;i<=160;i++){ const tt=t*i/160; traj.push([v0*tt, Math.max(0,h-0.5*g*tt*tt)]); }
    const vyPts=[],vPts=[]; for(let i=0;i<=80;i++){ const tt=t*i/80; vyPts.push([tt,g*tt]); vPts.push([tt,Math.hypot(v0,g*tt)]); }
    return {
      ok:true, model,
      answers:[
        {label:'运动时间',value:solFmt(t),unit:'s'},
        {label:'水平射程',value:solFmt(R),unit:'m'},
        {label:'落地竖直速度 v_y',value:solFmt(vy),unit:'m/s'},
        {label:'落地速度 v',value:solFmt(v),unit:'m/s'},
        {label:'落地速度与水平夹角',value:solFmt(ang,2),unit:'°'},
        {label:'轨迹方程',value:`y = ${solFmt(h)} − ${solFmt(g/(2*v0*v0),4)}x²`,unit:''}
      ],
      steps:[
        `竖直方向做自由落体：h = ½gt²，所以 t = √(2h/g) = √(2×${solFmt(h)}/${solFmt(g)}) = ${solFmt(t)} s。`,
        `水平方向做匀速直线运动：x = v₀t = ${solFmt(v0)}×${solFmt(t)} = ${solFmt(R)} m。`,
        `落地时竖直分速度 v_y = gt = ${solFmt(g)}×${solFmt(t)} = ${solFmt(vy)} m/s；水平分速度不变 v_x = v₀ = ${solFmt(v0)} m/s。`,
        `落地速度 v = √(v₀² + v_y²) = ${solFmt(v)} m/s；与水平方向夹角 θ 满足 tanθ = v_y/v₀ = ${solFmt(vy/v0,4)}，θ = ${solFmt(ang,2)}°。`,
        `消去时间 t 得轨迹方程：y = h − g x²/(2v₀²) = ${solFmt(h)} − ${solFmt(g/(2*v0*v0),4)}x²（抛物线）。`
      ],
      main:{type:'xy',title:'运动轨迹（x-y）',xLabel:'水平位移 x / m',yLabel:'高度 y / m',equalAspect:true,series:[{name:'轨迹',color:'#0071E3',pts:traj,width:2.8}],markers:[{x:0,y:h,label:'抛出点'},{x:R,y:0,label:'落地点'}]},
      sub:{type:'xy',title:'速度—时间图像',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[
        {name:'v_y = gt',color:'#FF6B2C',pts:vyPts,width:2.4},
        {name:'合速度 v',color:'#3F6D90',pts:vPts,width:2.4},
        {name:'v_x = v₀（不变）',color:'#8C9B91',pts:[[0,v0],[t,v0]],width:1.8,dash:[5,5]}
      ]},
      note:'忽略空气阻力，g 按题目取值（未说明时取 10 m/s²，可按题目改为 9.8）。'
    };
  }
  if(model==='oblique'){
    const {v0,theta,h0,g}=P;
    if(!(v0>0)||!(g>0)||theta<=0||theta>90) return solResultError('初速度 v₀、g 需大于 0，抛射角 θ 需在 0°～90° 之间。');
    const rad=solRad(theta), vx=v0*Math.cos(rad), vy0=v0*Math.sin(rad);
    const tUp=vy0/g, H=h0+vy0*vy0/(2*g);
    const t=(vy0+Math.sqrt(vy0*vy0+2*g*h0))/g;
    const R=vx*t, vyLand=vy0-g*t, vLand=Math.hypot(vx,vyLand);
    const angLand=solDeg(Math.atan2(Math.abs(vyLand),vx));
    const traj=[]; for(let i=0;i<=180;i++){ const tt=t*i/180; traj.push([vx*tt, h0+vy0*tt-0.5*g*tt*tt]); }
    const vyPts=[],vPts=[]; for(let i=0;i<=90;i++){ const tt=t*i/90; const vy=vy0-g*tt; vyPts.push([tt,vy]); vPts.push([tt,Math.hypot(vx,vy)]); }
    return {
      ok:true, model,
      answers:[
        {label:'在空中运动时间',value:solFmt(t),unit:'s'},
        {label:'水平射程',value:solFmt(R),unit:'m'},
        {label:'上升最大高度',value:solFmt(H),unit:'m'},
        {label:'上升时间',value:solFmt(tUp),unit:'s'},
        {label:'落地速度大小',value:solFmt(vLand),unit:'m/s'},
        {label:'落地速度与水平夹角',value:solFmt(angLand,2),unit:'°'}
      ],
      steps:[
        `分解初速度：v_x = v₀cosθ = ${solFmt(v0)}×cos${solFmt(theta)}° = ${solFmt(vx)} m/s；v_y0 = v₀sinθ = ${solFmt(vy0)} m/s。`,
        `竖直方向做竖直上抛：上升时间 t_上 = v_y0/g = ${solFmt(tUp)} s；最大高度 H = h₀ + v_y0²/(2g) = ${solFmt(H)} m。`,
        `落地条件：${solFmt(h0)} + v_y0 t − ½gt² = 0，解得总时间 t = (v_y0 + √(v_y0² + 2gh₀))/g = ${solFmt(t)} s。`,
        `水平射程 x = v_x t = ${solFmt(vx)}×${solFmt(t)} = ${solFmt(R)} m。`,
        `落地竖直分速度 v_y = v_y0 − gt = ${solFmt(vyLand)} m/s，落地速度 v = √(v_x² + v_y²) = ${solFmt(vLand)} m/s。`
      ],
      main:{type:'xy',title:'运动轨迹（x-y）',xLabel:'水平位移 x / m',yLabel:'高度 y / m',equalAspect:true,series:[{name:'轨迹',color:'#0071E3',pts:traj,width:2.8}],markers:[{x:0,y:h0,label:'抛出点'},{x:R,y:0,label:'落地点'}]},
      sub:{type:'xy',title:'速度—时间图像',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[
        {name:'v_y = v_y0 − gt',color:'#FF6B2C',pts:vyPts,width:2.4},
        {name:'合速度 v',color:'#3F6D90',pts:vPts,width:2.4},
        {name:'v_x（不变）',color:'#8C9B91',pts:[[0,vx],[t,vx]],width:1.8,dash:[5,5]}
      ]},
      note:'忽略空气阻力；若从地面抛出，h₀=0，总时间简化为 2v₀sinθ/g，射程为 v₀²sin2θ/g。'
    };
  }
  if(model==='incline'){
    const {theta,mu,m,L,g}=P;
    if(!(m>0)||!(g>0)||!(L>0)||mu<0||theta<=0||theta>=90) return solResultError('倾角需在 0°～90° 之间，m、g、L 需大于 0，μ 需不小于 0。');
    const rad=solRad(theta), Fg=m*g, along=Fg*Math.sin(rad), N=Fg*Math.cos(rad), fMax=mu*N;
    const moving=along>fMax+1e-9;
    const a=moving?g*(Math.sin(rad)-mu*Math.cos(rad)):0;
    const t=moving?Math.sqrt(2*L/a):NaN, v=moving?Math.sqrt(2*a*L):0;
    const friction=moving?fMax:along;
    const vPts=[]; if(moving){ for(let i=0;i<=80;i++){ const tt=t*i/80; vPts.push([tt,a*tt]); } } else { vPts.push([0,0],[1,0]); }
    return {
      ok:true, model,
      answers:[
        {label:'重力沿斜面分力',value:solFmt(along),unit:'N'},
        {label:'斜面对物块支持力 N',value:solFmt(N),unit:'N'},
        {label:'最大静摩擦力 μN',value:solFmt(fMax),unit:'N'},
        {label:'下滑加速度 a',value:moving?solFmt(a):'0（保持静止）',unit:moving?'m/s²':''},
        {label:'滑到底端时间 t',value:moving?solFmt(t):'—（不滑动）',unit:moving?'s':''},
        {label:'到达底端速度 v',value:moving?solFmt(v):'—（不滑动）',unit:moving?'m/s':''}
      ],
      steps:[
        `受力分析：重力 mg = ${solFmt(Fg)} N，支持力 N = mg cosθ = ${solFmt(N)} N，最大静摩擦力近似取 μN = ${solFmt(fMax)} N。`,
        `沿斜面方向：重力分力 mg sinθ = ${solFmt(along)} N，与最大静摩擦力比较：${moving?`${solFmt(along)} N > ${solFmt(fMax)} N，物块会下滑。`:`${solFmt(along)} N ≤ ${solFmt(fMax)} N，物块保持静止。`}`,
        moving?`由牛顿第二定律：mg sinθ − μmg cosθ = ma，得 a = g(sinθ − μcosθ) = ${solFmt(a)} m/s²。`:`此时静摩擦力大小等于 mg sinθ = ${solFmt(along)} N，加速度为 0。`,
        moving?`由静止匀加速下滑：L = ½at²，t = √(2L/a) = ${solFmt(t)} s；v = at = √(2aL) = ${solFmt(v)} m/s。`:`物块不满足下滑条件，不会从静止开始滑下；可增大倾角或减小动摩擦因数后重新计算。`,
        `垂直斜面方向没有加速度：N = mg cosθ = ${solFmt(N)} N；滑动摩擦力 f = μN = ${solFmt(fMax)} N。`
      ],
      main:{type:'inclineSchematic',title:'斜面与受力示意图',theta:Number(theta),moving,Fg,along,N,friction,fMax,m,a},
      sub:{type:'xy',title:'速度—时间图像',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[{name:moving?'v = at':'v = 0（静止）',color:'#0071E3',pts:vPts,width:2.5}]},
      note:'假设斜面固定、物块由静止从顶端下滑，斜面长度 L 用于计算下滑时间与末速度；受力箭头为示意，长度不与力的大小严格成比例。'
    };
  }
  if(model==='circular'){
    const {r,v,m}=P;
    if(!(r>0)||!(v>0)||!(m>0)) return solResultError('轨道半径 r、线速度 v、质量 m 都需要大于 0。');
    const omega=v/r, an=v*v/r, Fn=m*an, T=2*Math.PI/omega, f=1/T;
    const pts=[]; const rLo=Math.max(1e-6,r*0.35), rHi=r*3; for(let i=0;i<=100;i++){ const rr=rLo+(rHi-rLo)*i/100; pts.push([rr,v*v/rr]); }
    return {
      ok:true, model,
      answers:[
        {label:'角速度 ω',value:solFmt(omega),unit:'rad/s'},
        {label:'周期 T',value:solFmt(T),unit:'s'},
        {label:'频率 f',value:solFmt(f),unit:'Hz'},
        {label:'向心加速度 aₙ',value:solFmt(an),unit:'m/s²'},
        {label:'向心力 Fₙ',value:solFmt(Fn),unit:'N'},
        {label:'线速度 v',value:solFmt(v),unit:'m/s'}
      ],
      steps:[
        `角速度：ω = v/r = ${solFmt(v)}/${solFmt(r)} = ${solFmt(omega)} rad/s。`,
        `周期：T = 2π/ω = 2πr/v = ${solFmt(T)} s；频率 f = 1/T = ${solFmt(f)} Hz。`,
        `向心加速度：aₙ = v²/r = ω²r = ${solFmt(an)} m/s²，方向始终指向圆心。`,
        `向心力：Fₙ = maₙ = mv²/r = ${solFmt(Fn)} N，方向总指向圆心；向心力是按效果命名的力，由其他性质的力（或其合力）提供。`,
        `线速度与角速度关系：v = ωr = ${solFmt(omega)}×${solFmt(r)} = ${solFmt(v)} m/s。`
      ],
      main:{type:'circleSchematic',title:'圆周运动示意图（俯视）',r,v,omega,an,Fn,m},
      sub:{type:'xy',title:'向心加速度与半径的关系（v 不变）',xLabel:'轨道半径 r / m',yLabel:'向心加速度 aₙ / (m/s²)',series:[{name:'aₙ = v²/r',color:'#3F6D90',pts,width:2.4}],markers:[{x:r,y:an,label:'当前状态'}]},
      note:'匀速圆周运动的线速度大小不变、方向时刻改变；向心力不是“额外多出来”的力，而是由重力、弹力、摩擦力等的合力或分力提供。'
    };
  }
  if(model==='magnetic'){
    const q=Math.abs(P.q), m=P.m, v=P.v, B=P.B, alpha=Math.max(0,Math.min(360,Number(P.alpha==null?90:P.alpha)));
    if(!(q>0)||!(m>0)||!(v>0)||!(B>0)) return solResultError('电荷量 q、质量 m、速度 v、磁感应强度 B 都需要大于 0。');
    const r=m*v/(q*B), T=2*Math.PI*m/(q*B), f=1/T, omega=q*B/m, F=q*v*B;
    const tArc=(alpha/360)*T, chord=2*r*Math.sin(solRad(alpha/2));
    const isNeg=/电子|负电荷|带负电/.test(solTEXT||'');
    const fieldOut=/向外/.test(solTEXT||'');
    const dir=(fieldOut?-1:1)*(isNeg?-1:1);
    const full=[]; for(let i=0;i<=160;i++){ const ph=2*Math.PI*i/160; full.push([r*Math.sin(ph), dir*r*(1-Math.cos(ph))]); }
    const arc=[]; const end=alpha>=359.9?160:Math.max(2,Math.round(160*alpha/360));
    for(let i=0;i<=end;i++){ const ph=solRad(alpha)*i/end; arc.push([r*Math.sin(ph), dir*r*(1-Math.cos(ph))]); }
    const rPts=[]; for(let i=0;i<=100;i++){ const BB=B*0.3+i*(B*3-B*0.3)/100; rPts.push([BB,m*v/(q*BB)]); }
    const markers=[{x:0,y:0,label:'入射点'}];
    if(alpha<359.9 && alpha>0){ const ph=solRad(alpha); markers.push({x:r*Math.sin(ph),y:dir*r*(1-Math.cos(ph)),label:'出射点'}); }
    return {
      ok:true, model,
      answers:[
        {label:'轨迹半径 r',value:solFmt(r),unit:'m'},
        {label:'回旋周期 T',value:solFmt(T),unit:'s'},
        {label:'回旋频率 f',value:solFmt(f),unit:'Hz'},
        {label:'角速度 ω',value:solFmt(omega),unit:'rad/s'},
        {label:'洛伦兹力 F',value:solFmt(F),unit:'N'},
        {label:Number(alpha)>=359.9?'运动一周时间':'转过 α='+solFmt(alpha)+'° 所用时间',value:solFmt(tArc),unit:'s'},
        {label:'对应弦长',value:solFmt(chord),unit:'m'}
      ],
      steps:[
        `粒子垂直磁场射入，洛伦兹力始终与速度垂直，提供向心力：qvB = mv²/r，得 r = mv/(qB) = ${solFmt(r)} m。`,
        `周期由回旋周期公式：T = 2πm/(qB) = ${solFmt(T)} s；频率 f = 1/T = ${solFmt(f)} Hz；角速度 ω = qB/m = ${solFmt(omega)} rad/s。`,
        `洛伦兹力大小：F = qvB = ${solFmt(F)} N；洛伦兹力不做功，粒子速度大小保持不变。`,
        `若轨迹对应圆心角（偏转角）α = ${solFmt(alpha)}°，运动时间 t = (α/360°)T = ${solFmt(tArc)} s；弦长 L = 2r sin(α/2) = ${solFmt(chord)} m。`,
        `方向判断：假设磁场垂直纸面向${fieldOut?'外':'里'}，${isNeg?'粒子带负电':'粒子带正电'}，由左手定则确定洛伦兹力方向；因变量取电荷量绝对值计算，负号只影响偏转方向。`
      ],
      main:{type:'xy',title:'磁场中的圆弧轨迹（等比例）',xLabel:'x / m',yLabel:'y / m',equalAspect:true,bg:'fieldInto',series:[
        {name:'完整圆（辅助）',color:'#C9C1B3',pts:full,width:1.5,dash:[5,5]},
        {name:'实际轨迹',color:'#0071E3',pts:arc,width:2.8}
      ],markers},
      sub:{type:'xy',title:'轨迹半径随磁感应强度变化（v、m、q 不变）',xLabel:'磁感应强度 B / T',yLabel:'半径 r / m',series:[{name:'r = mv/(qB)',color:'#3F6D90',pts:rPts,width:2.4}],markers:[{x:B,y:r,label:'当前状态'}]},
      note:'轨迹按“入射点、初速度方向水平向右、磁场垂直纸面”绘制；若题目给出的初速度方向或磁场方向不同，图形可整体旋转或镜像，但 r、T 等大小不变。'
    };
  }
  if(model==='electric'){
    const q=Math.abs(P.q), m=P.m, v0=P.v0, U=P.U, d=P.d, L=P.L;
    if(!(q>0)||!(m>0)||!(v0>0)||!(d>0)||!(L>0)) return solResultError('电荷量 q、质量 m、初速度 v₀、板间距 d、板长 L 需大于 0；电压 U 可为 0。');
    if(!(U>=0)) return solResultError('板间电压 U 需不小于 0（电压为 0 时粒子匀速直线通过）。');
    const E=U/d, a=q*E/m, t=L/v0, y=0.5*a*t*t, vy=a*t, theta=solDeg(Math.atan2(vy,v0)), v=Math.hypot(v0,vy);
    const hit=Math.abs(y)>d/2;
    const traj=[]; for(let i=0;i<=100;i++){ const x=L*i/100; const tt=x/v0; traj.push([x, 0.5*a*tt*tt]); }
    const vyPts=[], vPts=[]; for(let i=0;i<=80;i++){ const tt=t*i/80; vyPts.push([tt,a*tt]); vPts.push([tt,Math.hypot(v0,a*tt)]); }
    return {
      ok:true, model,
      answers:[
        {label:'板间电场强度 E = U/d',value:solFmt(E),unit:'V/m'},
        {label:'加速度 a = qE/m',value:solFmt(a),unit:'m/s²'},
        {label:'板间运动时间 t = L/v₀',value:solFmt(t),unit:'s'},
        {label:'偏转位移 y = ½at²',value:solFmt(y),unit:'m'},
        {label:'离开时竖直速度 v_y = at',value:solFmt(vy),unit:'m/s'},
        {label:'偏转角 θ（tanθ = v_y/v₀）',value:solFmt(theta,2),unit:'°'},
        {label:'离开时合速度 v',value:solFmt(v),unit:'m/s'}
      ],
      steps:[
        `板间匀强电场：E = U/d = ${solFmt(U)}/${solFmt(d)} = ${solFmt(E)} V/m。`,
        `沿初速度方向不受力，做匀速直线运动：t = L/v₀ = ${solFmt(L)}/${solFmt(v0)} = ${solFmt(t)} s。`,
        `沿电场方向做初速度为 0 的匀加速运动：a = qE/m = ${solFmt(a)} m/s²；y = ½at² = ${solFmt(y)} m。`,
        `离开电场时竖直分速度 v_y = at = ${solFmt(vy)} m/s；tanθ = v_y/v₀ = ${solFmt(vy/v0,4)}，θ = ${solFmt(theta,2)}°；合速度 v = √(v₀² + v_y²) = ${solFmt(v)} m/s。`,
        hit?`注意：计算出的偏转位移 |y| = ${solFmt(Math.abs(y))} m > d/2 = ${solFmt(d/2)} m，粒子可能已经打在极板上；实际偏转位移与离开速度需按打到极板时的位置重新计算。`:`检验：偏转位移 |y| = ${solFmt(Math.abs(y))} m < d/2 = ${solFmt(d/2)} m，粒子能顺利穿出电场。`
      ],
      main:{type:'xy',title:'偏转轨迹（纵轴放大观察）',xLabel:'水平位移 x / m',yLabel:'竖直位移 y / m',equalAspect:false,guides:[{y:d/2,label:'上极板'},{y:-d/2,label:'下极板'}],series:[{name:'轨迹',color:'#0071E3',pts:traj,width:2.8},{name:'中轴线',color:'#C9C1B3',pts:[[0,0],[L,0]],width:1.4,dash:[5,5]}],markers:[{x:0,y:0,label:'射入点'},{x:L,y:y,label:'出射点'}]},
      sub:{type:'xy',title:'速度—时间图像',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[
        {name:'v_y = at',color:'#FF6B2C',pts:vyPts,width:2.4},
        {name:'合速度 v',color:'#3F6D90',pts:vPts,width:2.4},
        {name:'v_x = v₀（不变）',color:'#8C9B91',pts:[[0,v0],[t,v0]],width:1.8,dash:[5,5]}
      ]},
      note:'忽略重力与相对论效应；假设电场仅存在于两板之间且刚好从板间中线射入。为便于观察，轨迹图纵轴经过放大，横纵坐标并非等比例。'
    };
  }
  if(model==='spring'){
    const {m,k,A}=P;
    if(!(m>0)||!(k>0)||!(A>0)) return solResultError('振子质量 m、劲度系数 k、振幅 A 都需要大于 0。');
    const omega=Math.sqrt(k/m), T=2*Math.PI/omega, f=1/T, vmax=A*omega, amax=A*omega*omega;
    const xPts=[], vPts=[]; for(let i=0;i<=200;i++){ const tt=2*T*i/200; xPts.push([tt,A*Math.cos(omega*tt)]); vPts.push([tt,-A*omega*Math.sin(omega*tt)]); }
    return {
      ok:true, model,
      answers:[
        {label:'角频率 ω',value:solFmt(omega),unit:'rad/s'},
        {label:'振动周期 T',value:solFmt(T),unit:'s'},
        {label:'频率 f',value:solFmt(f),unit:'Hz'},
        {label:'最大速度 v_max = Aω',value:solFmt(vmax),unit:'m/s'},
        {label:'最大加速度 a_max = Aω²',value:solFmt(amax),unit:'m/s²'},
        {label:'位移方程（从最大位移处计时）',value:`x = ${solFmt(A)}cos(${solFmt(omega)}t)`,unit:'m'}
      ],
      steps:[
        `弹簧振子回复力 F = −kx，由牛顿第二定律得 a = −(k/m)x，运动为简谐运动；角频率 ω = √(k/m) = ${solFmt(omega)} rad/s。`,
        `周期 T = 2π/ω = 2π√(m/k) = ${solFmt(T)} s；频率 f = 1/T = ${solFmt(f)} Hz。`,
        `经过平衡位置时速度最大：v_max = Aω = ${solFmt(vmax)} m/s；在最大位移处速度为零。`,
        `最大位移处回复力和加速度最大：a_max = Aω² = (k/m)A = ${solFmt(amax)} m/s²。`,
        `取 t=0 时振子在正向最大位移处，则 x = A cos(ωt)、v = −Aω sin(ωt)、a = −Aω² cos(ωt)。`
      ],
      main:{type:'xy',title:'位移—时间图像（两个周期）',xLabel:'时间 t / s',yLabel:'位移 x / m',series:[{name:'x = A cos(ωt)',color:'#0071E3',pts:xPts,width:2.6}]},
      sub:{type:'xy',title:'速度—时间图像（两个周期）',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[{name:'v = −Aω sin(ωt)',color:'#FF6B2C',pts:vPts,width:2.4}]},
      note:'取水平面光滑、弹簧质量不计，初始时刻（t=0）振子位于正向最大位移处；若从平衡位置或其它位置开始计时，函数形式会相应变为 sin 或带初相形式。'
    };
  }
  if(model==='kinematics'){
    const {v0,a,t}=P;
    if(!(t>0)) return solResultError('运动时间 t 需要大于 0。');
    const x=v0*t+0.5*a*t*t, v=v0+a*t, avg=(v0+v)/2;
    const xPts=[],vPts=[]; for(let i=0;i<=100;i++){ const tt=t*i/100; xPts.push([tt,v0*tt+0.5*a*tt*tt]); vPts.push([tt,v0+a*tt]); }
    return {
      ok:true, model,
      answers:[
        {label:'位移 x = v₀t + ½at²',value:solFmt(x),unit:'m'},
        {label:'末速度 v = v₀ + at',value:solFmt(v),unit:'m/s'},
        {label:'平均速度',value:solFmt(avg),unit:'m/s'},
        {label:'加速度 a',value:solFmt(a),unit:'m/s²'},
        {label:'速度变化量 Δv = at',value:solFmt(a*t),unit:'m/s'}
      ],
      steps:[
        `由匀变速直线运动速度公式：v = v₀ + at = ${solFmt(v0)} + ${solFmt(a)}×${solFmt(t)} = ${solFmt(v)} m/s。`,
        `由位移公式：x = v₀t + ½at² = ${solFmt(v0)}×${solFmt(t)} + ½×${solFmt(a)}×${solFmt(t)}² = ${solFmt(x)} m。`,
        `平均速度：v̄ = (v₀ + v)/2 = ${solFmt(avg)} m/s（仅对匀变速直线运动适用）。`,
        a<0?'加速度为负，说明加速度方向与初速度方向相反，物体做匀减速运动（若速度减为负，表示开始反向运动）。':'加速度为正，物体做匀加速直线运动（初速度为零时即为由静止开始的匀加速运动）。'
      ],
      main:{type:'xy',title:'位移—时间图像',xLabel:'时间 t / s',yLabel:'位移 x / m',series:[{name:'x = v₀t + ½at²',color:'#0071E3',pts:xPts,width:2.6}]},
      sub:{type:'xy',title:'速度—时间图像',xLabel:'时间 t / s',yLabel:'速度 v / (m/s)',series:[{name:'v = v₀ + at',color:'#FF6B2C',pts:vPts,width:2.4}]},
      note:'适用于加速度恒定的直线运动；v-t 图像与时间轴围成的面积等于位移，图线斜率等于加速度。若为刹车问题，需先判断物体何时停止，不能直接套用超过停止时间的公式。'
    };
  }
  return solResultError('暂不支持该模型。');
}
let solTEXT='';

/* ---------- 解析入口与 UI ---------- */
function solverAnalyzePhysics(text){
  solTEXT=String(text||'');
  SOLVER_UI.text=solTEXT;
  SOLVER_UI.ran=true;
  const model=detectPhysicsModel(solTEXT);
  SOLVER_UI.model=model;
  if(!model){ SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; return; }
  const ex=solExtractParams(model, solTEXT);
  SOLVER_UI.params=ex.params; SOLVER_UI.missing=ex.missing;
  SOLVER_UI.result=solverSolveModel(model, ex.params);
}
function solverDynamicHTML(res){
  if(!res) return '';
  if(!res.ok) return `<div class="solver-error"><b>暂时无法计算</b><p>${mathHTML(res.error||'参数有误')}</p><p class="solver-note">请检查下方参数是否为正数，并确认题目模型与所填数据一致。</p></div>`;
  return `
    <div class="solver-answer-grid">${res.answers.map(a=>`<div class="solver-answer"><span>${mathHTML(a.label)}</span><b>${mathHTML(a.value)}${a.unit?`<em>${esc(a.unit)}</em>`:''}</b></div>`).join('')}</div>
    <div class="solver-charts">
      <div class="solver-chart-card"><h4>${mathHTML(res.main.title)}</h4><canvas id="solverMain" class="solver-canvas" aria-label="${esc(res.main.title)}"></canvas><p>${esc(res.main.type==='xy'?'横、纵坐标均有刻度，单位见图轴标注；悬停读数可结合下方数据。':'示意图用于建立物理图景，具体数值见上方答案。')}</p></div>
      <div class="solver-chart-card"><h4>${mathHTML(res.sub.title)}</h4><canvas id="solverSub" class="solver-canvas" aria-label="${esc(res.sub.title)}"></canvas><p>图像由程序按公式逐点计算生成，可用于检查单调性、极值与变化趋势。</p></div>
    </div>
    <div class="solver-steps"><h4>解题步骤（自动生成，可对照题目规范书写）</h4><ol>${res.steps.map(s=>`<li>${mathHTML(s)}</li>`).join('')}</ol></div>
    <p class="solver-note">${mathHTML(res.note||'')}</p>`;
}
function solverPhysicsResultHTML(){
  if(!SOLVER_UI.ran) return `<div class="solver-empty"><span class="solver-empty-icon">${ic('sparkles',26)}</span><h3>粘贴一道物理题，生成轨迹与图像</h3><p>在左侧输入题干后点击“开始解析并生成轨迹”。程序会在本机识别平抛、斜抛、斜面、圆周运动、带电粒子在磁场/电场中的偏转、弹簧振子、匀变速直线运动等模型，抽取数据并实时画图。</p></div>`;
  if(!SOLVER_UI.model) return `<div class="solver-empty"><span class="solver-empty-icon">${ic('bulb',26)}</span><h3>还没有识别出物理模型</h3><p>请确认题干中包含模型关键词与数据，例如“水平抛出”“斜面倾角 θ=30°”“匀强磁场 B=0.01 T”“板间电压 U=100 V”等。也可以直接点击左侧的示例按钮。</p><div class="solver-empty-tags"><span>平抛 / 斜抛</span><span>斜面</span><span>圆周运动</span><span>磁场偏转</span><span>电场偏转</span><span>弹簧振子</span><span>匀变速直线</span></div></div>`;
  const meta=SOLVER_MODELS[SOLVER_UI.model];
  const missingHTML=SOLVER_UI.missing.length?`<div class="solver-missing">题干中未明确识别到：<b>${SOLVER_UI.missing.map(k=>esc(solverParamDef(SOLVER_UI.model,k).label)).join('、')}</b>，已填入常见默认值；可在下方直接修改，答案与图像会实时重算。</div>`:'';
  const paramsHTML=meta.params.map(d=>`<label class="solver-param"><span>${esc(d.label)}${d.unit?` / ${esc(d.unit)}`:''}</span><input type="text" inputmode="decimal" data-solver-param="${d.key}" value="${esc(solInputVal(SOLVER_UI.params[d.key]))}" autocomplete="off" spellcheck="false" aria-label="${esc(d.label)}"></label>`).join('');
  return `
    <div class="solver-result-head">
      <div><span class="eyebrow">自动识别结果</span><h3>${mathHTML(meta.name)}</h3><p>${mathHTML(meta.desc)}</p></div>
      <span class="solver-badge">${ic('sparkles',13)} 本地模型求解</span>
    </div>
    ${missingHTML}
    <div class="solver-params"><div class="solver-params-title">识别与可调参数 <span>修改任一数值，下方结果与图像实时更新</span></div><div class="solver-param-grid">${paramsHTML}</div></div>
    <div id="solverDynamic">${solverDynamicHTML(SOLVER_UI.result)}</div>`;
}
function renderSolverPhysics(){
  if(!SOLVER_UI.ran && !SOLVER_UI.text){ SOLVER_UI.text=SOLVER_SAMPLES[0].text; }
  if(!SOLVER_UI.ran){ solverAnalyze(SOLVER_UI.text); }
  const samples=SOLVER_SAMPLES.map(s=>`<button type="button" data-action="solver-sample" data-key="${s.key}">${s.label}</button>`).join('');
  return `
  <div class="page-head">
    <div>
      <div class="eyebrow">智能 · 解题</div>
      <h2>AI 解题工坊 · 物理轨迹与图像</h2>
      <p>把一道物理题粘贴进来，自动识别模型、抽取数据、按公式计算答案，并生成运动轨迹与 v-t / x-t 图像。还可以直接在结果里改参数，实时看图像如何变化。</p>
    </div>
    <div class="page-stats">
      <div class="pstat"><b>8</b><span>可识别物理模型</span></div>
      <div class="pstat"><b>2</b><span>自动生成图像</span></div>
      <div class="pstat"><b>0</b><span>题目上传 / 联网</span></div>
    </div>
  </div>
  <div class="solver-layout">
    <section class="solver-input-card card">
      <div class="solver-card-head"><h3>粘贴题目</h3><span class="solver-tag">支持公式与科学计数法，如 1.6×10^-19 C</span></div>
      <textarea id="solverText" class="solver-textarea" placeholder="例如：小球从离地面高 h=20 m 的平台边缘以初速度 v0=10 m/s 水平抛出，不计空气阻力，g 取 10 m/s²。求落地时间、水平射程和落地速度……" spellcheck="false">${esc(SOLVER_UI.text)}</textarea>
      <div class="solver-samples"><span>没想好粘贴什么？试试：</span>${samples}</div>
      <div class="solver-actions">
        <button type="button" class="btn btn-primary" data-action="solver-run">${ic('sparkles',16)} 开始解析并生成轨迹</button>
        <button type="button" class="btn ghost sm" data-action="solver-clear">清空</button>
        <span class="solver-hint">识别后可在结果区修改参数值</span>
      </div>
      <div class="solver-disclaimer"><b>说明：</b>这里不是云端通用 AI，而是<strong>本地物理模型识别与数值求解器</strong>——不联网、不上传题目、不编造答案。它能理解常见高中物理模型与参数表述；若题干表述很特殊或识别缺参数，请直接在结果区补充参数，或把题目拆成“模型 + 数据”的形式再试。</div>
    </section>
    <section class="solver-result-card card" id="solverPanel">${solverResultHTML()}</section>
  </div>
  <section class="solver-guide card">
    <div class="solver-guide-grid">
      <div><b>1. 识别模型</b><span>按关键词判断平抛、斜抛、斜面、圆周、磁场偏转、电场偏转、弹簧振子、匀变速直线八类模型。</span></div>
      <div><b>2. 抽取数据</b><span>从题干中读取 v₀、h、θ、μ、m、q、B、U、d、L、k、A 等量，并自动统一单位（cm→m、g→kg 等）。</span></div>
      <div><b>3. 计算与画图</b><span>按高中物理公式求解，逐步列出代入过程；同时用 Canvas 绘制轨迹、受力示意图或 v-t / x-t 图像。</span></div>
      <div><b>4. 改参数探究</b><span>修改任一参数，答案、轨迹与图像实时更新，适合用来验证“若初速度变为原来 2 倍，射程如何变化”等变式问题。</span></div>
    </div>
    <p class="solver-guide-note">使用建议：粘贴题目时保留数值、单位和关键词（如“水平抛出”“倾角”“磁感应强度”）；若题目有配图而文字未给全数据，请把图中数据一并输入。计算结果用于学习检查，正式考试请独立列式并注意单位和方向。</p>
  </section>`;
}
function solverAfterRenderPhysics(){
  requestAnimationFrame(()=>{ drawSolverPlots(); });
  if(SOLVER_UI.model && SOLVER_UI.params){
    solTEXT=SOLVER_UI.text||'';
  }
}
function solverUpdateDynamic(){
  if(!SOLVER_UI.model || !SOLVER_UI.params) return;
  const res=solverSolveModel(SOLVER_UI.model, SOLVER_UI.params);
  SOLVER_UI.result=res;
  const dyn=document.getElementById('solverDynamic'); if(!dyn) return;
  dyn.innerHTML=solverDynamicHTML(res);
  requestAnimationFrame(()=>{ drawSolverPlots(); });
}
function drawSolverPlots(){
  if(currentView!=='solver') return;
  const res=SOLVER_UI.result; if(!res || !res.ok) return;
  drawSolverSpec('solverMain',res.main);
  drawSolverSpec('solverSub',res.sub);
}
function handleSolverClickPhysics(el, action){
  if(action==='solver-run'){
    const ta=document.getElementById('solverText');
    solverAnalyze(ta?ta.value:'');
    renderView('solver'); return true;
  }
  if(action==='solver-sample'){
    const s=SOLVER_SAMPLES.find(x=>x.key===el.dataset.key)||SOLVER_SAMPLES[0];
    solverAnalyze(s.text); renderView('solver'); return true;
  }
  if(action==='solver-clear'){
    SOLVER_UI.text=''; SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; SOLVER_UI.ran=true;
    solTEXT='';
    renderView('solver'); return true;
  }
  return false;
}
function solverAfterInputPhysics(t){
  if(!t) return false;
  if(t.id==='solverText' && currentView==='solver'){ SOLVER_UI.text=t.value; return true; }
  if(t.dataset && t.dataset.solverParam && currentView==='solver' && SOLVER_UI.params){
    const key=t.dataset.solverParam; const v=solParseNum(t.value);
    if(v==null || !isFinite(v)) return true;
    SOLVER_UI.params[key]=v;
    solverUpdateDynamic();
    return true;
  }
  return false;
}

/* ---------- 通用图像与物理示意图绘制 ---------- */
function solverNiceStep(span,target){
  const raw=span/Math.max(1,target); if(!(raw>0)) return 1;
  const pow=Math.pow(10,Math.floor(Math.log10(raw))); const n=raw/pow; const f=n<=1?1:n<=2?2:n<=5?5:10;
  return f*pow;
}
function solverTick(v,step){
  const dec=Math.min(4,Math.max(0,-Math.floor(Math.log10(step))));
  const s=Number(v).toFixed(dec); return s==='-0'?'0':s;
}
function drawSolverSpec(canvasId,spec){
  const box=labCanvas(canvasId); if(!box||!spec) return;
  const {ctx,w,h}=box;
  if(spec.type==='inclineSchematic'){ drawSolverIncline(ctx,w,h,spec); return; }
  if(spec.type==='circleSchematic'){ drawSolverCircle(ctx,w,h,spec); return; }
  const series=spec.series||[];
  const pts=series.flatMap(s=>s.pts||[]);
  /* 参考线只用于确定 y 轴范围并横向画满绘图区，不参与 x 轴范围计算（否则短距离电场偏转会被拉到 0–1） */
  const guideYs=(spec.guides||[]).map(g=>Number(g.y)).filter(isFinite);
  if(spec.markers) spec.markers.forEach(m=>pts.push([m.x,m.y]));
  if(!pts.length && !guideYs.length){ ctx.fillStyle='#86868B'; ctx.font='13px "Noto Sans SC",sans-serif'; ctx.fillText('暂无图像数据',w/2-40,h/2); return; }
  let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
  pts.forEach(([x,y])=>{ if(!isFinite(x)||!isFinite(y)) return; if(x<xmin)xmin=x; if(x>xmax)xmax=x; if(y<ymin)ymin=y; if(y>ymax)ymax=y; });
  guideYs.forEach(y=>{ if(y<ymin)ymin=y; if(y>ymax)ymax=y; });
  if(!isFinite(xmin)){ xmin=-1; xmax=1; }
  if(!isFinite(ymin)){ ymin=-1; ymax=1; }
  if(xmax-xmin<1e-12){ xmin-=1; xmax+=1; }
  if(ymax-ymin<1e-12){ ymin-=1; ymax+=1; }
  if(spec.equalAspect){
    // 轨迹图保持横纵等比例，避免抛物线/圆弧被误看；在 padding 之前把邻近的零轴吸到 0
    const rawX=xmax-xmin, rawY=ymax-ymin;
    if(ymin>0 && ymin<rawY*0.5) ymin=0;
    if(xmin>0 && xmin<rawX*0.08) xmin=0;
  }
  const sx=(xmax-xmin), sy=(ymax-ymin);
  xmin-=sx*0.06; xmax+=sx*0.06; ymin-=sy*0.07; ymax+=sy*0.07;
  const legend=series.filter(s=>s.name);
  let legendRows=0;
  if(legend.length>1){
    ctx.save(); ctx.font='10.5px "Noto Sans SC",sans-serif';
    const maxLegendW=Math.max(120,(w-54-20)-78);
    let row=0,cur=0;
    legend.forEach(s=>{ const bw=19+ctx.measureText(s.name).width+14; if(cur+bw>maxLegendW && cur>0){ row++; cur=0; } cur+=bw; });
    legendRows=row+1; ctx.restore();
  }
  const L=54,R=20,T=18,B=legend.length>1?40+legendRows*16:40;
  const pw=w-L-R, ph=h-T-B;
  let plotL=L, plotT=T, plotW=pw, plotH=ph;
  const X=x=>plotL+(x-xmin)/(xmax-xmin)*plotW;
  const Y=y=>plotT+(ymax-y)/(ymax-ymin)*plotH;
  ctx.save();
  if(spec.equalAspect){
    const sc=Math.min(pw/(xmax-xmin), ph/(ymax-ymin));
    plotW=(xmax-xmin)*sc; plotH=(ymax-ymin)*sc;
    plotL=L+(pw-plotW)/2; plotT=T+(ph-plotH)/2;
  }
  // 背景（磁场×符号）
  if(spec.bg==='fieldInto'){
    ctx.strokeStyle='#D2D2D7'; ctx.lineWidth=1.2;
    for(let px=plotL+18;px<plotL+plotW-6;px+=34){
      for(let py=plotT+18;py<plotT+plotH-6;py+=34){
        ctx.beginPath(); ctx.moveTo(px-4,py-4); ctx.lineTo(px+4,py+4); ctx.moveTo(px+4,py-4); ctx.lineTo(px-4,py+4); ctx.stroke();
      }
    }
    ctx.fillStyle='#86868B'; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
    ctx.fillText('磁场 B 垂直纸面向里（×）', plotL+8, plotT+6);
  }
  const plotX=x=>plotL+(x-xmin)/(xmax-xmin)*plotW;
  const plotY=y=>plotT+(ymax-y)/(ymax-ymin)*plotH;
  // 网格
  const xs=solverNiceStep(xmax-xmin,8), ys=solverNiceStep(ymax-ymin,6);
  ctx.lineWidth=1;
  for(let x=Math.ceil(xmin/xs)*xs; x<=xmax+xs*0.001; x+=xs){
    const px=plotX(x); ctx.strokeStyle=Math.abs(x)<xs*0.001?'transparent':'#E8E8ED';
    ctx.beginPath(); ctx.moveTo(px,plotT); ctx.lineTo(px,plotT+plotH); ctx.stroke();
  }
  for(let y=Math.ceil(ymin/ys)*ys; y<=ymax+ys*0.001; y+=ys){
    const py=plotY(y); ctx.strokeStyle=Math.abs(y)<ys*0.001?'transparent':'#E8E8ED';
    ctx.beginPath(); ctx.moveTo(plotL,py); ctx.lineTo(plotL+plotW,py); ctx.stroke();
  }
  // 坐标轴
  ctx.strokeStyle='#86868B'; ctx.lineWidth=1.4;
  const axY=(0>=ymin&&0<=ymax)?plotY(0):plotT+plotH;
  const axX=(0>=xmin&&0<=xmax)?plotX(0):plotL;
  if(0>=ymin&&0<=ymax){ ctx.beginPath(); ctx.moveTo(plotL,plotY(0)); ctx.lineTo(plotL+plotW,plotY(0)); ctx.stroke(); }
  if(0>=xmin&&0<=xmax){ ctx.beginPath(); ctx.moveTo(plotX(0),plotT); ctx.lineTo(plotX(0),plotT+plotH); ctx.stroke(); }
  // 刻度
  ctx.fillStyle='#6E6E73'; ctx.font='11px "DM Mono",monospace';
  ctx.textAlign='center'; ctx.textBaseline='top';
  for(let x=Math.ceil(xmin/xs)*xs; x<=xmax+xs*0.001; x+=xs){
    if(Math.abs(x)<xs*0.001 && 0>=ymin&&0<=ymax) continue;
    ctx.fillText(solverTick(x,xs), plotX(x), Math.min(h-17,axY+5));
  }
  ctx.textAlign='right'; ctx.textBaseline='middle';
  for(let y=Math.ceil(ymin/ys)*ys; y<=ymax+ys*0.001; y+=ys){
    if(Math.abs(y)<ys*0.001 && 0>=xmin&&0<=xmax) continue;
    ctx.fillText(solverTick(y,ys), Math.max(L-6,axX-5), plotY(y));
  }
  // 轴标签
  ctx.fillStyle='#1D1D1F'; ctx.font='600 11.5px "Noto Sans SC",sans-serif';
  ctx.textAlign='right'; ctx.textBaseline='bottom'; ctx.fillText(spec.xLabel||'x', w-18, h-6);
  ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(spec.yLabel||'y', 10, 6);
  // 参考线（如极板）
  if(spec.guides) spec.guides.forEach(g=>{
    ctx.save(); ctx.strokeStyle='#C7C7CC'; ctx.lineWidth=1.3; ctx.setLineDash([5,5]);
    ctx.beginPath(); ctx.moveTo(plotL,plotY(g.y)); ctx.lineTo(plotL+plotW,plotY(g.y)); ctx.stroke(); ctx.restore();
    if(g.label){ ctx.fillStyle='#6E6E73'; ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom'; ctx.fillText(g.label, plotL+4, plotY(g.y)-3); }
  });
  // 曲线（裁剪到绘图区）
  ctx.save(); ctx.beginPath(); ctx.rect(plotL-1,plotT-1,plotW+2,plotH+2); ctx.clip();
  series.forEach(s=>{
    ctx.save(); ctx.strokeStyle=s.color||'#0071E3'; ctx.lineWidth=s.width||2.4; ctx.lineJoin='round'; ctx.lineCap='round';
    if(s.dash) ctx.setLineDash(s.dash);
    ctx.beginPath(); let started=false;
    (s.pts||[]).forEach(([x,y])=>{ if(!isFinite(x)||!isFinite(y)){ started=false; return; } const px=plotX(x),py=plotY(y); if(!started){ ctx.moveTo(px,py); started=true; } else ctx.lineTo(px,py); });
    ctx.stroke(); ctx.restore();
  });
  // 数据点标记
  if(spec.markers) spec.markers.forEach(m=>{
    if(!isFinite(m.x)||!isFinite(m.y)) return;
    const px=plotX(m.x), py=plotY(m.y);
    ctx.fillStyle='#0071E3'; ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(px,py,4.4,0,Math.PI*2); ctx.fill(); ctx.stroke();
    if(m.label){
      ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom';
      const tw=ctx.measureText(m.label).width+8; let lx=px+8, ly=py-7;
      if(lx+tw>plotL+plotW) lx=px-tw-8; if(ly<plotT+12) ly=py+19;
      ctx.fillStyle='rgba(255,255,255,.92)'; ctx.fillRect(lx-2,ly-12,tw,15);
      ctx.fillStyle='#0071E3'; ctx.fillText(m.label,lx,ly);
    }
  });
  ctx.restore();
  // 图例：放在绘图区下方的预留图例区，必要时换行，避免遮挡曲线与坐标刻度
  if(legend.length>1){
    ctx.save(); ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='bottom';
    const maxX=w-78; let row=0, curX=plotL;
    legend.forEach(s=>{
      const tw=ctx.measureText(s.name).width;
      const bw=19+tw+14;
      if(curX+bw>maxX && curX>plotL){ row++; curX=plotL; }
      const yy=h-22-(legendRows-1-row)*16;
      ctx.strokeStyle=s.color||'#0071E3'; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(curX,yy-4); ctx.lineTo(curX+15,yy-4); ctx.stroke();
      ctx.fillStyle='#4F4F54'; ctx.fillText(s.name,curX+19,yy);
      curX+=bw;
    });
    ctx.restore();
  }
  ctx.restore();
}
function drawSolverIncline(ctx,w,h,spec){
  const theta=Math.max(5,Math.min(85,Number(spec.theta)||30));
  const rad=theta*Math.PI/180;
  const baseY=h-46, leftX=62, rightX=w-68;
  const maxH=Math.min(h-95, 260); let triH=Math.tan(rad)*(rightX-leftX-90);
  let topY=baseY-triH; if(topY<28){ topY=28; triH=baseY-topY; }
  const topX=leftX+(rightX-90-leftX)*0.15;
  const P1={x:leftX+10,y:topY}, P2={x:rightX,y:baseY}, P3={x:leftX+10,y:baseY};
  // 地面与斜面
  ctx.save(); ctx.strokeStyle='#D7CFC0'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(24,baseY+2); ctx.lineTo(w-24,baseY+2); ctx.stroke();
  ctx.fillStyle='rgba(29,29,31,.06)'; ctx.beginPath(); ctx.moveTo(P1.x,P1.y); ctx.lineTo(P2.x,P2.y); ctx.lineTo(P3.x,P3.y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(P1.x,P1.y); ctx.lineTo(P2.x,P2.y); ctx.stroke();
  ctx.strokeStyle='#8A968F'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(P1.x,P1.y); ctx.lineTo(P3.x,P3.y); ctx.stroke();
  // 角度弧
  ctx.strokeStyle='#0071E3'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.arc(P2.x,P2.y,42,-Math.PI, -Math.PI+rad, false); ctx.stroke();
  ctx.fillStyle='#B4492A'; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText('θ = '+solFmt(theta)+'°',P2.x-46,baseY-14);
  // 物块在斜面上（取斜面约 30% 处）
  const t=0.28; const C={x:P1.x+(P2.x-P1.x)*t, y:P1.y+(P2.y-P1.y)*t};
  const dirx=(P2.x-P1.x)/Math.hypot(P2.x-P1.x,P2.y-P1.y), diry=(P2.y-P1.y)/Math.hypot(P2.x-P1.x,P2.y-P1.y);
  const nx=-diry, ny=dirx; // 垂直斜面向外（右上）
  const half=17;
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>({
    x:C.x + dirx*half*u + nx*half*v + nx*half + 0,
    y:C.y + diry*half*u + ny*half*v + ny*half + 0
  }));
  ctx.fillStyle='#F1E7D4'; ctx.strokeStyle='#2D4038'; ctx.lineWidth=2; ctx.beginPath(); corners.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)); ctx.closePath(); ctx.fill(); ctx.stroke();
  const center={x:C.x+nx*half, y:C.y+ny*half};
  // 力矢量（像素长度按比例但限幅）
  const Fg=spec.Fg||20, scale=Math.min(95/Math.max(Fg,1), 8);
  const gpx=Math.max(42,Math.min(88,(spec.Fg||20)*2.2));
  labArrow(ctx,center.x,center.y,center.x,center.y+Math.min(90,gpx+15),'#2D4038','G = mg',2.2);
  labArrow(ctx,center.x,center.y,center.x+nx*Math.min(90,50+ (spec.N||10)*1.6),center.y+ny*Math.min(90,50+ (spec.N||10)*1.6),'#3F6D90','N',2.2);
  if(spec.moving) labArrow(ctx,center.x,center.y,center.x-dirx*70,center.y-diry*70,'#0071E3','f = μN',2.2);
  // 沿斜面/垂直斜面分量虚线提示
  ctx.fillStyle='#6A766E'; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText(`m = ${solFmt(spec.m||1)} kg　a = ${spec.moving?solFmt(spec.a)+' m/s²':'0（静止）'}`, 18, 14);
  ctx.fillText(spec.moving?'物块下滑：摩擦力沿斜面向上':'静止：静摩擦力沿斜面向上，大小等于 mg sinθ', 18, 34);
  ctx.restore();
}
function drawSolverCircle(ctx,w,h,spec){
  const cx=w*0.46, cy=h*0.52, R=Math.min(w*0.25,h*0.31);
  ctx.save();
  ctx.fillStyle='rgba(29,29,31,.04)'; ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#1D1D1F'; ctx.lineWidth=2; ctx.setLineDash([6,5]); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
  // 圆心与半径
  ctx.fillStyle='#2D4038'; ctx.beginPath(); ctx.arc(cx,cy,4,0,Math.PI*2); ctx.fill();
  ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.fillStyle='#2D4038'; ctx.textAlign='left'; ctx.textBaseline='bottom'; ctx.fillText('O',cx+7,cy-4);
  ctx.strokeStyle='#7C8880'; ctx.lineWidth=1.3; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx,cy-R); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle='#4F5C55'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText('r = '+solFmt(spec.r)+' m',cx+R*0.22,cy-R*0.5-2);
  // 小球位于最上方
  const px=cx, py=cy-R;
  ctx.fillStyle='#0071E3'; ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(px,py,9,0,Math.PI*2); ctx.fill(); ctx.stroke();
  // 速度沿切线（向右）
  labArrow(ctx,px+10,py,px+10+Math.min(95,58+spec.v*7),py,'#1D1D1F','v = '+solFmt(spec.v)+' m/s',2.3);
  // 向心加速度/向心力指向圆心
  labArrow(ctx,px,py+12,px,py+12+Math.min(95,50+spec.an*10),'#0071E3','Fₙ = '+solFmt(spec.Fn)+' N',2.3);
  ctx.fillStyle='#6A766E'; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText(`m = ${solFmt(spec.m)} kg　ω = ${solFmt(spec.omega)} rad/s`, 18, 14);
  ctx.fillText('线速度沿切线方向，向心力始终指向圆心（俯视图）', 18, 34);
  ctx.restore();
}

/* ---------- 多学科扩展入口（由 app-solverx.js 提供实现） ---------- */
function solverAnalyze(text){
  if(typeof solverAnalyzeX==='function') return solverAnalyzeX(text);
  return solverAnalyzePhysics(text);
}
function solverResultHTML(){
  if(typeof solverResultHTMLX==='function') return solverResultHTMLX();
  return solverPhysicsResultHTML();
}
function renderSolver(){
  if(typeof renderSolverX==='function') return renderSolverX();
  return renderSolverPhysics();
}
function solverAfterRender(){
  if(typeof solverAfterRenderX==='function') return solverAfterRenderX();
  return solverAfterRenderPhysics();
}
function handleSolverClick(el, action){
  if(typeof handleSolverClickX==='function' && handleSolverClickX(el, action)) return true;
  return handleSolverClickPhysics(el, action);
}
function solverAfterInput(t){
  if(typeof solverAfterInputX==='function' && solverAfterInputX(t)) return true;
  return solverAfterInputPhysics(t);
}


/* ---- app-solverx.js ---- */
/* ================= AI 解题工坊 · 多学科本地引擎（数学 / 化学 / 生物 / 地理 / 英语 / 语文） ================= */
const SX_SUBJECTS=[
  {id:'auto', label:'自动识别', icon:'sparkles'},
  {id:'physics', label:'物理', icon:'lab'},
  {id:'math', label:'数学', icon:'curve'},
  {id:'chemistry', label:'化学', icon:'lab'},
  {id:'biology', label:'生物', icon:'knowledge'},
  {id:'geography', label:'地理', icon:'compass'},
  {id:'english', label:'英语', icon:'book'},
  {id:'chinese', label:'语文', icon:'cards'}
];
const SX_SAMPLES={
  math:[
    'y = x^2 - 5x + 6，求抛物线的开口方向、对称轴、顶点坐标、与 x 轴的交点及最小值。',
    'f(x) = x^3 - 3x^2 + 2x，求导数 f\'(x)、极值点、极值以及单调区间。',
    '等差数列中 a1=2，d=3，求第 10 项 a10 和前 10 项和 S10。',
    '三角形 ABC 中，a=7，b=5，C=60°，求边 c、三角形的面积和周长。'
  ],
  chemistry:[
    '配平化学方程式：Fe2O3 + CO -> Fe + CO2',
    '计算 H2SO4 的相对分子质量，并求各元素的质量分数。',
    '25℃ 时 0.01 mol/L 的 HCl 溶液中，求溶液的 pH。',
    'pH=2 的盐酸稀释 100 倍后，求稀释后溶液的 pH。'
  ],
  biology:[
    '基因型为 Aa 的豌豆自交（Aa × Aa），求子代的基因型比例和表现型比例。',
    'AaBb × AaBb 的个体杂交，求子代的表现型比例。',
    "DNA 编码链序列为 5'-ATGGCCTTACGGTAA-3'，求转录出的 mRNA 和翻译出的氨基酸序列。"
  ],
  geography:[
    '已知北京时间 14:00，求伦敦时间。',
    '当北京时间 8:00 时，纽约的区时是几点？',
    '北纬 30° 某地冬至日的正午太阳高度是多少？',
    '某山山麓海拔 0 m 处气温 20℃，山顶海拔 2000 m，按 0.6℃/100 m 计算山顶气温。',
    '在比例尺为 1:500000 的地图上，量得甲乙两地距离 4 cm，求实地距离。'
  ],
  english:[
    '用括号内动词的适当形式填空：He ______ (go) to school every day.',
    '用括号内动词的适当形式填空：She ______ (read) a book now.',
    '用括号内动词的适当形式填空：They ______ (visit) the museum yesterday.',
    '用括号内动词的适当形式填空：My sister ______ (take) the bus to school every morning.',
    'Learning to manage time is an important skill for senior high school students. Many students feel busy every day, but they do not know where their time goes. In my opinion, making a plan is the first step. If you write down three important tasks every morning, you will focus on the most important things. Besides, taking a short break after studying for forty minutes can help you keep clear.',
    'Time management is very good for students. I think it is very important to make a plan. Students can study hard and get good grades if they manage their time well. However, some students play games for a long time and finish homework late. We should use our time wisely.'
  ],
  chinese:[
    '时间的价值并不在于长度，而在于我们如何使用它。每天清晨，当我们翻开书本，新的可能便悄然展开。学习从来不是一蹴而就的事情，它需要日复一日的积累，也需要在困难面前保持耐心。有人害怕失败，于是迟迟不肯开始；有人却把每一次失误都当作路标，在反思中不断调整方向。真正的成长，往往发生在那些看似平凡的坚持里。愿我们都能珍惜当下，把每一段看似普通的日子，过成通向理想的台阶。',
    '在这个信息纷繁的时代，我们常常被各种声音裹挟，忘记了停下来倾听内心。其实，阅读经典作品便是一种回到原点的方式。书页之间，既有前人的智慧，也有我们对自身的追问。面对挫折时，不妨想想那些在逆境中仍然坚持的人；取得进步时，也要保持清醒，不让一时的成绩遮住更远的路。脚踏实地，方能行稳致远。'
  ]
};
const SOLVERX={mode:'auto', lastSubject:null, result:null};

function sxMeta(id){ return SX_SUBJECTS.find(s=>s.id===id)||SX_SUBJECTS[0]; }
function sxEffSubject(){ return SOLVERX.mode==='auto' ? SOLVERX.lastSubject : SOLVERX.mode; }
function sxFmt(v,d=3){
  if(v==null || !isFinite(v)) return '—';
  const a=Math.abs(v);
  if(a!==0 && (a<1e-3 || a>=1e6)){
    const p=v.toExponential(Math.max(0,d-1)).split('e');
    return `${String(Number(p[0])).replace(/\.?0+$/,'')}×10^${parseInt(p[1],10)}`;
  }
  return String(Number(Number(v).toFixed(d)));
}
function sxEsc(s){ return esc(String(s==null?'':s)); }
function sxRad(d){ return d*Math.PI/180; }
function sxDeg(r){ return r*180/Math.PI; }
function sxGcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a||1; }
function sxRatio(map){
  const keys=Object.keys(map).filter(k=>map[k]>0);
  if(!keys.length) return '';
  const vals=keys.map(k=>map[k]); let g=vals[0]; vals.forEach(v=>g=sxGcd(g,v));
  return keys.map(k=>`${k} ${map[k]/g}`).join(' : ');
}

/* ---------- 通用 Canvas 绘图 ---------- */
const SX_PAL={green:'#0071E3',green2:'#5AC8FA',blue:'#0A84FF',accent:'#FF6B2C',gold:'#AF52DE',ink:'#1D1D1F',muted:'#86868B',grid:'#E5E5EA',soft:'#F5F5F7'};
function sxDrawLineChart(id, o){
  const box=labCanvas(id); if(!box) return; const {ctx,w,h}=box;
  const pad={l:50,r:16,t:26,b:38};
  const xmin=o.xmin, xmax=o.xmax, ymin=o.ymin, ymax=o.ymax;
  const pw=Math.max(30,w-pad.l-pad.r), ph=Math.max(30,h-pad.t-pad.b);
  const X=x=>pad.l+(x-xmin)/(xmax-xmin)*pw, Y=y=>pad.t+(ymax-y)/(ymax-ymin)*ph;
  ctx.save();
  if(o.title){ ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(o.title,pad.l,8); }
  // grid
  const xstep=solverNiceStep(xmax-xmin,7), ystep=solverNiceStep(ymax-ymin,5);
  ctx.lineWidth=1; ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.fillStyle=SX_PAL.muted;
  for(let x=Math.ceil(xmin/xstep)*xstep; x<=xmax+xstep*.001; x+=xstep){
    const px=X(x); ctx.strokeStyle=Math.abs(x)<xstep*.001?'#C9C1B2':SX_PAL.grid; ctx.beginPath(); ctx.moveTo(px,pad.t); ctx.lineTo(px,pad.t+ph); ctx.stroke();
    ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(solverTick(x,xstep),px,pad.t+ph+5);
  }
  for(let y=Math.ceil(ymin/ystep)*ystep; y<=ymax+ystep*.001; y+=ystep){
    const py=Y(y); ctx.strokeStyle=Math.abs(y)<ystep*.001?'#C9C1B2':SX_PAL.grid; ctx.beginPath(); ctx.moveTo(pad.l,py); ctx.lineTo(pad.l+pw,py); ctx.stroke();
    ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(solverTick(y,ystep),pad.l-6,py);
  }
  if(ymin<0 && ymax>0){ ctx.strokeStyle='#9AA69F'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(pad.l,Y(0)); ctx.lineTo(pad.l+pw,Y(0)); ctx.stroke(); }
  if(xmin<0 && xmax>0){ ctx.strokeStyle='#9AA69F'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(X(0),pad.t); ctx.lineTo(X(0),pad.t+ph); ctx.stroke(); }
  if(o.vlines) o.vlines.forEach(v=>{ if(v.x<xmin||v.x>xmax) return; ctx.save(); ctx.setLineDash([4,4]); ctx.strokeStyle=v.color||SX_PAL.gold; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(X(v.x),pad.t); ctx.lineTo(X(v.x),pad.t+ph); ctx.stroke(); if(v.label){ ctx.fillStyle=v.color||SX_PAL.gold; ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(v.label,X(v.x)+3,pad.t+3); } ctx.restore(); });
  (o.series||[]).forEach(s=>{
    ctx.save(); ctx.strokeStyle=s.color||SX_PAL.green; ctx.lineWidth=s.width||2.4; if(s.dash) ctx.setLineDash(s.dash); ctx.lineJoin='round'; ctx.lineCap='round';
    let started=false; ctx.beginPath();
    for(let i=0;i<=520;i++){
      const x=xmin+(xmax-xmin)*i/520; let y; try{ y=s.fn(x); }catch(e){ y=NaN; }
      if(y==null || !isFinite(y) || y<ymin-((ymax-ymin)*100) || y>ymax+((ymax-ymin)*100)){ started=false; continue; }
      const yy=Math.max(pad.t-4,Math.min(pad.t+ph+4,Y(y)));
      if(!started){ ctx.moveTo(X(x),yy); started=true; } else ctx.lineTo(X(x),yy);
    }
    ctx.stroke(); ctx.restore();
  });
  (o.points||[]).forEach(p=>{
    if(!isFinite(p.x)||!isFinite(p.y)) return;
    if(p.x<xmin-1e-9||p.x>xmax+1e-9||p.y<ymin-1e-9||p.y>ymax+1e-9) return;
    ctx.save(); ctx.fillStyle=p.color||SX_PAL.accent; ctx.beginPath(); ctx.arc(X(p.x),Y(p.y),p.r||4,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=1.5; ctx.stroke();
    if(p.label){ ctx.fillStyle=p.color||SX_PAL.accent; ctx.font='600 10.5px "Noto Sans SC",sans-serif'; ctx.textAlign=p.dx&&p.dx<0?'right':'left'; ctx.textBaseline='bottom'; ctx.fillText(p.label,X(p.x)+(p.dx||6),Y(p.y)-6+(p.dy||0)); }
    ctx.restore();
  });
  if(o.legend && o.legend.length){
    let lx=pad.l+4; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.textBaseline='middle'; ctx.textAlign='left';
    o.legend.forEach((l,i)=>{ const ly=pad.t+10+i*15; ctx.fillStyle=l.color; ctx.fillRect(lx,ly-2,12,3); ctx.fillStyle=SX_PAL.ink; ctx.fillText(l.text,lx+17,ly); });
  }
  if(o.xLabel){ ctx.fillStyle=SX_PAL.muted; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.textAlign='right'; ctx.textBaseline='bottom'; ctx.fillText(o.xLabel,pad.l+pw,pad.t+ph-4); }
  ctx.restore();
}
function sxDrawBars(id, o){
  const box=labCanvas(id); if(!box) return; const {ctx,w,h}=box;
  const pad={l:46,r:14,t:28,b:46}; const items=o.items||[];
  if(o.title){ ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(o.title,pad.l,8); }
  const max=Math.max(0.0001, ...items.map(it=>Math.abs(it.value)), o.max||0);
  const pw=w-pad.l-pad.r, ph=h-pad.t-pad.b, bw=Math.min(64, pw/Math.max(1,items.length)*0.62);
  ctx.strokeStyle='#D9D2C4'; ctx.beginPath(); ctx.moveTo(pad.l,pad.t); ctx.lineTo(pad.l,pad.t+ph); ctx.lineTo(pad.l+pw,pad.t+ph); ctx.stroke();
  ctx.font='10.5px "Noto Sans SC",sans-serif';
  const step=solverNiceStep(max,4);
  for(let v=0; v<=max+step*.001; v+=step){ const py=pad.t+ph-v/max*ph; ctx.strokeStyle=SX_PAL.grid; ctx.beginPath(); ctx.moveTo(pad.l,py); ctx.lineTo(pad.l+pw,py); ctx.stroke(); ctx.fillStyle=SX_PAL.muted; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(solverTick(v,step),pad.l-6,py); }
  items.forEach((it,i)=>{
    const cx=pad.l+pw*(i+0.5)/Math.max(1,items.length); const bh=Math.max(1,Math.abs(it.value)/max*ph);
    ctx.fillStyle=it.color||SX_PAL.green; ctx.globalAlpha=it.alpha==null?1:it.alpha;
    const r=Math.min(6,bw/2); const x=cx-bw/2, y=pad.t+ph-bh;
    ctx.beginPath(); ctx.moveTo(x,pad.t+ph); ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.lineTo(x+bw-r,y); ctx.quadraticCurveTo(x+bw,y,x+bw,y+r); ctx.lineTo(x+bw,pad.t+ph); ctx.closePath(); ctx.fill(); ctx.globalAlpha=1;
    ctx.fillStyle=SX_PAL.ink; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom';
    ctx.fillText(it.valueLabel!=null?it.valueLabel:sxFmt(it.value,2),cx,y-4);
    ctx.fillStyle=SX_PAL.muted; ctx.font='10.5px "Noto Sans SC",sans-serif'; ctx.textBaseline='top';
    const lab=String(it.label||''); const maxChars=Math.max(2,Math.floor((pw/Math.max(1,items.length))/11));
    ctx.fillText(lab.length>maxChars?lab.slice(0,maxChars-1)+'…':lab,cx,pad.t+ph+6);
  });
}
function sxDrawDonut(id, o){
  const box=labCanvas(id); if(!box) return; const {ctx,w,h}=box;
  const items=(o.items||[]).filter(it=>it.value>0); const total=items.reduce((s,i)=>s+i.value,0)||1;
  if(o.title){ ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText(o.title,16,8); }
  const cx=w*0.34, cy=h*0.54, R=Math.min(w*0.28,h*0.34), r=R*0.58; let ang=-Math.PI/2;
  items.forEach((it,i)=>{
    const a=it.value/total*Math.PI*2; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,R,ang,ang+a); ctx.closePath(); ctx.fillStyle=it.color||[SX_PAL.green,SX_PAL.blue,SX_PAL.accent,SX_PAL.gold,'#7A5B8F'][i%5]; ctx.fill(); ang+=a;
  });
  ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fillStyle='#FFFFFF'; ctx.fill();
  ctx.fillStyle=SX_PAL.ink; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(o.center||'组成',cx,cy);
  const lx=cx+R+26, ly=Math.max(54,cy-items.length*9);
  items.forEach((it,i)=>{
    const y=ly+i*21; ctx.fillStyle=it.color||[SX_PAL.green,SX_PAL.blue,SX_PAL.accent,SX_PAL.gold,'#7A5B8F'][i%5]; ctx.fillRect(lx,y-5,11,11);
    ctx.fillStyle=SX_PAL.ink; ctx.font='11.5px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(`${it.label}  ${it.valueLabel!=null?it.valueLabel:((it.value/total*100).toFixed(1)+'%')}`,lx+17,y);
  });
}

/* ---------- 题目文字工具 ---------- */
function sxCleanEq(s){
  return String(s||'').replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\*\*/g,'^');
}
function sxParsePoly(expr){
  let s=sxCleanEq(expr);
  s=s.replace(/^(?:y|f\(x\)|g\(x\)|s\(x\))=/i,'');
  if(!s) return null;
  if(/[()]/.test(s)) return null;
  s=s.replace(/\*/g,'');
  if(/[^0-9xX.^+\-]/.test(s)) return null;
  const parts=s.match(/[+-]?[^+-]+/g); if(!parts) return null;
  const coef=[0,0,0,0,0,0,0,0,0];
  for(const part of parts){
    let sign=1, body=part;
    if(body[0]==='+'){ body=body.slice(1); } else if(body[0]==='-'){ sign=-1; body=body.slice(1); }
    if(!body) return null;
    let c=0, deg=0;
    let m=/^(\d*\.?\d*)x(?:\^(\d+))?$/i.exec(body);
    if(m){
      c=m[1]===''?1:Number(m[1]); deg=m[2]?parseInt(m[2],10):1;
      if(!isFinite(c) || !Number.isInteger(deg) || deg<0 || deg>=coef.length) return null;
    } else if(/^\d*\.?\d+$/.test(body)){
      c=Number(body); deg=0; if(!isFinite(c)) return null;
    } else return null;
    coef[deg]+=sign*c;
  }
  while(coef.length>1 && Math.abs(coef[coef.length-1])<1e-12) coef.pop();
  return coef;
}
function sxPolyFn(coef){ return x=>{ let s=0; for(let i=coef.length-1;i>=0;i--) s=s*x+coef[i]; return s; }; }
function sxPolyDeriv(coef){ if(coef.length<=1) return [0]; return coef.slice(1).map((c,i)=>c*(i+1)); }
function sxPolyText(coef){
  const parts=[];
  for(let i=coef.length-1;i>=0;i--){
    const c=coef[i]; if(Math.abs(c)<1e-12) continue;
    const sign=c<0?'−':(parts.length?' + ':'');
    const ac=Math.abs(c);
    let term;
    if(i===0) term=sxFmt(ac,3);
    else { const cs=Math.abs(ac-1)<1e-12?'':sxFmt(ac,3); term=cs+(i===1?'x':`x^${i}`); }
    parts.push(sign+term);
  }
  return parts.length?parts.join(''):'0';
}
function sxNiceY(fn,xmin,xmax,extra=[]){
  let lo=Infinity,hi=-Infinity;
  for(let i=0;i<=400;i++){ const x=xmin+(xmax-xmin)*i/400; let y; try{ y=fn(x); }catch(e){ y=NaN; } if(isFinite(y)&&Math.abs(y)<1e6){ lo=Math.min(lo,y); hi=Math.max(hi,y); } }
  extra.forEach(y=>{ if(isFinite(y)){ lo=Math.min(lo,y); hi=Math.max(hi,y); } });
  if(!isFinite(lo)||!isFinite(hi)){ lo=-5; hi=5; }
  const span=Math.max(1,hi-lo); lo-=span*0.14; hi+=span*0.14;
  // keep y=0 visible for functions near zero
  if(lo>0 && lo<hi*0.35) lo=Math.min(0,lo-span*0.2);
  return [lo,hi];
}
function sxResult(subject, name, desc, answers, steps, charts, note){
  return {ok:true, subject, name, desc, answers, steps, charts, note};
}
function sxError(subject, msg, examples){
  return {ok:false, subject, error:msg, examples:examples||[]};
}

/* ================= 数学引擎 ================= */
function sxSolveMath(text){
  const t=String(text||'').replace(/\r/g,' ').trim();
  if(!t) return sxError('math','请输入数学题，例如二次函数、导数、数列或解三角形。',SX_SAMPLES.math);
  // 1. 数列
  if(/(数列|等差|等比)/.test(t)){
    const a1m=/(?:a\s*[1₁]|首项)\s*(?:=|＝|为|是)\s*(-?\d+(?:\.\d+)?)/.exec(t);
    const dm=/(?:公差\s*d?|(?<![A-Za-z])d)\s*(?:=|＝|为|是)\s*(-?\d+(?:\.\d+)?)/.exec(t);
    const qm=/(?:公比\s*q?|(?<![A-Za-z])q)\s*(?:=|＝|为|是)\s*(-?\d+(?:\.\d+)?)/.exec(t);
    const nm=/(?:项数\s*n?|(?<![A-Za-z])n|a\s*(\d{1,2})|S\s*(\d{1,2}))\s*(?:=|＝|为|是)?\s*(\d{1,2})?/.exec(t);
    let n=10;
    const nExplicit=/(?:n|项数)\s*(?:=|＝|为|是)\s*(\d{1,3})/.exec(t);
    const reqMatches=[...t.matchAll(/\b[aS]\s*(\d{1,3})\b(?!\s*[=＝])/g)].map(m=>parseInt(m[1],10)).filter(v=>v>=2&&v<=60);
    if(nExplicit) n=parseInt(nExplicit[1],10); else if(reqMatches.length) n=Math.max(...reqMatches);
    if(!a1m) return sxError('math','数列题里没有找到首项 a1，请写成“a1=2，d=3，求 a10 和 S10”。',SX_SAMPLES.math);
    if(n<1 || n>60) n=10;
    const a1=Number(a1m[1]); const isGeo=!!qm || /等比/.test(t) && !dm;
    if(isGeo){
      if(!qm) return sxError('math','等比数列题里没有找到公比 q，请写成“a1=2，q=3，求 a5 和 S5”。',SX_SAMPLES.math);
      const q=Number(qm[1]); if(!isFinite(q)||q===0) return sxError('math','公比 q 不能为 0。',SX_SAMPLES.math);
      const an=a1*Math.pow(q,n-1); const Sn=Math.abs(q-1)<1e-12?a1*n:a1*(Math.pow(q,n)-1)/(q-1);
      const terms=[]; for(let i=1;i<=Math.min(n,12);i++) terms.push(a1*Math.pow(q,i-1));
      const steps=[`通项公式：aₙ = a₁·q^(n−1) = ${sxFmt(a1)}×${sxFmt(q)}^(${n}−1) = ${sxFmt(an,4)}。`,`求和公式：Sₙ = a₁(qⁿ−1)/(q−1) = ${sxFmt(a1)}×(${sxFmt(q)}^${n}−1)/(${sxFmt(q)}−1) = ${sxFmt(Sn,4)}。`,'公比 q 的符号决定数列正负交替；|q|<1 时项逐渐趋近于 0。'];
      const charts=[
        {title:'通项 aₙ 随 n 的变化（散点）',caption:'横轴为项数 n，纵轴为 aₙ；画图时只取前若干项便于观察趋势。',draw:(ctx,w,h,id)=>{}},
        {title:'前 n 项和 Sₙ 随 n 的变化',caption:'Sₙ 的增长方式反映等比数列“爆炸/收敛”的特征。',draw:()=>{}}
      ];
      const res=sxResult('math','等比数列',`首项 a₁=${sxFmt(a1)}，公比 q=${sxFmt(q)}，项数 n=${n}`, [
        {label:`第 ${n} 项 a${n}`,value:sxFmt(an,4)},
        {label:`前 ${n} 项和 S${n}`,value:sxFmt(Sn,4)},
        {label:'通项公式',value:`aₙ = ${sxFmt(a1)}·${sxFmt(q)}^(n−1)`}
      ], steps, charts, `前 ${Math.min(n,12)} 项：${terms.map(v=>sxFmt(v,3)).join('，')}${n>12?' …':''}`);
      res.customDraw=(ids)=>{
        let lo=Math.min(...terms,0), hi=Math.max(...terms,0), span=Math.max(1,hi-lo); if(lo>0) lo=0; if(hi<0) hi=0; lo-=span*.15; hi+=span*.15;
        const pts=terms.map((v,i)=>({x:i+1,y:v,label:''}));
        sxDrawLineChart(ids[0],{xmin:0.5,xmax:Math.min(n,12)+0.5,ymin:lo,ymax:hi,points:pts,series:[],xLabel:'项数 n',title:'aₙ = '+sxFmt(a1)+' × '+sxFmt(q)+'^(n−1)'});
        const sums=[]; let s=0; for(let i=1;i<=Math.min(n,12);i++){ s+=a1*Math.pow(q,i-1); sums.push({x:i,y:s}); }
        sxDrawLineChart(ids[1],{xmin:0.5,xmax:Math.min(n,12)+0.5,ymin:Math.min(0,...sums.map(p=>p.y))*1.15,ymax:Math.max(0,...sums.map(p=>p.y))*1.15,series:[{fn:x=>{ const k=Math.round(x); const i=Math.max(1,Math.min(Math.min(n,12),k)); let ss=0; for(let j=1;j<=i;j++) ss+=a1*Math.pow(q,j-1); return ss; },color:SX_PAL.blue}],points:sums,seriesLine:false,xLabel:'n',title:'前 n 项和 Sₙ'});
      };
      return res;
    } else {
      if(!dm) return sxError('math','等差数列题里没有找到公差 d，请写成“a1=2，d=3，求 a10 和 S10”。',SX_SAMPLES.math);
      const d=Number(dm[1]); const an=a1+(n-1)*d; const Sn=n*a1+n*(n-1)/2*d;
      const terms=[]; for(let i=1;i<=Math.min(n,12);i++) terms.push(a1+(i-1)*d);
      const steps=[`通项公式：aₙ = a₁+(n−1)d = ${sxFmt(a1)}+(${n}−1)×${sxFmt(d)} = ${sxFmt(an)}。`,`前 n 项和：Sₙ = n·a₁ + n(n−1)d/2 = ${n}×${sxFmt(a1)} + ${n}×${n-1}×${sxFmt(d)}/2 = ${sxFmt(Sn)}。`,`等差数列中 aₙ 是关于 n 的一次函数，Sₙ 是关于 n 的二次函数（常数项为 0）。`];
      const res=sxResult('math','等差数列',`首项 a₁=${sxFmt(a1)}，公差 d=${sxFmt(d)}，项数 n=${n}`,[
        {label:`第 ${n} 项 a${n}`,value:sxFmt(an)},
        {label:`前 ${n} 项和 S${n}`,value:sxFmt(Sn)},
        {label:'通项公式',value:`aₙ = ${sxFmt(d)}n ${a1-d>=0?'+':'−'} ${sxFmt(Math.abs(a1-d))}`}
      ],steps,[{title:'通项 aₙ 的散点与直线',caption:'',draw:()=>{}},{title:'前 n 项和 Sₙ 的二次增长',caption:'',draw:()=>{}}],
      `前 ${Math.min(n,12)} 项：${terms.map(v=>sxFmt(v,3)).join('，')}${n>12?' …':''}`);
      res.customDraw=(ids)=>{
        const lo=Math.min(...terms,0), hi=Math.max(...terms,0), sp=Math.max(1,hi-lo);
        sxDrawLineChart(ids[0],{xmin:0.5,xmax:Math.min(n,12)+0.5,ymin:lo-sp*.2,ymax:hi+sp*.2,points:terms.map((v,i)=>({x:i+1,y:v})),series:[{fn:x=>a1+(x-1)*d,color:SX_PAL.blue,dash:[4,4]}],xLabel:'n',title:`aₙ = ${sxFmt(a1)}+(n−1)×${sxFmt(d)}`});
        const S=i=>i*a1+i*(i-1)/2*d; const m=Math.min(n,12);
        sxDrawLineChart(ids[1],{xmin:0.5,xmax:m+0.5,ymin:Math.min(0,S(1),S(m))-Math.abs(S(m))*0.12,ymax:Math.max(0,S(1),S(m))*1.12||1,points:Array.from({length:m},(_,i)=>({x:i+1,y:S(i+1)})),series:[{fn:x=>S(x),color:SX_PAL.green}],xLabel:'n',title:'Sₙ = n·a₁ + n(n−1)d/2'});
      };
      return res;
    }
  }
  // 2. 解三角形
  if(/(三角形|△|ABC)/.test(t) && /(a|b|c|A|B|C)\s*[=＝]/.test(t) && /(面积|周长|边|角|sin|cos)/.test(t)){
    const vals={}; const re=/(?:^|[^A-Za-z])([abcABC])\s*[=＝]\s*([0-9]+(?:\.[0-9]+)?)\s*(°|度)?/g; let m;
    while((m=re.exec(t))){ let v=Number(m[2]); if(/[ABC]/.test(m[1]) && !m[3] && v<=Math.PI) v=sxDeg(v); vals[m[1]]=v; }
    const A=vals.A, B=vals.B, C=vals.C; let a=vals.a, b=vals.b, c=vals.c;
    const knownAngles=[['A',A],['B',B],['C',C]].filter(x=>x[1]!=null);
    const knownSides=[['a',a],['b',b],['c',c]].filter(x=>x[1]!=null);
    let angA=A, angB=B, angC=C; let solvedThird=null;
    if(knownSides.length>=2 && knownAngles.length>=1){
      const ang=knownAngles[0][0]; const v=knownAngles[0][1];
      let s1,s2,opp;
      if(ang==='A'){ s1=b; s2=c; opp='a'; } else if(ang==='B'){ s1=a; s2=c; opp='b'; } else { s1=a; s2=b; opp='c'; }
      if(s1!=null && s2!=null){
        const oppVal=Math.sqrt(s1*s1+s2*s2-2*s1*s2*Math.cos(sxRad(v)));
        if(opp==='a') a=oppVal; else if(opp==='b') b=oppVal; else c=oppVal;
        solvedThird={opp, ang, val:oppVal};
      }
    }
    if(a!=null && b!=null && c!=null){
      if(!(a>0&&b>0&&c>0) || a+b<=c || a+c<=b || b+c<=a) return sxError('math','这三条边不能构成三角形（不满足“任意两边之和大于第三边”），请检查边长数据。',SX_SAMPLES.math);
      const cosA=(b*b+c*c-a*a)/(2*b*c), cosB=(a*a+c*c-b*b)/(2*a*c), cosC=(a*a+b*b-c*c)/(2*a*b);
      if(Math.abs(cosA)>1.0001||Math.abs(cosB)>1.0001||Math.abs(cosC)>1.0001) return sxError('math','这三条边不能构成三角形，请检查边长数据。',SX_SAMPLES.math);
      angA=A!=null?A:sxDeg(Math.acos(cosA)); angB=B!=null?B:sxDeg(Math.acos(cosB)); angC=C!=null?C:sxDeg(Math.acos(cosC));
      const s=(a+b+c)/2; const areaSq=s*(s-a)*(s-b)*(s-c);
      if(!(areaSq>1e-9)) return sxError('math','三条边退化为一条直线，无法构成面积大于 0 的三角形，请检查边长数据。',SX_SAMPLES.math);
      const area=Math.sqrt(areaSq);
      const R=(a*b*c)/(4*area); const r=area/s;
      const steps=[];
      if(solvedThird) steps.push(`由余弦定理：${solvedThird.opp}² = 两邻边平方和 − 2×两邻边×cos${solvedThird.ang}，代入得 ${solvedThird.opp} ≈ ${sxFmt(solvedThird.val,3)}。`);
      else steps.push('已知三边，先用余弦定理求角：cos A=(b²+c²−a²)/(2bc)，其余两角同理。');
      steps.push(`三个内角约为：A≈${sxFmt(angA,2)}°，B≈${sxFmt(angB,2)}°，C≈${sxFmt(angC,2)}°（内角和 180°）。`);
      steps.push(`面积：S=½bc·sinA=½×${sxFmt(b,2)}×${sxFmt(c,2)}×sin${sxFmt(angA,2)}°≈${sxFmt(area,3)}；也可用海伦公式 S=√[p(p−a)(p−b)(p−c)]。`);
      steps.push(`外接圆半径 R=abc/(4S)≈${sxFmt(R,3)}，内切圆半径 r=S/p≈${sxFmt(r,3)}（p 为半周长）。`);
      const res=sxResult('math','解三角形',`已知 a=${sxFmt(a)}，b=${sxFmt(b)}，c=${sxFmt(c)} 及其对应角`,[
        {label:'第三边 / 三边',value:`a=${sxFmt(a,3)}，b=${sxFmt(b,3)}，c=${sxFmt(c,3)}`},
        {label:'三个内角',value:`A≈${sxFmt(angA,2)}°，B≈${sxFmt(angB,2)}°，C≈${sxFmt(angC,2)}°`},
        {label:'面积 S',value:sxFmt(area,3)},
        {label:'周长 L',value:sxFmt(a+b+c,3)}
      ],steps,[{title:'三角形示意图',caption:'',draw:()=>{}},{title:'三边长度对照',caption:'',draw:()=>{}}],`外接圆半径 R≈${sxFmt(R,3)}，内切圆半径 r≈${sxFmt(r,3)}。`);
      res.customDraw=(ids)=>{
        const box=labCanvas(ids[0]); if(box){
          const {ctx,w,h}=box;
          const Bx=0, By=0, Cx=a, Cy=0;
          const cosBv=(a*a+c*c-b*b)/(2*a*c); const xA=c*cosBv, yA=Math.sqrt(Math.max(0,c*c-xA*xA));
          const minX=Math.min(Bx,xA,Cx), maxX=Math.max(Bx,xA,Cx), minY=Math.min(By,yA,Cy), maxY=Math.max(By,yA,Cy);
          const sc=Math.min((w-120)/Math.max(1e-6,maxX-minX),(h-96)/Math.max(1e-6,maxY-minY));
          const ox=(w-(maxX-minX)*sc)/2, oy=(h-(maxY-minY)*sc)/2+16;
          const P=(x,y)=>[ox+(x-minX)*sc, oy+(y-minY)*sc];
          const [Bp,Bq]=P(Bx,By),[Cp,Cq]=P(Cx,Cy),[Ap,Aq]=P(xA,yA);
          ctx.save(); ctx.beginPath(); ctx.moveTo(Ap,Aq); ctx.lineTo(Bp,Bq); ctx.lineTo(Cp,Cq); ctx.closePath(); ctx.fillStyle='rgba(63,109,144,.12)'; ctx.fill(); ctx.strokeStyle=SX_PAL.green; ctx.lineWidth=2.4; ctx.stroke();
          ctx.fillStyle=SX_PAL.accent; [[Ap,Aq],[Bp,Bq],[Cp,Cq]].forEach(([x,y])=>{ ctx.beginPath(); ctx.arc(x,y,4,0,7); ctx.fill(); });
          ctx.fillStyle=SX_PAL.ink; ctx.font='600 13px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
          ctx.fillText('A',Ap,Aq-14); ctx.fillText('B',Bp-14,Bq+8); ctx.fillText('C',Cp+14,Cq+8);
          ctx.font='12px "Noto Sans SC",sans-serif'; ctx.fillStyle=SX_PAL.blue;
          const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
          let m1=mid([Bp,Bq],[Cp,Cq]); ctx.fillText(`a=${sxFmt(a,2)}`,m1[0],m1[1]+16);
          let m2=mid([Ap,Aq],[Cp,Cq]); ctx.fillText(`b=${sxFmt(b,2)}`,m2[0]+22,m2[1]);
          let m3=mid([Ap,Aq],[Bp,Bq]); ctx.fillText(`c=${sxFmt(c,2)}`,m3[0]-24,m3[1]);
          ctx.font='11px "Noto Sans SC",sans-serif'; ctx.fillStyle=SX_PAL.muted; ctx.textAlign='left'; ctx.fillText(`A≈${sxFmt(angA,1)}°  B≈${sxFmt(angB,1)}°  C≈${sxFmt(angC,1)}°`,14,h-12);
          ctx.restore();
        }
        sxDrawBars(ids[1],{title:'三条边的长度（同一比例尺比较）',items:[{label:'a',value:a,color:SX_PAL.green},{label:'b',value:b,color:SX_PAL.blue},{label:'c',value:c,color:SX_PAL.accent}]});
      };
      return res;
    }
    return sxError('math','解三角形需要至少三条边（SSS）或“两边及其夹角”（SAS），例如“a=7，b=5，C=60°”。',SX_SAMPLES.math);
  }
  // 3. 函数 / 方程
  let expr=null;
  const ym=/(?:y|f\s*\(\s*x\s*\)|g\s*\(\s*x\s*\))\s*[=＝]\s*([^\u4e00-\u9fa5，。；;,\n]+)/i.exec(t);
  if(ym) expr=ym[1].trim();
  if(!expr){
    const em=/([0-9xX\^\.\-\+*/\s()²³]+?)\s*[=＝]\s*0(?:\D|$)/.exec(t);
    if(em) expr=em[1].trim();
  }
  if(expr){
    const coef=sxParsePoly(expr);
    if(coef && coef.length>=2){
      const deg=coef.length-1; const fn=sxPolyFn(coef);
      if(deg===1){
        const k=coef[1], b=coef[0]; const root=-b/k;
        const steps=[`令 y=0：${sxFmt(k)}x ${b>=0?'+':'−'} ${sxFmt(Math.abs(b))}=0，解得 x=${sxFmt(root,4)}。`,`一次函数 y=kx+b 中斜率 k=${sxFmt(k)}，${k>0?'函数在 R 上单调递增':'函数在 R 上单调递减'}；与 y 轴交于 (0, ${sxFmt(b)})。`];
        const res=sxResult('math','一次函数与一元一次方程',`解析式：y = ${sxPolyText(coef)}`,[
          {label:'斜率 k',value:sxFmt(k)},{label:'零点',value:`x = ${sxFmt(root,4)}`},{label:'y 轴截距',value:`(0, ${sxFmt(b)})`},{label:'单调性',value:k>0?'R 上递增':'R 上递减'}
        ],steps,[{title:'函数图像与零点',caption:'',draw:()=>{}},{title:'函数值表（图像辅助）',caption:'',draw:()=>{}}],'一次函数图像是一条直线，斜率决定倾斜方向与陡峭程度。');
        res.customDraw=(ids)=>{
          const span=Math.max(3,Math.abs(root)*1.5+2); const xmin=Math.min(-2,root-2)-span*0.2, xmax=Math.max(2,root+2)+span*0.2;
          const ymin=Math.min(fn(xmin),fn(xmax),0)-1, ymax=Math.max(fn(xmin),fn(xmax),0)+1;
          sxDrawLineChart(ids[0],{xmin,xmax,ymin,ymax,series:[{fn,color:SX_PAL.green}],points:[{x:root,y:0,label:`零点 (${sxFmt(root,2)}, 0)`},{x:0,y:b,label:`(0, ${sxFmt(b,2)})`,color:SX_PAL.blue}],title:`y = ${sxPolyText(coef)}`});
          sxDrawBars(ids[1],{title:'x 取整数时的函数值 y',items:[-2,-1,0,1,2,3].map(x=>({label:`x=${x}`,value:fn(x),color:Math.abs(fn(x))<1e-9?SX_PAL.accent:SX_PAL.blue})),max:Math.max(...[-2,-1,0,1,2,3].map(x=>Math.abs(fn(x))),1)});
        };
        return res;
      }
      if(deg===2){
        const a=coef[2], b=coef[1], c=coef[0]; const D=b*b-4*a*c; const xv=-b/(2*a), yv=fn(xv);
        let rootsTxt, roots=[];
        if(D>1e-10){ const r1=(-b-Math.sqrt(D))/(2*a), r2=(-b+Math.sqrt(D))/(2*a); roots=[Math.min(r1,r2),Math.max(r1,r2)]; rootsTxt=`x₁=${sxFmt(roots[0],4)}，x₂=${sxFmt(roots[1],4)}`; }
        else if(Math.abs(D)<=1e-10){ roots=[xv]; rootsTxt=`x₁=x₂=${sxFmt(xv,4)}`; }
        else rootsTxt='无实数根（Δ<0）';
        const tt=t.replace(/[−–—]/g,'-');
        let interval=null;
        const reBr=/[\[\(]\s*(-?\d+(?:\.\d+)?)\s*[,，]\s*(-?\d+(?:\.\d+)?)\s*[\]\)]/g; let mm;
        while((mm=reBr.exec(tt))){
          const pre=tt.slice(Math.max(0,mm.index-8),mm.index), post=tt.slice(mm.index+mm[0].length,mm.index+mm[0].length+4);
          if(/区间|定义域|在|∈|上/.test(pre+post)){
            const l=Number(mm[1]), r=Number(mm[2]);
            if(isFinite(l)&&isFinite(r)&&Math.abs(r-l)>1e-9){ interval=[Math.min(l,r),Math.max(l,r)]; break; }
          }
        }
        if(!interval){
          const ml=/(-?\d+(?:\.\d+)?)\s*(?:≤|<=)\s*x\s*(?:≤|<=)\s*(-?\d+(?:\.\d+)?)/.exec(tt);
          if(ml){ const l=Number(ml[1]), r=Number(ml[2]); if(isFinite(l)&&isFinite(r)&&Math.abs(r-l)>1e-9) interval=[Math.min(l,r),Math.max(l,r)]; }
        }
        const steps=[
          `整理成一般式 y=ax²+bx+c：a=${sxFmt(a)}，b=${sxFmt(b)}，c=${sxFmt(c)}。`,
          `判别式 Δ=b²−4ac=${sxFmt(b)}²−4×${sxFmt(a)}×${sxFmt(c)}=${sxFmt(D,4)}，${D>1e-10?'Δ>0，与 x 轴有两个交点':(Math.abs(D)<=1e-10?'Δ=0，与 x 轴相切':'Δ<0，与 x 轴无交点')}。`,
          D>1e-10?`求根公式 x=(−b±√Δ)/(2a)，得 ${rootsTxt}。`:(Math.abs(D)<=1e-10?`顶点落在 x 轴上：x=${sxFmt(xv,4)}。`:'方程无实数根。'),
          `对称轴 x=−b/(2a)=${sxFmt(xv,4)}，顶点 (${sxFmt(xv,4)}, ${sxFmt(yv,4)})；开口${a>0?'向上，值域 [':'向下，值域 (−∞, '}${sxFmt(yv,4)}${a>0?']':']'}。`
        ];
        let extFields=[{label:'最值',value:`${a>0?'最小值':'最大值'} ${sxFmt(yv,4)}`}];
        let intervalInfo=null;
        if(interval){
          const [l,r]=interval; const xvIn=xv>=l-1e-12&&xv<=r+1e-12;
          const cand=[l,r]; if(xvIn) cand.push(xv);
          const vals=cand.map(x=>fn(x)); const maxV=Math.max(...vals), minV=Math.min(...vals);
          const maxX=cand[vals.indexOf(maxV)], minX=cand[vals.indexOf(minV)];
          intervalInfo={l,r,xvIn,maxV,minV,maxX,minX};
          steps.push(`在区间 [${sxFmt(l)}, ${sxFmt(r)}] 上求最值：比较端点 f(${sxFmt(l)})=${sxFmt(fn(l),4)}、f(${sxFmt(r)})=${sxFmt(fn(r),4)}${xvIn?` 与顶点 f(${sxFmt(xv,4)})=${sxFmt(yv,4)}`:''}，得最大值 ${sxFmt(maxV,4)}（x=${sxFmt(maxX,4)}），最小值 ${sxFmt(minV,4)}（x=${sxFmt(minX,4)}）。`);
          extFields=[
            {label:`区间 [${sxFmt(l)}, ${sxFmt(r)}] 最大值`,value:`${sxFmt(maxV,4)}（x=${sxFmt(maxX,4)}）`},
            {label:`区间 [${sxFmt(l)}, ${sxFmt(r)}] 最小值`,value:`${sxFmt(minV,4)}（x=${sxFmt(minX,4)}）`}
          ];
        }
        const res=sxResult('math','二次函数与一元二次方程',`解析式：y = ${sxPolyText(coef)}`,[
          {label:'开口方向',value:a>0?'向上':'向下'},{label:'对称轴',value:`x = ${sxFmt(xv,4)}`},{label:'顶点坐标',value:`(${sxFmt(xv,4)}, ${sxFmt(yv,4)})`},{label:'判别式 Δ',value:sxFmt(D,4)},{label:'零点',value:rootsTxt},...extFields
        ],steps,[{title:'抛物线图像与关键点',caption:'',draw:()=>{}},{title:'导函数 f′(x) 与单调性',caption:'',draw:()=>{}}],`顶点式：y=${sxFmt(a)}（x${xv>=0?'−':'+'}${sxFmt(Math.abs(xv),4)}）²${yv>=0?'+':'−'}${sxFmt(Math.abs(yv),4)}；配方与公式法均可得到顶点。`+(intervalInfo?` 闭区间最值必须比较“区间端点函数值”和“区间内顶点函数值”，不能直接把全局顶点值当作答案。`:''));
        res.customDraw=(ids)=>{
          let xmin,xmax;
          if(intervalInfo){
            const {l,r}=intervalInfo; const spanI=Math.max(r-l,1); xmin=Math.min(l,xv)-spanI*0.14-0.4; xmax=Math.max(r,xv)+spanI*0.14+0.4;
          } else {
            const span=Math.max(3,Math.abs(xv)*1.1+3); xmin=xv-span; xmax=xv+span;
          }
          const pts=[];
          if(intervalInfo){
            const {l,r}=intervalInfo;
            pts.push({x:xv,y:yv,label:intervalInfo.xvIn?`顶点（区间内）(${sxFmt(xv,2)}, ${sxFmt(yv,2)})`:`顶点 (${sxFmt(xv,2)}, ${sxFmt(yv,2)})`,color:SX_PAL.accent});
            pts.push({x:l,y:fn(l),label:`左端点 x=${sxFmt(l,2)}`,color:SX_PAL.blue});
            pts.push({x:r,y:fn(r),label:`右端点 x=${sxFmt(r,2)}`,color:SX_PAL.blue});
          } else {
            pts.push({x:xv,y:yv,label:`顶点 (${sxFmt(xv,2)}, ${sxFmt(yv,2)})`,color:SX_PAL.accent});
            roots.forEach((r,i)=>pts.push({x:r,y:0,label:`x${i+1}=${sxFmt(r,2)}`,color:SX_PAL.blue,dy:i*12}));
          }
          const [ymin,ymax]=sxNiceY(fn,xmin,xmax,[0,yv,...roots.map(r=>fn(r)),...pts.map(p=>p.y)]);
          sxDrawLineChart(ids[0],{xmin,xmax,ymin,ymax,series:[{fn,color:SX_PAL.green}],points:pts,vlines:[{x:xv,label:'对称轴 x=−b/2a'},...(intervalInfo?[{x:intervalInfo.l,label:''},{x:intervalInfo.r,label:''}]:[])],title:`y = ${sxPolyText(coef)}${intervalInfo?`  [${sxFmt(intervalInfo.l)}, ${sxFmt(intervalInfo.r)}]`:''}`});
          const dfn=x=>2*a*x+b;
          const dSpan=Math.max(2,(xmax-xmin)*0.45);
          sxDrawLineChart(ids[1],{xmin:xv-dSpan,xmax:xv+dSpan,ymin:Math.min(dfn(xv-dSpan),dfn(xv+dSpan))-1,ymax:Math.max(dfn(xv-dSpan),dfn(xv+dSpan))+1,series:[{fn:dfn,color:SX_PAL.blue}],points:[{x:xv,y:0,label:'f′=0',color:SX_PAL.accent}],vlines:[{x:xv,label:a>0?'左减右增':'左增右减'}],title:'f′(x)=2ax+b'});
        };
        return res;
      }
      if(deg===3){
        const a=coef[3], b=coef[2], c=coef[1], d=coef[0]; const dcoef=sxPolyDeriv(coef); const dfn=sxPolyFn(dcoef); const dd=4*b*b-12*a*c;
        let crit=[];
        if(dd>1e-10){ const sd=Math.sqrt(dd); crit=[(-2*b-sd)/(6*a),(-2*b+sd)/(6*a)].sort((x,y)=>x-y); }
        else if(Math.abs(dd)<=1e-10) crit=[-b/(3*a)];
        const ext=crit.map(x=>({x,y:fn(x)}));
        const intervals=[];
        const pts=[-Infinity,...crit,Infinity];
        for(let i=0;i<pts.length-1;i++){
          const mid=(!isFinite(pts[i])?pts[i+1]-1:(!isFinite(pts[i+1])?pts[i]+1:(pts[i]+pts[i+1])/2));
          const sign=dfn(mid)>0?'增':'减';
          const L=!isFinite(pts[i])?'−∞':sxFmt(pts[i],3), R=!isFinite(pts[i+1])?'+∞':sxFmt(pts[i+1],3);
          intervals.push(`(${L}, ${R}) 上${sign}`);
        }
        const extText=ext.map((p,i)=>{
          const kind=dd>0?(a>0?(i===0?'极大值':'极小值'):(i===0?'极小值':'极大值')):'极值';
          return `x=${sxFmt(p.x,3)} 处取${kind} ${sxFmt(p.y,4)}`;
        }).join('；');
        const steps=[
          `f(x)=${sxPolyText(coef)}，求导得 f′(x)=${sxPolyText(dcoef)}。`,
          `令 f′(x)=0，解得驻点：${crit.length?crit.map(x=>'x='+sxFmt(x,4)).join('，'):'无实数驻点'}（判别式 Δ=${sxFmt(dd,2)}）。`,
          `用 f′(x) 的符号判断单调性：${intervals.join('；')}。`,
          ext.length?`极值：${extText}。`:'f′(x) 不变号，函数在 R 上单调。'
        ];
        const res=sxResult('math','三次函数与导数',`解析式：f(x) = ${sxPolyText(coef)}`,[
          {label:'导函数 f′(x)',value:sxPolyText(dcoef)},{label:'驻点',value:crit.length?crit.map(x=>'x='+sxFmt(x,4)).join('，'):'无'},{label:'极值',value:ext.length?ext.map(p=>`f(${sxFmt(p.x,3)})=${sxFmt(p.y,4)}`).join('；'):'无'},{label:'单调性',value:intervals.join('；')}
        ],steps,[{title:'f(x) 的图像与极值点',caption:'',draw:()=>{}},{title:'导函数 f′(x) 的符号（正负决定增减）',caption:'',draw:()=>{}}],'导数大于 0 的区间函数递增，导数小于 0 的区间函数递减；导数变号处取得极值。');
        res.customDraw=(ids)=>{
          const cmin=crit.length?Math.min(...crit):0, cmax=crit.length?Math.max(...crit):0; const span=Math.max(3,Math.abs(cmax-cmin)*1.5+2);
          const xmin=cmin-span, xmax=cmax+span; const [ymin,ymax]=sxNiceY(fn,xmin,xmax,[0,...ext.map(p=>p.y)]);
          sxDrawLineChart(ids[0],{xmin,xmax,ymin,ymax,series:[{fn,color:SX_PAL.green}],points:ext.map(p=>({x:p.x,y:p.y,label:`(${sxFmt(p.x,2)}, ${sxFmt(p.y,2)})`,color:SX_PAL.accent})),vlines:crit.map(x=>({x,label:'x='+sxFmt(x,2)})),title:`f(x) = ${sxPolyText(coef)}`});
          const [dymin,dymax]=sxNiceY(dfn,xmin,xmax,[0]);
          sxDrawLineChart(ids[1],{xmin,xmax,ymin:dymin,ymax:dymax,series:[{fn:dfn,color:SX_PAL.blue}],points:crit.map(x=>({x,y:0,label:'f′=0',color:SX_PAL.accent})),title:`f′(x) = ${sxPolyText(dcoef)}`});
        };
        return res;
      }
    }
    // 一般表达式：尝试编译
    try{
      const f=window.__labx.compileMathExpr(expr); const xmin=-10,xmax=10; const [ymin,ymax]=sxNiceY(f,xmin,xmax,[0]);
      const roots=[]; let prevX=xmin, prevY; try{ prevY=f(prevX); }catch(e){ prevY=NaN; }
      for(let i=1;i<=800;i++){ const x=xmin+(xmax-xmin)*i/800; let y; try{ y=f(x); }catch(e){ y=NaN; } if(isFinite(prevY)&&isFinite(y)&&prevY*y<0){ let lo=prevX,hi=x; for(let k=0;k<40;k++){ const mid=(lo+hi)/2; let vm; try{ vm=f(mid); }catch(e){ vm=NaN; } if(isFinite(vm)&&prevY*vm<=0) hi=mid; else lo=mid; } roots.push(Number(((lo+hi)/2).toFixed(6))); } prevX=x; prevY=y; }
      const dfn=x=>{ const h=1e-5; return (f(x+h)-f(x-h))/(2*h); };
      const steps=[`将输入表达式整理为 f(x)=${expr}，在 [-10, 10] 上数值采样作图。`,`变号区间内用二分法搜索零点，共找到 ${roots.length} 个实根：${roots.length?roots.map(r=>sxFmt(r,5)).join('，'):'未找到变号零点（可能没有实根或零点为偶重根）'}。`,`f(0)=${sxFmt(f(0),5)}；函数图像与导函数图像可对照观察增减与极值。`];
      const res=sxResult('math','函数图像与零点（数值分析）',`f(x) = ${expr}`,[
        {label:'f(0)',value:sxFmt(f(0),5)},{label:'搜索到的零点',value:roots.length?roots.map(r=>sxFmt(r,5)).join('，'):'无变号零点'},{label:'f\'(0)（数值）',value:sxFmt(dfn(0),5)}
      ],steps,[{title:'f(x) 图像与零点',caption:'',draw:()=>{}},{title:'导函数 f′(x) 的数值图像',caption:'',draw:()=>{}}],'数值方法适用于任意可计算表达式；考试中的精确答案仍需因式分解、换元或导数分析得到。');
      res.customDraw=(ids)=>{
        sxDrawLineChart(ids[0],{xmin,xmax,ymin,ymax,series:[{fn:f,color:SX_PAL.green}],points:roots.map(r=>({x:r,y:0,label:''})),title:`f(x) = ${expr}`});
        const [dlo,dhi]=sxNiceY(dfn,xmin,xmax,[0]);
        sxDrawLineChart(ids[1],{xmin,xmax,ymin:dlo,ymax:dhi,series:[{fn:dfn,color:SX_PAL.blue}],title:'f′(x)（数值导数）'});
      };
      return res;
    }catch(e){ return sxError('math','无法解析这个表达式：'+e.message+'。目前支持多项式（如 x^3-3x^2+2x）和常见函数（sin、cos、ln、exp、sqrt 等）。',SX_SAMPLES.math); }
  }
  return sxError('math','没有识别到函数、方程、数列或三角形。请直接粘贴含“y=…”“x^2-5x+6=0”“等差/等比”“三角形”等关键词的题目。',SX_SAMPLES.math);
}

/* ================= 化学引擎 ================= */
function sxSolveChem(text){
  const t=String(text||'').replace(/\r/g,' ').trim();
  if(!t) return sxError('chemistry','请输入化学题，例如配平化学方程式、求摩尔质量或计算 pH。',SX_SAMPLES.chemistry);
  /* 先去掉 “(稀)”“(浓)”“(aq)” 等条件/状态标注，再进行方程匹配；公式本身的中文说明不影响配平 */
  const tc=t.replace(/[（(][^（）()]*[\u4e00-\u9fff][^（）()]*[）)]/g,'')
            .replace(/[（(]\s*(?:aq|s|l|g)\s*[）)]/gi,'');
  const eqm=/([A-Z][A-Za-z0-9()]*(?:\s*\+\s*[A-Z][A-Za-z0-9()]*)*)\s*(?:->|→|⟶|＝|=)\s*([A-Z][A-Za-z0-9()]*(?:\s*\+\s*[A-Z][A-Za-z0-9()]*)*)/.exec(tc);
  if(eqm && !/pH/i.test(tc)){
    const raw=eqm[0];
    const r=window.__labx.balanceChemicalEquation(raw);
    if(r.ok){
      const species=r.left.concat(r.right); const coef=r.coef;
      const counts=species.map(sp=>{ try{ return window.__labx.parseFormula(sp); }catch(e){ return {}; } });
      const elements=[...new Set(counts.flatMap(c=>Object.keys(c)))];
      const before={}, after={};
      elements.forEach(el=>{
        let L=0,R=0; r.left.forEach((sp,i)=>{ L+=(counts[i][el]||0)*coef[i]; }); r.right.forEach((sp,j)=>{ R+=(counts[i=r.left.length+j][el]||0)*coef[r.left.length+j]; });
        before[el]=L; after[el]=R;
      });
      const cleanExpr=r.expr.replace(/\s*=\s*/,' → ');
      const steps=[
        `写出反应物与生成物：${r.left.join(' + ')} → ${r.right.join(' + ')}。`,
        `设各物质化学计量数为未知数，按每种元素“反应前原子总数 = 反应后原子总数”列出守恒方程。`,
        `解线性方程组并化为最简正整数比，得到系数：${coef.join('、')}。`,
        `代回检查原子守恒：${elements.map(el=>`${el}: ${before[el]}=${after[el]}`).join('；')}。`
      ];
      const res=sxResult('chemistry','化学方程式配平',`配平结果：${cleanExpr}`,[
        {label:'配平系数（按顺序）',value:coef.join('、')},{label:'配平后的方程式',value:cleanExpr},{label:'涉及元素',value:elements.join('、')}
      ],steps,[{title:'反应前后各元素原子数对照',caption:'',draw:()=>{}},{title:'各物质化学计量数',caption:'',draw:()=>{}}],r.note||'配平依据是质量守恒定律：反应前后每种元素的原子种类与数目都不变。');
      res.customDraw=(ids)=>{
        sxDrawBars(ids[0],{title:'反应前后原子数（每组应相等）',items:elements.flatMap(el=>[{label:`${el} 前`,value:before[el],color:SX_PAL.green},{label:`${el} 后`,value:after[el],color:SX_PAL.blue}])});
        sxDrawBars(ids[1],{title:'各物质化学计量数',items:species.map((sp,i)=>({label:sp,value:coef[i],color:i<r.left.length?SX_PAL.green:SX_PAL.accent}))});
      };
      return res;
    } else if(/配平|化学方程式|->|→/.test(t)) {
      return sxError('chemistry','配平失败：'+(r.error||'请检查化学式写法'),['Fe2O3 + CO -> Fe + CO2','H2 + O2 -> H2O','KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O']);
    }
  }
  // pH / 浓度
  if(/pH|mol\s*\/\s*L/i.test(t)){
    const pHm=/pH\s*(?:=|＝|为|是)\s*([0-9]+(?:\.[0-9]+)?)/i.exec(t);
    const dilm=/(?:稀释|加水稀释)\s*(?:到)?\s*([0-9]+(?:\.[0-9]+)?)\s*倍/.exec(t);
    const concm=/([0-9]+(?:\.[0-9]+)?)\s*mol\s*\/\s*L/i.exec(t) || /(?:浓度|(?<![A-Za-z])c)\s*(?:=|＝|为|是)\s*([0-9]+(?:\.[0-9]+)?)/.exec(t);
    const isBase=/(NaOH|KOH|Ba\s*\(OH\)\s*_?2|Ba\(OH\)₂|氢氧化钡|碱|OH[−-]|氢氧根)/i.test(t);
    const isDiproticAcid=/H\s*_?2\s*SO\s*_?4|H₂SO₄|硫酸/i.test(t);
    const isDiBase=/Ba\s*\(OH\)\s*_?2|Ba\(OH\)₂|氢氧化钡/i.test(t);
    if(pHm && dilm){
      const pH0=Number(pHm[1]), k=Number(dilm[1]);
      if(!(k>0)) return sxError('chemistry','稀释倍数必须大于 0。',SX_SAMPLES.chemistry);
      const delta=Math.log10(k); const pH1=isBase?pH0-delta:pH0+delta;
      const cH0=Math.pow(10,-pH0), cH1=Math.pow(10,-pH1);
      const steps=[`稀释前 c(H⁺)=10^(−pH)=10^(−${sxFmt(pH0)})≈${sxFmt(cH0,3)} mol/L。`,`${isBase?'碱性溶液稀释前先求 c(OH⁻)=10^(pH−14)，稀释过程中 c(OH⁻) 稀释为原来的 1/'+sxFmt(k)+'，再换算回 pH。对于强碱，稀释后 pH 约减小 lg'+sxFmt(k)+'。':'强酸稀释 k 倍，c(H⁺) 变为原来的 1/k，pH 增大 lg k。'}` ,`本题稀释 ${sxFmt(k)} 倍：pH ≈ ${sxFmt(pH0)} ${isBase?'−':'+'} lg${sxFmt(k)} = ${sxFmt(pH1,3)}。`,`稀释后 c(H⁺)≈10^(−${sxFmt(pH1,3)})≈${sxFmt(cH1,3)} mol/L。`];
      const res=sxResult('chemistry','溶液的稀释与 pH',`pH=${sxFmt(pH0)} 的${isBase?'碱':'酸'}溶液稀释 ${sxFmt(k)} 倍`,[
        {label:'稀释前 c(H⁺)',value:sxFmt(cH0,3),unit:'mol/L'},{label:'稀释倍数 k',value:sxFmt(k)},{label:'稀释后 pH',value:sxFmt(pH1,3)},{label:'稀释后 c(H⁺)',value:sxFmt(cH1,3),unit:'mol/L'}
      ],steps,[{title:'pH 标尺：稀释前后',caption:'',draw:()=>{}},{title:'pH 随稀释倍数变化（取对数坐标）',caption:'',draw:()=>{}}],'常温下 Kw=c(H⁺)·c(OH⁻)=10⁻¹⁴；强酸每稀释 10 倍 pH 增大 1，强碱每稀释 10 倍 pH 减小 1（无限稀释时需考虑水的电离，pH 趋近 7）。');
      res.customDraw=(ids)=>{
        const box=labCanvas(ids[0]); if(box){
          const {ctx,w,h}=box; const L=36,R=w-24,y=h/2+10,bw=R-L;
          ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('pH 标尺（0 酸性 → 7 中性 → 14 碱性）',L,14);
          for(let i=0;i<=14;i++){ const x=L+bw*i/14; const hue=240-240*i/14; ctx.fillStyle=`hsl(${hue},62%,60%)`; ctx.fillRect(x,y-8,bw/14+0.5,16); if(i%2===0){ ctx.fillStyle=SX_PAL.muted; ctx.font='10px monospace'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(i),x,y+12); } }
          const mark=(p,col,lab,row)=>{ const xx=L+bw*Math.max(0,Math.min(14,p))/14; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(xx,y-16-row*24); ctx.lineTo(xx,y-9-row*24); ctx.stroke(); ctx.fillStyle=col; ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(lab,xx,y-18-row*24); };
          mark(pH0,SX_PAL.accent,`稀释前 pH=${sxFmt(pH0,2)}`,0); mark(pH1,SX_PAL.green,`稀释后 pH≈${sxFmt(pH1,2)}`,1);
        }
        const maxLog=Math.max(1,Math.log10(k)*1.3); const lxmax=maxLog;
        sxDrawLineChart(ids[1],{xmin:0,xmax:lxmax,ymin:Math.max(0,Math.min(pH0,pH1)-1.5),ymax:Math.min(14,Math.max(pH0,pH1)+1.5),series:[{fn:x=>isBase?pH0-x:pH0+x,color:SX_PAL.green}],points:[{x:0,y:pH0,label:'稀释前',color:SX_PAL.accent},{x:Math.log10(k),y:pH1,label:'稀释后',color:SX_PAL.blue}],title:'横轴为 lg(稀释倍数)',xLabel:'lg k'});
      };
      return res;
    }
    if(concm){
      const c=Number(concm[1]); if(!(c>0)) return sxError('chemistry','浓度必须大于 0。',SX_SAMPLES.chemistry);
      const factor=isBase?(isDiBase?2:1):(isDiproticAcid?2:1);
      const ionC=c*factor;
      const cH=isBase?1e-14/ionC:ionC, pH=-Math.log10(cH), cOH=1e-14/cH;
      let ionStep;
      if(isBase && isDiBase) ionStep=`Ba(OH)₂ 是二元强碱，完全电离：Ba(OH)₂ → Ba²⁺ + 2OH⁻，c(OH⁻)=2c=2×${sxFmt(c,3)}=${sxFmt(ionC,3)} mol/L；再由 Kw=c(H⁺)c(OH⁻) 求 c(H⁺)。`;
      else if(isBase) ionStep=`强碱完全电离，c(OH⁻)≈${sxFmt(ionC,3)} mol/L；再由 Kw=c(H⁺)c(OH⁻) 求 c(H⁺)。`;
      else if(isDiproticAcid) ionStep=`H₂SO₄ 是二元强酸，完全电离：H₂SO₄ → 2H⁺ + SO₄²⁻，c(H⁺)=2c=2×${sxFmt(c,3)}=${sxFmt(ionC,3)} mol/L。`;
      else ionStep=`强酸完全电离，c(H⁺)≈${sxFmt(ionC,3)} mol/L。`;
      const steps=[ionStep,`pH=−lg c(H⁺)=−lg(${sxFmt(cH,3)})=${sxFmt(pH,3)}。`,`c(OH⁻)=Kw/c(H⁺)=10⁻¹⁴/${sxFmt(cH,3)}≈${sxFmt(cOH,3)} mol/L。`];
      const res=sxResult('chemistry','强酸/强碱溶液的 pH',`${isBase?'碱性':'酸性'}溶液浓度 c=${sxFmt(c,4)} mol/L${factor>1?'（每摩尔电离出 '+factor+' mol '+(isBase?'OH⁻':'H⁺')+'）':''}`,[
        {label:'c(H⁺)',value:sxFmt(cH,3),unit:'mol/L'},{label:'pH',value:sxFmt(pH,3)},{label:'c(OH⁻)',value:sxFmt(cOH,3),unit:'mol/L'},{label:'溶液性质',value:pH<7?'酸性':(pH>7?'碱性':'中性')}
      ],steps,[{title:'pH 标尺定位',caption:'',draw:()=>{}},{title:'pH 随浓度变化（同类型强酸/强碱）',caption:'',draw:()=>{}}],'该结果按强酸/强碱完全电离、常温 Kw=10⁻¹⁴ 计算；弱酸弱碱还需考虑电离平衡。注意 H₂SO₄、Ba(OH)₂ 每摩尔分别电离出 2 mol H⁺、2 mol OH⁻。');
      res.customDraw=(ids)=>{
        const box=labCanvas(ids[0]); if(box){
          const {ctx,w,h}=box; const L=36,R=w-24,y=h/2+14,bw=R-L;
          ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('pH 标尺（0–14）',L,16);
          for(let i=0;i<=14;i++){ const x=L+bw*i/14; ctx.fillStyle=`hsl(${240-240*i/14},62%,60%)`; ctx.fillRect(x,y-9,bw/14+0.5,18); if(i%2===0){ ctx.fillStyle=SX_PAL.muted; ctx.font='10px monospace'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(i),x,y+13); } }
          const xx=L+bw*Math.max(0,Math.min(14,pH))/14; ctx.strokeStyle=SX_PAL.accent; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(xx,y-18); ctx.lineTo(xx,y+5); ctx.stroke(); ctx.fillStyle=SX_PAL.accent; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(`pH≈${sxFmt(pH,2)}`,xx,y-22);
        }
        const flog=Math.log10(factor);
        const cmin=Math.max(1e-13,c/100), cmax=Math.min(1,c*100); let lo,hi; if(isBase){ lo=14+flog+Math.log10(cmax); hi=14+flog+Math.log10(cmin); } else { lo=-(Math.log10(cmax)+flog); hi=-(Math.log10(cmin)+flog); }
        sxDrawLineChart(ids[1],{xmin:Math.log10(cmin),xmax:Math.log10(cmax),ymin:Math.min(lo,hi)-.5,ymax:Math.max(lo,hi)+.5,series:[{fn:x=>isBase?14+flog+x:-(x+flog),color:SX_PAL.green}],points:[{x:Math.log10(c),y:pH,label:'当前',color:SX_PAL.accent}],title:'横轴为 lg c（mol/L）',xLabel:'lg c'});
      };
      return res;
    }
    if(pHm){
      const pH=Number(pHm[1]); if(pH<0||pH>14) return sxError('chemistry','常温下 pH 一般位于 0–14，请检查数值。',SX_SAMPLES.chemistry);
      const cH=Math.pow(10,-pH), cOH=1e-14/cH;
      const steps=[`由 pH=−lg c(H⁺)，得 c(H⁺)=10^(−pH)=10^(−${sxFmt(pH)})=${sxFmt(cH,3)} mol/L。`,`c(OH⁻)=Kw/c(H⁺)=10⁻¹⁴/${sxFmt(cH,3)}=${sxFmt(cOH,3)} mol/L。`,`pH<7 呈酸性，pH=7 呈中性，pH>7 呈碱性（常温）。`];
      const res=sxResult('chemistry','由 pH 求浓度',`pH=${sxFmt(pH)}`, [
        {label:'c(H⁺)',value:sxFmt(cH,3),unit:'mol/L'},{label:'c(OH⁻)',value:sxFmt(cOH,3),unit:'mol/L'},{label:'酸碱性',value:pH<7?'酸性':(pH>7?'碱性':'中性')}
      ],steps,[{title:'pH 标尺定位',caption:'',draw:()=>{}},{title:'pH 与 c(H⁺) 的关系',caption:'',draw:()=>{}}],'pH=−lg c(H⁺)，每改变 1 个单位，c(H⁺) 变为原来的 10 倍或 1/10。');
      res.customDraw=(ids)=>{
        const box=labCanvas(ids[0]); if(box){ const {ctx,w,h}=box; const L=36,R=w-24,y=h/2+14,bw=R-L; ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('pH 标尺（0–14）',L,16); for(let i=0;i<=14;i++){ const x=L+bw*i/14; ctx.fillStyle=`hsl(${240-240*i/14},62%,60%)`; ctx.fillRect(x,y-9,bw/14+0.5,18); if(i%2===0){ ctx.fillStyle=SX_PAL.muted; ctx.font='10px monospace'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(i),x,y+13); } } const xx=L+bw*pH/14; ctx.strokeStyle=SX_PAL.accent; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(xx,y-18); ctx.lineTo(xx,y+5); ctx.stroke(); ctx.fillStyle=SX_PAL.accent; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(`pH=${sxFmt(pH)}`,xx,y-22); }
        sxDrawLineChart(ids[1],{xmin:0,xmax:14,ymin:-13,ymax:-1,series:[{fn:x=>-x,color:SX_PAL.green}],points:[{x:pH,y:-pH,label:'当前',color:SX_PAL.accent}],title:'lg c(H⁺) = −pH',xLabel:'pH'});
      };
      return res;
    }
  }
  // 摩尔质量 / 质量分数
  const formulaMatches=t.match(/[A-Z][A-Za-z0-9()]*(?:[·.](?:\d+)?[A-Z][A-Za-z0-9()]*)*/g)||[];
  const validFormula=formulaMatches.find(f=>{ if(f.length<2) return false; if(!/[0-9()]/.test(f) && f.length<2) return false; try{ const m=window.__labx.formulaMolarMass(f); return m>3 && isFinite(m); }catch(e){ return false; } });
  if(validFormula && /(相对分子质量|摩尔质量|质量分数|元素质量|物质的量|分子式)/.test(t)){
    let M=0; try{ M=window.__labx.formulaMolarMass(validFormula); }catch(e){ return sxError('chemistry','化学式识别失败：'+e.message,SX_SAMPLES.chemistry); }
    const counts=window.__labx.parseFormula(validFormula); const atoms=window.__labx.ATOMIC_MASS||{};
    const parts=Object.keys(counts).map(el=>({el, count:counts[el], mass:(atoms[el]||0)*counts[el], pct:(atoms[el]||0)*counts[el]/M*100}));
    parts.sort((a,b)=>b.mass-a.mass);
    const mm=/([0-9]+(?:\.[0-9]+)?)\s*g(?![a-zA-Z\/])/.exec(t);
    const steps=[`化学式 ${validFormula} 中各元素原子个数：${Object.keys(counts).map(el=>el+' '+(counts[el]>1?counts[el]:'')).join('，')}。`,`相对分子质量 M = 各元素相对原子质量×原子个数之和 = ${parts.map(p=>`${p.el} ${sxFmt(atoms[p.el],3)}×${p.count}`).join(' + ')} = ${sxFmt(M,3)}。`,`摩尔质量在数值上等于相对分子质量，单位 g/mol，即 M(${validFormula})=${sxFmt(M,3)} g/mol。`,`各元素质量分数 w(el)=Ar(el)×原子个数/M×100%：${parts.map(p=>`${p.el} ${sxFmt(p.pct,2)}%`).join('，')}。`];
    const answers=[{label:'相对分子质量 / 摩尔质量',value:sxFmt(M,3),unit:'g/mol'},{label:'元素质量分数',value:parts.map(p=>`${p.el} ${sxFmt(p.pct,2)}%`).join('；')}];
    if(mm){ const mass=Number(mm[1]); const n=mass/M; answers.push({label:`${sxFmt(mass)} g 的物质的量`,value:sxFmt(n,4),unit:'mol'}); steps.push(`n=m/M=${sxFmt(mass)} g ÷ ${sxFmt(M,3)} g/mol ≈ ${sxFmt(n,4)} mol。`); }
    const res=sxResult('chemistry','化学式、摩尔质量与质量分数',`化学式：${validFormula}`,answers,steps,[{title:'各元素质量分数',caption:'',draw:()=>{}},{title:'相对分子质量构成',caption:'',draw:()=>{}}],`质量分数之和为 ${sxFmt(parts.reduce((s,p)=>s+p.pct,0),2)}%；结晶水合物按整体化学式一并计算。`);
    const cols=[SX_PAL.green,SX_PAL.blue,SX_PAL.accent,SX_PAL.gold,'#7A5B8F'];
    res.customDraw=(ids)=>{
      sxDrawBars(ids[0],{title:`${validFormula} 中元素质量分数（%）`,items:parts.map((p,i)=>({label:p.el,value:p.pct,valueLabel:sxFmt(p.pct,1)+'%',color:cols[i%5]})),max:100});
      sxDrawDonut(ids[1],{title:'相对分子质量构成（按元素质量）',items:parts.map((p,i)=>({label:p.el,value:p.mass,valueLabel:sxFmt(p.mass,1)+' ('+sxFmt(p.pct,1)+'%)',color:cols[i%5]})),center:validFormula});
    };
    return res;
  }
  return sxError('chemistry','没有识别到可处理的化学问题。支持：化学方程式配平（含 -> 或 →）、相对分子质量/质量分数、强酸强碱 pH 与稀释。',SX_SAMPLES.chemistry);
}

/* ================= 生物引擎 ================= */
function sxParseGenotype(tok){
  const s=String(tok||'').trim();
  if(!/^[A-Za-z]+$/.test(s) || s.length%2!==0 || s.length<2 || s.length>6) return null;
  const genes=[]; const seen=new Set();
  for(let i=0;i<s.length;i+=2){
    const a=s[i], b=s[i+1];
    if(a.toLowerCase()!==b.toLowerCase()) return null;
    const letter=a.toUpperCase();
    if(seen.has(letter)) return null; seen.add(letter);
    /* 保留纯合子的显隐性：AA→AA，aa→aa；杂合子统一写成 Aa */
    const pair=a===b ? (a===letter?letter+letter:letter.toLowerCase()+letter.toLowerCase()) : letter+letter.toLowerCase();
    genes.push({letter, pair});
  }
  /* 按基因字母排序，使 AaBb × bbAA 与 AaBb × Aabb 都能对齐到同一基因座 */
  genes.sort((x,y)=>x.letter<y.letter?-1:1);
  return genes;
}
function sxGametes(genes){
  let sets=[['',[]]];
  genes.forEach((g,gi)=>{
    let alleles;
    if(g.pair[0]===g.pair[1]) alleles=[g.pair[0]];
    else if(g.pair[0]===g.pair[0].toUpperCase() && g.pair[1]===g.pair[1].toLowerCase()) alleles=[g.pair[0],g.pair[1]];
    else alleles=[g.pair[0].toUpperCase(),g.pair[1].toLowerCase()];
    const next=[];
    sets.forEach(([str,arr])=>{ alleles.forEach(a=>{ next.push([str+a, [...arr,{letter:g.letter, allele:a}]]); }); });
    sets=next;
  });
  return sets;
}
function sxNormalizeZygote(a,b){
  let out='';
  for(let i=0;i<a.length;i++){
    const x=a[i].allele, y=b[i].allele; const gene=a[i].letter;
    const xUp=/[A-Z]/.test(x), yUp=/[A-Z]/.test(y);
    if(xUp && yUp) out+=gene+gene;
    else if(!xUp && !yUp) out+=gene.toLowerCase()+gene.toLowerCase();
    else out+=gene+gene.toLowerCase();
  }
  return out;
}
function sxSolveBio(text){
  const t=String(text||'').replace(/\r/g,' ').trim();
  if(!t) return sxError('biology','请输入生物题，例如基因型杂交（Aa × Aa）或 DNA 序列转录翻译。',SX_SAMPLES.biology);
  // 中心法则
  const seqm=/([ATGC]{9,})/i.exec(t.replace(/[’'‘`\s-]/g,''));
  const hasCentral=/(DNA|mRNA|转录|翻译|密码子|氨基酸|编码链|模板链)/i.test(t);
  if(hasCentral && seqm){
    const dna=seqm[1].toUpperCase();
    if(!/^[ATGC]+$/.test(dna)) return sxError('biology','DNA 序列只能包含 A、T、G、C。',SX_SAMPLES.biology);
    let coding=dna; // assume given strand is coding if label says 模板链? handle below
    const isTemplate=/(模板链|模板)/.test(t) && !/(编码链|非模板)/.test(t);
    const comp={A:'T',T:'A',C:'G',G:'C'};
    const complement=s=>s.split('').map(ch=>comp[ch]||'N').join('');
    const templateStrand=isTemplate?coding:complement(coding);
    const codingStrand=isTemplate?complement(coding):coding;
    const mrna=codingStrand.replace(/T/g,'U');
    const start=mrna.indexOf('AUG'); const startPos=start>=0?start:0;
    const codons=[]; let peptide=[]; let stopAt=null;
    const table=window.__labx.CODON_TABLE||{};
    for(let i=startPos;i+3<=mrna.length;i+=3){
      const c=mrna.slice(i,i+3); const info=table[c.replace(/U/g,'T')]||{one:'?',name:'未收录',stop:false};
      const isStop=info.stop || c==='UAA'||c==='UAG'||c==='UGA';
      codons.push({codon:c, aa:isStop?'终止':info.name, one:isStop?'*':info.one, stop:isStop});
      if(isStop){ stopAt=i; break; }
      peptide.push(info.one==='M'?'甲硫氨酸':info.name);
    }
    const aaCount=start>=0?codons.filter(c=>!c.stop).length:0;
    const aaOne=start>=0?codons.filter(c=>!c.stop).map(c=>c.one).join('-'):'';
    const steps=[isTemplate?`题干给出的是模板链 3'→5'，先由碱基互补配对得到编码链，再把编码链中的 T 换成 U 得到 mRNA。`:`题干给出的是 DNA 编码链（非模板链）：编码链与 mRNA 的碱基序列基本相同，只是编码链中的 T 在 mRNA 中变为 U。`,`模板链与编码链互补，mRNA 按 5'→3' 方向读取；每 3 个相邻碱基构成 1 个密码子。`];
    if(start<0){
      steps.push('序列中未找到起始密码子 AUG，因此不能起始翻译；图中仅从第 1 个碱基起每 3 个一组展示阅读框，供对照密码子表，不代表真实肽链。');
    } else {
      steps.push(`翻译从起始密码子 AUG 开始（本题第 ${start+1} 个碱基处），遇到终止密码子（UAA/UAG/UGA）停止，终止密码子不编码氨基酸。`);
      if(stopAt!=null) steps.push(`在第 ${Math.floor((stopAt-startPos)/3)+1} 个密码子处遇到终止密码子，肽链共 ${aaCount} 个氨基酸。`); else steps.push('序列中未遇到终止密码子，按完整密码子翻译到序列末端。');
    }
    const res=sxResult('biology','DNA 转录与翻译（中心法则）',`DNA ${isTemplate?'模板链':'编码链'}：5'-${coding}-3'`,[
      {label:'mRNA（5\'→3\'）',value:mrna},{label:'密码子数',value:`${codons.length} 个`},{label:'氨基酸数',value:`${aaCount} 个`},{label:'肽链（氨基酸序列）',value:start>=0?(aaOne||'未起始翻译'):'未找到 AUG，不能起始翻译'}
    ],steps,[{title:'密码子与氨基酸对应条带',caption:'',draw:()=>{}},{title:'碱基组成统计',caption:'',draw:()=>{}}],start>=0?'注意：转录时 A 配 U、T 配 A、C 配 G、G 配 C；翻译时密码子与反密码子反向互补配对。':'注意：真实翻译必须从起始密码子 AUG 开始；序列缺少 AUG 时不能起始翻译，不能直接从第 1 个碱基翻译出肽链。');
    res.mrna=mrna; res.codons=codons;
    res.customDraw=(ids)=>{
      const box=labCanvas(ids[0]); if(!box) return; const {ctx,w,h}=box;
      ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('mRNA 密码子阅读框（从左到右）',14,10);
      const cols=[SX_PAL.green,SX_PAL.blue,SX_PAL.accent,SX_PAL.gold,'#7A5B8F']; const n=Math.max(1,codons.length); const cw=Math.min(82,(w-36)/n); const perRow=Math.max(1,Math.floor((w-36)/cw)); const rows=Math.ceil(codons.length/perRow); const rh=Math.min(50,(h-50)/rows);
      codons.forEach((c,i)=>{ const row=Math.floor(i/perRow), col=i%perRow; const x=16+col*cw, y=38+row*rh; ctx.fillStyle=c.stop?'#F6E2DA':cols[i%5]+'22'; ctx.strokeStyle=c.stop?SX_PAL.accent:cols[i%5]; ctx.lineWidth=1.2; ctx.beginPath(); ctx.roundRect?ctx.roundRect(x,y,cw-6,rh-8,6):ctx.rect(x,y,cw-6,rh-8); ctx.fill(); ctx.stroke(); ctx.fillStyle=c.stop?SX_PAL.accent:SX_PAL.ink; ctx.font='600 11px monospace'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(c.codon,x+(cw-6)/2,y+(rh-8)/2-7); ctx.font='9.5px "Noto Sans SC",sans-serif'; ctx.fillStyle=c.stop?SX_PAL.accent:SX_PAL.muted; ctx.fillText(c.stop?'终止':c.aa.slice(0,6),x+(cw-6)/2,y+(rh-8)/2+8); });
      const counts={A:0,U:0,G:0,C:0}; mrna.split('').forEach(ch=>{ if(counts[ch]!=null) counts[ch]++; });
      sxDrawBars(ids[1],{title:'mRNA 碱基组成（个数）',items:[{label:'A',value:counts.A,color:SX_PAL.green},{label:'U',value:counts.U,color:SX_PAL.accent},{label:'G',value:counts.G,color:SX_PAL.blue},{label:'C',value:counts.C,color:SX_PAL.gold}]});
    };
    return res;
  }
  // 遗传杂交
  const gm=/([A-Za-z]{2,6})\s*(?:×|✖|x|X|\*|与|和)\s*([A-Za-z]{2,6})/.exec(t);
  if(gm){
    const g1=sxParseGenotype(gm[1]), g2=sxParseGenotype(gm[2]);
    if(!g1 || !g2) return sxError('biology','基因型写法不支持，请使用“AA × aa”“Aa × Aa”或“AaBb × Aabb”等形式（每对基因一个字母，同一字母大小写配对，不同基因不要重复）。',SX_SAMPLES.biology);
    const letters1=g1.map(g=>g.letter).join(''), letters2=g2.map(g=>g.letter).join('');
    if(letters1!==letters2) return sxError('biology','亲本涉及的基因座不一致，例如“AaBb × AaBb”应包含相同的基因字母。',SX_SAMPLES.biology);
    const gam1=sxGametes(g1), gam2=sxGametes(g2);
    const genotypes={}, phenotypes={}; const grid=[];
    gam1.forEach(([s1,a1])=>{
      const row=[];
      gam2.forEach(([s2,a2])=>{
        const z=sxNormalizeZygote(a1,a2); row.push(z); genotypes[z]=(genotypes[z]||0)+1;
        let ph='';
        for(let i=0;i<a1.length;i++){
          const hasDom=/[A-Z]/.test(a1[i].allele+a2[i].allele); const letter=a1[i].letter;
          ph+=hasDom?`${letter}_`:`${letter.toLowerCase()}${letter.toLowerCase()}`;
        }
        phenotypes[ph]=(phenotypes[ph]||0)+1;
      });
      grid.push(row);
    });
    const total=grid.length*(grid[0]?grid[0].length:0);
    const gRatio=sxRatio(genotypes), pRatio=sxRatio(phenotypes);
    const steps=[`亲本基因型：${gm[1]} × ${gm[2]}，按分离定律逐对基因分析。`,`${gm[1]} 产生的配子：${gam1.map(x=>x[0]).join('、')}；${gm[2]} 产生的配子：${gam2.map(x=>x[0]).join('、')}。`,`配子随机结合形成 ${total} 种组合：${Object.keys(phenotypes).map(ph=>`${ph} ${phenotypes[ph]} 份`).join('，')}。`,`合并同类项并约分：表现型比例 ${pRatio}；基因型比例 ${gRatio}。`];
    if(letters1.length===2) steps.push('两对等位基因独立遗传时，可对每对基因分别写出 3:1（杂合子自交）或 1:1（测交），再相乘并用乘法原理组合。');
    const res=sxResult('biology','基因分离定律与自由组合（杂交分析）',`亲本：${gm[1]} × ${gm[2]}`,[
      {label:'亲本产生配子种类',value:`${gam1[0]?gam1.length:1} × ${gam2.length}`},{label:'子代组合数',value:`${total}`},{label:'表现型及比例',value:pRatio},{label:'基因型及比例',value:gRatio}
    ],steps,[{title:'配子结合棋盘（Punnett square）',caption:'',draw:()=>{}},{title:'子代表现型数量分布',caption:'',draw:()=>{}}],'棋盘每一格表示雌雄配子结合的一种方式；若某格重复出现，说明该基因型/表现型有多种形成途径。');
    res.customDraw=(ids)=>{
      const box=labCanvas(ids[0]); if(!box) return; const {ctx,w,h}=box;
      const nRow=gam1.length, nCol=gam2.length; const left=56, top=40; const cw=Math.max(28,Math.min(72,(w-left-16)/Math.max(1,nCol))); const ch=Math.max(24,Math.min(48,(h-top-18)/Math.max(1,nRow)));
      ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('配子结合棋盘：行=亲本①配子，列=亲本②配子',12,10);
      ctx.font='10.5px monospace'; ctx.textAlign='center'; ctx.textBaseline='middle';
      for(let j=0;j<nCol;j++){ ctx.fillStyle=SX_PAL.soft; ctx.fillRect(left+j*cw,top-18,cw-2,17); ctx.fillStyle=SX_PAL.blue; ctx.fillText(gam2[j][0],left+j*cw+(cw-2)/2,top-9); }
      const pheKeys=Object.keys(phenotypes); const pc=[SX_PAL.green,SX_PAL.blue,SX_PAL.accent,SX_PAL.gold,'#7A5B8F'];
      grid.forEach((row,i)=>{
        ctx.fillStyle=SX_PAL.soft; ctx.fillRect(left-38,top+i*ch,36,ch-2); ctx.fillStyle=SX_PAL.green; ctx.font='10.5px monospace'; ctx.fillText(gam1[i][0],left-20,top+i*ch+(ch-2)/2);
        row.forEach((z,j)=>{
          let ph=''; for(let k=0;k<gam1[i][1].length;k++){ const hasDom=/[A-Z]/.test(gam1[i][1][k].allele+gam2[j][1][k].allele); ph+=hasDom?`${gam1[i][1][k].letter}_`:`${gam1[i][1][k].letter.toLowerCase()}${gam1[i][1][k].letter.toLowerCase()}`; }
          const ci=pheKeys.indexOf(ph); ctx.fillStyle=pc[ci%5]+'26'; ctx.strokeStyle=pc[ci%5]; ctx.lineWidth=1; ctx.fillRect(left+j*cw,top+i*ch,cw-2,ch-2); ctx.strokeRect(left+j*cw,top+i*ch,cw-2,ch-2);
          ctx.fillStyle=SX_PAL.ink; ctx.font='600 11px monospace'; ctx.fillText(z,left+j*cw+(cw-2)/2,top+i*ch+(ch-2)/2);
        });
      });
      sxDrawBars(ids[1],{title:'子代表现型数量（总组合数 '+total+'）',items:Object.keys(phenotypes).map((ph,i)=>({label:ph,value:phenotypes[ph],valueLabel:`${phenotypes[ph]} 份`,color:pc[i%5]})),max:total});
    };
    return res;
  }
  return sxError('biology','没有识别到遗传杂交或 DNA 序列。示例：“Aa × Aa 自交，求子代表现型比例”或粘贴含 A/T/G/C 的 DNA 序列。',SX_SAMPLES.biology);
}

/* ================= 地理引擎 ================= */
const SX_PLACES=[
  ['北京',8],['上海',8],['广州',8],['深圳',8],['成都',8],['重庆',8],['武汉',8],['西安',8],['南京',8],['杭州',8],['长沙',8],['郑州',8],['济南',8],['昆明',8],['哈尔滨',8],['长春',8],['沈阳',8],['海口',8],['台北',8],['香港',8],['澳门',8],['乌鲁木齐',6],['拉萨',6],
  ['东京',9],['首尔',9],['新加坡',8],['吉隆坡',8],['马尼拉',8],['雅加达',7],['河内',7],['曼谷',7],['悉尼',10],['堪培拉',10],['惠灵顿',12],
  ['伦敦',0],['巴黎',1],['柏林',1],['罗马',1],['雅典',2],['开罗',2],['约翰内斯堡',2],['莫斯科',3],['伊斯坦布尔',3],['利雅得',3],['迪拜',4],
  ['纽约',-5],['华盛顿',-5],['多伦多',-5],['芝加哥',-6],['墨西哥城',-6],['洛杉矶',-8],['温哥华',-8],['檀香山',-10],['圣保罗',-3],['里约热内卢',-3],['布宜诺斯艾利斯',-3]
];
function sxPlaceFind(text){
  const hits=[];
  SX_PLACES.forEach(([name,off])=>{ let idx=text.indexOf(name); while(idx>=0){ hits.push({name,off,idx,isZone:false}); idx=text.indexOf(name,idx+name.length); } });
  hits.sort((a,b)=>a.idx-b.idx); return hits;
}
const SX_ZONE_CN=['零','一','二','三','四','五','六','七','八','九','十','十一','十二'];
function sxZoneName(off){ return off===0?'中时区':(off>0?`东${SX_ZONE_CN[off]||off}区`:`西${SX_ZONE_CN[-off]||-off}区`); }
function sxZoneNum(s){
  if(/^\d+$/.test(s)) return parseInt(s,10);
  const map={'零':0,'〇':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,'十':10};
  if(s==='十') return 10;
  if(s[0]==='十') return 10+(map[s.slice(1)]||0);
  return map[s]!==undefined?map[s]:NaN;
}
function sxZoneFind(text){
  const out=[]; const re=/(中时区|零时区)|([东西])\s*(\d{1,2}|十[一二]?|[一二三四五六七八九十])\s*区/g; let m;
  while((m=re.exec(text))){
    if(m[1]){ out.push({name:'中时区',off:0,idx:m.index,isZone:true}); continue; }
    const n=sxZoneNum(m[3]); if(!(n>=0&&n<=12)) continue;
    const off=m[2]==='东'?n:-n;
    out.push({name:sxZoneName(off),off,idx:m.index,isZone:true});
  }
  return out;
}
function sxSolveGeo(text){
  const t=String(text||'').replace(/\r/g,' ').trim();
  if(!t) return sxError('geography','请输入地理计算题，例如区时换算、正午太阳高度、气温垂直递减或比例尺。',SX_SAMPLES.geography);
  // 1. 区时
  if(/(区时|时区|时间|几点|北京时间|伦敦|纽约|[东西]\s*(?:\d{1,2}|十[一二]?|[一二三四五六七八九十])\s*区|中时区|零时区)/.test(t) && /(\d{1,2})\s*[:：点时]\s*(\d{0,2})/.test(t)){
    const tm=/(\d{1,2})\s*[:：点时]\s*(\d{0,2})/.exec(t);
    const hour=parseInt(tm[1],10), minute=tm[2]?parseInt(tm[2],10):0;
    if(hour>23||minute>59) return sxError('geography','时间的小时应在 0–23，分钟应在 0–59。',SX_SAMPLES.geography);
    const cityHits=sxPlaceFind(t), zoneHits=sxZoneFind(t);
    let pool=[];
    if(cityHits.length>=2){
      /* 同时给出两个城市时，忽略“北京（东八区）”这类时区注释 */
      pool=cityHits.slice();
    } else {
      pool=[...cityHits,...zoneHits].sort((a,b)=>a.idx-b.idx);
      if(cityHits.length===1){
        const c=cityHits[0];
        pool=pool.filter(x=>{
          if(!x.isZone || x.off!==c.off) return true;
          const between=t.slice(c.idx+c.name.length,x.idx);
          const isAnnotation=x.idx>c.idx && between.length<=10 && /^[\s（(位于是在：:，,]*$/.test(between);
          return !isAnnotation;
        });
      }
      const seen=new Set();
      pool=pool.filter(x=>{ const k=x.name+'|'+x.off; if(seen.has(k)) return false; seen.add(k); return true; });
    }
    if(pool.length<2){
      if(!pool.length) return sxError('geography','没有识别到地点。支持城市（北京、上海、伦敦、纽约、东京等）或时区写法（东八区、西五区、中时区）。',SX_SAMPLES.geography);
      return sxError('geography','只识别到一个地点，请再给出另一个地点或时区，例如“东八区 14:00，求西五区”。',SX_SAMPLES.geography);
    }
    const before=pool.filter(x=>x.idx<tm.index);
    const src=before.length?before[before.length-1]:pool[0];
    const target=pool.find(x=>x!==src && x.idx>src.idx && x.name!==src.name) || pool.find(x=>x!==src && x.name!==src.name);
    if(!target) return sxError('geography','请给出两个不同地点或时区，例如“北京”和“伦敦”、“东八区”和“西五区”。',SX_SAMPLES.geography);
    const diff=target.off-src.off;
    let total=hour*60+minute+diff*60; let dayShift=0; while(total<0){ total+=1440; dayShift--; } while(total>=1440){ total-=1440; dayShift++; }
    const hh=String(Math.floor(total/60)).padStart(2,'0'), mm=String(total%60).padStart(2,'0');
    const dayText=dayShift===0?'同一天':(dayShift>0?(dayShift===1?'次日':`${dayShift} 天后`):(dayShift===-1?'前一天':`${-dayShift} 天前`));
    const offName=sxZoneName;
    const dirText=diff>0?`目标地位于已知地的东方，求目标地区时用加法：加上 ${Math.abs(diff)} 小时`:(diff<0?`目标地位于已知地的西方，求目标地区时用减法：减去 ${Math.abs(diff)} 小时`:'目标地与已知地在同一时区，区时相同，不需要加减时差');
    const locText=x=>x.isZone?`${x.name}（UTC${x.off>=0?'+':''}${x.off}）`:`${x.name}位于${offName(x.off)}（UTC${x.off>=0?'+':''}${x.off}）`;
    const steps=[`${locText(src)}，${locText(target)}。`,`两地区时差 = |${target.off} − (${src.off})| = ${Math.abs(diff)} 小时；${dirText}。`,`${src.name}时间 ${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')} ${diff>=0?'+':'−'} ${Math.abs(diff)} 小时 = ${hh}:${mm}（${dayText}）。`,'东加西减：已知西边地点求东边地点用加法，已知东边地点求西边地点用减法；结果超过 24:00 或小于 0:00 时调整日期。'];
    const locLabel=x=>x.isZone?x.name:`${x.name} ${offName(x.off)}`;
    const res=sxResult('geography','区时换算（东加西减）',`已知${src.name}时间 ${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}，求${target.name}时间`,[
      {label:`${target.name}的区时`,value:`${hh}:${mm}`},{label:'两地区时差',value:`${Math.abs(diff)} 小时`},{label:'日期变化',value:dayText},{label:'时区位置',value:`${locLabel(src)} → ${locLabel(target)}`}
    ],steps,[{title:'同一时刻的时间轴',caption:'',draw:()=>{}},{title:'两地在世界时区中的位置',caption:'',draw:()=>{}}],'全球共 24 个时区，每个时区跨经度 15°，相邻时区相差 1 小时；计算时以 UTC（中时区）为桥梁最稳妥。');
    res.customDraw=(ids)=>{
      const box=labCanvas(ids[0]); if(!box) return; const {ctx,w,h}=box; const L=44,R=w-24,y=h/2+4,bw=R-L;
      ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('24 小时时间轴（同一时刻的两个地点）',L,16);
      for(let i=0;i<=24;i+=2){ const x=L+bw*i/24; ctx.strokeStyle=SX_PAL.grid; ctx.beginPath(); ctx.moveTo(x,30); ctx.lineTo(x,h-30); ctx.stroke(); ctx.fillStyle=SX_PAL.muted; ctx.font='10px monospace'; ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillText(String(i),x,h-24); }
      const mark=(mins,col,lab,lane)=>{ const frac=((mins%1440)+1440)%1440/1440; const x=L+bw*frac; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y+(lane?24:-24),6,0,7); ctx.fill(); ctx.font='600 11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(lab,x,y+(lane?16:-36)); };
      mark(hour*60+minute,SX_PAL.blue,`${src.name} ${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`,0);
      mark(total,SX_PAL.accent,`${target.name} ${hh}:${mm}`,1);
      if(box && ids[1]){
        const box2=labCanvas(ids[1]); if(!box2) return; const {ctx:c2,w:w2,h:h2}=box2; const L2=40,R2=w2-22,x0=L2,x1=R2,y2=h2/2+10; c2.fillStyle=SX_PAL.muted; c2.font='600 12px "Noto Sans SC",sans-serif'; c2.textAlign='left'; c2.textBaseline='top'; c2.fillText('世界时区（西十二区 … 中时区 … 东十二区）',L2,14);
        for(let z=-12;z<=12;z++){ const x=L2+(R2-L2)*(z+12)/24; c2.strokeStyle=SX_PAL.grid; c2.beginPath(); c2.moveTo(x,y2-18); c2.lineTo(x,y2+18); c2.stroke(); if(z%3===0){ c2.fillStyle=SX_PAL.muted; c2.font='10px monospace'; c2.textAlign='center'; c2.textBaseline='top'; c2.fillText(z===0?'0':(z>0?'东'+z:'西'+(-z)),x,y2+22); } }
        [[src,SX_PAL.blue,0],[target,SX_PAL.accent,1]].forEach(([pl,col,lane])=>{ const x=L2+(R2-L2)*(pl.off+12)/24; c2.fillStyle=col; c2.beginPath(); c2.arc(x,y2+(lane?24:-24),5,0,7); c2.fill(); c2.font='600 11px "Noto Sans SC",sans-serif'; c2.textAlign='center'; c2.textBaseline='bottom'; c2.fillText(pl.name,x,y2+(lane?15:-27)); });
      }
    };
    return res;
  }
  // 2. 正午太阳高度
  if(/(太阳高度|正午太阳|直射|夏至|冬至|春分|秋分)/.test(t)){
    let lat=null; let hemi='北纬';
    let m=/(北纬|南纬)\s*(\d+(?:\.\d+)?)\s*°?/.exec(t);
    if(m){ hemi=m[1]; lat=Number(m[2])*(hemi==='南纬'?-1:1); }
    if(lat==null){ m=/纬度\s*(?:为|=|＝|是)?\s*([+-]?\d+(?:\.\d+)?)\s*°?\s*([NS南北])?/.exec(t); if(m){ lat=Number(m[1])*(m[2]==='S'||m[2]==='南'?-1:1); } }
    if(lat==null){ m=/(\d+(?:\.\d+)?)\s*°\s*([NS])/.exec(t); if(m) lat=Number(m[1])*(m[2]==='S'?-1:1); }
    if(lat==null) return sxError('geography','没有识别到纬度，请写成“北纬 30°”或“南纬 20°”。',SX_SAMPLES.geography);
    let dec=0, season='春分/秋分';
    let doyPoint=null, pointLabel='当前节气';
    if(/夏至/.test(t)){ dec=23.5; season='夏至日'; doyPoint=172; pointLabel='夏至日'; }
    else if(/冬至/.test(t)){ dec=-23.5; season='冬至日'; doyPoint=355; pointLabel='冬至日'; }
    else if(/春分|秋分/.test(t)){ dec=0; season='春分/秋分日'; doyPoint=80; pointLabel='春分/秋分日'; }
    else {
      const dm=/(\d{1,2})\s*月\s*(\d{1,2})\s*日/.exec(t);
      if(dm){
        const mon=parseInt(dm[1],10), day=parseInt(dm[2],10);
        const mdays=[31,29,31,30,31,30,31,31,30,31,30,31];
        if(!(mon>=1&&mon<=12) || !(day>=1&&day<=mdays[mon-1])) return sxError('geography','日期超出范围，请检查月份（1–12）和该月日期是否正确。',SX_SAMPLES.geography);
        const doy=[0,31,59,90,120,151,181,212,243,273,304,334][mon-1]+day;
        dec=23.44*Math.sin(2*Math.PI*(doy-81)/365); dec=Number(dec.toFixed(2));
        season=`${mon}月${day}日（近似）`; doyPoint=doy; pointLabel=`${mon}月${day}日`;
      }
    }
    if(doyPoint==null){ doyPoint=80; pointLabel='春分/秋分日'; }
    const diff=Math.abs(lat-dec); const H=90-diff;
    const Hout=Math.max(0,H);
    const steps=[`${season}太阳直射点的纬度 δ=${dec===0?'0°（赤道）':(dec>0?`${sxFmt(dec,2)}°N`:`${sxFmt(-dec,2)}°S`)}。`,`当地纬度 φ=${lat>=0?`${sxFmt(lat,2)}°N`:`${sxFmt(-lat,2)}°S`}，与直射点的纬度差 = |φ−δ| = ${sxFmt(diff,2)}°。`,`正午太阳高度 H = 90° − |φ−δ| = 90° − ${sxFmt(diff,2)}° = ${sxFmt(H,2)}°。${H<=0?'（正午太阳高度≤0，该地该日出现极夜，太阳不升出地平线。）':''}`];
    const res=sxResult('geography','正午太阳高度',`${lat>=0?'北纬':'南纬'} ${sxFmt(Math.abs(lat),2)}°，${season}`,[
      {label:'太阳直射点纬度',value:`${dec>0?'北纬':dec<0?'南纬':''} ${sxFmt(Math.abs(dec),2)}°`},{label:'与直射点纬度差',value:`${sxFmt(diff,2)}°`},{label:'正午太阳高度 H',value:H<=0?`${sxFmt(H,2)}°（极夜）`:`${sxFmt(H,2)}°`}
    ],steps,[{title:'该日正午太阳高度随纬度的分布',caption:'',draw:()=>{}},{title:'该纬度一年中正午太阳高度的变化（近似）',caption:'',draw:()=>{}}],'正午太阳高度公式 H=90°−|φ−δ|；同半球纬度差取绝对值相减，异半球相加；极昼极夜区需结合昼夜长短判断。');
    res.customDraw=(ids)=>{
      sxDrawLineChart(ids[0],{xmin:-90,xmax:90,ymin:0,ymax:95,series:[{fn:x=>Math.max(0,90-Math.abs(x-dec)),color:SX_PAL.green}],points:[{x:lat,y:Math.max(0,H),label:`H=${sxFmt(H,2)}°`,color:SX_PAL.accent}],vlines:[{x:dec,label:'直射点 '+sxFmt(dec,1)+'°'}],title:`${season}（δ=${sxFmt(dec,2)}°）`,xLabel:'纬度 φ / °'});
      const yr=[]; for(let d=1;d<=365;d+=5){ const dd=23.44*Math.sin(2*Math.PI*(d-81)/365); yr.push([d,90-Math.abs(lat-dd)]); }
      sxDrawLineChart(ids[1],{xmin:1,xmax:365,ymin:Math.max(-10,Math.min(...yr.map(p=>p[1]))-8),ymax:95,series:[{fn:x=>90-Math.abs(lat-23.44*Math.sin(2*Math.PI*(x-81)/365)),color:SX_PAL.blue}],points:[{x:doyPoint,y:Math.max(0,90-Math.abs(lat-dec)),label:pointLabel,color:SX_PAL.accent}],title:'横轴：一年中的第 n 天',xLabel:'日期序数'});
    };
    return res;
  }
  // 3. 气温垂直递减
  if(/(气温|温度|山麓|山顶|山脚|海拔)/.test(t) && /(℃|°C|度|0\.6|递减)/.test(t)){
    const lapseRaw=/(\d+(?:\.\d+)?)\s*(?:℃|°C|度)\s*[\/／]\s*100\s*(?:m|米)/.exec(t) || /每\s*(?:升高|上升|降低|下降)\s*100\s*(?:m|米)[^0-9]{0,8}(\d+(?:\.\d+)?)\s*(?:℃|°C|度)/.exec(t);
    const hasLapse=!!lapseRaw;
    const givenLapse=lapseRaw?Number(lapseRaw[1]):null;
    /* 去掉只描述递减率、不含具体地点气温的短语（如“按 0.6℃/100 m 计算…”或“每升高 100 米气温下降 0.6℃”） */
    const geoText=t
      .replace(/按\s*\d+(?:\.\d+)?\s*(?:℃|°C|度)\s*[\/／]\s*100\s*(?:m|米)[^，。；;]*/g,' ')
      .replace(/每\s*(?:升高|上升|降低|下降)\s*100\s*(?:m|米)\s*[，,、]?\s*(?:气温|温度)?\s*(?:下降|降低|升高|上升|减少|增加)?\s*\d+(?:\.\d+)?\s*(?:℃|°C|度)?/g,' ');
    const tempEntries=[...geoText.matchAll(/(?:气温|温度)\s*(?:为|=|＝|是)?\s*(-?\d+(?:\.\d+)?)\s*(?:℃|°C|度)/g)];
    if(!tempEntries.length){
      /* 兜底：捕捉“20℃”这类写法，排除“下降/升高 0.6℃”的速率描述 */
      [...geoText.matchAll(/(?<![\d.])(-?\d+(?:\.\d+)?)\s*(?:℃|°C|度)(?!\s*[\/／])/g)].forEach(m=>{
        const pre=geoText.slice(Math.max(0,m.index-4),m.index).replace(/\s/g,'');
        if(!/[升降高低增减]$/.test(pre)) tempEntries.push(m);
      });
    }
    const temps=tempEntries.map(m=>Number(m[1]));
    const slopeAltM=/(?:山麓|山脚)[^0-9]{0,10}(\d+(?:\.\d+)?)\s*(?:m|米)/.exec(t);
    const peakAltM=/(?:山顶|峰顶)[^0-9]{0,10}(\d+(?:\.\d+)?)\s*(?:m|米)/.exec(t);
    if(slopeAltM && peakAltM && Number(slopeAltM[1])>=Number(peakAltM[1])) return sxError('geography','山麓海拔应低于山顶海拔，请检查题目中的海拔数值与位置标签。',SX_SAMPLES.geography);
    const alts=[...geoText.matchAll(/(\d+(?:\.\d+)?)\s*(?:m|米)/g)].filter(m=>t[m.index-1]!=='/' && t[m.index-1]!=='／').map(m=>Number(m[1]));
    if(!temps.length) return sxError('geography','没有识别到具体气温。请补充山麓或山顶的气温，例如“山麓海拔 200 m 气温 20℃，山顶海拔 1200 m”。',SX_SAMPLES.geography);
    if(alts.length<1) return sxError('geography','请补充海拔高度（如 200 m、1200 m），才能计算气温随海拔的变化。',SX_SAMPLES.geography);
    const baseAlt=alts.length>=2?Math.min(...alts):0, topAlt=alts.length>=2?Math.max(...alts):alts[0];
    if(topAlt<=baseAlt) return sxError('geography','高处海拔应大于低处海拔，请检查两处海拔数值。',SX_SAMPLES.geography);
    const dh=topAlt-baseAlt;
    const drawTempCharts=(ids,baseT,topT,lapse,drop)=>{
      const f=x=>baseT-(x-baseAlt)/100*lapse;
      const ymin=Math.min(topT,baseT)-Math.max(1,Math.abs(drop)*0.25), ymax=Math.max(topT,baseT)+Math.max(1,Math.abs(drop)*0.25);
      sxDrawLineChart(ids[0],{xmin:baseAlt,xmax:topAlt===baseAlt?baseAlt+1000:topAlt,ymin,ymax,series:[{fn:f,color:SX_PAL.accent}],points:[{x:baseAlt,y:baseT,label:`山麓 ${sxFmt(baseT)}℃`,color:SX_PAL.green},{x:topAlt,y:topT,label:`山顶 ${sxFmt(topT,2)}℃`,color:SX_PAL.blue}],title:'横轴为海拔 / m，纵轴为气温 / ℃',xLabel:'海拔 / m'});
      const items=[]; for(let i=0;i<=4;i++){ const alt=baseAlt+(topAlt-baseAlt)*i/4; items.push({label:alt===baseAlt?'山麓':(alt===topAlt?'山顶':sxFmt(alt,0)+'m'),value:f(alt),valueLabel:sxFmt(f(alt),1)+'℃',color:i%2?SX_PAL.blue:SX_PAL.green}); }
      sxDrawBars(ids[1],{title:'不同海拔高度的气温',items});
    };
    if(temps.length>=2){
      /* 两处气温：根据温度附近的“山麓/山脚/山顶/峰顶”判断低处与高处，反推实际递减率 */
      const kwFor=m=>{
        const pre=geoText.slice(Math.max(0,m.index-24),m.index);
        const lows=[...pre.matchAll(/山麓|山脚|低处/g)].map(x=>x.index+x[0].length);
        const highs=[...pre.matchAll(/山顶|峰顶|高处/g)].map(x=>x.index+x[0].length);
        const l=lows.length?lows[lows.length-1]:-1, h=highs.length?highs[highs.length-1]:-1;
        return h>l?'top':(l>h?'base':'');
      };
      let bt=null, tt=null;
      const k0=kwFor(tempEntries[0]), k1=kwFor(tempEntries[1]);
      if(k0==='base'||k1==='top'){ bt=Number(tempEntries[0][1]); tt=Number(tempEntries[1][1]); }
      else if(k0==='top'||k1==='base'){ tt=Number(tempEntries[0][1]); bt=Number(tempEntries[1][1]); }
      if(bt==null || tt==null){ bt=Math.max(...temps); tt=Math.min(...temps); }
      const baseT=bt, topT=tt;
      const actualDrop=Number((baseT-topT).toFixed(6));
      const actualLapse=Number((actualDrop/(dh/100)).toFixed(6));
      const lapse=actualLapse, drop=actualDrop;
      const steps=[`海拔较低处（山麓，${sxFmt(baseAlt)} m）气温 ${sxFmt(baseT)}℃，海拔较高处（山顶，${sxFmt(topAlt)} m）气温 ${sxFmt(topT)}℃。`,`海拔差 Δh = ${sxFmt(topAlt)} m − ${sxFmt(baseAlt)} m = ${sxFmt(dh)} m = ${sxFmt(dh/100)} 个 100 m。`,`气温降低量 ΔT = ${sxFmt(baseT)}℃ − ${sxFmt(topT)}℃ = ${sxFmt(actualDrop)}℃。`,`垂直递减率 = ΔT ÷ (Δh ÷ 100) = ${sxFmt(actualDrop)} ÷ ${sxFmt(dh/100)} = ${sxFmt(actualLapse)}℃/100 m。`];
      if(hasLapse && Math.abs(actualLapse-givenLapse)>0.05) steps.push(`提示：题中给出的 ${sxFmt(givenLapse)}℃/100 m 与两处气温反推的 ${sxFmt(actualLapse)}℃/100 m 不一致，本结果按两处实测气温计算，请核对原题数据。`);
      else if(!hasLapse) steps.push('两处气温都已给出时，递减率应由“气温降低量 ÷ 海拔差（以 100 m 为单位）”直接求出，不能反过来用 0.6℃/100 m 覆盖已知气温。');
      const res=sxResult('geography','气温垂直递减率',`低处 ${sxFmt(baseAlt)} m 气温 ${sxFmt(baseT)}℃ → 高处 ${sxFmt(topAlt)} m 气温 ${sxFmt(topT)}℃`,[
        {label:'海拔差',value:sxFmt(dh),unit:'m'},{label:'山麓（低处）气温',value:sxFmt(baseT),unit:'℃'},{label:'山顶（高处）气温',value:sxFmt(topT),unit:'℃'},{label:'气温降低量',value:sxFmt(drop,3),unit:'℃'},{label:'垂直递减率',value:sxFmt(lapse,3),unit:'℃/100 m'}
      ],steps,[{title:'气温随海拔变化剖面',caption:'',draw:()=>{}},{title:'不同海拔的气温对照',caption:'',draw:()=>{}}],'对流层内气温随海拔升高而降低，平均每升高 100 m 降低约 0.6℃；这是山地垂直气候与自然带变化的重要原因。');
      res.customDraw=(ids)=>drawTempCharts(ids,baseT,topT,lapse,drop);
      return res;
    }
    /* 只给出一处气温：用递减率（题给或 0.6℃/100 m）推算另一处 */
    const lapse=hasLapse?givenLapse:0.6;
    const m0=tempEntries[0];
    const pre=geoText.slice(Math.max(0,m0.index-24),m0.index);
    const isTopKeyword=/山顶|峰顶/.test(t) && !/山麓|山脚/.test(t);
    const nearTop=(/山顶|峰顶/.test(pre) && !/山麓|山脚/.test(pre)) || isTopKeyword;
    let baseT, topT;
    if(nearTop){ topT=temps[0]; baseT=topT+lapse*dh/100; }
    else { baseT=temps[0]; topT=baseT-lapse*dh/100; }
    const drop=lapse*dh/100;
    const steps=[`海拔差 Δh = ${sxFmt(topAlt)} m − ${sxFmt(baseAlt)} m = ${sxFmt(dh)} m。`];
    if(!hasLapse) steps.push('题目未给出垂直递减率，按对流层平均 0.6℃/100 m 估算。');
    steps.push(`每升高 100 m 气温降低 ${sxFmt(lapse)}℃，气温降低量 ΔT = (${sxFmt(dh)} ÷ 100) × ${sxFmt(lapse)} = ${sxFmt(drop,3)}℃。`);
    steps.push(nearTop?`已知山顶气温 ${sxFmt(topT)}℃，山麓气温 = ${sxFmt(topT)}℃ + ${sxFmt(drop,3)}℃ ≈ ${sxFmt(baseT,3)}℃。`:`已知山麓气温 ${sxFmt(baseT)}℃，山顶气温 = ${sxFmt(baseT)}℃ − ${sxFmt(drop,3)}℃ ≈ ${sxFmt(topT,3)}℃。`);
    const res=sxResult('geography','气温垂直递减率',`低处 ${sxFmt(baseAlt)} m 气温 ${sxFmt(baseT)}℃ → 高处 ${sxFmt(topAlt)} m 气温 ${sxFmt(topT)}℃`,[
      {label:'海拔差',value:sxFmt(dh),unit:'m'},{label:'气温降低量',value:sxFmt(drop,3),unit:'℃'},{label:'山麓（低处）气温',value:sxFmt(baseT,3),unit:'℃'},{label:'山顶（高处）气温',value:sxFmt(topT,3),unit:'℃'},{label:'垂直递减率',value:sxFmt(lapse),unit:'℃/100 m'}
    ],steps,[{title:'气温随海拔变化剖面',caption:'',draw:()=>{}},{title:'不同海拔的气温对照',caption:'',draw:()=>{}}],'对流层内气温随海拔升高而降低，平均每升高 100 m 降低约 0.6℃；这是山地垂直气候与自然带变化的重要原因。');
    res.customDraw=(ids)=>drawTempCharts(ids,baseT,topT,lapse,drop);
    return res;
  }
  // 4. 比例尺
  if(/(比例尺|图上距离|实地距离)/.test(t) && /1\s*[:：]\s*\d+/.test(t)){
    const sm=/1\s*[:：]\s*(\d+(?:\.\d+)?)/.exec(t); const dm=/(?:图上距离|量得|甲乙[^\d]*)?\s*(\d+(?:\.\d+)?)\s*(cm|厘米|mm|毫米|m|米)/.exec(t);
    if(!sm || !dm) return sxError('geography','比例尺题需要“1:500000”和“图上距离 4 cm”。',SX_SAMPLES.geography);
    const denom=Number(sm[1]); const unit=dm[2]; const mapNum=Number(dm[1]); const mapCm=unit==='mm'||unit==='毫米'?mapNum/10:(unit==='m'||unit==='米'?mapNum*100:mapNum);
    const realCm=mapCm*denom; const realKm=realCm/100000;
    const steps=[`比例尺 = 图上距离 / 实地距离，即 1:${sxFmt(denom)}，表示图上 1 cm 代表实地 ${sxFmt(denom)} cm。`,`将图上距离统一为厘米：${sxFmt(mapNum)} ${unit} = ${sxFmt(mapCm,3)} cm。`,`实地距离 = 图上距离 × 比例尺分母 = ${sxFmt(mapCm,3)} cm × ${sxFmt(denom)} = ${sxFmt(realCm,3)} cm。`,`换算单位：1 km = 100000 cm，所以实地距离 = ${sxFmt(realKm,4)} km。`];
    const res=sxResult('geography','比例尺与实地距离',`比例尺 1:${sxFmt(denom)}，图上距离 ${sxFmt(mapNum)} ${unit}`,[
      {label:'图上 1 cm 代表',value:sxFmt(denom/1000),unit:'m'},{label:'实地距离（cm）',value:sxFmt(realCm,2),unit:'cm'},{label:'实地距离（km）',value:sxFmt(realKm,4),unit:'km'},{label:'比例尺含义',value:`图上 1 cm = 实地 ${sxFmt(denom/100000,3)} km`}
    ],steps,[{title:'图上距离与实地距离对应关系',caption:'',draw:()=>{}},{title:'比例尺线段示意',caption:'',draw:()=>{}}],'比例尺越大（分母越小），地图表示范围越小、内容越详细；比例尺越小，表示范围越大、内容越简略。');
    res.customDraw=(ids)=>{
      const box=labCanvas(ids[0]); if(!box) return; const {ctx,w,h}=box; const L=48,R=w-24; const y1=72,y2=h-64;
      ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('双数轴对照：图上距离 ↔ 实地距离',L,14);
      ctx.strokeStyle=SX_PAL.green; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(L,y1); ctx.lineTo(R,y1); ctx.stroke();
      ctx.strokeStyle=SX_PAL.accent; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(L,y2); ctx.lineTo(R,y2); ctx.stroke();
      ctx.fillStyle=SX_PAL.green; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(`图上 0 cm`,L,y1-8); ctx.fillText(`图上 ${sxFmt(mapCm,2)} cm`,R,y1-8);
      ctx.fillStyle=SX_PAL.accent; ctx.textBaseline='top'; ctx.fillText(`实地 0 km`,L,y2+8); ctx.fillText(`实地 ${sxFmt(realKm,3)} km`,R,y2+8);
      ctx.strokeStyle=SX_PAL.muted; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(L,y1); ctx.lineTo(L,y2); ctx.moveTo(R,y1); ctx.lineTo(R,y2); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle=SX_PAL.ink; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(`× ${sxFmt(denom)}`,(L+R)/2,(y1+y2)/2);
      const box2=labCanvas(ids[1]); if(!box2) return; const {ctx:c,w:w2,h:h2}=box2; const y=h2/2+12; const x0=50,x1=w2-30;
      c.fillStyle=SX_PAL.muted; c.font='600 12px "Noto Sans SC",sans-serif'; c.textAlign='left'; c.textBaseline='top'; c.fillText(`线段式比例尺：图上 1 cm 代表实地 ${sxFmt(denom/100000,3)} km`,x0,18);
      c.strokeStyle=SX_PAL.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
      const N=5; for(let i=0;i<=N;i++){ const x=x0+(x1-x0)*i/N; c.beginPath(); c.moveTo(x,y-7); c.lineTo(x,y+7); c.stroke(); c.fillStyle=SX_PAL.muted; c.font='10.5px monospace'; c.textAlign='center'; c.textBaseline='top'; c.fillText(sxFmt(realKm*i/N,2),x,y+12); }
      c.fillStyle=SX_PAL.muted; c.textAlign='right'; c.textBaseline='top'; c.fillText('km',x1,y+28);
    };
    return res;
  }
  return sxError('geography','没有识别到地理计算模型。支持：区时换算、正午太阳高度、气温垂直递减、比例尺与实地距离。',SX_SAMPLES.geography);
}

/* ================= 英语引擎 ================= */
const SX_IRREG_PAST={go:'went',do:'did',have:'had',be:'was',see:'saw',eat:'ate',come:'came',take:'took',buy:'bought',catch:'caught',teach:'taught',write:'wrote',read:'read',draw:'drew',swim:'swam',run:'ran',get:'got',make:'made',give:'gave',say:'said',fly:'flew',sing:'sang',drink:'drank',speak:'spoke',break:'broke',choose:'chose',forget:'forgot',begin:'began',know:'knew',grow:'grew',throw:'threw',wear:'wore',win:'won',lose:'lost',find:'found',leave:'left',feel:'felt',sleep:'slept',keep:'kept',meet:'met',send:'sent',spend:'spent',build:'built',tell:'told',sell:'sold',hear:'heard',pay:'paid',put:'put',cut:'cut',let:'let',set:'set',hit:'hit',cost:'cost',become:'became',drive:'drove',ride:'rode',rise:'rose',fall:'fell',lie:'lay',lay:'laid'};
const SX_IRREG_PP={go:'gone',do:'done',be:'been',see:'seen',eat:'eaten',take:'taken',write:'written',choose:'chosen',drive:'driven',give:'given',know:'known',grow:'grown',throw:'thrown',draw:'drawn',fly:'flown',sing:'sung',drink:'drunk',swim:'swum',begin:'begun',speak:'spoken',break:'broken',come:'come',become:'become',run:'run',read:'read',put:'put',cut:'cut',let:'let',set:'set',hit:'hit',cost:'cost'};
function sxEngThird(base){
  const b=base.toLowerCase();
  if(b==='be') return 'is'; if(b==='have') return 'has'; if(b==='do') return 'does'; if(b==='go') return 'goes';
  if(/(s|sh|ch|x|o)$/.test(b)) return b+'es';
  if(/[^aeiou]y$/.test(b)) return b.slice(0,-1)+'ies';
  return b+'s';
}
function sxEngIng(base){
  let b=base.toLowerCase();
  if(b==='be') return 'being'; if(b==='lie') return 'lying'; if(b==='die') return 'dying'; if(b==='tie') return 'tying';
  if(/ie$/.test(b)) return b.slice(0,-2)+'ying';
  if(/[^e]e$/.test(b)) return b.slice(0,-1)+'ing';
  if(/^(run|swim|get|sit|stop|shop|plan|begin|prefer|cut|put|hit|set|let|win|dig|drop)$/.test(b)){ const last=b.slice(-1); return b+last+'ing'; }
  return b+'ing';
}
function sxEngPast(base){
  const b=base.toLowerCase(); if(SX_IRREG_PAST[b]) return SX_IRREG_PAST[b];
  if(/e$/.test(b)) return b+'d';
  if(/[^aeiou]y$/.test(b)) return b.slice(0,-1)+'ied';
  if(/^(stop|plan|shop|drop|prefer|admit|permit)$/.test(b)){ const last=b.slice(-1); return b+last+'ed'; }
  return b+'ed';
}
function sxEngPP(base){
  const b=base.toLowerCase(); if(SX_IRREG_PP[b]) return SX_IRREG_PP[b]; return sxEngPast(b);
}
const SX_ENG_UNCOUNTABLE=new Set(['water','milk','bread','information','advice','homework','music','furniture','equipment','rice','meat','air','time','money','news','tea','coffee','paper','luggage','baggage','knowledge','progress','work','weather','fun']);
const SX_ENG_IRR_PLURAL=new Set(['children','people','police','cattle','men','women','feet','teeth','mice','geese','oxen']);
const SX_ENG_SINGULAR_S=new Set(['physics','maths','mathematics','politics','economics','ethics','series','species','means','james','charles','thomas','lucas','paris','athens']);
function sxEngWordPlural(w){
  const x=String(w||'').toLowerCase();
  if(!x) return false;
  if(SX_ENG_UNCOUNTABLE.has(x) || SX_ENG_SINGULAR_S.has(x)) return false;
  if(SX_ENG_IRR_PLURAL.has(x)) return true;
  if(/ies$/.test(x)) return true;
  if(/s$/.test(x) && !/(ss|us|is)$/.test(x)) return true;
  return false;
}
function sxEngSubjectInfo(clause, after, base){
  let c=String(clause||'').replace(/\s+/g,' ').trim();
  c=c.replace(/^.*?填空[：:]\s*/,'').trim();
  const lead=/^(?:and|but|so|because|although|though|when|while|if)\b\s*/i;
  for(let k=0;k<2;k++) c=c.replace(lead,'').trim();
  const timeAdv=/^(?:yesterday|today|tomorrow|now|usually|often|always|sometimes|seldom|recently|in recent years|every day|every morning|every week|every night|on Sundays|on weekends|at weekends|after school|last (?:night|week|month|year|Monday|Sunday)|this morning|at present|in the future|soon)\b\s*,?\s*/i;
  for(let k=0;k<5 && timeAdv.test(c);k++) c=c.replace(timeAdv,'').trim();
  c=c.replace(/^(?:please|then|also|still|really)\s+/i,'').trim();
  const info={text:'',isI:false,third:false,plural:false,second:false,kind:'noun',thereBe:false,raw:c};
  if(!c) return info;
  if(/^there$/i.test(c) && base==='be'){
    let tail=String(after||'').replace(/^[\s,，]+/,'').trim();
    let headPart=tail.split(/\s+(?:of|in|on|at|for|with|from|to|under|near|behind|by|that|which|who)\b/i)[0];
    headPart=headPart.split(/[.?!,;:]/)[0].trim();
    const hw=(headPart.match(/[A-Za-z][A-Za-z'-]*/g)||[]).slice(0,5);
    const phrase=hw.join(' ');
    const center=(hw[hw.length-1]||'').toLowerCase();
    const plural=/^(?:a lot of|plenty of|a number of|many|several|few|both)\b/i.test(phrase) || sxEngWordPlural(center);
    return {text:`there（真正主语在 be 后：${phrase||'…'}）`,isI:false,third:!plural,plural,second:false,kind:'there',thereBe:true,raw:c,center};
  }
  const lastAnd=c.toLowerCase().lastIndexOf(' and ');
  if(lastAnd>=0){
    const tail=c.slice(lastAnd+5).trim();
    if(tail && tail.split(/\s+/).length<=4 && !/[，,]/.test(tail)){
      info.text=c; info.kind='coord'; info.plural=true; info.third=false; return info;
    }
  }
  let pm, pron=null; const pre=/\b(i|you|he|she|it|we|they)\b/gi; while((pm=pre.exec(c))) pron=pm[1].toLowerCase();
  if(pron){
    info.text=pron==='i'?'I':pron.charAt(0).toUpperCase()+pron.slice(1);
    info.kind='pronoun';
    if(pron==='i') info.isI=true;
    else if(pron==='you'){ info.second=true; info.plural=true; }
    else if(pron==='we'||pron==='they') info.plural=true;
    else info.third=true;
    return info;
  }
  const phrase=c.replace(/^[（(].*?[）)]\s*/,'').trim();
  const lower=phrase.toLowerCase();
  const headPart=phrase.replace(/\s+(?:of|in|on|at|for|with|from|to|under|near|behind)\b.*$/i,'').trim();
  const hw=headPart.match(/[A-Za-z][A-Za-z'-]*/g)||[];
  const center=(hw[hw.length-1]||'').toLowerCase();
  info.text=phrase; info.center=center;
  if(/^a number of\b/i.test(lower)){ info.plural=true; info.third=false; info.kind='plural-phrase'; return info; }
  if(/^the number of\b/i.test(lower)){ info.third=true; info.kind='singular-phrase'; return info; }
  const plural=sxEngWordPlural(center) || /^(?:both|many|several|few)\b/i.test(lower);
  info.plural=plural; info.third=!plural; info.kind=plural?'plural-noun':'singular-noun';
  return info;
}
function sxEngGrammarSolve(t){
  const m=/(_{2,}|＿{2,}|—{2,})\s*[（(]\s*([A-Za-z]+)\s*[）)]/.exec(t) || /[（(]\s*([A-Za-z]+)\s*[）)]\s*(_{2,}|＿{2,}|—{2,})/.exec(t);
  if(!m) return null;
  let base, before, after;
  if(/^[A-Za-z]+$/.test(m[1])){ base=m[1].toLowerCase(); before=t.slice(0,m.index); after=t.slice(m.index+m[0].length); }
  else { base=m[2].toLowerCase(); before=t.slice(0,m.index); after=t.slice(m.index+m[0].length); }
  const blankIdx=t.indexOf(m[0]);
  before=t.slice(0,blankIdx); after=t.slice(blankIdx+m[0].length);
  const sentStart=Math.max(before.lastIndexOf('.'),before.lastIndexOf('!'),before.lastIndexOf('?'),before.lastIndexOf('：'),before.lastIndexOf(':'))+1;
  let clause=before.slice(sentStart).trim();
  clause=clause.replace(/^.*?填空[：:]\s*/,'').trim();
  const lowAfter=after.toLowerCase();
  const subjInfo=sxEngSubjectInfo(clause, after, base);
  const subjText=subjInfo.text, isI=subjInfo.isI, third=subjInfo.third, plural=subjInfo.plural, second=subjInfo.second;
  const bePresent=isI?'am':(third?'is':'are');
  const bePast=(isI||third)?'was':'were';
  const haveForm=third?'has':'have';
  let answer, rule, signal, tense;
  const all=clause+' ____ '+after;
  if(/\b(now|look!?|listen!?|at the moment|at present)\b/i.test(all)){
    tense='现在进行时'; signal='now / Look! / Listen! 等表示此刻正在进行'; answer=bePresent+' '+sxEngIng(base);
    rule=`现在进行时 = be（${bePresent}）+ 动词现在分词（${sxEngIng(base)}），表示说话时正在发生的动作。`;
  } else if(/\b(yesterday|last\s+(?:night|week|month|year|Monday|Sunday)|two days ago|three years ago|just now|in 20\d\d|this morning)\b/i.test(all)){
    tense='一般过去时'; signal='yesterday / last… / …ago / in+过去年份 等表示过去时间';
    if(base==='be'){ answer=bePast; rule=`一般过去时中 be 动词随主语变化：I 和第三人称单数用 was，you / we / they 及复数主语用 were；主语 ${subjText||'(句中主语)'} 用 ${answer}。`; }
    else { answer=sxEngPast(base); rule=`一般过去时用动词过去式，主语 ${subjText||'(句中主语)'} 不影响过去式形式；${base} 的过去式为 ${answer}。`; }
  } else if(/\b(tomorrow|next\s+(?:week|month|year|Monday|Sunday)|soon|in the future|this weekend)\b/i.test(all)){
    tense='一般将来时'; signal='tomorrow / next… / soon / in the future 表示将来'; answer=(/be going to/i.test(all)?bePresent+' going to ':'will ')+base;
    rule=`一般将来时可用 will + 动词原形，或 be going to + 动词原形；本句为 ${answer}。`;
  } else if(/\b(already|just|ever|never|since)\b|for\s+\d+\s+(?:years?|days?|months?)/i.test(all) || /\byet\b/i.test(after)){
    tense='现在完成时'; signal='already / just / ever / never / since / for+时间段 / yet 常与现在完成时连用'; answer=haveForm+' '+sxEngPP(base);
    rule=`现在完成时 = have/has + 过去分词；主语 ${subjText||'(句中主语)'} ${third?'为第三人称单数，用 has':'用 have'}，${base} 的过去分词为 ${sxEngPP(base)}。`;
  } else {
    tense='一般现在时';
    const habitual=/\b(every day|usually|often|always|sometimes|seldom|on Sundays|every morning|every week|at weekends|after school)\b/i.test(all);
    signal=habitual?'every day / usually / often 等表示经常性、习惯性动作':'没有明显过去或将来时间标志，按一般现在时描述习惯或事实';
    if(base==='be'){
      answer=bePresent;
      rule=`一般现在时 be 动词随主语变化：I 用 am，第三人称单数用 is，you / we / they 及复数主语用 are；主语 ${subjText||'(句中主语)'} 用 ${answer}。`;
    } else if(habitual && third){ answer=sxEngThird(base); rule=`一般现在时表示经常性动作；主语 ${subjText} 是第三人称单数，动词用第三人称单数形式 ${answer}。`; }
    else if(habitual){ answer=base; rule=`一般现在时表示经常性动作；主语 ${subjText||'(句中主语)'} 不是第三人称单数，动词用原形 ${base}。`; }
    else { answer=third?sxEngThird(base):base; rule=third?`一般现在时中，主语为第三人称单数时动词加 -s/-es（本题 ${answer}）。`:`一般现在时中，主语不是第三人称单数时动词用原形 ${base}。`; }
  }
  const numLabel=isI?'（第一人称单数 I）':(second?'（第二人称 you）':(third?'（第三人称单数）':(plural?'（复数主语）':'')));
  const fullSentence=`${clause} ${answer} ${after.trim()}`.replace(/\s+/g,' ').trim();
  const steps=[`找时间标志或语境：${signal}。`,`判断时态：${tense}。`,`判断主语：${subjText||'（按句意补足）'}${numLabel}。`,`确定动词形式：${answer}（${rule}）`];
  const res=sxResult('english','语法填空（动词时态与主谓一致）',`空格所在句：${clause} ____ ${after.trim()}`, [
    {label:'填入的动词形式',value:answer},{label:'时态',value:tense},{label:'判断依据',value:signal}
  ],steps,[{title:'时间轴上的时态定位',caption:'',draw:()=>{}},{title:'主谓一致与动词形式',caption:'',draw:()=>{}}],`完整句子：${fullSentence}`);
  res.customDraw=(ids)=>{
    const box=labCanvas(ids[0]); if(!box) return; const {ctx,w,h}=box; const L=54,R=w-30,y=h/2+4;
    ctx.fillStyle=SX_PAL.muted; ctx.font='600 12px "Noto Sans SC",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='top'; ctx.fillText('英语时态时间轴',L,16);
    ctx.strokeStyle='#BEB6A6'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(R,y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(R-8,y-5); ctx.lineTo(R,y); ctx.lineTo(R-8,y+5); ctx.stroke();
    const marks=[{p:0.14,lab:'过去\npast',col:SX_PAL.blue},{p:0.5,lab:'现在\nnow',col:SX_PAL.green},{p:0.84,lab:'将来\nfuture',col:SX_PAL.accent}];
    const active=tense.includes('过去')?0:tense.includes('将来')?2:1;
    marks.forEach((m,i)=>{ const x=L+(R-L)*m.p; ctx.fillStyle=i===active?m.col:'#B7B0A2'; ctx.beginPath(); ctx.arc(x,y,8,0,7); ctx.fill(); ctx.fillStyle=i===active?m.col:SX_PAL.muted; ctx.font=i===active?'700 12px "Noto Sans SC",sans-serif':'11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top'; const lines=m.lab.split('\n'); lines.forEach((ln,k)=>ctx.fillText(ln,x,y+16+k*15)); });
    if(tense.includes('完成')){ ctx.strokeStyle=SX_PAL.gold; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(L+(R-L)*0.2,y-14); ctx.lineTo(L+(R-L)*0.5,y-14); ctx.stroke(); ctx.fillStyle=SX_PAL.gold; ctx.font='11px "Noto Sans SC",sans-serif'; ctx.textAlign='center'; ctx.fillText('动作发生在过去，影响/持续到现在',L+(R-L)*0.35,y-34); }
    if(tense.includes('进行')){ ctx.strokeStyle=SX_PAL.accent; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(L+(R-L)*0.46,y+34); ctx.lineTo(L+(R-L)*0.54,y+34); ctx.stroke(); }
    const box2=labCanvas(ids[1]); if(!box2) return; const {ctx:c,w:w2,h:h2}=box2; const numShort=isI?'第一人称单数':second?'第二人称':third?'第三人称单数':plural?'复数主语':'非第三人称单数'; const rows=[['主语',subjText||'（句中主语）',numShort],['时态',tense,signal.length>26?signal.slice(0,25)+'…':signal],['动词形式',answer,rule.length>34?rule.slice(0,33)+'…':rule]];
    c.fillStyle=SX_PAL.muted; c.font='600 12px "Noto Sans SC",sans-serif'; c.textAlign='left'; c.textBaseline='top'; c.fillText('解题链条：时间状语 → 时态 → 主语 → 动词形式',18,14);
    rows.forEach((r,i)=>{ const y0=52+i*62; c.fillStyle=i===1?SX_PAL.green:SX_PAL.blue; c.fillRect(18,y0,74,38); c.fillStyle='#fff'; c.font='600 12px "Noto Sans SC",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(r[0],55,y0+19); c.fillStyle=SX_PAL.soft; c.fillRect(100,y0,w2-122,38); c.fillStyle=SX_PAL.ink; c.font='600 13px "Noto Sans SC",sans-serif'; c.textAlign='left'; c.fillText(r[1],110,y0+19); if(rows[i+1]){ c.strokeStyle='#BEB6A6'; c.beginPath(); c.moveTo(55,y0+40); c.lineTo(55,y0+60); c.stroke(); } });
  };
  return res;
}
function sxEnglishAnalyze(t){
  const text=String(t||'').trim();
  const sentences=(text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[]).map(s=>s.trim()).filter(s=>/[A-Za-z]/.test(s));
  const words=(text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)?/g)||[]).map(w=>w.toLowerCase());
  if(!words.length) return sxError('english','没有找到英文文本。可以粘贴英语作文做语言体检，或粘贴带空括号的语法填空题。',SX_SAMPLES.english);
  const lens=sentences.map(s=>(s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)?/g)||[]).length);
  const unique=new Set(words); const longWords=words.filter(w=>w.length>=8);
  const syl=words.reduce((n,w)=>n+Math.max(1,(w.match(/[aeiouy]+/g)||[]).length - (/[^aeiou]e$/.test(w)?1:0)),0);
  const wps=words.length/Math.max(1,sentences.length), spw=syl/Math.max(1,words.length);
  const fre=206.835-1.015*wps-84.6*spw;
  const freq={}; ['very','good','important','think','many','some','thing','get','make','really','a','the','to','and','of','in','is'].forEach(w=>freq[w]=0); words.forEach(w=>{ if(freq[w]!=null) freq[w]++; });
  const weak=[]; if(/\bvery\s+good\b/i.test(text)) weak.push('very good → excellent / outstanding'); if(/\bvery\s+important\b/i.test(text)) weak.push('very important → vital / crucial'); if(/\bI think\b/i.test(text)) weak.push('I think → In my view / From my perspective'); if(/\ba lot of\b/i.test(text)) weak.push('a lot of → numerous / a great deal of'); if(/\bget\b/i.test(text)) weak.push('get → obtain / gain / achieve（根据语境）'); if(/\bplay games\b/i.test(text)||/games/.test(text)) weak.push('避免空泛表达，可补充具体例子或数据');
  const longSents=sentences.filter(s=>((s.match(/[A-Za-z]+/g)||[]).length)>30);
  const tip=[];
  if(words.length<80) tip.push('文本较短，建议至少写到 80–100 词再分析篇章结构。');
  if(wps>24) tip.push(`平均句长 ${sxFmt(wps,1)} 词偏长，可把部分长句拆成短句，使节奏更清晰。`); else if(wps<9) tip.push('句子偏短，可适当使用定语从句、非谓语动词或连接词合并句子。');
  if(unique.size/words.length<0.45) tip.push('词汇多样性偏低，尝试用同义替换减少重复。'); else tip.push('词汇多样性不错，继续保持同义替换与具体表达。');
  if(longWords.length/Math.max(1,words.length)<0.08) tip.push('高级词汇/长词占比较低，可积累主题词汇并替换基础词。');
  if(!/\b(however|therefore|besides|moreover|although|while|whereas|in addition|for example|as a result)\b/i.test(text)) tip.push('连接词偏少，建议加入 however / therefore / for example 等衔接手段。');
  if(weak.length) tip.push('可升级的表达：'+weak.slice(0,4).join('；')+'。');
  if(longSents.length) tip.push(`有 ${longSents.length} 个超过 30 词的长句，注意检查主谓一致与从句结构。`);
  const steps=[`词数 ${words.length}，句子 ${sentences.length} 句，平均句长 ${sxFmt(wps,1)} 词，词汇多样性（类符/形符）${sxFmt(unique.size/words.length*100,1)}%。`,`Flesch Reading Ease 预估约 ${sxFmt(fre,1)} 分（越高越易读；60–70 为较易，30–50 为较难），仅供作文难度参考。`,`长短句搭配：${longSents.length?'长句偏多，注意拆分':'可适当增加复杂句'}。`,`修改建议：${tip.slice(0,4).join('；')}`,...tip.slice(4)];
  const res=sxResult('english','英语作文语言体检',`共 ${words.length} 词 / ${sentences.length} 句`,[
    {label:'词数',value:String(words.length)},{label:'句子数',value:String(sentences.length)},{label:'平均句长',value:sxFmt(wps,1),unit:'词/句'},{label:'词汇多样性',value:sxFmt(unique.size/words.length*100,1),unit:'%'},{label:'Flesch 易读度',value:sxFmt(fre,1)}
  ],steps,[{title:'各句长度分布',caption:'',draw:()=>{}},{title:'词长分布（1–4 字母 / 5–7 字母 / 8+ 字母）',caption:'',draw:()=>{}}],'本分析完全在本地完成，不联网、不调用外部接口；结果用于发现可改进点，不替代老师面批。');
  res.customDraw=(ids)=>{
    sxDrawBars(ids[0],{title:'每一句的词数',items:sentences.slice(0,14).map((s,i)=>({label:`句${i+1}`,value:lens[i],color:lens[i]>30?SX_PAL.accent:SX_PAL.green}))});
    const c1=words.filter(w=>w.length<=4).length, c2=words.filter(w=>w.length>=5&&w.length<=7).length, c3=words.filter(w=>w.length>=8).length;
    sxDrawBars(ids[1],{title:'词长分布（个）',items:[{label:'1–4 字母',value:c1,color:SX_PAL.blue},{label:'5–7 字母',value:c2,color:SX_PAL.green},{label:'8+ 字母',value:c3,color:SX_PAL.accent}],max:words.length});
  };
  return res;
}
function sxSolveEnglish(text){
  const t=String(text||'').trim();
  if(!t) return sxError('english','请输入英语语法填空题，或粘贴一段英语作文做语言体检。',SX_SAMPLES.english);
  const g=sxEngGrammarSolve(t); if(g) return g;
  return sxEnglishAnalyze(t);
}

/* ================= 语文引擎 ================= */
function sxSolveChinese(text){
  const raw=String(text||'').replace(/\r/g,' ').trim();
  if(!raw) return sxError('chinese','请输入一段中文作文或语段，进行字数、句长、段落与表达体检。',SX_SAMPLES.chinese);
  if(raw.length<45 && /[？?]$/.test(raw)) return sxError('chinese','语文引擎目前专注于作文/语段体检：请粘贴 45 字以上的中文段落或作文正文（不是问答题目）。',SX_SAMPLES.chinese);
  const chars=(raw.match(/[\u4e00-\u9fff]/g)||[]).length;
  if(chars<12) return sxError('chinese','中文内容太少，至少粘贴一个完整自然段（建议 100 字以上）再体检。',SX_SAMPLES.chinese);
  const paras=raw.split(/\n+/).map(p=>p.trim()).filter(p=>p.length>0);
  const src=raw.replace(/\s+/g,' ');
  const sentences=src.split(/[。！？!?；;]+/).map(s=>s.trim()).filter(s=>s.length>0);
  const lens=sentences.map(s=>(s.match(/[\u4e00-\u9fff]/g)||[]).length);
  const avg=lens.reduce((a,b)=>a+b,0)/Math.max(1,lens.length);
  const punct={}; ['，','。','；','：','？','！','“','”','《','》','、','——','……'].forEach(p=>{ const cnt=src.split(p).length-1; if(cnt>0) punct[p]=cnt; });
  const punctCount=Object.keys(punct).length;
  const stop=new Set(['我们','自己','一个','这个','没有','可以','因为','所以','但是','如果','已经','不是','就是','他们','什么','时候','这样','那样','这些','那些','以及','还有','然而','因此','其实','不是','人生','时间','生活','学习']);
  const bigrams={}; const zh=raw.replace(/[^\u4e00-\u9fff]/g,''); for(let i=0;i<zh.length-1;i++){ const w=zh.slice(i,i+2); if(!stop.has(w)) bigrams[w]=(bigrams[w]||0)+1; }
  const repeats=Object.keys(bigrams).filter(w=>bigrams[w]>=3).sort((a,b)=>bigrams[b]-bigrams[a]).slice(0,5).map(w=>`${w}×${bigrams[w]}`);
  const longSents=sentences.filter(s=>((s.match(/[\u4e00-\u9fff]/g)||[]).length)>55);
  const quotes=(src.match(/[“”"]/g)||[]).length;
  const tips=[];
  if(chars<800) tips.push(`当前约 ${chars} 字；高考作文通常要求不少于 800 字，建议补足论点与论据。`); else tips.push(`字数 ${chars} 字，达到常见 800 字要求，注意内容不要空泛重复。`);
  if(paras.length<4 && raw.includes('\n')) tips.push(`段落仅 ${paras.length} 段，议论文建议 5–8 段，让引论、分论点、结论层次清楚。`);
  if(avg>52) tips.push(`平均句长 ${sxFmt(avg,1)} 字偏长，适当使用短句强调观点，长短结合更有节奏。`);
  else if(avg<14) tips.push('句子偏短碎，可用关联词或修饰成分合并，增强论证的连贯性。');
  if(punctCount<5) tips.push('标点种类较少，检查是否缺少停顿、引用或层次标注。');
  if(longSents.length) tips.push(`有 ${longSents.length} 个超过 55 字的长句，注意防止“一逗到底”，可通过分号或句号断开。`);
  if(repeats.length) tips.push('高频复现的词组：'+repeats.join('、')+'，尝试同义替换或删减。');
  if(quotes===0) tips.push('没有使用引号引用；适当引用名言、诗句或材料原句能增强说服力（要贴合论点）。');
  const steps=[`字数（汉字）${chars} 字，段落 ${paras.length} 段，句子 ${sentences.length} 句。`,`平均句长 ${sxFmt(avg,1)} 字，最长句 ${Math.max(...lens)} 字，最短句 ${Math.min(...lens)} 字。`,`标点使用：${Object.keys(punct).map(p=>`${p}×${punct[p]}`).join('，')||'无'}。`,`表达体检：${tips.slice(0,4).join('；')}`,...tips.slice(4)];
  const res=sxResult('chinese','语文作文/语段体检',`约 ${chars} 字，${paras.length} 段，${sentences.length} 句`,[
    {label:'字数（汉字）',value:String(chars)},{label:'段落数',value:String(paras.length)},{label:'句子数',value:String(sentences.length)},{label:'平均句长',value:sxFmt(avg,1),unit:'字'},{label:'标点种类',value:String(punctCount)}
  ],steps,[{title:'各句字数分布',caption:'',draw:()=>{}},{title:'标点使用统计',caption:'',draw:()=>{}}],'作文体检只反映形式指标（字数、句长、标点、复现词），不能代替对立意、结构、素材与论证深度的专业评判。');
  res.customDraw=(ids)=>{
    sxDrawBars(ids[0],{title:'每一句的字数（前 16 句）',items:sentences.slice(0,16).map((s,i)=>({label:`句${i+1}`,value:lens[i],color:lens[i]>55?SX_PAL.accent:SX_PAL.green}))});
    sxDrawBars(ids[1],{title:'常用标点使用次数',items:Object.keys(punct).slice(0,8).map((p,i)=>({label:p,value:punct[p],color:i%2?SX_PAL.blue:SX_PAL.gold}))});
  };
  return res;
}

/* ================= 识别与路由 ================= */
function sxDetectSubject(text){
  const t=String(text||'');
  if(!t.trim()) return 'physics';
  if(/(_{2,}|＿{2,})/.test(t) && /[A-Za-z]+\s*[）)]/.test(t)) return 'english';
  if(/(DNA|mRNA|密码子|氨基酸|基因型|Aa\s*[×xX]|转录|翻译|遗传|杂交|豌豆|表现型)/i.test(t)) return 'biology';
  if(/(化学方程式|配平|->|→|\bmol\b|mol\/L|pH|摩尔质量|相对分子质量|质量分数|物质的量)/i.test(t)) return 'chemistry';
  if(/(区时|时区|北京时间|伦敦时间|纽约时间|东京时间|[东西]\s*(?:\d{1,2}|十[一二]?|[一二三四五六七八九十])\s*区|中时区|零时区|太阳高度|正午太阳|直射点|比例尺|图上距离|实地距离|海拔|山麓|气温垂直|递减率)/.test(t)) return 'geography';
  if(detectPhysicsModel(t)) return 'physics';
  if(/(函数|抛物线|顶点|对称轴|判别式|导数|极值|单调区间|数列|等差|等比|三角形|余弦定理|正弦定理|零点|解方程)/.test(t)) return 'math';
  if(/[\u4e00-\u9fff]/.test(t) && (t.match(/[\u4e00-\u9fff]/g)||[]).length>40) return 'chinese';
  if(/^[\x00-\x7F\s\S]*$/.test(t) && (t.match(/[A-Za-z]+/g)||[]).length>=6) return 'english';
  return 'physics';
}
function sxNormalizeText(text, mode){
  const t=String(text||'');
  let s=null;
  if(mode==='math') s=sxSolveMath(t);
  else if(mode==='chemistry') s=sxSolveChem(t);
  else if(mode==='biology') s=sxSolveBio(t);
  else if(mode==='geography') s=sxSolveGeo(t);
  else if(mode==='english') s=sxSolveEnglish(t);
  else if(mode==='chinese') s=sxSolveChinese(t);
  if(s) s.subject=mode;
  return s;
}

/* ================= 入口与渲染 ================= */
function solverAnalyzeX(text){
  solTEXT=String(text||'');
  SOLVER_UI.text=solTEXT; SOLVER_UI.ran=true;
  const mode=SOLVERX.mode||'physics';
  if(mode==='auto'){
    const subj=sxDetectSubject(solTEXT); SOLVERX.lastSubject=subj;
    if(subj==='physics'){
      SOLVERX.result=null; SOLVER_UI.model=detectPhysicsModel(solTEXT);
      if(!SOLVER_UI.model){ SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; return; }
      const ex=solExtractParams(SOLVER_UI.model, solTEXT); SOLVER_UI.params=ex.params; SOLVER_UI.missing=ex.missing; SOLVER_UI.result=solverSolveModel(SOLVER_UI.model, ex.params);
    } else {
      SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[];
      SOLVERX.result=sxNormalizeText(solTEXT, subj);
    }
    return;
  }
  if(mode==='physics'){
    SOLVERX.result=null; SOLVERX.lastSubject='physics';
    const model=detectPhysicsModel(solTEXT); SOLVER_UI.model=model;
    if(!model){ SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; return; }
    const ex=solExtractParams(model, solTEXT); SOLVER_UI.params=ex.params; SOLVER_UI.missing=ex.missing; SOLVER_UI.result=solverSolveModel(model, ex.params);
    return;
  }
  SOLVERX.lastSubject=mode; SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[];
  SOLVERX.result=sxNormalizeText(solTEXT, mode);
}
function sxResultHTML(){
  const mode=SOLVERX.mode;
  if(mode==='physics') return solverPhysicsResultHTML();
  const subj=mode==='auto'?SOLVERX.lastSubject:mode;
  if(mode==='auto' && (subj==='physics'||!subj)) return solverPhysicsResultHTML();
  const sm=sxMeta(subj);
  const r=SOLVERX.result;
  if(!r || !SOLVER_UI.ran){
    return `<div class="solver-empty"><span class="solver-empty-icon">${ic(sm.icon||'sparkles',26)}</span><h3>${esc(sm.label)}学科引擎</h3><p>在左侧粘贴题目或直接点击示例，程序会在本机识别题型、列出计算步骤并生成两张图像。支持数学（二次函数/三次函数导数/数列/解三角形）、化学（配平/摩尔质量/pH）、生物（遗传杂交/中心法则）、地理（区时/正午太阳高度/气温递减/比例尺）、英语（语法填空/作文体检）、语文（作文体检）。</p></div>`;
  }
  if(!r.ok){
    return `<div class="solver-error"><b>${esc(sm.label)}引擎暂时无法解析这道题</b><p>${mathHTML(r.error||'请检查题干信息是否完整')}</p><p class="solver-note">可直接点击输入框下方的示例填入完整题干，或切换到「AI 深度解题」。</p></div>`;
  }
  const answers=r.answers||[]; const charts=r.charts||[];
  const chartHTML=(charts[0]?`<div class="solver-chart-card"><h4>${mathHTML(charts[0].title)}</h4><canvas id="solverGMain" class="solver-canvas" aria-label="${esc(charts[0].title)}"></canvas><p>${esc(charts[0].caption||'图像由程序按题目数据实时绘制，用于直观检查关系与变化趋势。')}</p></div>`:'')+(charts[1]?`<div class="solver-chart-card"><h4>${mathHTML(charts[1].title)}</h4><canvas id="solverGSub" class="solver-canvas" aria-label="${esc(charts[1].title)}"></canvas><p>${esc(charts[1].caption||'图像由程序按题目数据实时绘制，颜色与标记对应左侧答案。')}</p></div>`:'');
  return `
    <div class="solver-result-head">
      <div><span class="eyebrow">自动识别结果 · ${esc(sm.label)}</span><h3>${mathHTML(r.name)}</h3><p>${mathHTML(r.desc)}</p></div>
      <span class="solver-badge">${ic('sparkles',13)} 本地学科引擎</span>
    </div>
    <div class="solver-answer-grid">${answers.map(a=>`<div class="solver-answer"><span>${mathHTML(a.label)}</span><b>${mathHTML(a.value)}${a.unit?`<em>${esc(a.unit)}</em>`:''}</b></div>`).join('')}</div>
    ${charts.length?`<div class="solver-charts">${chartHTML}</div>`:''}
    <div class="solver-steps"><h4>解题步骤（自动生成，可对照规范书写）</h4><ol>${(r.steps||[]).map(s=>`<li>${mathHTML(s)}</li>`).join('')}</ol></div>
    <p class="solver-note">${mathHTML(r.note||'')}</p>`;
}
function solverResultHTMLX(){
  const mode=SOLVERX.mode;
  if(mode==='physics' || (mode==='auto' && (SOLVERX.lastSubject==='physics'||!SOLVERX.lastSubject))) return solverPhysicsResultHTML();
  return sxResultHTML();
}
function renderSolverX(){
  const panel = (SOLVERX.panelTab === 'local') ? 'local' : 'ai';
  const tabBar = `<div class="solver-mode-tabs" role="tablist" aria-label="解题模式">
    <button type="button" class="${panel === 'ai' ? 'on' : ''}" data-action="solver-mode" data-val="ai">${ic('sparkles',15)} AI 深度解题 <em>推荐</em></button>
    <button type="button" class="${panel === 'local' ? 'on' : ''}" data-action="solver-mode" data-val="local">${ic('curve',15)} 本地模型与作图</button>
  </div>`;
  const head = `<div class="page-head solver-head">
    <div>
      <div class="eyebrow">智能 · 解题</div>
      <h2>AI 解题工坊</h2>
      <p>上传或粘贴题目截图，AI 直接读图解答，根号、求和、分式与上下标无需先做 OCR；复杂压轴题按小问给出完整过程。需要快速核对或看函数图像、物理轨迹时，可切换到「本地模型与作图」。</p>
    </div>
    <div class="page-stats">
      <div class="pstat"><b>直接读图</b><span>图片直传视觉模型</span></div>
      <div class="pstat"><b>7 科</b><span>语数英物化生地</span></div>
      <div class="pstat"><b>本地引擎</b><span>离线计算与作图</span></div>
    </div>
  </div>`;
  if(panel === 'ai'){
    return `${head}${tabBar}${typeof aiPanelHTML === 'function' ? aiPanelHTML() : ''}`;
  }
  if(!SOLVER_UI.ran && !SOLVER_UI.text){ SOLVER_UI.text = SOLVER_SAMPLES[0].text; }
  if(!SOLVER_UI.ran){ solverAnalyze(solTEXT || SOLVER_UI.text); }
  const mode = SOLVERX.mode || 'auto';
  const tabs = SX_SUBJECTS.map(su => `<button type="button" class="${mode === su.id ? 'on' : ''}" data-action="solver-subject" data-val="${su.id}">${esc(su.label)}</button>`).join('');
  let samples;
  if(mode === 'physics' || mode === 'auto') samples = SOLVER_SAMPLES.map(s => `<button type="button" data-action="solver-sample" data-key="${s.key}">${s.label}</button>`).join('');
  else samples = (SX_SAMPLES[mode] || SX_SAMPLES.math).map((s, i) => {
    const isEssay = mode === 'english' && i >= 4;
    const label = isEssay ? `作文体检示例 ${i - 3}` : (mode === 'chinese' ? `作文示例 ${i + 1}（${s.length} 字）` : `示例 ${i + 1} · ${mathHTML(s.slice(0, 18))}`);
    return `<button type="button" data-action="solver-gsample" data-subject="${mode}" data-idx="${i}">${label}</button>`;
  }).join('');
  const subjNote = {
    physics:'平抛、斜抛、斜面、圆周运动、带电粒子磁场/电场偏转、弹簧振子、匀变速直线共 8 个物理模型。',
    math:'二次函数 / 一元二次方程、三次函数导数、等差等比数列、解三角形，以及任意表达式的数值作图与零点搜索。',
    chemistry:'化学方程式配平、相对分子质量与元素质量分数、强酸强碱 pH 与稀释计算。',
    biology:'一对 / 两对等位基因杂交（配子、棋盘、比例）与 DNA 转录翻译。',
    geography:'区时换算、正午太阳高度、气温垂直递减率、比例尺与实地距离。',
    english:'动词时态语法填空，以及英语作文词数、句长、词汇多样性与表达体检。',
    chinese:'中文作文 / 语段体检：字数、段落、句长、标点种类、高频复现词与修改建议。',
    auto:'按题干关键词自动判断学科并交给对应本地引擎；识别不准时可手动选学科标签。'
  }[mode] || '';
  const hint = (mode === 'physics' || mode === 'auto') ? '识别后可在结果区修改参数，实时重算' : '修改题干中的数字后重新解析即可';
  return `${head}${tabBar}
  <div class="solver-local-grid">
    <section class="solver-input-card card">
      <div class="solver-card-head"><h3>本地学科引擎</h3><span class="solver-tag">离线计算 · 不上传题目</span></div>
      <div class="sx-tabs">${tabs}</div>
      <p class="sx-mode-note">${ic('info',13)} ${esc(subjNote)}</p>
      <textarea id="solverText" class="solver-textarea" placeholder="把题目粘贴到这里，或点击下方示例……" spellcheck="false">${esc(SOLVER_UI.text)}</textarea>
      <div class="solver-samples"><span>示例：</span>${samples}</div>
      <div class="solver-actions">
        <button type="button" class="btn btn-primary" data-action="solver-run">${ic('sparkles',16)} 解析并生成图像</button>
        <button type="button" class="btn ghost sm" data-action="solver-clear">清空</button>
        <span class="solver-hint">${hint}</span>
      </div>
      <p class="solver-note">本地引擎按规则计算并作图，适合快速核对；题目图片、多小问压轴题或需要规范书写过程时，请用上方「AI 深度解题」。</p>
    </section>
    <section class="solver-result-card card" id="solverPanel">${solverResultHTMLX()}</section>
  </div>`;
}
function sxDraw(){
  if(currentView!=='solver') return;
  const mode=SOLVERX.mode;
  if(mode==='physics' || (mode==='auto' && (SOLVERX.lastSubject==='physics'||!SOLVERX.lastSubject))) return;
  const r=SOLVERX.result; if(!r || !r.ok) return;
  if(typeof r.customDraw==='function'){ try{ r.customDraw(['solverGMain','solverGSub']); }catch(e){ console.warn('sx draw error',e); } }
}
function solverAfterRenderX(){
  solTEXT=SOLVER_UI.text||'';
  requestAnimationFrame(()=>{ drawSolverPlots(); sxDraw(); });
  if(typeof aiAfterRender==='function') aiAfterRender();
}
function handleSolverClickX(el, action){
  if(action==='solver-mode'){
    SOLVERX.panelTab=(el.dataset.val==='local')?'local':'ai';
    renderView('solver'); return true;
  }
  if(action==='solver-subject'){
    const val=el.dataset.val; SOLVERX.mode=val; SOLVERX.lastSubject=null; SOLVERX.result=null;
    let sample;
    if(val==='physics'||val==='auto') sample=SOLVER_SAMPLES[0].text;
    else if(val==='english') sample=SX_SAMPLES.english[0];
    else sample=(SX_SAMPLES[val]&&SX_SAMPLES[val][0])||'';
    SOLVER_UI.text=sample; SOLVER_UI.ran=false; SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[];
    SOLVER_UI.text=sample; solverAnalyze(sample);
    renderView('solver'); return true;
  }
  if(action==='solver-gsample'){
    const subj=el.dataset.subject; const idx=Number(el.dataset.idx)||0; const sample=(SX_SAMPLES[subj]&&SX_SAMPLES[subj][idx])||'';
    if(!sample) return true;
    SOLVERX.mode=subj; SOLVERX.lastSubject=null; SOLVERX.result=null; SOLVER_UI.text=sample; SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; SOLVER_UI.ran=false;
    solverAnalyze(sample); renderView('solver'); return true;
  }
  if(action==='solver-run'){
    const ta=document.getElementById('solverText'); solverAnalyze(ta?ta.value:''); renderView('solver'); return true;
  }
  if(action==='solver-sample' && el.dataset.key){
    const s=SOLVER_SAMPLES.find(x=>x.key===el.dataset.key)||SOLVER_SAMPLES[0];
    SOLVERX.mode='physics'; SOLVERX.lastSubject=null; SOLVERX.result=null; SOLVER_UI.ran=false; SOLVER_UI.text=s.text; solverAnalyze(s.text); renderView('solver'); return true;
  }
  if(action==='solver-clear'){
    SOLVER_UI.text=''; SOLVER_UI.model=null; SOLVER_UI.params=null; SOLVER_UI.result=null; SOLVER_UI.missing=[]; SOLVER_UI.ran=true; solTEXT='';
    SOLVERX.result=null; SOLVERX.lastSubject=null; renderView('solver'); return true;
  }
  if(typeof handleAIClick==='function' && handleAIClick(el, action)) return true;
  return false;
}
function solverAfterInputX(t){
  if(!t) return false;
  if(t.id==='solverText' && currentView==='solver'){ SOLVER_UI.text=t.value; SOLVER_UI.ran=false; return true; }
  return false;
}

/* ---- app-ai.js ---- */
/* ================= AI 解题工坊：免费 OpenAI 兼容模型 + 强化题目识别 ================= */
/* 免密钥 free-ai 免费通道：OpenAI 兼容协议，浏览器端可直接访问；配置多个等价入口自动故障转移 */
const AI_FIXED = {
  label: '免费模型',
  provider: '智能解答',
  model: 'free-ai',
  endpoints: [
    'https://api.apisfreellm.com/v1/chat/completions',
    'https://api.apikeyaifree.com/v1/chat/completions',
    'https://api.llmapikeyfree.com/v1/chat/completions',
    'https://api.freeapiai.com/v1/chat/completions'
  ],
  key: ''
};
const AI_SYSTEM_PROMPT = `你是高考全科辅导老师兼阅卷人，覆盖语文、数学、英语、物理、化学、生物、地理。只输出最终定稿，禁止输出任何草稿、内部思考、审题过程、问句、猜测、自我纠正或改口；严禁出现“还是”“等等”“注意：题目”“题目原文”“通常这类”“让我们”“观察此方程，易知”“或者更严谨地”等分析插话。用陈述句直接写每一步最终正确的推导与结论，不展示试错。

输出且仅输出三部分：
一、解答过程（分小问写清依据、方程、代入与结果，带单位）
二、最终答案（分条汇总）
三、易错提醒（1–3 条，简短）

数学：写清定义域、分类讨论、取等条件；证明单调性/唯一性写清依据；区间题先确定根所在的相邻整数区间，再检查 e、π 等特殊端点能否收窄，必须给出包含根的最紧区间（如解在 2 与 3 之间时继续比较 e 对应的函数值，给出形如 (e,3) 的答案），不能停在明显更宽的区间。像“f(t)=常数且 f 单调 ⇒ t 为常数”这类单射性质直接陈述，不要写“若递增…若递减…取决于增长速度”的试探讨论。函数名后的参数用括号括清：2ln(√(2)·e) 表示 ln 作用于整个乘积。
物理：写清对象、正方向、受力/运动阶段与规律方程，图像题说明斜率、面积、截距。
化学：配平化学/离子方程式，写清守恒、条件与单位。
生物：用规范术语，遗传题写清图解与基因型，实验题写清变量与结论。
地理：区域定位→要素链→因果，分点作答。
语文：阅读引用原文并点明手法/作用；作文给出立意、结构与片段。
英语：语法说明依据；写作给出提纲、升级句式与范文。
公式写清楚：分式加括号如 (a+b)/(c-d)，根式写 √( )，上下标用 x²、x^(n-1)、v₀，符号用 ≤、≥、±、π、θ、Δ。指数与下标不能省略或合并（例如 fₙ(x)=x^n+x-1 求导得 n·x^(n-1)+1，不能写成 x）；每个“即/亦即/等价于”后面写的式子必须与原式真正等价，不确定就不写等价句，直接写推出的结果。严禁出现“观察……易知”“显然”“我们需要”“另一方面”“题目给出”“这似乎”“试值”“草稿”等思考旁白或口语化分析；推导只用“令、由、得、故、所以”直接连接。`;
const AI_UI = {
  image: '', rawImage: '', rotation: 0, imageName: '',
  busy: null, error: '', notice: '', answer: '', answerMeta: '',
  ocrText: '', ocrEngine: '', ocrPasses: 0, ocrFixes: [], analysis: null,
  scrollToAnswer: false, lastQuestion: '', stream: '', phase: '',
  progress: 0, progressLabel: '', progressChars: 0,
  waitQuiz: null, waitQuizRecent: []
};
let aiEventsBound = false;
let aiProgressTimer = null;
let aiProgressPhase = '';
let aiProgressT0 = 0;

/* ---------- 解答进度（按阶段与耗时估算，不假装精确） ---------- */
function aiProgressConfig(phase){
  const hasImg = !!AI_UI.image;
  if(phase === 'read') return {min:7, max:32, tau:13, label:'视觉大模型正在直接读题…'};
  if(phase === 'polish') return {min:87, max:97, tau:15, label:'正在整理规范定稿…'};
  if(phase === 'solve'){
    return hasImg
      ? {min:35, max:84, tau:38, label:'正在推导并生成完整解答…'}
      : {min:9, max:84, tau:42, label:'正在审题并生成完整解答…'};
  }
  return {min:0, max:0, tau:10, label:'准备解答…'};
}
function aiProgressPaint(){
  const el = document.getElementById('aiProgress');
  if(!el) return;
  const pct = Math.max(0, Math.min(100, Math.round(Number(AI_UI.progress) || 0)));
  const fill = document.getElementById('aiProgressFill');
  const num = document.getElementById('aiProgressPct');
  const stage = document.getElementById('aiProgressStage');
  if(fill) fill.style.width = pct + '%';
  if(num) num.textContent = String(pct);
  if(stage && AI_UI.progressLabel) stage.textContent = AI_UI.progressLabel;
  el.setAttribute('aria-valuenow', String(pct));
}
function aiProgressEnter(phase){
  AI_UI.phase = phase || 'solve';
  aiProgressPhase = AI_UI.phase;
  aiProgressT0 = Date.now();
  const cfg = aiProgressConfig(aiProgressPhase);
  AI_UI.progressLabel = cfg.label;
  AI_UI.progress = Math.max(Number(AI_UI.progress) || 0, cfg.min);
  if(AI_UI.busy === 'solve'){
    if(!aiProgressTimer) aiProgressTimer = setInterval(aiProgressTick, 160);
    aiProgressPaint();
  }
}
function aiProgressTick(){
  if(AI_UI.busy !== 'solve'){ aiProgressStop(); return; }
  const phase = aiProgressPhase || AI_UI.phase || 'solve';
  const cfg = aiProgressConfig(phase);
  const elapsed = Math.max(0, (Date.now() - aiProgressT0) / 1000);
  let next = cfg.min + (cfg.max - cfg.min) * (1 - Math.exp(-elapsed / cfg.tau));
  if(phase === 'solve'){
    const chars = Number(AI_UI.progressChars) || 0;
    next += Math.min(5, Math.log10(1 + chars / 5) * 1.9);
  }
  next = Math.min(cfg.max, next);
  if(next > (Number(AI_UI.progress) || 0)) AI_UI.progress = next;
  AI_UI.progressLabel = cfg.label;
  aiProgressPaint();
}
function aiProgressStop(){
  if(aiProgressTimer){ clearInterval(aiProgressTimer); aiProgressTimer = null; }
}
function aiProgressFinish(){
  AI_UI.progress = 100;
  AI_UI.progressLabel = '解答完成';
  aiProgressPaint();
  aiProgressStop();
}
function aiProgressReset(){
  aiProgressStop();
  aiProgressPhase = '';
  AI_UI.progress = 0;
  AI_UI.progressLabel = '';
  AI_UI.progressChars = 0;
}
/* 视觉读题：把题目图片直接交给视觉文档大模型 PaddleOCR-VL（官方在线 Demo），直接看原图输出 LaTeX/文字，不经过传统 OCR */
const AI_VISION = {
  host: 'https://paddlepaddle-paddleocr-vl-1-8-online-demo.hf.space',
  apiPrefix: '/gradio_api',
  apiName: 'parse_doc',
  model: 'PaddleOCR-VL 1.8',
  timeoutMs: 72000
};
/* 去掉 OCR 服务附加的说明文字（如 OCR.space 演示密钥的 [Note: ...] 提示），只保留题干正文 */
function aiStripOcrNotice(src){
  let t = String(src || '');
  if(typeof gmDecodeEntities === 'function') t = gmDecodeEntities(t);
  t = t.replace(/\r\n?/g, '\n');
  t = t.replace(/\[\s*(?:Note|Notice|Warning)\s*:[^\]]{0,700}?(?:helloworld|ocr\.space|ocr\s+api|free\s+ocr|demo\s+key|testing only)[^\]]{0,300}\]/gi, '');
  t = t.replace(/^[ \t]*(?:Note|Notice|Warning)\s*:[^\n]{0,700}(?:helloworld|demo key|free OCR API key|ocr\.space\/ocrapi\/freekey)[^\n]*\]?[ \t]*$/gim, '');
  return t.replace(/^[ \t]*\n+/, '').replace(/[ \t]+\n/g, '\n').trim();
}
const AI_REPAIR_PROMPT = `下面是一道高中试卷图片经 OCR 得到的题干文字，其中数学符号可能有误。请根据数学语境做最保守的规范化整理，输出可编辑的纯文本题干：

【只做这些修正】
1. 上下标：OCR 很容易漏掉或写错上下标，请逐个检查。
   - 函数名带下标：例如前半句是“设函数 fₙ(x)”，后面 OCR 写成“f(x)”的地方应补回下标写成 fₙ(x)；括号后的 n∈N* 也要保留。
   - 变量带下标：x₁、x₂ 右下角的数字 1、2 必须保留；如果上下文里同时出现 x₁ 与 x₂，不要把 x₂ 误写成 x²，也不要把所有下标都改成 x₁。
   - 指数与幂：x 的 n 次方写作 x^n，不要与下标混淆。
2. 根式与分式：保持根号覆盖范围正确，根号内全部内容放括号里（如 √(2+3)）；分式分子分母用括号括清。
3. 函数参数：ln、log、sin、cos 等后面跟乘积、根式或加减时，用括号把整个参数括清，例如 ln(√(2)·e)。
4. 绝对值、区间与不等式照抄：如 |f(x₁) - f(x₂)| ≤ 4、[-1, 1]、(1/2, 1)，不要把 ≤ 改成 <，不要丢掉绝对值符号。
5. 不改动题号、原题数值、条件、选项与表述顺序；有几小问就保留几小问，不合并、不删减；不补充原文没有的条件；不解答、不解释、不输出思考过程。
6. 只输出修正后的完整题干，不要输出“修正后：”“以下是”等任何说明，不要输出 LaTeX 源码（不要出现 $、\\frac、\\sqrt），数学符号用 Unicode 纯文本。如果原文已正确，原样输出。

【OCR 文本】
{{TEXT}}`;

/* 修正视觉转写里常见的“函数参数范围”和集合记号歧义 */
function aiNormalizeVisionText(src){
  let t=aiStripOcrNotice(src);
  /* 视觉模型偶发把 N* 识别成 N^{∧}(*) / N^(∧)(^(*)) / ℕ^(∧)(*) 等变体 */
  t=t.replace(/([Nℕ])\s*(?:\^\s*\(?\s*∧\s*\)?\s*)?\(\s*\^\s*\(\s*([*⋆∗])\s*\)\s*\)/g,'$1*');
  t=t.replace(/([Nℕ])\s*\^\s*\(?\s*∧\s*\)?\s*\(?\s*([*⋆∗])\s*\)?/g,'$1*');
  t=t.replace(/([Nℕ])\s*\^\s*\(?\s*∧\s*\)?/g,'$1*');
  t=t.replace(/N\s*\^\s*\(?\s*\{?\s*(?:\\wedge|∧|wedge)\s*\}?\s*\)?\s*\(?\s*(?:\*|⋆|∗|\\ast|ast)\s*\)?/g, 'N*');
  t=t.replace(/\^\s*\{?\s*(?:\\ast|ast|⋆|∗)\s*\}?/g, '*');
  t=t.replace(/[ \t]+([，。；：！？、）】》])/g, '$1').replace(/([（【《])[ \t]+/g, '$1');
  t=t.replace(/[ \t]+([,.;:!?])/g, '$1').replace(/([,.;:!?])[ \t]+/g, '$1 ').replace(/ +/g, ' ').replace(/ ,/g, ',');
  /* ln√2e 的真实含义是 ln(√2·e)，补括号锁定参数范围 */
  t=t.replace(/ln\s*√\s*\(?\s*2\s*\)?\s*[·.]?\s*e\b/gi, 'ln(√(2)·e)');
  t=t.replace(/\bln\s*([a-zA-Z])(?![A-Za-z(])/g, 'ln($1)');
  /* 去掉 markdown 粗体标记，保留换行 */
  t=t.replace(/\*\*([^*\n]{1,40})\*\*/g, '$1');
  return t;
}
/* Gradio Space 返回的 SSE 事件解析：读取 event: complete 的 data JSON */
function aiPaddlePickMarkdown(arr){
  if(!Array.isArray(arr)) return '';
  for(const idx of [2, 0]){
    const c = arr[idx];
    if(typeof c === 'string'){
      const s = c.trim();
      if(s && !/^<img\b/i.test(s) && s.replace(/\s/g,'').length >= 2) return s;
    }
  }
  return '';
}
async function aiPaddleRead(dataUrl){
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  let timedOut = false;
  const timer = ctrl ? setTimeout(() => { timedOut = true; try{ ctrl.abort(); }catch(e){} }, AI_VISION.timeoutMs) : null;
  const base = AI_VISION.host + AI_VISION.apiPrefix;
  try{
    const blob = await (await fetch(dataUrl)).blob();
    const fd = new FormData();
    const ext = (blob.type || '').indexOf('png') >= 0 ? 'png' : 'jpg';
    fd.append('files', blob, 'question.' + ext);
    let up;
    try{
      up = await fetch(base + '/upload', {method:'POST', body:fd, signal: ctrl ? ctrl.signal : undefined});
    }catch(e){
      if(e && e.name === 'AbortError'){ const er = new Error('视觉读图超时'); er.status = 'timeout'; er.isVision = true; throw er; }
      const er = new Error('无法连接视觉读图服务'); er.isVision = true; throw er;
    }
    if(!up.ok){
      const er = new Error('视觉读图上传失败 HTTP ' + up.status); er.status = up.status; er.isVision = true; throw er;
    }
    let upJson = null; try{ upJson = await up.json(); }catch(e){}
    const path = Array.isArray(upJson) ? upJson[0] : '';
    if(!path) throw new Error('视觉读图上传未返回文件路径');
    let call;
    try{
      call = await fetch(base + '/call/' + AI_VISION.apiName, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({data:[{path:path, meta:{_type:'gradio.FileData'}}, null, false, false, false]}),
        signal: ctrl ? ctrl.signal : undefined
      });
    }catch(e){
      if(e && e.name === 'AbortError'){ const er = new Error('视觉读图超时'); er.status = 'timeout'; er.isVision = true; throw er; }
      const er = new Error('无法提交视觉读图请求'); er.isVision = true; throw er;
    }
    if(!call.ok){
      const er = new Error('视觉读图排队失败 HTTP ' + call.status); er.status = call.status; er.isVision = true; throw er;
    }
    let startJson = null; try{ startJson = await call.json(); }catch(e){}
    const eid = startJson && startJson.event_id;
    if(!eid) throw new Error('视觉读图未返回任务编号');
    let sse;
    try{
      sse = await fetch(base + '/call/' + AI_VISION.apiName + '/' + eid, {
        headers:{'Accept':'text/event-stream'},
        cache:'no-store',
        signal: ctrl ? ctrl.signal : undefined
      });
    }catch(e){
      if(e && e.name === 'AbortError'){ const er = new Error('视觉读图超时'); er.status = 'timeout'; er.isVision = true; throw er; }
      const er = new Error('无法接收视觉读图结果'); er.isVision = true; throw er;
    }
    if(!sse.ok){
      const er = new Error('视觉读图服务返回 HTTP ' + sse.status); er.status = sse.status; er.isVision = true; throw er;
    }
    let resultArr = null;
    const consumeBlock = (block) => {
      let ev = '', dataLines = [];
      block.split(/\r?\n/).forEach(line => {
        if(line.indexOf('event:') === 0) ev = line.slice(6).trim();
        else if(line.indexOf('data:') === 0) dataLines.push(line.slice(5).trim());
      });
      if(!dataLines.length) return;
      const raw = dataLines.join('\n');
      if(ev === 'error' || ev === 'process_completed' && raw.indexOf('"error"') >= 0 && raw.indexOf('"success":true') < 0){
        let msg = raw;
        try{ const j = JSON.parse(raw); if(j && j.error) msg = j.error; }catch(e){}
        const er = new Error('视觉读图服务错误：' + String(msg).slice(0, 160)); er.isVision = true; throw er;
      }
      if(ev === 'complete'){
        try{ return JSON.parse(raw); }catch(e){ return null; }
      }
      return null;
    };
    if(sse.body && sse.body.getReader){
      const reader = sse.body.getReader();
      const dec = new TextDecoder('utf-8');
      let buf = '', finished = false;
      while(!finished){
        const step = await reader.read();
        if(step.done) break;
        buf += dec.decode(step.value, {stream:true});
        let idx;
        while((idx = buf.indexOf('\n\n')) >= 0){
          const block = buf.slice(0, idx); buf = buf.slice(idx + 2);
          if(block.indexOf('event:') >= 0 || block.indexOf('data:') >= 0){
            const parsed = consumeBlock(block);
            if(parsed !== null && parsed !== undefined){ resultArr = parsed; finished = true; break; }
          }
        }
      }
      if(!finished){
        buf += dec.decode();
        if(buf.trim()){
          const parsed = consumeBlock(buf);
          if(parsed !== null && parsed !== undefined) resultArr = parsed;
        }
      }
      try{ reader.cancel(); }catch(e){}
    }else{
      const raw = await sse.text();
      raw.split(/\n\n/).forEach(block => {
        try{ const parsed = consumeBlock(block); if(parsed !== null && parsed !== undefined) resultArr = parsed; }catch(e){ throw e; }
      });
    }
    const md = aiPaddlePickMarkdown(resultArr);
    if(!md) throw new Error('视觉模型没有返回题干文字');
    return md;
  }catch(e){
    const er = e || new Error('视觉模型读题失败');
    if(timedOut || er.name === 'AbortError'){ er.message = '视觉模型读图超时'; er.status = 'timeout'; }
    er.isVision = true;
    throw er;
  }finally{
    if(timer) clearTimeout(timer);
  }
}
/* 视觉模型直读题目图片：返回 {text, model}；失败自动重试一次 */
async function aiVisionRead(dataUrl){
  let lastErr = null;
  for(let attempt = 0; attempt < 2; attempt++){
    try{
      const raw = await aiPaddleRead(dataUrl);
      let out = aiCleanLatex(aiStripThinking(aiStripFence(String(raw || '').trim()), {vision:true}));
      out = out.replace(/^```[a-zA-Z0-9_-]*\s*/,'').replace(/```$/,'').trim();
      out = aiNormalizeVisionText(out);
      if(!out || out.replace(/\s/g,'').length < 4) throw new Error('视觉模型没有返回题干文字');
      return {text: out, model: AI_VISION.model};
    }catch(e){
      const er = e || new Error('视觉模型读题失败'); er.isVision = true;
      lastErr = er;
      if(er.status === 'timeout' || attempt === 1) break;
      await new Promise(r => setTimeout(r, 1600));
    }
  }
  throw lastErr || new Error('视觉模型读题失败');
}
/* 备用 OCR 的语境修复：只对识别文本做保守符号纠正，不补充条件、不解答 */
async function aiRepairMathTranscript(raw){
  const s = String(raw || '').trim();
  if(!s || s.replace(/\s/g,'').length < 6) return '';
  if(!/[0-9A-Za-z√∑∏∫²³^_<>≤≥=+\-]/.test(s)) return '';
  try{
    const out = await aiChat([
      {role:'system', content:'你是严谨的高中试卷题干录入校对员，只做数学符号规范化，不解题。'},
      {role:'user', content: AI_REPAIR_PROMPT.replace('{{TEXT}}', s)}
    ], {maxTokens: 1600, timeout: 50000, temperature: 0});
    let t = aiNormalizeVisionText(aiCleanLatex(aiStripFence(String(out || ''))));
    t = t.replace(/^(?:校对后(?:的)?(?:完整)?题干|修正后(?:的)?(?:完整)?题干|完整题干|规范化题干)\s*[:：]\s*/,'').trim();
    if(t && t.replace(/\s/g,'').length >= Math.max(6, s.replace(/\s/g,'').length * 0.55) && !/^(?:抱歉|无法|对不起)/.test(t)) return t;
  }catch(e){}
  return '';
}
/* 统一读题入口：先视觉大模型直读；视觉通道故障时才切 OCR + AI 语境校正 */
async function aiReadQuestionImage(dataUrl){
  let visionErr = null;
  try{
    const v = await aiVisionRead(dataUrl);
    return {text: v.text, model: v.model, engine: 'vision'};
  }catch(e){ visionErr = e; }
  try{
    const or = await aiOcrBackup(dataUrl);
    if(or && or.text && or.text.replace(/\s/g,'').length >= 4){
      let text = aiNormalizeVisionText(or.text);
      const repaired = await aiRepairMathTranscript(text);
      if(repaired) text = repaired;
      text = aiNormalizeVisionText(text);
      return {text: text, model: (or.pass || 'OCR 兜底') + ' + AI 语境校正', engine: 'ocr'};
    }
  }catch(oe){}
  throw visionErr || new Error('视觉模型读题失败');
}
/* ---------- 把免费模型偶发的 LaTeX 源码转成学生可读的纯文本/Unicode 公式 ---------- */
function aiCleanLatex(src){
  let t = String(src || '');
  if(!t) return '';
  /* 数学定界符与 LaTeX 行内/行间公式 */
  t = t.replace(/\$\$([\s\S]*?)\$\$/g, '$1').replace(/\\\[([\s\S]*?)\\\]/g, '$1').replace(/\\\(([\s\S]*?)\\\)/g, '$1').replace(/\$([^$\n]+?)\$/g, '$1');
  /* 环境 */
  t = t.replace(/\\begin\{(?:aligned|align|align\*|array|cases|matrix|pmatrix|bmatrix|gathered|split)\}(?:\{[^}]*\})?/g, '').replace(/\\end\{[a-zA-Z*]+\}/g, '');
  t = t.replace(/\\\\/g, '\n').replace(/&/g, ' ');
  /* 根式与分式交替处理：先拆开内层，兼容 \\frac{3 ± \\sqrt{5}}{2} 这类嵌套 */
  for(let i=0;i<6;i++){
    t = t.replace(/\\sqrt\s*\[3\]\s*\{([^{}]*)\}/g, '∛($1)').replace(/\\sqrt\s*\[([^\]]+)\]\s*\{([^{}]*)\}/g, '($1)√($2)').replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)').replace(/\\sqrt\s+([A-Za-z0-9])/g, '√$1');
    t = t.replace(/\\(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
  }
  /* 模型偶尔漏写反斜杠的 sqrt{...}/frac{...}{...} 也一并转成 Unicode */
  for(let i=0;i<3;i++){
    t = t.replace(/\bsqrt\s*\{([^{}]*)\}/g, '√($1)').replace(/\b(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
  }
  /* 数集黑板粗体 */
  t = t.replace(/\\mathbb\s*\{([^{}]*)\}/g, (m, c) => ({N:'ℕ',Z:'ℤ',Q:'ℚ',R:'ℝ',C:'ℂ'}[c.trim()] || c));
  t = t.replace(/\\mathcal\s*\{([^{}]*)\}/g, '$1').replace(/\\mathfrak\s*\{([^{}]*)\}/g, '$1');
  /* 文本包装命令 */
  for(let i=0;i<4;i++){
    t = t.replace(/\\(?:text|textrm|mathrm|mathbf|mathit|mathsf|mathtt|operatorname|boldsymbol|bm|textbf|textit|boxed|mbox|hbox)\s*\{([^{}]*)\}/g, '$1');
  }
  /* 字体修饰 */
  t = t.replace(/\\(?:overline|overrightarrow|overleftarrow|widehat|widetilde|hat|bar|tilde|vec|dot|ddot|underline)\s*\{([^{}]*)\}/g, '$1').replace(/\\(?:overrightarrow|overleftarrow|hat|bar|tilde|vec|dot)\s+([A-Za-z])/g, '$1');
  /* 常用符号 */
  const syms = [
    ['times','×'],['div','÷'],['pm','±'],['mp','∓'],['cdots','…'],['cdot','·'],['ldots','…'],['dots','…'],['therefore','∴'],['because','∵'],
    ['leqslant','≤'],['leq','≤'],['le','≤'],['geqslant','≥'],['geq','≥'],['ge','≥'],['neq','≠'],['ne','≠'],['approx','≈'],['equiv','≡'],['sim','∼'],['propto','∝'],
    ['infty','∞'],['int','∫'],['iint','∬'],['oint','∮'],['in','∈'],['notin','∉'],['subsetneq','⊊'],['subseteq','⊆'],['subset','⊂'],['supseteq','⊇'],['supset','⊃'],['cup','∪'],['cap','∩'],['emptyset','∅'],['varnothing','∅'],
    ['cong','≌'],['simeq','≃'],['rightarrow','→'],['to','→'],['longrightarrow','→'],['leftarrow','←'],['leftrightarrow','↔'],['Rightarrow','⇒'],['Leftarrow','⇐'],['Leftrightarrow','⇔'],['iff','⇔'],['implies','⇒'],['mapsto','↦'],
    ['angle','∠'],['triangle','△'],['perp','⊥'],['parallel','∥'],['odot','⊙'],['circ','∘'],['degree','°'],['square','□'],['Box','□'],
    ['wedge','∧'],['vee','∨'],['neg','¬'],['land','∧'],['lor','∨'],['ast','*'],['star','⋆'],['bullet','•'],
    ['sum','∑'],['prod','∏'],['partial','∂'],['nabla','∇'],['forall','∀'],['exists','∃'],['nexists','∄'],
    ['alpha','α'],['beta','β'],['gamma','γ'],['delta','δ'],['Delta','Δ'],['epsilon','ε'],['varepsilon','ε'],['zeta','ζ'],['eta','η'],['theta','θ'],['vartheta','ϑ'],['iota','ι'],['kappa','κ'],['lambda','λ'],['Lambda','Λ'],['mu','μ'],['nu','ν'],['xi','ξ'],['pi','π'],['Pi','Π'],['rho','ρ'],['sigma','σ'],['Sigma','Σ'],['tau','τ'],['upsilon','υ'],['phi','φ'],['varphi','φ'],['Phi','Φ'],['chi','χ'],['psi','ψ'],['Psi','Ψ'],['omega','ω'],['Omega','Ω'],
    ['quad',' '],['qquad','  '],[';',' '],[':',' '],['!',''],['>',' '],[' ',' ']
  ];
  syms.forEach(([a,b])=>{ t = t.split('\\'+a).join(b); });
  /* 极限与上下标常用写法 */
  t = t.replace(/\\lim\s*_\s*\{([^{}]*)\}\s*/g, 'lim($1) ');
  t = t.replace(/\^\s*\{\s*\\circ\s*\}/g, '°').replace(/\^\s*\\circ/g, '°').replace(/\^\s*\{\s*2\s*\}/g, '²').replace(/\^\s*\{\s*3\s*\}/g, '³').replace(/\^\s*2(?![0-9.])/g, '²').replace(/\^\s*3(?![0-9.])/g, '³');
  t = t.replace(/\^\s*\{\s*([+-]?1)\s*\}/g, (m,a)=> a==='1'?'¹':(a==='-1'?'⁻¹':'¹'));
  t = t.replace(/\^\s*\{\s*([^{}]+)\s*\}/g, (m,a)=>{ const sp=String(a).replace(/\s+/g,''); return /^[A-Za-z0-9]$/.test(sp) ? ('^' + sp) : ('^(' + sp + ')'); }).replace(/\^\s*([A-Za-z+\-])(?![A-Za-z0-9])/g, '^$1');
  t = t.replace(/_\s*\{\s*([A-Za-zα-ωΑ-Ω])\s*\}/g, '_$1');
  t = t.replace(/_\s*\{\s*([^{}]+)\s*\}/g, (m,a)=>{
    const s=String(a).replace(/\s+/g,'');
    if(/^[0-9]+$/.test(s)) return s.replace(/[0-9]/g, d => '₀₁₂₃₄₅₆₇₈₉'[Number(d)]);
    if(s === 'n') return 'ₙ';
    if(/^[A-Za-zα-ωΑ-Ω]$/.test(s)) return '_' + s;
    /* n+1、n-1 这类数列下标转成 Unicode 组合下标，读起来更接近手写 fₙ₊₁ */
    if(/^[n0-9+\-]+$/.test(s)){
      const sub = {'n':'ₙ','+':'₊','-':'₋','0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
      if(s.split('').every(ch => sub[ch])) return s.split('').map(ch => sub[ch]).join('');
    }
    return '_(' + s + ')';
  });
  t = t.replace(/_\s*([A-Za-z0-9α-ωΑ-Ω])/g, (m,a)=>{
    if(/[0-9]/.test(a)) return '₀₁₂₃₄₅₆₇₈₉'[Number(a)];
    if(a === 'n') return 'ₙ';
    return '_' + a;
  });
  t = t.replace(/\^\s*\{\s*([^{}]*)\s*\}/g, '^$1');
  t = t.replace(/\^∘/g, '°').replace(/\^°/g, '°');
  t = t.replace(/\((\d+)\)\/\((\d+)\)/g, '$1/$2');
  /* 转义字符与剩余命令 */
  t = t.replace(/\\%/g,'%').replace(/\\#/g,'#').replace(/\\&/g,'&').replace(/\\_/g,'_').replace(/\\\{/g,'{').replace(/\\\}/g,'}').replace(/\\ /g,' ').replace(/\\\|/g,'‖');
  t = t.replace(/\\(?:left|right|bigl|bigr|Bigl|Bigr|biggl|biggr|Biggl|Biggr|big|Big|bigg|Bigg)\b/g, '');
  t = t.replace(/\\(?:displaystyle|textstyle|limits|nolimits|left\.|right\.)/g, '');
  t = t.replace(/\\(?:sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|log|ln|lg|exp|max|min|lim|gcd)(?![A-Za-z])/g, (m)=>m.slice(1));
  /* 未识别命令：去掉反斜杠，保留参数内容 */
  t = t.replace(/\\([A-Za-z]+)\b/g, '$1');
  /* 指数化掉内层花括号后再收尾一次：把 sqrt{x²+1} / frac{...}{...} 这类漏网的根式、分式转成纯文本 */
  for(let i=0;i<3;i++){
    t = t.replace(/\bsqrt\s*\{([^{}]*)\}/g, '√($1)').replace(/\b(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
  }
  t = t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]{2,}/g, ' ');
  /* 统一剩余星号变体，避免出现 ℕ^*、N⋆ 之类残留 */
  t = t.replace(/[⋆∗]/g, '*').replace(/\^\s*\(\s*\*\s*\)/g, '*').replace(/\^\s*\*/g, '*');
  return t.trim();
}
function aiFriendlyError(err){
  const status = err && err.status; const raw = String((err && err.message) || err || '未知错误');
  if(err && err.isVision){
    if(status === 429) return '视觉读图服务当前排队较多（429），请等 10–20 秒后再点一次「开始深度解答」；也可以直接把题干文字粘贴到左侧文字框。';
    if(status === 'timeout' || /aborted|timeout/i.test(raw)) return '视觉模型读图超时，请稍后重试；网络较慢时可截取更小的题目区域再上传，或直接把题干文字粘贴到左侧文字框。';
    if(/Failed to fetch|NetworkError|Load failed|fetch/i.test(raw)) return '无法连接视觉读图通道，请检查网络后重试；也可以直接把题干文字粘贴到左侧文字框。';
    return '视觉模型读图失败：' + raw.slice(0, 180) + '。可稍后重试，或直接在左侧文字框输入题干。';
  }
  if(status === 429) return '解答通道当前请求较多（429），已自动切换入口仍繁忙。请等 10–20 秒后点「重试」，或切换到「本地模型与作图」核对步骤与图像。';
  if(status === 401 || status === 403) return '解答通道鉴权失败（401/403），常用入口可能临时不可用。请稍后点「重试」或刷新页面。';
  if(status === 402) return '解答通道额度暂时受限（402）。请等 10–20 秒后点「重试」；也可以先切到「本地模型与作图」查看步骤与图像。';
  if(status === 404) return '解答接口暂时不可用（404），已尝试备用入口仍未成功。请稍后重试；本地学科引擎不受影响。';
  if(status === 400) return '解答返回参数错误（400）。可能是题干过长或内容触发限制，请精简题干后点「重试」，或先切到「本地模型与作图」查看步骤与图像。';
  if(status === 500 || status === 502 || status === 503 || status === 504) return '解答服务暂时繁忙（' + status + '），请稍等片刻后点「重试」；也可以先切到「本地模型与作图」查看步骤与图像。';
  if(status === 'timeout' || /aborted|timeout/i.test(raw)) return '请求超时：复杂压轴题可能需要较长时间，请稍后重试；题干过长时可以先只粘贴当前小问。';
  if(/Failed to fetch|NetworkError|Load failed|fetch/i.test(raw)) return '网络请求失败：当前浏览器或网络未能连接到解答通道。请检查网络后重试；本地学科引擎仍可离线使用。';
  if(/OCR|识别服务|识别失败/i.test(raw)) return '文字识别暂时不可用。可直接重新上传图片走「直接读图」，或在左侧手动输入题干。';
  return raw.slice(0, 240);
}
function aiStripFence(s){
  let t = String(s || '').trim();
  t = t.replace(/^```[a-zA-Z0-9_-]*\s*\n?/, '').replace(/\n?```\s*$/, '');
  return t.trim();
}
/* 判断一段是否属于“思考过程/推理独白”开头（只匹配明显的元叙述，避免误删正式解答里的“已知/首先”） */
function aiIsReasoningStart(p){
  const s=String(p||'').trim();
  if(!s) return false;
  if(/^(?:嗯+|呃+|Hmm+|Okay|OK|Alright|好的|好[，,。.])[\s，,。.：:!！~]*(?:用户|同学|你|这道题|题目|这个题|让我|我来|我们|我(?:需要|要|先|来)|下面|先)/i.test(s)) return true;
  if(/^(?:用户|同学|你)(?:问|想|要|需要|发来|提供|给|的(?:问题|题目|疑问))/.test(s)) return true;
  if(/^(?:让我|我来|我要|我需要|我们(?:先|来|需要|要)|下面我|接下来我)(?:先|来|仔细)?(?:想|分析|看|算|计算|处理|理解|审题|梳理|判断|确认|给出|回答)/.test(s)) return true;
  if(/^(?:The user|User (?:asks|wants|is asking)|We need|Let me|I need|I'll|I will|Okay|Alright)\b/i.test(s) && /(?:analy[sz]e|solve|find|answer|look at|think|write|need to|should|we)/i.test(s)) return true;
  if(/^(?:首先|先)[，,]?\s*(?:我|我们)(?:需要|要|来|先)?(?:分析|看|理解|审题|计算|判断|确认|梳理)(?:一下)?(?:题目|题意|用户|问题|这道题|这个题)/.test(s)) return true;
  if(/^(?:思考过程|推理过程|思维过程|内部思考|Thinking\s+Process|Reasoning|Thought\s+Process)/i.test(s)) return true;
  return false;
}
function aiIsFormalStart(p){
  const s=String(p||'').trim();
  return /^(?:#{1,4}\s*)?(?:\*\*)?(?:一、|二、|三、|1[.、]|2[.、]|【(?:答案|解答|解析|最终答案|题目)】|(?:最终)?答案(?:是|为|[:：])|结论(?:先行)?[:：，,]|一句话结论|解[:：]|解答[:：]|解析[:：]|答[:：]|本题(?:考查|要求|答案|解答)|参考解析|结论是|可以直接说|直接给结论|简而言之)/.test(s);
}
function aiIsReasoningContinuation(p){
  const s=String(p||'').trim();
  if(aiIsFormalStart(s)) return false;
  return /^(?:嗯|呃|好[，,]|OK|Okay|首先|然后|接着|接下来|再看|再算|另外|此外|不过|但是|看起来|这里|现在|最后|综上|所以|因此|由此|根据以上|让我|我们需要|This (?:means|gives|suggests)|So |Then |Now )/.test(s);
}
/* 去掉开头的思考/推理段落；若正文从“一、解答过程”“结论：”等正式结构开始，则只保留正式部分 */
function aiFindFormalTail(p){
  /* 单段里“推理独白。因为/所以/设/配方……”：从第一个像正式推导的句子开始截取 */
  const s=String(p||'');
  const re=/[。！？!?；;]\s*(?=(?:因为|所以|因此|故|则|可得|由题意|依题意|根据题意|根据|设|令|当|若|配方|解[:：]|答[:：]|【|一、))/g;
  let m;
  while((m=re.exec(s))){
    const cand=s.slice(m.index+m[0].length).trim();
    if(cand.length>=6 && !aiIsReasoningStart(cand)) return cand;
  }
  return '';
}
/* 去掉开头的思考/推理段落；若正文从“一、解答过程”“结论：”等正式结构开始，则只保留正式部分 */
function aiStripReasoningLead(src){
  let t=String(src||'').replace(/\r\n/g,'\n').trim();
  if(!t) return t;
  if(aiIsReasoningStart(t.slice(0,2600))){
    let jumped=false;
    /* 0) 推理独白与正式标题写在同一段（如“嗯，用户问……。一、解答过程”）：直接切到正式标题 */
    const inlineHead=/(?:^|[。；;！!？?\n])\s*(?:#{1,4}\s*)?(?:\*\*)?(?:一、\s*(?:解答过程|解题过程|解析过程)|【(?:解答过程|解答|答案)】)/.exec(t.slice(0,2600));
    if(inlineHead && inlineHead.index>0){
      const sepLen=(inlineHead[0].match(/^[。；;！!？?\n]\s*/)||[''])[0].length;
      const cand0=t.slice(inlineHead.index+sepLen).trim();
      if(cand0.length>=12){ t=cand0; jumped=true; }
    }
    /* 1) 显式“现在给出正式回答如下：/回答如下：”分界（不匹配正文里普通的“答案：”，避免误删解答过程） */
    if(!jumped){
      const head=t.slice(0,2600);
      const markerRe=/(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?(?:(?:现在|下面|接下来|好[，,][ \t]*)(?:我)?(?:来|开始|给出|整理|输出)?(?:正式)?(?:回答|答案|解答|结论|解析)(?:如下)?|(?:我)?(?:来|开始|给出|整理|输出)?(?:正式)?(?:回答|答案|解答|结论|解析)如下)[ \t]*[:：]?[ \t]*/g;
      let lastM=null, mm;
      while((mm=markerRe.exec(head))) lastM=mm;
      if(lastM){
        const cand=t.slice(lastM.index+lastM[0].length).trim();
        if(cand.length>=4){ t=cand; jumped=true; }
      }
    }
    /* 2) 单段内出现“结论是/答案是/直接说”等分界（仅在仍以推理开头时执行，索引基于当前 t） */
    if(!jumped && aiIsReasoningStart(t.slice(0,220))){
      const head=t.slice(0,2600);
      const inline=/(?:最终)?(?:结论(?:是|为|[:：])|答案(?:是|为|[:：])|一句话(?:总结|结论)|直接(?:回答|说)|简而言之)/;
      const im=inline.exec(head);
      if(im && im.index>6){
        const cand=t.slice(im.index).trim();
        if(cand.length>=4){ t=cand; jumped=true; }
      }
    }
    /* 3) 按段落丢弃推理段，遇到正式结构或普通正文即停 */
    if(!jumped && aiIsReasoningStart(t.slice(0,260))){
      const fm=t.match(/(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?(?:一、[ \t]*(?:解答过程|解题过程|解析过程|正式解答)|【(?:解答过程|解答|答案)】)[^\n]*/);
      if(fm && fm.index>0){
        const cand=t.slice(fm.index).replace(/^\n+/,'').trim();
        if(cand.length>=20) t=cand;
      } else {
        const paras=t.split(/\n{2,}/);
        let i=0, seen=false, tail='';
        while(i<paras.length){
          const p=paras[i].trim();
          if(!p){ i++; continue; }
          if(aiIsFormalStart(p)) break;
          if(aiIsReasoningStart(p) || (seen && aiIsReasoningContinuation(p))){
            seen=true;
            const cand=aiFindFormalTail(p);
            if(cand){ tail=cand + (i+1<paras.length ? '\n\n' + paras.slice(i+1).join('\n\n').trim() : ''); break; }
            i++; continue;
          }
          break;
        }
        if(tail) t=tail;
        else if(i>0 && i<paras.length) t=paras.slice(i).join('\n\n').trim();
        else if(i>0 && i===paras.length){
          const cand=aiFindFormalTail(t);
          t=cand || '';
        }
      }
    }
  }
  /* 去掉“好的，以下是回答：/现在开始回答：”等元话语开头 */
  t=t.replace(/^(?:好的|好[，,]|当然|没问题|OK|Okay|Alright|Sure)[^\n]{0,45}(?:回答|解答|解析|如下|答案)[:：]\s*/i,'');
  return t.trim();
}
/* 只保留正式解答：剔除 <think> 等思考标签、推理段落与开头铺垫 */
function aiStripThinking(src, opts){
  opts=opts||{};
  let t=String(src || '').replace(/\r\n/g,'\n');
  t = t.replace(/<think(?:ing)?[^>]*>[\s\S]*?<\/think(?:ing)?>/gi, '');
  t = t.replace(/<reason(?:ing)?[^>]*>[\s\S]*?<\/reason(?:ing)?>/gi, '');
  t = t.replace(/<thought[^>]*>[\s\S]*?<\/thought>/gi, '');
  /* 未闭合的思考标签：从标签开始全部丢弃（流式阶段避免闪现思考文字） */
  t = t.replace(/<(?:think|thinking|reason|reasoning|thought)[^>]*>[\s\S]*$/i, '');
  /* 显式“思考过程：……”段落：从标签起丢到正式结构开始 */
  t = t.replace(/(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:思考过程|推理过程|思维过程|内部思考|Thinking\s+Process|Reasoning|Thought\s+Process)[ \t]*[:：][\s\S]*?(?=\n[ \t]*(?:#{1,4}[ \t]*)?(?:一、|二、|三、|题目识别|【题目|解答|最终答案|答案[:：])|$)/i, '\n');
  /* 如果正文里出现“一、题目识别”旧结构标题，则其前面的任何草稿/铺垫一律不展示 */
  const idx = t.search(/(?:^|\n)[ \t]*#{0,4}[ \t]*(?:一、|1[.、][ \t]*)题目识别/);
  if(idx > 0 && idx < 5000) t = t.slice(idx);
  /* 开头的客套/铺垫句 */
  t = t.replace(/^(?:好的|好，|当然|没问题|下面|Sure|Okay|Alright)[，,。!！\s]*(?:让我|我来|我们|我|下面|以下是)?[^\n]{0,70}[\n：:]+/i, '');
  t = t.replace(/^(?:Let me|I(?:'ll| will)|Here(?:'s| is))[^\n]{0,90}[\n：:]+/i, '');
  /* 若模型仍输出“题目识别 / 思路分析 / 详细解答”旧结构，截掉前面的元话语，只保留详细解答并统一标题 */
  const metaRe = /(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:[一二三1-3][、.．])[ \t]*\*{0,2}(?:题目识别(?:与校对)?|审题|思路分析|思路点拨|分析|思考)[^\n]*\n/g;
  let lastMeta = null, mm;
  while((mm = metaRe.exec(t))) lastMeta = mm;
  if(lastMeta){
    const tail = t.slice(lastMeta.index + lastMeta[0].length);
    const detail = tail.match(/(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:[一二三四1-4][、.．])[ \t]*\*{0,2}(?:详细解答|解答过程)[^\n]*\n/);
    if(detail && detail.index !== undefined && detail.index < 6000){
      t = tail.slice(detail.index).replace(/^\n+/, '');
    }
  }
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:[一二三四1-4][、.．])[ \t]*\*{0,2}(?:详细解答|解答过程)[^\n]*/m, '一、解答过程');
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:[二三四五2-5][、.．])[ \t]*\*{0,2}(?:最终答案|答案汇总)[^\n]*/m, '二、最终答案');
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:[三四五六3-6][、.．])[ \t]*\*{0,2}(?:易错提醒|易错点)[^\n]*/m, '三、易错提醒');
  t = t.replace(/\n[ \t]*(?:#{1,4}[ \t]*)?(?:[四五六4-6][、.．])[ \t]*\*{0,2}方法总结[\s\S]*$/m, '');
  /* 关键：清除没有标签、直接混在正文开头的“嗯，用户问的是……我们需要……”式推理独白 */
  if(!opts.vision) t = aiStripReasoningLead(t);
  if(!opts.vision){
    /* 清除正文中夹带的思考式插话/自问自答/猜测选项（保留正常推导） */
    t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?\*{0,2}(?:注意|注)[:：][^\n]*(?:仔细检查题目|出题套路|重新审视|让我们|思路|草稿|选项会是|通常这类|猜测|推测|选项会包含)[^\n]*\*{0,2}[ \t]*(?=\n|$)/g, '\n');
    t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?\*{0,2}(?:让我们|让我想想|让我重新|等等|等一下)[^\n]*\*{0,2}[ \t]*(?=\n|$)/g, '\n');
    t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?\*{0,2}(?:通常这类选择题|这类选择题的选项|选项(?:中)?通常|选项会包含|选项可能|若选项)[^\n]*\*{0,2}[ \t]*(?=\n|$)/g, '\n');
    t = t.replace(/[。；;]\s*(?:等等|等一下|让我想想|让我重新|让我们)[^。\n]*[。]?/g, '。');
    /* 清掉试探性旁支讨论、改口和自问自答（不删除正常推导） */
    t = t.replace(/[。；;]?\s*(?:或者[，,]?\s*更严谨地?|更严谨地)[^。\n]*[。]?/g, '。');
    t = t.replace(/[。；;]?\s*(?:若[^。\n]*取决于[^。\n]*(?:增长速度|单调性)[^。\n]*)[。]?/g, '。');
    t = t.replace(/[。；;]?\s*关键在于方程[^。\n]*[。]?/g, '。');
    t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?\*{0,2}[^\n]{0,40}(?:还是|是否可能|题目原文|通常这类题目|这里\s*e²\s*是常数)[^\n]*[？?][^\n]*\*{0,2}[ \t]*(?=\n|$)/g, '\n');
    t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?\*{0,2}(?:再检查|检查是否|题目原文是|这里\s*e²\s*是常数)[^\n]*\*{0,2}[ \t]*(?=\n|$)/g, '\n');
    t = t.replace(/\n{3,}/g, '\n\n');
  }
  return t.replace(/^\s+|\s+$/g, '');
}
/* 解题输出专项清理：去掉试论式问句、括号里的反证独白与偶发的多余花括号 */
function aiStripSolveExtras(src){
  let t = String(src || '').replace(/\r\n/g, '\n');
  t = t.replace(/（\s*若[^（）]{0,220}?除非[^（）]{0,180}?）\s*/g, '');
  t = t.replace(/\(\s*若[^()]{0,220}?除非[^()]{0,180}?\)\s*/g, '');
  /* 若已得出最紧区间，后面接着“如果选项是…”等猜测讨论则整段剪掉（保留后续二、三部分） */
  t = t.replace(/((?:位于|落在|存在)区间[ \t]*[（(]?[ \t]*e[ \t]*[,，][ \t]*3[ \t]*[)）]?[ \t]*(?:内|中)?[。.]?)([\s\S]*?)(?=\n[ \t]*(?:二、|三、)|$)/g, (m, keep, mid) => {
    return /选项|整数区间|如果题目|若题目|通常这类|这类题目|常规高考|高考题|超越数|子集|更紧|更精确/.test(mid) ? keep + '\n\n' : m;
  });
  t = t.replace(/(?:^|\n)[ \t]*(?:[-*•]\s*)?[^\n]*(?:通常这类|这类题目|如果题目|若题目|高考题中)[^\n]*(?=\n|$)/g, '\n');
  t = t.replace(/（\s*或[^（）]*(?:区间|选项)[^（）]*）[ \t]*/g, '');
  t = t.replace(/\(\s*或[^()]*(?:区间|选项)[^()]*\)[ \t]*/g, '');
  t = t.replace(/[^。\n；;]*[？?]\s*/g, '');
  t = t.replace(/为了更严谨[，,]\s*/g, '');
  t = t.replace(/\+\s*e\}\s*\+/g, '+ ');
  t = t.replace(/[ \t]{2,}/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  return t.replace(/^\s+|\s+$/g, '');
}
function aiVisibleStream(src, kind){
  let t = aiCleanLatex(aiStripThinking(src));
  if(kind === 'solve'){
    t = aiStripSolveExtras(t);
    /* 只从正式结构“一、解答过程/解题过程”开始显示；思考阶段保持加载动画，避免闪现思考文字 */
    const m = t.match(/(?:^|\n)[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?(?:一、[ \t]*(?:解答过程|解题过程|解析过程)|【(?:解答过程|解答)】)/);
    if(!m) return '';
    if(m.index > 0) t = t.slice(m.index).replace(/^\n+/,'');
  }
  return t;
}
/* ---------- 规范解答二次整理：只保留最终定稿，彻底清除思考旁白、试错与重复题干 ---------- */
const AI_POLISH_SYSTEM = '你是高考阅卷组的规范解答撰写老师。你只输出可以直接印在学生面前的定稿，绝不输出任何思考、尝试、草稿、自我纠正、复述题干或口语化旁白。';
function aiPolishPrompt(question, draft){
  return `下面是一道高考题的题干和一份解答草稿。草稿中夹杂了试错、重复题干、自我纠正、推测和旁白，不能直接展示给学生。请改写成一份干净、规范、可直接展示的标准解答。

【硬性要求】
1. 只输出三部分，且标题严格为三行：“一、解答过程”“二、最终答案”“三、易错提醒”。
2. 解答过程分步骤、逻辑连贯，只保留正确且必要的推导。删除一切试探、犹豫、猜测、自我纠正、复述题干、评价题目、口语化旁白。
3. 严禁出现这些词或同义旁白：“观察”“易知”“显然”“我们”“我们需要”“另一方面”“题目给出”“这似乎”“如果取”“试值”“试试”“猜测”“草稿”“思考”“核对过程”。用“令、由、得、故、所以”直接连接推导。
4. 不改变正确答案和关键步骤，逐字保留草稿中正确的公式、指数、下标与不等号（如 x^(n-1)、xₙ₊₁、fₙ(x)=x^n+x-1），不能把指数或下标省略、合并或改写；草稿里若漏写指数应补回，而不是删掉。每个“即/亦即/等价于”后的式子必须真正成立，不确定就不要新增这类等价句；不要写出你的任何核对过程。
5. 公式用纯文本与 Unicode：e^x、ln(x)、√(2)、x₀、f′(x)、≤、≥、±、π；不要使用 LaTeX（禁止出现 $、\\frac、\\sqrt、\\ln）。
6. 易错提醒写 2—3 条，简洁具体。

【题干】
${String(question || '').slice(0, 1800)}

【草稿】
${String(draft || '').slice(0, 6500)}`;
}
function aiHasDraftTraces(s){
  return /这似乎|不直接匹配|题目给出|试值|我们需要|让我想想|重新审视|猜测|草稿|思维过程|思考过程|观察(?:方程|函数|式子|表达式|图像)?[^。\n]{0,30}[，,]?\s*易知|另一方面[，,]/.test(String(s || ''));
}
function aiFinalCleanSolve(src){
  let t = aiCleanLatex(aiStripSolveExtras(aiStripThinking(aiStripFence(String(src || '')))));
  /* 删除整行草稿/试错/自我纠正旁白 */
  t = t.replace(/(^|\n)[^\n]{0,140}(?:这似乎|不直接匹配|题目给出|试值|让我们|让我想想|重新审视|草稿|思考过程|推理过程|我们需要)[^\n]*(?=\n|$)/g, '$1');
  /* 清理“观察……，易知/显然”等课堂口吻，只保留结论 */
  t = t.replace(/观察(?:方程|函数|式子|表达式|图像)?[^。\n]{0,45}?[，,]?\s*(?:易知|显然)[，,]?\s*/g, '');
  t = t.replace(/[，,]?\s*(?:易知|显而易见|显然)[，,]?\s*/g, '');
  t = t.replace(/(?:^|\n)\s*另一方面[，,]\s*/g, '\n');
  t = t.replace(/我们需要/g, '需').replace(/我们/g, '');
  /* 去掉括号中的自言自语 */
  t = t.replace(/（\s*[^（）]{0,40}?(?:似乎|好像|可能不对|待核|核对)[^（）]{0,40}\s*）/g, '');
  t = t.replace(/\(\s*[^()]{0,40}?(?:似乎|好像|可能不对|待核|核对)[^()]{0,40}\s*\)/g, '');
  /* 合并连续重复行 */
  const lines = t.split(/\n/), kept = []; let prevLine = '';
  for(const ln of lines){
    const cur = ln.trim();
    if(cur && cur === prevLine) continue;
    kept.push(ln); prevLine = cur;
  }
  t = kept.join('\n');
  /* 统一三部分标题 */
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?一、[ \t]*(?:解答过程|解题过程|解析过程|详细解答)[^\n]*(?:\*\*)?/m, '一、解答过程');
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?二、[ \t]*(?:最终答案|答案汇总|答案)[^\n]*(?:\*\*)?/m, '二、最终答案');
  t = t.replace(/^[ \t]*(?:#{1,4}[ \t]*)?(?:\*\*)?三、[ \t]*(?:易错提醒|易错点)[^\n]*(?:\*\*)?/m, '三、易错提醒');
  t = t.replace(/\n{3,}/g, '\n\n').trim();
  return t;
}
async function aiPolishAnswer(question, draft){
  let last = null;
  for(let attempt = 0; attempt < 2; attempt++){
    try{
      const raw = await aiChat([
        {role:'system', content:AI_POLISH_SYSTEM},
        {role:'user', content:aiPolishPrompt(question, draft)}
      ], {maxTokens:3200, timeout:135000, temperature:0.05});
      const out = aiFinalCleanSolve(raw);
      if(out && out.length >= 80 && /最终答案/.test(out) && /解答过程/.test(out) && !aiHasDraftTraces(out)) return out;
      last = out || raw;
    }catch(e){ last = e; }
  }
  if(last && typeof last === 'string' && last.length >= 80) return aiFinalCleanSolve(last);
  if(last instanceof Error) throw last;
  throw new Error('规范解答整理没有返回有效内容');
}
function aiContentFromMessage(msg){
  if(!msg) return '';
  let content = msg.content != null ? msg.content : msg.text;
  if(Array.isArray(content)) content = content.map(x => (typeof x === 'string' ? x : (x && (x.text || x.content)) || '')).join('');
  if(content && typeof content === 'object' && content.text) content = content.text;
  return typeof content === 'string' ? content : '';
}
function aiContentFromPayload(data){
  if(!data) return '';
  const ch = data.choices && data.choices[0];
  let txt = aiContentFromMessage(ch && (ch.delta || ch.message));
  if(!txt) txt = data.output_text || data.response || data.answer || '';
  if(txt && typeof txt === 'object') txt = txt.text || '';
  return typeof txt === 'string' ? txt : '';
}
function aiPayloadError(data, fallback){
  const src = data || {};
  const msg = (src.error && (src.error.message || src.error)) || src.message || src.msg || fallback;
  return typeof msg === 'string' ? msg : JSON.stringify(msg);
}
/* 免费通道对长题非流式请求会在约 60 秒被网关断开，这里统一用 SSE 流式读取并实时回调进度 */
async function aiChat(messages, opts){
  opts = opts || {};
  const urls = (AI_FIXED.endpoints && AI_FIXED.endpoints.length) ? AI_FIXED.endpoints.slice(0, 6) : [AI_FIXED.endpoint];
  const headers = {'Content-Type':'application/json'};
  if(AI_FIXED.key) headers['Authorization'] = 'Bearer ' + AI_FIXED.key;
  const callOnce = async (url) => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutMs = opts.timeout || 180000;
    /* 连接超时：只等待响应头，避免某个失效入口把学生卡住几分钟；收到响应头后再按空闲超时读取流 */
    const connectMs = Math.min(12000, Math.max(7000, Math.floor(timeoutMs / 15)));
    let timedOut = false;
    let timer = null, idleTimer = null;
    const armIdle = () => {
      if(!ctrl) return;
      if(idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { timedOut = true; try{ ctrl.abort(); }catch(e){} }, 42000);
    };
    const clearTimers = () => { if(timer) clearTimeout(timer); if(idleTimer) clearTimeout(idleTimer); timer = null; idleTimer = null; };
    if(ctrl) timer = setTimeout(() => { timedOut = true; try{ ctrl.abort(); }catch(e){} }, connectMs);
    let res;
    try{
      res = await fetch(url, {
        method:'POST', headers,
        body: JSON.stringify({model:AI_FIXED.model, messages, temperature: opts.temperature == null ? 0.2 : opts.temperature, max_tokens: opts.maxTokens || 4096, stream:true}),
        signal: ctrl ? ctrl.signal : undefined
      });
    }catch(e){
      clearTimers();
      if(e && e.name === 'AbortError'){ const er = new Error('请求超时'); er.status = 'timeout'; throw er; }
      throw e;
    }
    if(timer){ clearTimeout(timer); timer = null; }
    if(!res.ok){
      let raw = ''; try{ raw = await res.text(); }catch(e){}
      let data = null; try{ data = JSON.parse(raw); }catch(e){}
      clearTimers();
      const er = new Error(aiPayloadError(data, raw || ('HTTP ' + res.status)));
      er.status = res.status;
      throw er;
    }
    const ct = String((res.headers && res.headers.get && res.headers.get('content-type')) || '').toLowerCase();
    /* 个别入口忽略 stream 参数，直接返回整段 JSON */
    if(ct.indexOf('application/json') >= 0 || !res.body || !res.body.getReader){
      let raw = '';
      try{ raw = await res.text(); }catch(e){ clearTimers(); if(e && e.name === 'AbortError'){ const er = new Error('请求超时'); er.status = 'timeout'; throw er; } throw e; }
      clearTimers();
      let data = null; try{ data = JSON.parse(raw); }catch(e){}
      if(data && data.error){ const er = new Error(aiPayloadError(data, '免费模型返回错误')); throw er; }
      let content = aiContentFromPayload(data);
      if(!content && raw && ct.indexOf('event-stream') < 0){
        /* 有些入口返回 text/plain 的 SSE 文本 */
        raw.split(/\r?\n/).forEach(line => { if(line.indexOf('data:') === 0){ const p = line.slice(5).trim(); if(p && p !== '[DONE]'){ try{ content += aiContentFromPayload(JSON.parse(p)); }catch(e){} } } });
      }
      if(!content) throw new Error('解答返回内容为空，请重试。');
      if(opts.onDelta){ try{ opts.onDelta(content, ''); }catch(e){} }
      let only = aiStripThinking(String(content).trim());
      if(!only) throw new Error('模型只返回了思考过程，没有给出正式解答，请重试。');
      return aiCleanLatex(only);
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '', content = '', reasoning = '', finished = false, dataEvents = 0;
    const handleData = (payload) => {
      if(!payload || payload === '[DONE]') return;
      let data = null;
      try{ data = JSON.parse(payload); }catch(e){ return; }
      if(data && data.error){ const er = new Error(aiPayloadError(data, '免费模型流式返回错误')); throw er; }
      const ch = data.choices && data.choices[0];
      const delta = ch && (ch.delta || ch.message);
      let piece = delta ? delta.content : '';
      if(Array.isArray(piece)) piece = piece.map(x => (typeof x === 'string' ? x : (x && x.text) || '')).join('');
      if(piece && typeof piece === 'string'){ content += piece; dataEvents++; }
      else if(delta && typeof delta.reasoning_content === 'string'){ reasoning += delta.reasoning_content; }
      else if(delta && typeof delta.reasoning === 'string'){ reasoning += delta.reasoning; }
      else if(data.output_text && typeof data.output_text === 'string'){ content += data.output_text; dataEvents++; }
      if(ch && ch.finish_reason) finished = true;
      if(opts.onDelta && dataEvents){ try{ opts.onDelta(content, '', finished); }catch(e){} }
    };
    const handleLine = (line) => {
      const ln = line.replace(/\r$/, '');
      if(ln.indexOf('data:') === 0) handleData(ln.slice(5).trim());
    };
    try{
      armIdle();
      while(true){
        const step = await reader.read();
        if(step.done) break;
        armIdle();
        buffer += decoder.decode(step.value, {stream:true});
        let nl;
        while((nl = buffer.indexOf('\n')) >= 0){
          const line = buffer.slice(0, nl); buffer = buffer.slice(nl + 1);
          handleLine(line);
        }
      }
      buffer += decoder.decode();
      if(buffer.trim()){
        if(buffer.indexOf('data:') >= 0){ buffer.split(/\r?\n/).forEach(handleLine); }
        else {
          try{ const data = JSON.parse(buffer); const txt = aiContentFromPayload(data); if(txt){ content += txt; if(opts.onDelta){ try{ opts.onDelta(content, reasoning, true); }catch(e){} } } }catch(e){}
        }
      }
    }catch(e){
      try{ reader.cancel(); }catch(_){}
      clearTimers();
      if(e && e.name === 'AbortError'){ const er = new Error('请求超时'); er.status = 'timeout'; throw er; }
      throw e;
    }
    clearTimers();
    let out = String(content || '').trim();
    if(!out){
      if(String(reasoning || '').trim()) throw new Error('模型只返回了思考过程，没有给出正式解答，请重试。');
      throw new Error('解答返回内容为空，请重试。');
    }
    out = aiStripThinking(out);
    if(!out) throw new Error('模型没有输出正式解答，请重试。');
    return aiCleanLatex(out);
  };
  const callPollinations = async () => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    let timedOut = false;
    const timer = ctrl ? setTimeout(() => { timedOut = true; try{ ctrl.abort(); }catch(e){} }, 110000) : null;
    try{
      let res;
      try{
        const flat = (Array.isArray(messages) ? messages : []).map(m => String((m && m.content) || '')).filter(Boolean).join('\n\n');
        res = await fetch('https://text.pollinations.ai/openai', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({model:'openai-fast', messages:[{role:'user', content:flat}], temperature: opts.temperature == null ? 0.2 : opts.temperature, max_tokens: opts.maxTokens || 2048, stream:false}),
          signal: ctrl ? ctrl.signal : undefined
        });
      }catch(e){
        if(e && e.name === 'AbortError'){ const er = new Error('请求超时'); er.status = 'timeout'; throw er; }
        throw e;
      }
      if(timer) clearTimeout(timer);
      if(!res.ok){
        let raw=''; try{ raw=await res.text(); }catch(e){}
        let data=null; try{ data=JSON.parse(raw); }catch(e){}
        const er = new Error(aiPayloadError(data, raw || ('HTTP ' + res.status)));
        er.status = res.status;
        throw er;
      }
      let data=null; try{ data=await res.json(); }catch(e){}
      let content = aiContentFromPayload(data);
      if(!content) throw new Error('解答返回内容为空，请重试。');
      if(opts.onDelta){ try{ opts.onDelta(content, ''); }catch(e){} }
      let only = aiStripThinking(String(content).trim());
      if(!only) throw new Error('模型只返回了思考过程，没有给出正式解答，请重试。');
      return aiCleanLatex(only);
    }catch(e){
      if(timer) clearTimeout(timer);
      if(e && e.name === 'AbortError' && !timedOut){ const er = new Error('请求超时'); er.status = 'timeout'; throw er; }
      throw e;
    }
  };
  let lastErr = null;
  /* 这些免费入口同源但按节点/时段限流：401/403/429、超时、空响应都应换入口或稍后重试；
     共遍历全部入口两轮，任何一个成功即返回，避免第一个入口鉴权失败就直接放弃整次解答。 */
  const rounds = 2;
  const roundPause = [0, 1200];
  for(let round=0; round<rounds; round++){
    if(round > 0 && roundPause[round]) await new Promise(r => setTimeout(r, roundPause[round]));
    for(let i=0; i<urls.length; i++){
      const url = urls[i];
      try{
        return await callOnce(url);
      }catch(e){
        lastErr = e;
        const st = e && e.status;
        const isLast = (round === rounds - 1 && i === urls.length - 1);
        if(isLast) break;
        const delay = st === 429 ? 900 : ((st === 401 || st === 403) ? (round >= 2 ? 700 : 420) : 350);
        await new Promise(r => setTimeout(r, delay));
      }
    }
  }
  /* 所有 free-ai 入口都被限流时，最后回退到 Pollinations 免费文本模型（非流式，返回后一次清洗并展示） */
  try{
    return await callPollinations();
  }catch(e){
    throw (e || lastErr || new Error('解答请求失败'));
  }
}

/* ---------- 图片读取、增强与旋转 ---------- */
function aiFileToDataURL(file){
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('读取图片失败'));
    fr.onload = () => { const raw = String(fr.result || ''); raw ? resolve(raw) : reject(new Error('图片为空')); };
    fr.readAsDataURL(file);
  });
}
function aiLoadImage(dataUrl){
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('图片格式无法解析，请换成 PNG / JPG 截图后重试'));
    img.src = dataUrl;
  });
}
/* 将截图转成更适合 OCR 的图：旋转纠偏、深色底反相、灰度对比增强、裁掉多余白边、放大到合适尺寸 */
async function aiEnhanceImage(rawDataUrl, rotation){
  try{
    const img = await aiLoadImage(rawDataUrl);
    const rot = ((Number(rotation) || 0) % 360 + 360) % 360;
    let nw = img.naturalWidth || img.width, nh = img.naturalHeight || img.height;
    if(!nw || !nh) return rawDataUrl;
    const preMax = 2800;
    let psc = Math.min(1, preMax / Math.max(nw, nh));
    const sw = Math.max(1, Math.round(nw * psc)), sh = Math.max(1, Math.round(nh * psc));
    const c0 = document.createElement('canvas');
    if(rot === 90 || rot === 270){ c0.width = sh; c0.height = sw; } else { c0.width = sw; c0.height = sh; }
    const x0 = c0.getContext('2d');
    x0.fillStyle = '#fff'; x0.fillRect(0, 0, c0.width, c0.height);
    x0.save();
    if(rot === 90){ x0.translate(c0.width, 0); x0.rotate(Math.PI / 2); }
    else if(rot === 180){ x0.translate(c0.width, c0.height); x0.rotate(Math.PI); }
    else if(rot === 270){ x0.translate(0, c0.height); x0.rotate(-Math.PI / 2); }
    x0.drawImage(img, 0, 0, sw, sh);
    x0.restore();
    const w = c0.width, h = c0.height;
    const ctx = c0.getContext('2d');
    let im;
    try{ im = ctx.getImageData(0, 0, w, h); }catch(e){ return c0.toDataURL('image/jpeg', 0.92); }
    const d = im.data;
    const hist = new Uint32Array(256);
    let sum = 0, cnt = 0;
    for(let i = 0; i < d.length; i += 16){
      const g = Math.round(0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2]);
      hist[g]++; sum += g; cnt++;
    }
    const mean = cnt ? sum / cnt : 255;
    const invert = mean < 105; /* 深色模式截图 → 白底黑字 */
    let total = 0; for(let i = 0; i < 256; i++) total += hist[i];
    let acc = 0, lo = 0, hi = 255;
    for(let i = 0; i < 256; i++){ acc += hist[i]; if(acc >= total * 0.02){ lo = i; break; } }
    acc = 0;
    for(let i = 255; i >= 0; i--){ acc += hist[i]; if(acc >= total * 0.02){ hi = i; break; } }
    const span = Math.max(20, hi - lo);
    const useStretch = hi - lo >= 45;
    /* 写入增强后的灰度图 */
    const gray = new Uint8ClampedArray(w * h);
    for(let p = 0, i = 0; p < w * h; p++, i += 4){
      let g = 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2];
      if(invert) g = 255 - g;
      if(useStretch) g = (g - lo) * 255 / span;
      if(g < 0) g = 0; else if(g > 255) g = 255;
      g = 255 * Math.pow(g / 255, 1.04); /* 轻微加深笔画 */
      gray[p] = g;
      d[i] = d[i+1] = d[i+2] = g; d[i+3] = 255;
    }
    /* 找文字包围盒，裁掉大块空白边距 */
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for(let y = 0; y < h; y += 2){
      const row = y * w;
      for(let x = 0; x < w; x += 2){
        if(gray[row + x] < 228){
          if(x < minX) minX = x; if(x > maxX) maxX = x;
          if(y < minY) minY = y; if(y > maxY) maxY = y;
        }
      }
    }
    let cw = w, ch = h, cropX = 0, cropY = 0, didCrop = false;
    if(maxX > minX && maxY > minY){
      const boxW = maxX - minX + 2, boxH = maxY - minY + 2;
      if(boxW * boxH > w * h * 0.12 && boxW * boxH < w * h * 0.985){
        const pad = Math.max(16, Math.round(Math.min(w, h) * 0.018));
        const x1 = Math.max(0, minX - pad), y1 = Math.max(0, minY - pad);
        const x2 = Math.min(w - 1, maxX + pad), y2 = Math.min(h - 1, maxY + pad);
        cropX = x1; cropY = y1; cw = x2 - x1 + 1; ch = y2 - y1 + 1; didCrop = true;
      }
    }
    /* 输出尺寸：短边过小则放大，长边过大则缩小 */
    let scale = 1;
    const longest = Math.max(cw, ch);
    if(longest > 2300) scale = 2300 / longest;
    else if(cw < 1000 && ch < 1500) scale = Math.min(1.8, 1400 / Math.max(1, cw));
    const ow = Math.max(1, Math.round(cw * scale)), oh = Math.max(1, Math.round(ch * scale));
    const out = document.createElement('canvas');
    out.width = ow; out.height = oh;
    const ox = out.getContext('2d');
    ox.fillStyle = '#fff'; ox.fillRect(0, 0, ow, oh);
    ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high';
    if(didCrop) ox.drawImage(c0, cropX, cropY, cw, ch, 0, 0, ow, oh);
    else ox.drawImage(c0, 0, 0, w, h, 0, 0, ow, oh);
    return out.toDataURL('image/jpeg', 0.92);
  }catch(e){
    return rawDataUrl;
  }
}
/* ---------- OCR.space 双通道识别 ---------- */
async function aiOcrPass(dataUrl, lang, engine, opts){
  const opt = opts || {};
  const blob = await (await fetch(dataUrl)).blob();
  const once = async () => {
    const fd = new FormData();
    fd.append('file', blob, 'question.jpg');
    fd.append('language', lang);
    fd.append('isOverlayRequired', 'false');
    fd.append('detectOrientation', 'true');
    fd.append('scale', 'true');
    fd.append('isTable', 'false');
    fd.append('OCREngine', String(engine));
    fd.append('filetype', 'JPG');
    fd.append('apikey', 'helloworld');
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, 50000) : null;
    let res;
    try{
      res = await fetch('https://api.ocr.space/parse/image', {method:'POST', body:fd, signal: ctrl ? ctrl.signal : undefined});
    }catch(e){
      if(timer) clearTimeout(timer);
      if(e && e.name === 'AbortError'){ const er = new Error('OCR 识别超时'); er.status = 'timeout'; throw er; }
      throw new Error('OCR 识别服务网络请求失败');
    }
    if(timer) clearTimeout(timer);
    let j = null; try{ j = await res.json(); }catch(e){}
    return {res, j};
  };
  let {res, j} = await once();
  if(res.status === 429 && opt.retry !== false){
    await new Promise(r => setTimeout(r, 1900));
    ({res, j} = await once());
  }
  if(!res.ok){ const er = new Error('OCR 识别服务返回 HTTP ' + res.status); er.status = res.status; throw er; }
  if(j && j.IsErroredOnProcessing){
    const m = Array.isArray(j.ErrorMessage) ? j.ErrorMessage.join('；') : j.ErrorMessage;
    throw new Error(m || 'OCR 识别失败');
  }
  return aiStripOcrNotice(((j && j.ParsedResults) || []).map(x => x.ParsedText || '').join('\n'));
}
function aiFormulaDensity(text){
  const s = String(text || '');
  if(!s.trim()) return 0;
  let n = 0;
  n += Math.min(24, (s.match(/[=≈≠≤≥<>+\-*\/^_]/g) || []).length * 0.28);
  n += (s.match(/[×÷·√∫∑±πΔθαβγδλμρσωφΩ°℃²³₀-₉]/g) || []).length * 1.6;
  n += (s.match(/\b(?:sin|cos|tan|cot|log|ln|lg|lim|max|min)\b/gi) || []).length * 1.2;
  n += (s.match(/[A-Za-z]\s*\([^()]{1,12}\)/g) || []).length * 0.9;
  n += (s.match(/\d+(?:\.\d+)?\s*(?:m\/s|m\/s²|m\/s2|kg|N|J|W|V|A|Ω|T|C|mol|mol\/L|Pa|Hz|eV|MeV|km\/h|℃)/gi) || []).length * 1.2;
  n += (s.match(/\d\s*[×xX]\s*10/g) || []).length * 1.5;
  return n;
}
function aiOcrScore(text){
  const s = String(text || '');
  if(!s.trim()) return 0;
  const cjk = (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (s.match(/[A-Za-z0-9]/g) || []).length;
  const math = (s.match(/[=≈≠≤≥<>∑∫√πΔθαβγδλμρσω±×÷·°℃Ω^_²³₀-₉]/g) || []).length;
  const bad = (s.match(/[□]/g) || []).length;
  return cjk * 1.35 + latin * 0.95 + math * 2.2 + Math.min(60, aiFormulaDensity(s) * 1.5) + Math.min(12, s.replace(/\s/g, '').length * 0.04) - bad * 5;
}
async function aiOcrRecognize(dataUrl){
  let firstRaw = '', firstErr = null, firstEngine = 3;
  /* 首通道优先 OCR.space Engine 3：实测能保留 √、∑、∫、π、θ、μ、²、³ 等公式符号 */
  try{ firstRaw = await aiOcrPass(dataUrl, 'chs', 3); }catch(e){ firstErr = e; }
  if(!firstRaw || firstRaw.replace(/\s/g, '').length < 2){
    /* Engine 3 偶发失败或返回空时，降级到 Engine 2 中文通道 */
    try{
      await new Promise(r => setTimeout(r, 900));
      const fb = await aiOcrPass(dataUrl, 'chs', 2, {retry:false});
      if(fb && fb.replace(/\s/g, '').length >= 2){ firstRaw = fb; firstEngine = 2; firstErr = null; }
    }catch(e){ if(!firstRaw && !firstErr) firstErr = e; }
  }
  let best = aiNormalizeOcr(firstRaw);
  let bestPass = firstEngine === 3 ? 'OCR.space 公式增强通道（Engine 3）' : 'OCR.space 中文增强通道（Engine 2）';
  let bestScore = aiOcrScore(best.text), passes = firstRaw ? 1 : 0, bestEngine = firstEngine;
  const weak = !best.text || bestScore < 70 || best.text.replace(/\s/g, '').length < 25 || /[□]{2,}/.test(best.text);
  const formulaHeavy = aiFormulaDensity(best.text) >= 2.5;
  /* Engine 3 已能保留运算符；只有识别稿偏弱，或首通道退化为 Engine 2 且公式密集时，才补跑英文/公式通道 */
  if(weak || (firstEngine === 2 && formulaHeavy)){
    try{
      await new Promise(r => setTimeout(r, 1200));
      const secondRaw = await aiOcrPass(dataUrl, 'eng', 2, {retry:false});
      const second = aiNormalizeOcr(secondRaw);
      const s2 = aiOcrScore(second.text);
      const firstCjk = (best.text.match(/[\u4e00-\u9fff]/g) || []).length;
      const secondCjk = (second.text.match(/[\u4e00-\u9fff]/g) || []).length;
      const keepsChinese = firstCjk < 8 || secondCjk >= Math.floor(firstCjk * 0.7);
      if((s2 > bestScore + 5 && keepsChinese) || (!best.text && second.text.trim())){
        best = second; bestPass = 'OCR.space 英文/公式增强通道（Engine 2）'; bestScore = s2; bestEngine = 2;
      }
      if(typeof secondRaw === 'string' && secondRaw) passes = Math.max(passes, 2);
    }catch(e){
      if(!best.text && firstErr) throw firstErr;
      if(!best.text && !firstErr) throw e;
    }
  }
  if(!best.text && firstErr) throw firstErr;
  return {text: best.text, pass: bestPass, score: bestScore, passes: Math.max(1, passes), fixes: best.fixes || [], engine: bestEngine};
}
function aiCleanOcr(s){ return aiNormalizeOcr(s).text; }
/* 备用 OCR 通道 2：ParseJet 免注册通道（每次最多 3 次/日，CORS 允许浏览器直接调用） */
async function aiParsejetOcr(dataUrl){
  const blob = await (await fetch(dataUrl)).blob();
  const fd = new FormData();
  fd.append('file', blob, 'question.png');
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, 55000) : null;
  let res;
  try{
    res = await fetch('https://api.parsejet.com/v1/parse/image/ocr', {method:'POST', body:fd, signal: ctrl ? ctrl.signal : undefined});
  }catch(e){
    if(timer) clearTimeout(timer);
    if(e && e.name === 'AbortError'){ const er = new Error('OCR 备用通道超时'); er.status = 'timeout'; er.isOcr = true; throw er; }
    const er = new Error('OCR 备用通道网络请求失败'); er.isOcr = true; throw er;
  }
  if(timer) clearTimeout(timer);
  let j = null; try{ j = await res.json(); }catch(e){}
  if(!res.ok){
    const msg = (j && (j.error || j.message || j.detail)) || ('HTTP ' + res.status);
    const er = new Error(typeof msg === 'string' ? msg : 'OCR 备用通道失败'); er.status = res.status; er.isOcr = true; throw er;
  }
  let raw = String((j && j.text) || '').replace(/[−–—]/g, '-').trim();
  if(!raw) throw Object.assign(new Error('OCR 备用通道没有识别出文字'), {isOcr:true});
  /* 修正 PP-OCR 常见数学排版：x0→x₀，e x→e^x，lnx 与 ln√2e 的参数范围 */
  if(/ln|f\s*\(|函数|方程|解/.test(raw)){
    raw = raw.replace(/(^|[^A-Za-z0-9^])e[ \t]*x(?=[ \t]*[-+])/g, '$1e^x');
    raw = raw.replace(/(^|[^A-Za-z])x\s*0(?![0-9A-Za-z])/g, '$1x₀');
  }
  const fixed = aiFixMathSymbols(aiNormalizeOcr(raw).text);
  const text = aiNormalizeVisionText(fixed.text);
  return {text, pass:'ParseJet 免费 OCR 兜底（PP-OCRv6）', score:0, passes:1, fixes:fixed.fixes || [], engine:'parsejet'};
}
/* 读题结果本地缓存（24 小时）：使用 v3 版本，旧版含服务提示/误识别的缓存自动作废 */
const AI_READ_CACHE_KEY = 'gakao_ocr_cache_v3';
try{ if(typeof localStorage !== 'undefined'){ localStorage.removeItem('gakao_ocr_cache_v1'); localStorage.removeItem('gakao_ocr_cache_v2'); } }catch(e){}
function aiOcrCacheKey(dataUrl){
  const s = String(dataUrl || '');
  let h = 2166136261 >>> 0;
  for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return 'img_' + s.length + '_' + h.toString(36);
}
function aiOcrCacheGet(dataUrl){
  try{
    const c = JSON.parse(localStorage.getItem(AI_READ_CACHE_KEY) || '{}');
    const it = c[aiOcrCacheKey(dataUrl)];
    if(it && it.text && Date.now() - it.ts < 24 * 3600 * 1000){
      const clean = aiStripOcrNotice(it.text);
      if(clean) return Object.assign({}, it, {text: clean});
    }
  }catch(e){}
  return null;
}
function aiOcrCacheSet(dataUrl, item){
  try{
    const c = JSON.parse(localStorage.getItem(AI_READ_CACHE_KEY) || '{}');
    const k = aiOcrCacheKey(dataUrl);
    c[k] = Object.assign({ts: Date.now()}, item || {});
    const keys = Object.keys(c);
    if(keys.length > 15){ keys.sort((a,b) => (c[a].ts||0) - (c[b].ts||0)); keys.slice(0, keys.length - 15).forEach(x => delete c[x]); }
    localStorage.setItem(AI_READ_CACHE_KEY, JSON.stringify(c));
  }catch(e){}
}
/* 统一 OCR 兜底：优先 OCR.space（公式更准，若被限流则本地记住一段时间直接跳过），再 ParseJet */
async function aiOcrBackup(dataUrl){
  const cached = aiOcrCacheGet(dataUrl);
  if(cached){ return {text: cached.text, pass: (cached.model || 'OCR 兜底') + '（缓存）', score:0, passes:1, fixes:[], engine:'cache'}; }
  let lastErr = null;
  let skipOcrSpace = false;
  try{ const until = Number(localStorage.getItem('gakao_ocrspace_until') || 0); if(until && Date.now() < until) skipOcrSpace = true; }catch(e){}
  if(!skipOcrSpace){
    try{
      const r = await aiOcrRecognize(dataUrl);
      if(r && r.text && r.text.replace(/\s/g,'').length >= 2){
        aiOcrCacheSet(dataUrl, {text:r.text, engine:'OCR 兜底', model:r.pass || 'OCR.space 兜底'});
        return r;
      }
    }catch(e){
      lastErr = e;
      const st = e && e.status;
      if(st === 429 || st === 401 || st === 403){
        try{ localStorage.setItem('gakao_ocrspace_until', String(Date.now() + 2 * 3600 * 1000)); }catch(_){}
      }
    }
  }
  try{
    const r2 = await aiParsejetOcr(dataUrl);
    if(r2 && r2.text && r2.text.replace(/\s/g,'').length >= 2){
      aiOcrCacheSet(dataUrl, {text:r2.text, engine:'OCR 兜底', model:r2.pass || 'ParseJet 免费 OCR'});
      return r2;
    }
  }catch(e){ lastErr = e; }
  throw lastErr || new Error('OCR 备用通道当前不可用');
}
/* 数学 / 物理 / 化学 OCR 符号校正：只做高置信度的语境替换，并在界面列出供学生核对 */
function aiFixMathSymbols(src){
  let t = String(src || '');
  const stats = {};
  const note = (label, whole, out) => {
    if(!whole || whole === out) return;
    const st = stats[label] || (stats[label] = {label, count: 0, samples: []});
    st.count++;
    if(st.samples.length < 2){
      const cut = x => x.length > 26 ? x.slice(0, 26) + '…' : x;
      st.samples.push(cut(whole) + ' → ' + cut(out));
    }
  };
  const apply = (label, re, rep) => {
    t = t.replace(re, function(){
      const args = arguments;
      const whole = args[0];
      let out;
      if(typeof rep === 'function') out = rep.apply(null, args);
      else out = rep.replace(/\$(\d)/g, (m, d) => args[Number(d)] != null ? args[Number(d)] : '');
      note(label, whole, out);
      return out;
    });
  };
  /* 统一负号、全角运算符；中文“一”夹在字母数字之间时按负号处理 */
  t = t.replace(/[−–—‐]/g, '-').replace(/[－]/g, '-').replace(/[＝]/g, '=').replace(/[＋]/g, '+').replace(/／/g, '/').replace(/[✕✖]/g, '×');
  t = t.replace(/([A-Za-z0-9)）])\s*一\s*(?=[A-Za-z0-9(（])/g, '$1-');
  const phyCtx = /(m\/s|kg|N(?![a-z])|J(?![a-z])|W(?![a-z])|V(?![a-z])|A(?![a-z])|Ω|mol|Pa|Hz|eV|MeV|℃|速度|加速度|质量|电荷|电流|电压|电阻|功率|能量|磁场|电场|光速|重力|粒子|原子|核|温度|压强|体积|浓度|pH)/.test(t);
  const frictionCtx = /(斜面|摩擦|滑块|物块|木板|粗糙|下滑)/.test(t);
  /* 0) 数学运算符专项：根号 √、求和 ∑、积分 ∫、集合 ∈、不等式 ≤≥≠、正负号 ±、π、∞ 等 */
  apply('数学运算符（根号/求和/积分/不等号）', /<=/g, '≤');
  apply('数学运算符（根号/求和/积分/不等号）', />=/g, '≥');
  apply('数学运算符（根号/求和/积分/不等号）', /!=/g, '≠');
  apply('数学运算符（根号/求和/积分/不等号）', /\+-/g, '±');
  apply('数学运算符（根号/求和/积分/不等号）', /-\\+/g, '∓');
  apply('数学运算符（根号/求和/积分/不等号）', /€/g, '∈');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[，。；：\s])0(\s*∈\s*\[\s*0\s*,\s*π)/g, '$1θ$2');
  apply('数学运算符（根号/求和/积分/不等号）', /∆/g, 'Δ');
  apply('数学运算符（根号/求和/积分/不等号）', /\\sqrt\s*\{([^{}\n]{1,40})\}/g, '√($1)');
  apply('数学运算符（根号/求和/积分/不等号）', /\\sqrt\s*\(([^()\n]{1,40})\)/g, '√($1)');
  apply('数学运算符（根号/求和/积分/不等号）', /\bsqrt\s*\(([^()\n]{1,40})\)/gi, '√($1)');
  apply('数学运算符（根号/求和/积分/不等号）', /\bsqrt\s*(\d+(?:\.\d+)?|[A-Za-z])/gi, '√$1');
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[^A-Za-z])[Zz]\s*(?=[（(]\s*[kniKNI]\s*[=＝])/g, '$1∑');
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[^A-Za-z])[Zz]\s*(?=[kni]\s*[=＝]\s*1\s*(?:到|~|～|→|\^))/g, '$1∑');
  apply('数学运算符（根号/求和/积分/不等号）', /Σ/g, '∑');
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[^A-Za-z])V\s*(?=[（(]\s*[^）)\n]{0,32}[0-9A-Za-z])/g, '$1√');
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[^A-Za-z])V\s*(?=\d)/g, '$1√');
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[\s=＝+\-×/（(，,：:])厂\s*(?=[（(]?\s*[0-9A-Za-z])/g, '$1√');
  apply('数学运算符（根号/求和/积分/不等号）', /([xXnNkK])\s*[E∈]\s*(?=[\[（(【])/g, '$1∈');
  apply('数学运算符（根号/求和/积分/不等号）', /(→|->|~|～)\s*oo(?![A-Za-z])/gi, '$1∞');
  apply('数学运算符（根号/求和/积分/不等号）', /(lim[^。\n]{0,28}?\s*)\b(?:oo|OO|oO)\b/g, '$1∞');
  apply('数学运算符（根号/求和/积分/不等号）', /(sin|cos|tan|cot|π\s*[\/／]|角度|弧度|周期|相位|初相)[^。\n]{0,18}?[лЛ]/g, function(m){ return m.replace(/[лЛ]/g, 'π'); });
  apply('数学运算符（根号/求和/积分/不等号）', /(^|[\s=＝+\-×/（(，,])([лЛ])\s*(?=\d|\/)/g, '$1π');
  apply('数学运算符（根号/求和/积分/不等号）', /\bpi\b(?=\s*(?:\/|\d))/gi, 'π');
  /* 按行处理需要上下文的积分 J→∫、三角中的 v→√、三次幂误识别 */
  t = t.split('\n').map(line => {
    if(/dx\s*$|∫|积分|定积分|不定积分/.test(line)){
      line = line.replace(/(^|[\s=＝+\-×/（(，,：:])([Jj])\s*(?=[₀¹²\d_])/g, function(m, pre){
        const out = pre + '∫'; note('数学运算符（根号/求和/积分/不等号）', m, out); return out;
      });
    }
    if(/(根号|根式|定义域|值域|无理函数|双曲线|椭圆|弦长|sin|cos|tan|不等式|最大值|最小值|面积|体积|概率|期望)/.test(line)){
      line = line.replace(/(^|[\s=＝+\-×/（(，,：:])([vV])\s*(?=[（(]\s*[^）)\n]{0,30}[0-9A-Za-z])/g, function(m, pre){
        const out = pre + '√'; note('数学运算符（根号/求和/积分/不等号）', m, out); return out;
      });
    }
    if(/(函数|f['′’]?\s*\(|[yY]\s*[=＝]|曲线|方程|抛物线|二次|三次|单调|极值|导数|切线)/.test(line)){
      line = line.replace(/([xX])\s*[”"″]/g, function(m, v){
        const out = v + '³'; note('函数记号与上下标', m, out); return out;
      });
    }
    return line;
  }).join('\n');
  /* 1) 希腊字母与角度符号：θ 常被认成 6/0/8/O，μ 常被认成 M/w/u */
  apply('θ/μ/ω/Δ/α 等希腊字母', /(倾角|夹角|坡角|圆心角|入射角|折射角|偏向角|摆角|转角|顶角|底角)\s*[60OoθΘ8日目曰]\s*([=＝为])/g, '$1θ$2');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(sin|cos|tan|cot)\s*([60Oo8日目])(?=\s*(?:[=＝°℃]|[，。；,;)\s]|$))/g, '$1 θ');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(动摩擦因数|摩擦因数|摩擦系数)\s*[MmwWuU]\s*([=＝])/g, '$1 μ$2');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[，。；：\s])[MmuWw](?=\s*[=＝]\s*0\.\d+(?!\s*(?:kg|g|m\/s)))/g, function(m, pre, off, full){
    if(!frictionCtx) return m;
    const around = full.slice(Math.max(0, off - 26), off + 26);
    if(/角速度|角频率|转动|圆周/.test(around)) return m;
    return pre + 'μ';
  });
  apply('θ/μ/ω/Δ/α 等希腊字母', /(角速度|角频率)\s*[wWω]\s*([=＝])/g, '$1 ω$2');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[\s，。；：])A(?=(?:U|H|E_k|E_p|E)\s*[=＝])/g, '$1Δ');
  apply('θ/μ/ω/Δ/α 等希腊字母', /△/g, 'Δ');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(\d+(?:\.\d+)?\s*)u(m|F|A|s|g|L|C|T|W|Ω)(?![A-Za-z])/g, '$1μ$2');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[^A-Za-z])a(?=\s*(?:粒子|衰变))/g, '$1α');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[^A-Za-z])[Bb](?=\s*(?:粒子|衰变|射线))/g, '$1β');
  apply('θ/μ/ω/Δ/α 等希腊字母', /(^|[^A-Za-z])[yYvV](?=\s*(?:射线|衰变))/g, '$1γ');
  /* 2) 乘号与 10 的幂：2X107C/kg → 2×10^7C/kg，1.6×10-19C → 1.6×10^-19C */
  apply('乘号与 10 的幂', /(\d)\s*[xX*]\s*(?=10(?:[0-9^+\-\s]|[A-Za-zμΩ°℃\/]|$))/g, '$1×');
  apply('乘号与 10 的幂', /(\d)\s+[xX]\s+(\d)/g, '$1×$2');
  apply('乘号与 10 的幂', /×\s*10\s*\^\s*([+-]?\d{1,2})/g, '×10^$1');
  apply('乘号与 10 的幂', /×\s*10\s*([+-])\s*(\d{1,2})(?=\s*(?:[A-Za-zμΩ°℃]|\/[A-Za-z]|[，。；,;]|$))/g, function(m, sign, d, off, full){
    const after = full.slice(off + m.length, off + m.length + 12);
    if(phyCtx || /^\s*(?:[A-Za-zμΩ°℃]|\/[A-Za-z])/.test(after)) return '×10^' + sign + d;
    return m;
  });
  apply('乘号与 10 的幂', /×\s*10\s*([1-9])(?=\s*(?:[A-Za-zμΩ°℃]|\/[A-Za-z]))/g, '×10^$1');
  /* 3) 单位上标、时间单位与常见写法 */
  apply('单位上标与写法', /(g)\s*[-−]\s*(\d+(?:\.\d+)?\s*m\/s)/gi, '$1=$2');
  apply('单位上标与写法', /m\/s\s*\^?\s*2(?![0-9])/g, 'm/s²');
  apply('单位上标与写法', /(g\s*[=＝]\s*\d+(?:\.\d+)?\s*)m\/s(?![²2\^\/])/gi, '$1m/s²');
  apply('单位上标与写法', /(加速度[^。；\n]{0,28}?\d+(?:\.\d+)?\s*)m\/s(?![²2\^\/])/g, '$1m/s²');
  apply('单位上标与写法', /(a\s*[=＝]\s*\d+(?:\.\d+)?\s*)m\/s(?![²2\^\/])/g, '$1m/s²');
  apply('单位上标与写法', /(面积|底面积|横截面积|表面积|体积|容积)([^。；\n]{0,20}?(?:cm|mm|dm|km|m)\s*)([23])(?![0-9A-Za-z])/g, function(m, label, body, d){
    const exp = (d === '3' || /体积|容积/.test(label)) ? '³' : '²';
    return label + body + exp;
  });
  apply('单位上标与写法', /kg\/m\s*3(?![0-9])/g, 'kg/m³');
  apply('单位上标与写法', /(mol\s*[·•\/]\s*L)\s*-\s*1(?![0-9])/g, '$1^-1');
  apply('单位上标与写法', /°C/g, '℃');
  apply('单位上标与写法', /(\d+(?:\.\d+)?)\s*S\s*(末|未|时|后|内)/g, function(m, num, w){
    return num + ' s ' + (w === '未' ? '末' : w);
  });
  apply('单位上标与写法', /(\d+(?:\.\d+)?\s*s\s*)未/g, '$1末');
  apply('单位上标与写法', /(t\s*[=＝]\s*\d+(?:\.\d+)?\s*)[Ss](?=\s*(?:[，。；,;]|$))/g, '$1s');
  apply('单位上标与写法', /(R\s*[=＝]\s*\d+(?:\.\d+)?\s*)Q(?=\s*(?:[，。；,;\s]|$))/g, '$1Ω');
  apply('单位上标与写法', /(m\/s)o(?=\s*(?:[，。；]|$))/g, '$1。');
  /* 4) 函数记号、上下标与物理公式 */
  apply('函数记号与上下标', /([A-Za-z])\s*（([^（）()]{1,18})）/g, '$1($2)');
  apply('函数记号与上下标', /([A-Za-z])\s+\(([xXθα-ωa-zA-Z0-9+\-^*²³]{1,10})\)/g, '$1($2)');
  /* 括号可能连续出现，例如 3（x+1）（x-1），循环几轮把紧邻变量的全角括号改成半角 */
  for(let k = 0; k < 3; k++){
    const beforeParen = t;
    apply('函数记号与上下标', /([0-9)）])\s*（([^（）()\n]*[A-Za-zθα-ω][^（）()\n]{0,16})）/g, '$1($2)');
    if(t === beforeParen) break;
  }
  apply('函数记号与上下标', /(^|[^A-Za-z])E_K(?=\s*[=＝])/g, '$1E_k');
  apply('函数记号与上下标', /(函数|设|若|已知|求|讨论)\s*[+＋]\s*[（(]\s*([xX])\s*[）)]/g, '$1 f($2)');
  apply('函数记号与上下标', /(^|[，。；：\s])[+＋]\s*[（(]\s*([xX])\s*[）)]/g, '$1f($2)');
  apply('函数记号与上下标', /[（(]\s*([xX])\s*[）)]\s*[=＝]/g, '($1)=');
  apply('函数记号与上下标', /(位移|距离|路程|横坐标|坐标)\s*X(?=\s*(?:[，。；,;、]|和|与|$))/g, '$1x');
  /* 先修 v²-v₀² 整体式，再处理单独的 v0/v02，避免 v02 先被拆成 v_0^2 后漏掉平方 */
  apply('函数记号与上下标', /([vV])\s*\^?\s*2\s*[-−－]\s*([vV])\s*(?:0|o|O|₀)\s*\^?\s*2?/g, 'v^2 - v_0^2');
  apply('函数记号与上下标', /([vV])\s*0\s*\^?\s*([2²])(?![0-9])/g, '$1_0^2');
  apply('函数记号与上下标', /([vV])\s*0(?=\s*(?:[=＝,，。；)）\s]|[+\-×\/]))/g, '$1_0');
  apply('函数记号与上下标', /((?:E[_ ]?k|E_?动|动能)[^。；\n]{0,24}?)(?:½|1\s*\/\s*2|0\.5|[Vv](?=\s*m\s*v))\s*m\s*v(?:\s*\^\s*2|\s*[²2])?\s*([,，])?/gi, function(m, pre, punc){
    return pre + '½mv²' + (punc || '');
  });
  apply('函数记号与上下标', /(^|[^A-Za-z])(E)\s*([kp])(?=\s*[=＝])/g, '$1E_$3');
  apply('函数记号与上下标', /(sin|cos|tan)\s*\(([^()\n]{0,24}?)([nN])\s*\/\s*([2346])(\s*\))/g, '$1($2π/$4$5');
  apply('函数记号与上下标', /(^|[^A-Za-z])([bB])\s*\^?\s*2(?=\s*[-−]\s*4\s*[aA]\s*[cC])/g, '$1b^2');
  apply('函数记号与上下标', /\s*\^\s*/g, '^');
  /* 多项式与函数行：f(x)=x3-3x+2 → f(x)=x^3-3x+2；数列行：a1、Sn → a_1、S_n */
  const polyCtx = /(函数|f['′’]?\s*\(|[yY]\s*[=＝]|曲线|方程|抛物线|二次|三次|单调|极值|导数|切线|判别式|△|Δ\s*=)/;
  const seqCtx = /(数列|等差|等比|通项|前\s*n\s*项|(^|[^A-Za-z])a[_ ]?n\s*[=＝]|S[_ ]?n\s*[=＝]|a1\s*[=＝])/;
  t = t.split('\n').map(line => {
    /* 两根 x1、x2 / x1+x2 / x1x2 先标成下标，避免被后面的 x2 → x^2 规则误伤 */
    line = line.replace(/([xX])\s*1\s*([·•*×]?\s*)([xX])\s*2/g, function(m, a, sep, b){
      const out = 'x_1' + sep + 'x_2'; note('函数记号与上下标', m, out); return out;
    });
    line = line.replace(/([xX])\s*1(\s*(?:[,，、和与]|[+＋]|[-−])\s*)([xX])\s*2/g, function(m, a, sep, b){
      const out = 'x_1' + sep + 'x_2'; note('函数记号与上下标', m, out); return out;
    });
    line = line.replace(/([xX])\s*2(\s*(?:[,，、和与]|[+＋]|[-−])\s*)([xX])\s*1/g, function(m, a, sep, b){
      const out = 'x_2' + sep + 'x_1'; note('函数记号与上下标', m, out); return out;
    });
    if(polyCtx.test(line)){
      line = line.replace(/([xX])\s*\^?\s*([23])(?=\s*(?:[-+−=＝,，。；;）)]|$))/g, function(m, v, d){
        const out = 'x^' + d; note('函数记号与上下标', m, out); return out;
      });
    }
    if(seqCtx.test(line)){
      line = line.replace(/(^|[^A-Za-z])([aS])\s*(n|[1-9])(?=\s*(?:[=＝,，。；;）)}]|[+\-]))/g, function(m, pre, v, sub){
        const out = pre + v + '_' + sub; note('数列下标', m, out); return out;
      });
      line = line.replace(/([aS])_n\s*([+-])\s*1(?![0-9])/g, function(m, v, sign){
        const out = v + '_(n' + (sign === '+' ? '+' : '-') + '1)'; note('数列下标', m, out); return out;
      });
      line = line.replace(/(^|[^A-Za-z0-9])(n)\s*\^?\s*([23])(?=\s*(?:[=＝,，。；;）)]|$))/g, function(m, pre, v, d){
        const out = pre + 'n^' + d; note('函数记号与上下标', m, out); return out;
      });
    }
    return line;
  }).join('\n');
  /* 5) 化学式下标：H2O → H₂O（只处理教材高频式，避免误伤英文单词） */
  const chemList = ['H2O2','H2SO4','H2CO3','H2SiO3','CH3COOH','C2H5OH','C6H12O6','CH3CHO','Na2CO3','NaHCO3','Na2SO4','NaHSO4','Na2O2','Na2SiO3','K2MnO4','KMnO4','KClO3','CaCO3','CaCl2','MgCl2','Fe2O3','Fe3O4','FeSO4','CuSO4','CuCl2','AgNO3','BaSO4','BaCO3','BaCl2','Al2O3','AlCl3','SiO2','P2O5','SO2','SO3','NO2','N2O4','CO2','H2O','Cl2','H2S','HClO','NH4Cl','CH4','C2H4','C2H2','C2H6','C3H8','C4H10','C6H6','C6H12','H2','O2','O3','N2','HCl','NH3','KCl','NaCl','CaO','MgO','CuO','FeO'];
  const subDigits = s => s.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[+d]);
  const chemMap = {};
  chemList.slice().sort((a, b) => b.length - a.length).forEach(f => { chemMap[f] = subDigits(f); });
  const chemRe = new RegExp('(^|[^A-Za-z])(' + chemList.slice().sort((a, b) => b.length - a.length).join('|') + ')(?![A-Za-z])', 'g');
  apply('化学式下标', chemRe, function(m, prefix, f){ return prefix + chemMap[f]; });
  t = t.replace(/[ \t]+/g, ' ').replace(/[ \t]+([，。；：、])/g, '$1').trim();
  const fixes = Object.keys(stats).map(k => stats[k]).filter(x => x.count > 0);
  return {text: t, fixes};
}
function aiNormalizeOcr(s){
  let t = aiStripOcrNotice(s);
  t = t.replace(/[\u200b-\u200d\ufeff]/g, '').replace(/\u00a0/g, ' ');
  t = t.replace(/[ \t]+/g, ' ').replace(/[ \t]+\n/g, '\n');
  /* 去掉 OCR 常见页眉噪点与重复横线 */
  t = t.replace(/^\s*[-_=—–]{4,}\s*$/gm, '').replace(/\n{3,}/g, '\n\n');
  /* 中文之间的多余空格删掉（OCR 常把中文字符分开） */
  t = t.replace(/([\u4e00-\u9fff，。；：！？、“”‘’（）《》])\s+(?=[\u4e00-\u9fff，。；：！？、“”‘’（）《》])/g, '$1');
  /* 合并被换行拆断的中文句子 */
  const rawLines = t.split('\n').map(x => x.trim());
  const out = [];
  const subStart = /^(?:[（(]\s*(?:[1-9]|Ⅰ|Ⅱ|Ⅲ|Ⅳ|Ⅴ|[ivx]{1,4})\s*[）)]|[①②③④⑤⑥⑦⑧⑨⑩]|第\s*[一二三四五六七八九十\d]+\s*[问小题]|[A-DＡ-Ｄ][.．、]|\d+[.．、)])/;
  for(let i = 0; i < rawLines.length; i++){
    const ln = rawLines[i];
    if(!ln){ if(out.length && out[out.length - 1] !== '') out.push(''); continue; }
    const prev = out.length ? out[out.length - 1] : '';
    if(prev && !subStart.test(ln) && /[，、；：,;:（(“‘=＋+\-×÷/]$/.test(prev)){
      out[out.length - 1] = prev + ln;
    } else {
      out.push(ln);
    }
  }
  const res = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  const fixed = aiFixMathSymbols(res);
  return Object.assign({}, fixed, {text: aiNormalizeVisionText(fixed.text)});
}
/* ---------- 本地题目结构化预判（为免费模型提供识别支架，也展示给学生核对） ---------- */
function aiInspectQuestion(text){
  const raw = String(text || '').trim();
  const low = raw.toLowerCase();
  const count = (kw) => {
    if(!kw) return 0;
    const k = kw.toLowerCase();
    let n = 0, pos = 0;
    while(n < 5){ const i = low.indexOf(k, pos); if(i < 0) break; n++; pos = i + k.length; }
    return n;
  };
  const dict = {
    chinese: ['文言文','实词','虚词','翻译','诗句','意象','手法','情感','议论文','作文','小说','叙述','论证','成语','病句','仿写','概括','赏析','文中','作者','材料二','阅读下面的文字','字音','字形','名句','默写','散文','标题','语用','得体','图文转换'],
    math: ['函数','导数','单调','极值','恒成立','数列','等差','等比','正弦','余弦','解三角形','椭圆','双曲线','抛物线','离心率','概率','期望','分布列','二项式','向量','立体几何','二面角','集合','复数','不等式','极坐标','参数方程','零点','三角函数','最小值','最大值','定义域','值域'],
    english: ['english','the ','which','that ','从句','语法填空','单词','时态','语态','非谓语','完形填空','七选五','读后续写','应用文','冠词','介词','动词','英语','translate','passage','blank','choose'],
    physics: ['物理','速度','加速度','摩擦力','牛顿','动能','势能','动量','冲量','电场','磁场','洛伦兹','安培','感应电动势','磁通量','电阻','电源','线圈','折射','全反射','光子','光电效应','原子核','理想气体','热力学','压强','弹簧','滑块','小球','传送带','圆周运动','平抛','斜面','机械波','简谐','位移','功率','机械能','向心力'],
    chemistry: ['化学','物质的量','阿伏加德罗','氧化还原','离子方程式','化学方程式','溶液','溶质','沉淀','电解质','水解','电离','原电池','电解池','电极','官能团','同分异构','有机','酯化','加成反应','取代反应','消去反应','晶胞','杂化','电子排布','元素周期','化学平衡','反应速率','反应热','焓变','ph','硫酸','盐酸','氢氧化钠','离子','分子式','结构简式'],
    biology: ['细胞','细胞膜','光合作用','呼吸作用','酶','atp','dna','rna','基因','遗传','染色体','减数分裂','有丝分裂','伴性遗传','分离定律','自由组合','蛋白质','氨基酸','种群','群落','生态系统','能量流动','神经调节','突触','反射弧','激素','免疫','抗体','浆细胞','内环境','稳态','基因工程','细胞工程','胚胎工程','生物技术','育种','突变','转录','翻译'],
    geography: ['地理','气候','气压带','风带','季风','热力环流','洋流','水循环','河流','水文','等高线','等压线','地形','地貌','人口','城市化','城镇化','农业区位','工业区位','服务业','区位','可持续发展','资源','生态','湿地','荒漠化','水土流失','太阳高度','昼长','时区','经度','纬度','土壤','植被','卫星','gis','遥感','区域']
  };
  const labels = {chinese:'语文', math:'数学', english:'英语', physics:'物理', chemistry:'化学', biology:'生物', geography:'地理', auto:'综合'};
  const scores = {};
  Object.keys(dict).forEach(k => { scores[k] = dict[k].reduce((a, kw) => a + count(kw) * (kw.length >= 3 ? 1.2 : 1), 0); });
  const englishChars = (raw.match(/[A-Za-z]/g) || []).length;
  const cjkChars = (raw.match(/[\u4e00-\u9fff]/g) || []).length;
  if(englishChars > 45 && cjkChars < englishChars * 0.35) scores.english += 7;
  if(/[\u4e00-\u9fff]/.test(raw) && /解释|赏析|概括|分析|翻译|作者|文本|观点/.test(raw) && scores.chinese > 0) scores.chinese += 1.5;
  const ranked = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
  let subject = ranked[0] || 'auto';
  if(scores[subject] < 1.2) subject = 'auto';
  /* 化学中的“平衡”“速率”等与物理力学区分：若出现受力/小球/斜面等更偏物理，让物理胜出 */
  if(subject === 'chemistry' && scores.physics >= scores.chemistry - 1 && /小球|滑块|斜面|弹簧|传送带|碰撞|受力/.test(raw)) subject = 'physics';
  const numMatches = [...raw.matchAll(/[（(]\s*([1-9])\s*[）)]/g)].map(m => m[1]);
  const subNums = new Set(numMatches);
  const circles = new Set(raw.match(/[①②③④⑤⑥⑦⑧⑨]/g) || []);
  const roman = new Set([...raw.matchAll(/[（(]\s*(Ⅰ|Ⅱ|Ⅲ|Ⅳ)\s*[）)]/g)].map(m => m[1]));
  let subCount = Math.max(subNums.size, circles.size, roman.size, 1);
  if(subNums.size === 1 && subNums.has('1') && !/[（(]2[）)]/.test(raw) && !circles.size) subCount = 1;
  subCount = Math.min(8, subCount);
  const isChoice = /(^|\n)\s*[A-DＡ-Ｄ][.．、\s]/.test(raw) || /下列.{0,14}(正确|错误|是|不属于)/.test(raw);
  const isFill = /_{3,}|（\s{2,}）|填空/.test(raw) && !isChoice;
  const isExperiment = /实验|探究|装置|试剂|现象/.test(raw) && ['physics','chemistry','biology'].includes(subject);
  const isEssay = /作文|写作|写一篇|短文|发言稿|倡议书|邀请信|推荐信|建议信/.test(raw) || (subject === 'english' && /write|writing|composition|essay|letter/i.test(raw));
  const isReading = /阅读|文本|小说|诗歌|诗词|散文/.test(raw) && (subject === 'chinese' || subject === 'english');
  const isProof = /证明|求证/.test(raw);
  const isCalc = subCount > 1 || /计算|求.{0,12}(大小|值|范围|最值|表达式|方程|距离|面积|体积|角度|高度|速度|时间|浓度|ph|概率|通项|前n项)|解方程|取值范围/.test(raw);
  let type = '解答 / 综合';
  if(isEssay) type = '作文 / 写作';
  else if(isExperiment) type = '实验探究';
  else if(isReading) type = '阅读 / 文本';
  else if(isChoice) type = '选择题';
  else if(isFill) type = '填空题';
  else if(isProof) type = '证明题';
  else if(isCalc) type = '计算 / 解答';
  const traits = [];
  if(subCount > 1) traits.push('多问 · ' + subCount + ' 小问');
  if(/如图|图中|图像|图线|曲线|示意图|电路图|装置图|表[中格]/.test(raw)) traits.push('含图/表');
  if(/\d+(?:\.\d+)?\s*(?:m\/s|m\/s²|m\/s2|kg|g|N|J|W|V|A|Ω|T|C|mol|mol\/L|L|mL|cm|m|km|℃|°C|Pa|Hz|eV|MeV|km\/h)/i.test(raw) || (raw.match(/\d/g) || []).length >= 8) traits.push('含数据/单位');
  if(/[=≈≤≥∑∫√πΔ±]/.test(raw) || /\b(?:sin|cos|tan|log|ln|pH)\b/i.test(raw)) traits.push('含公式/符号');
  if(isChoice) traits.push('含选项');
  if(/参数|取值范围|恒成立|是否存在|证明|最值/.test(raw)) traits.push('含参数/推理');
  if(raw.length > 180) traits.push('长题干');
  const score = (subCount > 1 ? 2 : 0) + (traits.includes('含图/表') ? 1 : 0) + (traits.includes('含参数/推理') ? 1 : 0) + (raw.length > 180 ? 1 : 0) + (isProof ? 1 : 0);
  const level = (score >= 4 || subCount >= 3) ? '压轴 / 综合' : (score >= 2 ? '中档偏难' : '常规');
  const margin = ranked.length > 1 && scores[ranked[0]] > 0 ? Math.round(scores[ranked[0]] - scores[ranked[1]]) : 0;
  const confidence = subject === 'auto' ? '待定' : (margin >= 3 ? '较确定' : '可能');
  let advice = '';
  if(subCount > 1) advice = '检测到 ' + subCount + ' 个小问，免费模型会逐问编号解答并分别给出最终结论。';
  else if(subject === 'auto') advice = '未锁定单一学科，免费模型会先判断学科与题型再解答；也可在上方手动点选学科标签。';
  else advice = '已预判为' + labels[subject] + type + '，将按该学科规范组织步骤。';
  if(traits.includes('含公式/符号') || (raw.match(/[=≈≤≥√∫]/g) || []).length > 0) advice += ' 公式与上下标如 OCR 识别不准，免费模型会先结合语境校对。';
  return {
    subject, subjectLabel: labels[subject] || '综合', type, subCount, level, traits,
    confidence, advice: advice.trim(), scores
  };
}
function aiReportHTML(){
  const a = AI_UI.analysis;
  if(!a) return '';
  const chips = [`学科 · ${a.subjectLabel}${a.confidence !== '待定' ? '（' + a.confidence + '）' : ''}`, `题型 · ${a.type}`, `小问 · ${a.subCount}`, `难度 · ${a.level}`].concat(a.traits);
  return `
    <div class="ai-report" id="aiReport">
      <div class="ai-report-head"><b>${ic('search',15)} 题目识别报告</b><span>本地结构化预判 · 可修改上方题干后再解答</span></div>
      <div class="ai-report-chips">${chips.map((x, i) => `<span class="ai-chip ${i === 0 ? 'primary' : ''}">${esc(x)}</span>`).join('')}</div>
      <p>${ic('info',13)} ${esc(a.advice)}</p>
    </div>`;
}
/* ---------- Markdown 渲染 ---------- */
function aiInlineMd(s){
  return String(s || '')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>');
}
function aiMarkdown(src){
  let t = mathHTML(String(src || ''));
  const blocks = [];
  t = t.replace(/```([\s\S]*?)```/g, (m, c) => { blocks.push('<pre class="ai-pre">' + c.replace(/^[a-zA-Z0-9_+-]*\n/, '') + '</pre>'); return '\u0000B' + (blocks.length - 1) + '\u0000'; });
  const lines = t.replace(/\r/g, '').split('\n');
  let html = '', list = '', i = 0;
  const closeList = () => { if(list){ html += '</' + list + '>'; list = ''; } };
  while(i < lines.length){
    const rawLine = lines[i];
    const raw = rawLine.trim();
    if(!raw){ closeList(); i++; continue; }
    /* 表格 */
    if(/^\|.*\|$/.test(raw) && i + 1 < lines.length && /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(lines[i + 1].trim())){
      closeList();
      const headCells = raw.replace(/^\||\|$/g, '').split('|').map(x => x.trim());
      let rows = '<div class="ai-table-wrap"><table><thead><tr>' + headCells.map(x => '<th>' + aiInlineMd(x) + '</th>').join('') + '</tr></thead><tbody>';
      i += 2;
      while(i < lines.length && /^\|.*\|$/.test(lines[i].trim())){
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
        rows += '<tr>' + cells.map(x => '<td>' + aiInlineMd(x) + '</td>').join('') + '</tr>';
        i++;
      }
      rows += '</tbody></table></div>';
      html += rows;
      continue;
    }
    if(/^#{1,5}\s+/.test(raw)){
      closeList();
      const lv = Math.min(5, (raw.match(/^#+/) || ['#'])[0].length);
      html += '<h' + (lv <= 2 ? 4 : 5) + '>' + aiInlineMd(raw.replace(/^#+\s+/, '')) + '</h' + (lv <= 2 ? 4 : 5) + '>';
      i++; continue;
    }
    if(/^([-*_—])\1{2,}$/.test(raw.replace(/\s/g, ''))){
      closeList(); html += '<hr>'; i++; continue;
    }
    let m = /^[-*•]\s+(.+)$/.exec(raw);
    if(m){ if(list && list !== 'ul') closeList(); if(!list){ html += '<ul>'; list = 'ul'; } html += '<li>' + aiInlineMd(m[1]) + '</li>'; i++; continue; }
    m = /^(\d{1,2})[.、)]\s+(.+)$/.exec(raw);
    if(m){ if(list && list !== 'ol') closeList(); if(!list){ html += '<ol>'; list = 'ol'; } html += '<li>' + aiInlineMd(m[2]) + '</li>'; i++; continue; }
    closeList();
    if(/^\u0000B\d+\u0000$/.test(raw)){ html += raw; i++; continue; }
    html += '<p>' + aiInlineMd(raw) + '</p>';
    i++;
  }
  closeList();
  html = html.replace(/\u0000B(\d+)\u0000/g, (m, idx) => blocks[Number(idx)] || '');
  return html;
}
/* ---------- 面板渲染 ---------- */
/* ---------- 解题等待时的知识问答：从现有 QUIZ 题库抽题，仅作等待热身，不影响解题 ---------- */
function aiWaitQuizQuestion(){
  const st = AI_UI.waitQuiz;
  if(!st || !st.qid || typeof QUIZ === 'undefined' || !Array.isArray(QUIZ)) return null;
  return QUIZ.find(q => q && q.id === st.qid) || null;
}
function aiWaitQuizPick(subject, excludeId){
  if(typeof QUIZ === 'undefined' || !Array.isArray(QUIZ)) return null;
  const valid = q => q && q.id && Array.isArray(q.options) && q.options.length >= 2 && typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length;
  const looksLikeFiller = q => /该考点属于学科主干内容|常见的命题形式是|这类知识点的记忆路线|专题导读|详细讲解，下列概述/.test(String(q.stem || '') + ' ' + (q.options || []).join(' ') + ' ' + String(q.explanation || ''));
  const usable = QUIZ.filter(q => valid(q) && !looksLikeFiller(q));
  let pool = usable.filter(q => !subject || q.subject === subject);
  if(pool.length < 3) pool = usable;
  if(!pool.length) return null;
  /* 优先用原版精选概念题；若该科精选不足，则用知识点概念/辨析题，避免抽到泛泛而谈的“为什么考”生成题 */
  const curated = pool.filter(q => !String(q.id).startsWith('cq-'));
  if(curated.length >= 8) pool = curated;
  else {
    const concept = pool.filter(q => /^知识点(概念|辨析)/.test(String(q.kp || '')));
    if(concept.length >= 4) pool = curated.concat(concept);
  }
  const recent = Array.isArray(AI_UI.waitQuizRecent) ? AI_UI.waitQuizRecent : [];
  let avail = pool.filter(q => q.id !== excludeId && !recent.includes(q.id));
  if(!avail.length) avail = pool.filter(q => q.id !== excludeId);
  if(!avail.length) avail = pool;
  return avail[Math.floor(Math.random() * avail.length)];
}
function aiWaitQuizNext(){
  const st = AI_UI.waitQuiz; if(!st) return;
  const q = aiWaitQuizPick(st.subject, st.qid);
  if(!q){ st.qid = ''; return; }
  st.qid = q.id; st.selected = null; st.answered = false;
  st.round = (st.round || 0) + 1;
  AI_UI.waitQuizRecent = (AI_UI.waitQuizRecent || []).concat(q.id).slice(-40);
}
function aiWaitQuizInit(subject){
  const okSub = subject && subject !== 'auto' && typeof SUBJECT_MAP !== 'undefined' && SUBJECT_MAP[subject] ? subject : '';
  const st = { subject: okSub, qid: '', selected: null, answered: false, round: 0, correct: 0, answeredCount: 0 };
  AI_UI.waitQuiz = st;
  AI_UI.waitQuizRecent = [];
  aiWaitQuizNext();
  if(typeof ensureData==='function' && !dataReady('quiz')){
    ensureData(['quiz']).then(()=>{
      if(AI_UI.waitQuiz !== st || st.qid) return;
      aiWaitQuizNext();
      if(AI_UI.busy === 'solve' && typeof aiWaitQuizSync==='function') aiWaitQuizSync();
    }).catch(()=>{});
  }
}
function aiWaitQuizHTML(){
  const st = AI_UI.waitQuiz;
  const q = aiWaitQuizQuestion();
  if(!st || !q) return '';
  const answered = !!st.answered;
  const selected = st.selected;
  const ok = answered && selected === q.answer;
  const options = q.options.map((opt, i) => {
    let cls = '', icon = '';
    if(answered){
      if(i === q.answer){ cls = ' correct'; icon = ic('check', 15); }
      else if(i === selected){ cls = ' wrong'; icon = ic('close', 15); }
      else cls = ' dim';
    }
    return `<button type="button" class="ai-wq-opt${cls}" data-action="ai-wait-answer" data-index="${i}" ${answered ? 'disabled' : ''}><span class="ai-wq-letter">${LETTERS[i]}</span><span class="ai-wq-text">${mathHTML(opt)}</span><span class="ai-wq-icon">${icon}</span></button>`;
  }).join('');
  const subName = (typeof SUBJECT_MAP !== 'undefined' && SUBJECT_MAP[q.subject]) ? SUBJECT_MAP[q.subject].name : '';
  const answeredCount = Number(st.answeredCount) || 0;
  const correctCount = Number(st.correct) || 0;
  return `
  <section class="ai-wait-quiz" id="aiWaitQuiz" aria-label="等待时知识问答">
    <div class="ai-wq-head">
      <div class="ai-wq-title">${ic('bulb', 14)}<b>等待时 · 知识问答</b><span>AI 正在解题，答一题边等边练</span></div>
      <div class="ai-wq-meta">
        ${subName ? `<span class="ai-wq-sub">${esc(subName)}</span>` : ''}
        ${q.kp ? `<span class="ai-wq-kp">${mathHTML(q.kp)}</span>` : ''}
        <span class="ai-wq-round">第 ${Number(st.round) || 1} 题</span>
      </div>
    </div>
    <div class="ai-wq-stem">${mathHTML(q.stem)}</div>
    <div class="ai-wq-opts" role="group" aria-label="选项">${options}</div>
    ${answered ? `
      <div class="ai-wq-feedback ${ok ? 'ok' : 'bad'}" aria-live="polite">
        <div class="ai-wq-result">${ic(ok ? 'check' : 'close', 15)}<b>${ok ? '回答正确' : '回答错误'}</b><span>正确答案 ${LETTERS[q.answer]}．${mathHTML(q.options[q.answer])}</span></div>
        <p>${mathHTML(q.explanation || '')}</p>
      </div>
      <div class="ai-wq-foot">
        <span>已答 ${answeredCount} 题 · 答对 ${correctCount} 题 · 不影响当前解题</span>
        <button type="button" class="ai-wq-next" data-action="ai-wait-next">下一题 ${ic('arrowRight', 14)}</button>
      </div>` : `
      <div class="ai-wq-foot">
        <span>点击选项作答，不会影响当前解题</span>
        <button type="button" class="ai-wq-next ghost" data-action="ai-wait-next">换一题</button>
      </div>`}
  </section>`;
}
function aiWaitQuizSync(){
  const box = document.getElementById('aiWaitQuiz');
  if(box) box.outerHTML = aiWaitQuizHTML();
}
function aiWaitQuizAnswer(index){
  const st = AI_UI.waitQuiz;
  const q = aiWaitQuizQuestion();
  if(!st || !q || st.answered) return;
  const i = Number(index);
  if(!Number.isFinite(i) || i < 0 || i >= q.options.length) return;
  st.selected = i; st.answered = true;
  st.answeredCount = (Number(st.answeredCount) || 0) + 1;
  if(i === q.answer) st.correct = (Number(st.correct) || 0) + 1;
  aiWaitQuizSync();
}
function aiPanelHTML(){
  const busy = AI_UI.busy, hasImg = !!AI_UI.image;
  const btnDisabled = busy ? 'disabled' : '';
  const runLabel = busy === 'solve' ? 'AI 正在深度解答…' : (busy === 'ocr' ? '正在识别文字…' : (busy === 'load' ? '正在处理图片…' : '开始深度解答'));
  const ocrChars = AI_UI.ocrText ? AI_UI.ocrText.length : 0;
  const ocrFixList = Array.isArray(AI_UI.ocrFixes) ? AI_UI.ocrFixes : [];
  const ocrFixTotal = ocrFixList.reduce((n, f) => n + (Number(f.count) || 0), 0);
  const symbols = ['√','∑','∫','∏','π','θ','μ','Δ','≤','≥','≠','≈','±','∞','∈','⊥','△','°','²','³','½','×','÷','→','⇌'];
  const topic = AI_UI.lastQuestion ? AI_UI.lastQuestion.slice(0, 60) + (AI_UI.lastQuestion.length > 60 ? '…' : '') : (AI_UI.imageName ? '图片题目：' + AI_UI.imageName : '题目解答');
  const answerVisible = !!AI_UI.answer && busy !== 'solve';
  const progressPct = Math.max(0, Math.min(100, Math.round(Number(AI_UI.progress) || 0)));
  const progressLabel = AI_UI.progressLabel || (AI_UI.phase === 'read' ? '视觉模型正在直接读题…' : (AI_UI.phase === 'polish' ? '正在整理规范定稿…' : '正在审题并生成完整解答…'));
  const displayText = (SOLVER_UI.ran || SOLVER_UI.text !== SOLVER_SAMPLES[0].text) ? (SOLVER_UI.text || '') : '';
  return `
  <section class="ai-work" id="aiPanel">
    <div class="ai-work-grid">
      <div class="ai-work-card card ai-input-card">
        <div class="ai-step-head">
          <span class="ai-step-num">1</span>
          <div><h3>上传 / 输入题目</h3><p>优先由 AI 视觉模型直接读图（不经过传统 OCR）；通道异常时自动改用文字识别 + AI 语境校正，再分步生成解答；文字框可留空。</p></div>
          <span class="ai-prov-tag free">${ic('sparkles',12)} AI 视觉读图 + 智能解答</span>
        </div>
        <div class="ai-drop ${hasImg ? 'has-img' : ''}" id="aiDrop">
          ${hasImg
            ? `<img src="${AI_UI.image}" alt="已粘贴的题目图片" class="ai-preview"><button type="button" class="ai-img-clear" data-action="ai-clear-image" aria-label="移除图片">×</button>${AI_UI.rotation ? `<span class="ai-rot-tag">已旋转 ${AI_UI.rotation}°</span>` : ''}`
            : `<div class="ai-drop-empty">${ic('layers',26)}<b>粘贴 / 拖入题目截图</b><span>支持截图、拍照、手写题；当前页面按 Ctrl+V 可直接粘贴</span></div>`}
          <input type="file" id="aiFile" accept="image/*" hidden>
        </div>
        <div class="ai-img-actions">
          <button type="button" class="btn btn-outline sm" data-action="ai-pick-image" ${btnDisabled}>${ic('layers',14)} 上传图片</button>
          <button type="button" class="btn btn-outline sm" data-action="ai-rotate-image" ${(!hasImg || busy) ? 'disabled' : ''}>↻ 旋转 90°</button>
          ${hasImg ? `<button type="button" class="btn ghost sm" data-action="ai-clear-image" ${busy ? 'disabled' : ''}>移除图片</button>` : ''}
        </div>
        <p class="ai-img-note">${hasImg
          ? (AI_UI.ocrEngine === '视觉直读'
            ? `${ic('check',13)} 已载入${AI_UI.imageName ? '：' + esc(AI_UI.imageName) : ''}，已由视觉模型直接读图。`
            : `${ic('check',13)} 已载入${AI_UI.imageName ? '：' + esc(AI_UI.imageName) : ''}。点击「开始深度解答」，由 AI 视觉模型直接读图；通道异常时自动改用文字识别 + AI 语境校正，再生成解答；文字框可留空。`)
          : `${ic('info',13)} 支持 PNG / JPG / 截图，单张 ≤ 12MB；点击“上传图片”或按 Ctrl+V 粘贴。优先直接交 AI 视觉模型读题，通道异常时自动启用文字识别 + AI 语境校正。`}</p>
        ${AI_UI.ocrEngine === '视觉直读'
          ? `<p class="ai-ocr-ok">${ic('check',13)} 视觉大模型已直接读图并输出题干（共 ${ocrChars} 字），已填入下方文字框，可对照原图核对或修改。</p>`
          : ''}
        <div class="ai-divider"><span>或直接输入 / 修改文字题干</span></div>
        <textarea id="solverText" class="solver-textarea ai-textarea" maxlength="1500" placeholder="有图片时可留空直接点开始；也可粘贴补充说明或单独的题干文字（不超过 1500 字）。" spellcheck="false">${esc(displayText)}</textarea>
        <div class="ai-symbol-box">
          <span>数学符号快捷插入（点击插入到文字框光标处）</span>
          <div class="ai-symbol-bar">${symbols.map(sym => `<button type="button" data-action="ai-symbol" data-sym="${sym}" title="插入 ${sym}">${sym}</button>`).join('')}</div>
        </div>
        <div class="ai-run-row">
          <button type="button" class="btn btn-primary ai-run-main" data-action="ai-run" ${btnDisabled}>${ic('sparkles',16)} ${runLabel}</button>
          ${(hasImg || displayText) ? `<button type="button" class="btn btn-ghost sm" data-action="ai-clear-all" ${busy ? 'disabled' : ''}>清空输入</button>` : ''}
        </div>
        ${AI_UI.notice ? `<div class="ai-alert ok">${ic('check',15)}<div>${esc(AI_UI.notice)}</div></div>` : ''}
        ${AI_UI.error ? `<div class="ai-alert err">${ic('flag',15)}<div><b>这次没有成功：</b>${esc(AI_UI.error)}${busy ? '' : ` <button type="button" class="btn btn-outline sm ai-retry-btn" data-action="ai-run">${ic('rotate',13)} 重试</button>`}</div></div>` : ''}
        <p class="ai-privacy-line">题目图片会交由 AI 视觉模型直接读图，通道异常时自动改用文字识别并由 AI 做语境校正；题干文字交由 AI 生成解答；内容仅用于本次解答，不上传到本站服务器。</p>
      </div>
      <div class="ai-work-card card ai-result-card" id="aiResultCard">
        <div class="ai-result-top">
          <div class="ai-step-head">
            <span class="ai-step-num">2</span>
            <div><h3>解答结果</h3><p>${busy === 'solve' ? (AI_UI.phase === 'read' ? '正在直接读取题目图片，转写完成后立即生成解答。' : (AI_UI.phase === 'polish' ? '正在整理规范解答，清除草稿与思考旁白…' : '正在解题，完成后一次性展示规范定稿（不显示草稿与思考过程）。')) : (answerVisible ? '完整解答如下，可复制保存或对照书写。' : '提交后在这里查看完整解答。')}</p></div>
          </div>
          ${answerVisible ? `<div class="ai-result-btns"><button type="button" class="btn btn-outline sm" data-action="ai-copy">${ic('cards',14)} 复制</button><button type="button" class="btn ghost sm" data-action="ai-clear-answer">清空</button></div>` : ''}
        </div>
        ${busy === 'solve' ? `
          <div class="ai-loading"><span class="ai-spinner"></span><div><b>${AI_UI.phase === 'read' ? '正在直接读取题目图片…' : (AI_UI.phase === 'polish' ? '正在整理规范解答…' : '正在审题并生成完整解答…')}</b><span>${AI_UI.phase === 'read' ? 'AI 视觉模型直接看原图并输出公式（不是传统 OCR）；通道异常时自动切换文字识别 + AI 语境校正，读完自动开始生成解答。' : (AI_UI.phase === 'polish' ? '正在把草稿改写为只有“解答过程 / 最终答案 / 易错提醒”的规范定稿，清除试错与思考旁白。' : '中间草稿不会显示；完成后一次性展示经过规范整理的定稿，不含思考过程。复杂压轴题约 40–150 秒，请保持页面打开，不要重复点击。')}</span></div></div>
          <div class="ai-progress" id="aiProgress" role="progressbar" aria-label="AI 解题估算进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPct}">
            <div class="ai-progress-head"><span class="ai-progress-stage" id="aiProgressStage">${esc(progressLabel)}</span><span class="ai-progress-pct">约 <b id="aiProgressPct">${progressPct}</b>%</span></div>
            <div class="ai-progress-track"><div class="ai-progress-fill" id="aiProgressFill" style="width:${progressPct}%"></div></div>
            <div class="ai-progress-foot">进度按当前阶段与耗时估算，实际时间取决于题目复杂度</div>
          </div>
          ${AI_UI.phase === 'read' ? `<div class="ai-read-wait"><span class="ai-read-step on"><b>1</b> 视觉模型直接读图</span><span class="ai-read-sep">→</span><span class="ai-read-step"><b>2</b> AI 解答</span><span class="ai-read-sep">→</span><span class="ai-read-step"><b>3</b> 规范整理定稿</span></div>` : (AI_UI.phase === 'polish' ? `<div class="ai-read-wait"><span class="ai-read-step on"><b>1</b> 视觉模型直接读图</span><span class="ai-read-sep">→</span><span class="ai-read-step on"><b>2</b> AI 解答</span><span class="ai-read-sep">→</span><span class="ai-read-step on"><b>3</b> 规范整理定稿</span></div>` : `<div class="ai-stream-box"><div class="ai-stream-head"><span class="ai-spinner"></span>正在生成 · 已接收 <b id="aiStreamCount">0</b> 字（不展示中间草稿）</div><div class="ai-stream-preview" id="aiStreamPreview">正在生成规范解答，完成后一次性展示；试错与思考过程不会出现在页面上……</div></div>`)}` : ''}
          ${busy === 'solve' ? aiWaitQuizHTML() : ''}
        ${(busy === 'ocr' || busy === 'load') ? `<div class="ai-loading"><span class="ai-spinner"></span><div><b>${busy === 'ocr' ? '正在识别图片中的文字（可选）…' : '正在处理图片…'}</b><span>${busy === 'ocr' ? '识别结果只用于文字编辑参考；解题时 AI 仍会直接读取原图。' : '正在按旋转方向与清晰度处理图片。'}</span></div></div>` : ''}
        ${answerVisible ? `
          <div class="ai-answer" id="aiAnswerCard">
            <div class="ai-answer-head"><div><span class="ai-answer-kicker">AI 解答 · 正式解答</span><b>${mathHTML(topic)}</b></div><span class="ai-answer-meta">${esc(AI_UI.answerMeta || '')}</span></div>
            <div class="ai-answer-body">${aiMarkdown(AI_UI.answer)}</div>
            <div class="ai-answer-foot"><span>${ic('info',13)} 解答仅供学习参考，请结合教材、公式与图像核对；正式作答请独立完成。</span></div>
          </div>` : ''}
        ${(!busy && !answerVisible) ? `
          <div class="ai-empty">
            <span class="solver-empty-icon">${ic('sparkles',26)}</span>
            <h3>把题目交给 AI</h3>
            <p>上传题目截图，或在左侧输入题干，点击「开始深度解答」。</p>
            <ul class="ai-empty-list">
              <li>图片直读：AI 视觉模型直接看原图，准确转写根号 √、求和 ∑、分式、上下标；异常时自动改用文字识别 + AI 语境校正</li>
              <li>AI 按小问编号给出完整过程与最终答案</li>
              <li>只展示正式解答，不夹杂内部思考过程</li>
            </ul>
          </div>` : ''}
      </div>
    </div>
  </section>`;
}
function aiBindEvents(){
  if(!aiEventsBound){
    aiEventsBound = true;
    document.addEventListener('paste', e => {
      if(currentView !== 'solver') return;
      const cd = e.clipboardData; if(!cd || !cd.items) return;
      for(let i = 0; i < cd.items.length; i++){
        const it = cd.items[i];
        if(it && it.type && it.type.indexOf('image/') === 0){
          const f = it.getAsFile && it.getAsFile();
          if(f){ e.preventDefault(); aiHandleFile(f); return; }
        }
      }
    });
  }
  const drop = document.getElementById('aiDrop');
  if(drop){
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('drag'); };
    drop.ondragleave = () => drop.classList.remove('drag');
    drop.ondrop = e => {
      e.preventDefault(); drop.classList.remove('drag');
      const fs = e.dataTransfer && e.dataTransfer.files;
      if(fs && fs.length) aiHandleFile(fs[0]);
    };
  }
  const file = document.getElementById('aiFile');
  if(file) file.onchange = e => { const f = e.target.files && e.target.files[0]; if(f) aiHandleFile(f); };
}
function aiAfterRender(){
  aiBindEvents();
  if(AI_UI.scrollToAnswer){
    AI_UI.scrollToAnswer = false;
    requestAnimationFrame(() => { const el = document.getElementById('aiAnswerCard'); if(el && el.scrollIntoView) el.scrollIntoView({behavior:'smooth', block:'start'}); });
  }
}
async function aiVisionImage(dataUrl){
  /* 直接把题目图（旋转/增强后）压缩到适合视觉模型的尺寸，不经过 OCR 转写 */
  return await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try{
        const max = 1600;
        const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
        if(!iw || !ih) return reject(new Error('图片尺寸无效'));
        const scale = Math.min(1, max / Math.max(iw, ih));
        const w = Math.max(1, Math.round(iw * scale)), h = Math.max(1, Math.round(ih * scale));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
        g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        g.drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.88));
      }catch(e){ reject(e); }
    };
    img.onerror = () => reject(new Error('图片读取失败'));
    img.src = dataUrl;
  });
}
async function aiHandleFile(file){
  if(AI_UI.busy) { toast('正在处理中，请稍候…', 'clock'); return true; }
  if(!file || !/^image\//.test(file.type || '')){ toast('请选择图片文件（PNG / JPG / 截图）', 'flag'); return true; }
  if(file.size > 12 * 1024 * 1024){ toast('图片超过 12MB，请压缩或截取题目区域后再上传', 'flag'); return true; }
  const prevOcr = !!AI_UI.ocrEngine;
  AI_UI.error = ''; AI_UI.notice = ''; AI_UI.busy = 'load'; AI_UI.answer = ''; AI_UI.answerMeta = ''; AI_UI.stream = '';
  renderView('solver');
  try{
    const dataUrl = await aiFileToDataURL(file);
    AI_UI.rawImage = dataUrl; AI_UI.rotation = 0;
    AI_UI.image = await aiEnhanceImage(dataUrl, 0);
    AI_UI.imageName = file.name && file.name !== 'blob' ? file.name : ('粘贴图片 ' + new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'}));
    AI_UI.ocrText = ''; AI_UI.ocrEngine = ''; AI_UI.ocrFixes = []; AI_UI.analysis = null;
    /* 清掉默认示例或上一张图的 OCR 文本，避免被当作新题的题干；用户补充的文字保留 */
    if(SOLVER_UI.text === SOLVER_SAMPLES[0].text || !SOLVER_UI.text || prevOcr){ SOLVER_UI.text = ''; SOLVER_UI.ran = true; }
    AI_UI.busy = null;
    AI_UI.notice = '图片已载入，点击「开始深度解答」后由 AI 视觉模型直接读图转写题干（不经传统 OCR），再生成完整解答。';
    renderView('solver');
    return true;
  }catch(e){
    AI_UI.busy = null; AI_UI.error = '图片载入失败：' + aiFriendlyError(e); renderView('solver'); return false;
  }
}
async function aiRotateImage(){
  if(AI_UI.busy) return true;
  if(!AI_UI.rawImage){ AI_UI.error = '还没有可旋转的图片，请先上传或粘贴题目截图。'; renderView('solver'); return false; }
  AI_UI.error = ''; AI_UI.notice = ''; AI_UI.busy = 'load'; AI_UI.answer = ''; AI_UI.answerMeta = ''; AI_UI.stream = '';
  AI_UI.rotation = (AI_UI.rotation + 90) % 360;
  renderView('solver');
  try{
    AI_UI.image = await aiEnhanceImage(AI_UI.rawImage, AI_UI.rotation);
    AI_UI.ocrText = ''; AI_UI.ocrEngine = ''; AI_UI.ocrFixes = []; AI_UI.analysis = null;
    AI_UI.busy = null;
    AI_UI.notice = '图片已旋转 ' + AI_UI.rotation + '°；确认正向无误后直接点「开始深度解答」，AI 会直接读图转写题干。';
    renderView('solver');
    return true;
  }catch(e){
    AI_UI.busy = null; AI_UI.error = '旋转图片失败：' + aiFriendlyError(e); renderView('solver'); return false;
  }
}
async function aiRecognize(){
  /* 可选辅助：把图片转成可编辑文字，仅供文字框参考；解题主路径是 AI 直接读图 */
  if(AI_UI.busy) return false;
  if(!AI_UI.image){ AI_UI.error = '请先粘贴或上传题目图片。'; renderView('solver'); return false; }
  AI_UI.busy = 'ocr'; AI_UI.error = ''; AI_UI.notice = ''; AI_UI.ocrEngine = ''; AI_UI.ocrFixes = [];
  renderView('solver');
  try{
    const res = await aiOcrBackup(AI_UI.image);
    const text = aiStripOcrNotice(res.text);
    if(!text || text.replace(/\s/g, '').length < 2) throw new Error('没有识别出文字，请裁剪题目区域、旋转到正向并保证画面清晰');
    const fixes = Array.isArray(res.fixes) ? res.fixes : [];
    const fixTotal = fixes.reduce((n, f) => n + (Number(f.count) || 0), 0);
    AI_UI.ocrText = text; AI_UI.ocrEngine = res.pass; AI_UI.ocrPasses = res.passes || 1; AI_UI.ocrFixes = fixes;
    AI_UI.analysis = aiInspectQuestion(text);
    SOLVER_UI.text = text; SOLVER_UI.ran = true;
    AI_UI.busy = null;
    AI_UI.notice = 'OCR 备选识别完成：共 ' + text.length + ' 字' + (fixTotal ? '，并自动校正 ' + fixTotal + ' 处公式/符号' : '') + '，已填入左侧文字框。主流程会由视觉模型直接读图，通常更准确；可直接点「开始深度解答」。';
    renderView('solver');
    return true;
  }catch(e){
    AI_UI.busy = null;
    const st = e && e.status;
    const msg = st === 429 ? 'OCR 备选服务当前请求较多（429），可稍后重试；不影响主流程：直接点「开始深度解答」由视觉模型读原图即可。' : ('OCR 备选识别失败：' + aiFriendlyError(e) + '（可直接点「开始深度解答」由视觉模型读原图）');
    AI_UI.error = msg;
    renderView('solver');
    return false;
  }
}
function aiBuildSolvePrompt(q, opts){
  opts = opts || {};
  const text = String(q || '').trim();
  const extra = String(opts.extra || '').trim();
  let a;
  try{ a = aiInspectQuestion(text); }catch(e){ a = null; }
  if(!a || !a.subjectLabel) a = {subjectLabel:'待判断', type:'解答题', subCount:0, level:'—', traits:[], advice:''};
  AI_UI.analysis = a;
  const srcHint = opts.readBy ? `【题干来源】${opts.readBy}。\n\n` : '';
  const multiHint = a.subCount > 1 ? `本题共 ${a.subCount} 个小问，请逐问编号完整作答，每问单独给出结论。\n\n` : '';
  const ask = `${srcHint}${multiHint}【题目】\n${text}\n\n${extra ? '【用户补充文字】\n' + extra + '\n\n' : ''}请直接输出最终定稿，严格只保留三部分：一、解答过程；二、最终答案；三、易错提醒（1–3 条）。只写正式推导，不写草稿、问句、猜测或自我纠正；第一个字符必须是「一」。数学区间题请给出包含解的最紧区间（检查 e、π 等特殊端点），并说明关键函数值的大小比较。`;
  return {analysis:a, ask};
}
async function aiRun(){
  if(AI_UI.busy) return false;
  const ta = document.getElementById('solverText');
  if(ta){ SOLVER_UI.text = ta.value; }
  const q = String(SOLVER_UI.text || '').trim();
  const hasImg = !!AI_UI.image;
  if(!q && !hasImg){
    AI_UI.error = '还没有题目：请上传 / 粘贴题目图片，或在左侧文字框输入题干。';
    AI_UI.notice = '';
    renderView('solver'); return false;
  }
  aiProgressReset();
  try{ localStorage.removeItem('gakao_solver_last_v1'); }catch(e){}
  AI_UI.busy = 'solve';
  AI_UI.error = ''; AI_UI.notice = ''; AI_UI.answer = ''; AI_UI.answerMeta = ''; AI_UI.stream = '';
  AI_UI.lastQuestion = q || ('图片题目' + (AI_UI.imageName ? ' · ' + AI_UI.imageName : ''));
  let waitQuizSub = '';
  if(q){ try{ const pre = aiInspectQuestion(q); if(pre && pre.subject && pre.subject !== 'auto') waitQuizSub = pre.subject; }catch(e){} }
  aiWaitQuizInit(waitQuizSub);
  aiProgressEnter(hasImg ? 'read' : 'solve');
  renderView('solver');
  let lastPaint = 0;
  const paintStream = (content) => {
    /* 生成阶段只显示接收进度，不把未经整理的中间草稿/思考旁白渲染到页面 */
    AI_UI.progressChars = String(content || '').length;
    const now = Date.now();
    if(now - lastPaint < 250) return;
    lastPaint = now;
    const cnt = document.getElementById('aiStreamCount');
    if(cnt) cnt.textContent = String(AI_UI.progressChars);
  };
  let readModel = '';
  try{
    let built = null;
    if(hasImg){
      /* 第一步：把图片直接交给视觉文档大模型读题，并把转写题干显示在左侧便于核对 */
      const visionUrl = await aiVisionImage(AI_UI.image);
      let vr = null, usedOcrFallback = false;
      const cachedRead = aiOcrCacheGet(visionUrl);
      if(cachedRead){
        vr = {text: cachedRead.text, model: cachedRead.model || '已缓存', engine: (cachedRead.engine === 'ocr' || cachedRead.engine === 'OCR 兜底') ? 'ocr' : 'vision'};
        usedOcrFallback = vr.engine !== 'vision';
      } else {
        vr = await aiReadQuestionImage(visionUrl);
        usedOcrFallback = vr.engine !== 'vision';
        aiOcrCacheSet(visionUrl, {text: vr.text, engine: usedOcrFallback ? 'ocr' : 'vision', model: vr.model});
      }
      readModel = vr.model;
      const vtext = vr.text;
      AI_UI.ocrText = vtext; AI_UI.ocrEngine = usedOcrFallback ? 'OCR 兜底' : '视觉直读'; AI_UI.ocrFixes = [];
      SOLVER_UI.text = vtext + (q ? '\n\n【补充】' + q : '');
      SOLVER_UI.ran = true;
      AI_UI.lastQuestion = vtext;
      AI_UI.progressChars = 0;
      aiProgressEnter('solve');
      renderView('solver');
      built = aiBuildSolvePrompt(vtext, {readBy: usedOcrFallback ? ('备用 OCR 通道（' + vr.model + '）转写，已做公式符号规范化') : ('视觉模型 ' + vr.model + ' 直接读取题目图片转写（未经过 OCR）'), extra:q});
    } else {
      built = aiBuildSolvePrompt(q, {});
    }
    const a = built.analysis;
    if(hasImg && AI_UI.waitQuiz && !AI_UI.waitQuiz.subject && a && a.subject && a.subject !== 'auto') AI_UI.waitQuiz.subject = a.subject;
    /* 第二步：把转写后的题干交给 Free-AI 流式生成完整解答（仅展示最终解答，不展示思考过程） */
    const answer = await aiChat([{role:'system', content:AI_SYSTEM_PROMPT}, {role:'user', content:built.ask}], {maxTokens:4096, timeout:190000, onDelta:paintStream});
    let clean = aiFinalCleanSolve(answer);
    if(!clean) throw new Error('模型没有返回正式解答，请重试。');
    /* 第三步：规范解答二次整理，把草稿改写成只有“解答过程 / 最终答案 / 易错提醒”的干净定稿 */
    AI_UI.stream = ''; AI_UI.progressChars = 0;
    aiProgressEnter('polish');
    renderView('solver');
    try{
      const questionForPolish = hasImg ? AI_UI.lastQuestion : q;
      const polished = await aiPolishAnswer(questionForPolish, clean);
      if(polished && polished.length >= 80) clean = aiFinalCleanSolve(polished);
    }catch(pe){ clean = aiFinalCleanSolve(clean); }
    AI_UI.answer = clean;
    AI_UI.stream = ''; AI_UI.phase = '';
    const subjLabel = (a && a.subjectLabel && a.subjectLabel !== '待判断') ? a.subjectLabel : '解答题';
    const srcTag = hasImg ? ((AI_UI.ocrEngine === 'OCR 兜底' ? 'OCR 兜底 ' : '视觉直读 ') + readModel) : '文字题干';
    AI_UI.answerMeta = [subjLabel, a && a.type, (a && a.subCount > 1) ? (a.subCount + ' 小问') : '', srcTag, '规范定稿', new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'})].filter(Boolean).join(' · ');
    if(hasImg) AI_UI.notice = (AI_UI.ocrEngine === 'OCR 兜底')
      ? '视觉读图通道暂时异常，已自动改用文字识别 + AI 语境校正题干（重点修复上下标、根号与分式范围）并填入左侧文字框，可核对修改；AI 已据此生成规范定稿。'
      : '题干已由 AI 视觉模型直接读图转写（未经过传统 OCR）并填入左侧文字框，可核对修改；AI 已据此生成规范定稿（不含思考过程）。';
    aiProgressFinish();
    try{ localStorage.setItem('gakao_solver_last_v1', JSON.stringify({ answer: AI_UI.answer, meta: AI_UI.answerMeta, text: (q || '').slice(0,1500), ts: Date.now() })); }catch(e){}
    AI_UI.busy = null; AI_UI.scrollToAnswer = true;
    renderView('solver');
    return true;
  }catch(e){
    aiProgressReset();
    AI_UI.busy = null; AI_UI.phase = ''; AI_UI.error = (hasImg && e && e.isVision ? '' : '解答失败：') + aiFriendlyError(e); AI_UI.stream = '';
    renderView('solver');
    return false;
  }
}
function aiRestoreLastSession(){
  if(AI_UI.answer || AI_UI.busy || AI_UI.error) return;
  try{
    const raw = localStorage.getItem('gakao_solver_last_v1'); if(!raw) return;
    const o = JSON.parse(raw);
    if(o && typeof o.answer === 'string' && o.answer.length > 20){
      AI_UI.answer = o.answer; AI_UI.answerMeta = o.meta || ''; AI_UI.lastQuestion = o.text || '';
      if(o.text && (!SOLVER_UI.text || !SOLVER_UI.ran)){ SOLVER_UI.text = o.text; SOLVER_UI.ran = true; }
    }
  }catch(e){}
}
function aiCopyAnswer(){
  const text = AI_UI.answer || ''; if(!text){ toast('还没有可复制的解答', 'flag'); return true; }
  const done = () => toast('已复制解答到剪贴板', 'check');
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => aiFallbackCopy(text, done));
  } else aiFallbackCopy(text, done);
  return true;
}
function aiFallbackCopy(text, done){
  try{
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done();
  }catch(e){ toast('复制失败，请手动选择文字复制', 'flag'); }
}
function handleAIClick(el, action){
  if(!action || action.indexOf('ai-') !== 0) return false;
  if(action === 'ai-pick-image'){
    const f = document.getElementById('aiFile'); if(f && !AI_UI.busy) f.click(); return true;
  }
  if(action === 'ai-clear-all'){
    if(AI_UI.busy) return true;
    try{ localStorage.removeItem('gakao_solver_last_v1'); }catch(e){}
    aiProgressReset();
    SOLVER_UI.text = ''; SOLVER_UI.ran = true; SOLVER_UI.model = null; SOLVER_UI.params = null; SOLVER_UI.result = null; SOLVER_UI.missing = [];
    if(typeof SOLVERX !== 'undefined'){ SOLVERX.result = null; SOLVERX.lastSubject = null; }
    AI_UI.image = ''; AI_UI.rawImage = ''; AI_UI.rotation = 0; AI_UI.imageName = '';
    AI_UI.ocrText = ''; AI_UI.ocrEngine = ''; AI_UI.ocrFixes = []; AI_UI.analysis = null;
    AI_UI.answer = ''; AI_UI.answerMeta = ''; AI_UI.stream = ''; AI_UI.phase = ''; AI_UI.error = ''; AI_UI.notice = ''; AI_UI.lastQuestion = '';
    renderView('solver'); return true;
  }
  if(action === 'ai-clear-image'){
    if(AI_UI.busy) return true;
    AI_UI.image = ''; AI_UI.rawImage = ''; AI_UI.rotation = 0; AI_UI.imageName = '';
    AI_UI.ocrText = ''; AI_UI.ocrEngine = ''; AI_UI.ocrFixes = []; AI_UI.analysis = null; AI_UI.error = ''; AI_UI.notice = '已移除图片，文字题干保留在左侧文字框，可继续修改或解答。';
    renderView('solver'); return true;
  }
  if(action === 'ai-rotate-image'){ aiRotateImage(); return true; }
  if(action === 'ai-ocr'){ aiRecognize(); return true; }
  if(action === 'ai-run'){ aiRun(); return true; }
  if(action === 'ai-wait-answer'){ aiWaitQuizAnswer(el.dataset.index); return true; }
  if(action === 'ai-wait-next'){ if(!AI_UI.waitQuiz) return true; aiWaitQuizNext(); aiWaitQuizSync(); return true; }
  if(action === 'ai-symbol'){
    const sym = el.dataset.sym || '';
    const ta = document.getElementById('solverText');
    if(ta){
      const start = typeof ta.selectionStart === 'number' ? ta.selectionStart : ta.value.length;
      const end = typeof ta.selectionEnd === 'number' ? ta.selectionEnd : ta.value.length;
      ta.value = ta.value.slice(0, start) + sym + ta.value.slice(end);
      SOLVER_UI.text = ta.value; SOLVER_UI.ran = true;
      ta.focus();
      const pos = start + sym.length;
      try{ ta.setSelectionRange(pos, pos); }catch(e){}
    } else {
      SOLVER_UI.text = String(SOLVER_UI.text || '') + sym;
    }
    return true;
  }
  if(action === 'ai-copy'){ return aiCopyAnswer(); }
  if(action === 'ai-clear-answer'){
    AI_UI.answer = ''; AI_UI.answerMeta = ''; AI_UI.error = ''; AI_UI.notice = '';
    renderView('solver'); return true;
  }
  return false;
}

/* ---- app-ask.js ---- */
/* ===== 全站「问AI · 实时答疑」抽屉 ===== */
const ASK_STORE_KEY = 'shijie_ask_ai_v1';
const ASK_SYSTEM_PROMPT = `你是「GaKaOO」高考复习站里的“问AI”实时答疑老师，面向中国高三学生，熟悉语文、数学、英语、物理、化学、生物、地理七科的高考要求。
回答原则：
1. 直接回答，先给结论再解释。不要输出思考过程、草稿、自我纠正，也不要用“好的，我来……”之类的铺垫开头。即使题目很难，也只呈现整理好的最终讲解；禁止出现“嗯”“用户问的是”“让我想想”“我们需要”“好的，我来分析”“题目要求我们”等内部独白，回答的第一个字就要是最终结论或答案。
2. 按问题类型调整：
   - 概念没懂：用“一句话结论 → 为什么 → 高考怎么考/易错点 → 最小例子”的顺序讲清楚，必要时换一个生活化类比。
   - 题目没思路：若学生只要求提示，只给关键切入点、下一步做什么，不要直接报最终答案；若学生要求详细讲解，再完整分步讲解。
   - 记忆/方法/计划：给 1—3 条马上能执行的做法，条理清楚，不讲空泛鸡汤。
   - 语文/英语：给规范表达、答题模板或可直接背诵的版本，并指出易混点。
3. 数学、物理、化学公式使用纯文本 Unicode 符号：x²、x³、√、∑、∫、π、θ、Δ、≤、≥、≠、∈、∞、α、β 等。不要使用 LaTeX（不要出现 $、\\frac、\\sqrt、\\begin）。分式写成 a/b，根号覆盖范围用括号交代清楚，例如 √(x²+1)、(−∞, 0)∪(1, +∞)。
4. 使用简洁的 Markdown：短标题、编号、加粗、必要时表格；一般 250—700 字，复杂问题可以更长，但不要啰嗦。
5. 不确定的内容要说明“以教材/题目原文为准”，不要编造。遇到焦虑、失眠、考试压力，先共情，再给具体可执行的调节办法；不替代专业心理帮助。
6. 如果用户消息中有【当前页面上下文】，结合上下文作答，但不要整段复述题干；如果学生没要求直接给答案，先用启发式提示引导。`;

const ASK_SYMBOLS = ['√', '∑', '∫', 'π', 'θ', 'α', 'β', 'Δ', '≤', '≥', '≠', '∈', '∞', '²', '³', '×', '÷', '±', '→', '∴'];

function askClip(s, n){
  s = String(s == null ? '' : s);
  return s.length > n ? s.slice(0, n) + '…' : s;
}

function askLoadHistory(){
  try{
    const raw = localStorage.getItem(ASK_STORE_KEY);
    if(!raw) return [];
    const arr = JSON.parse(raw);
    if(!Array.isArray(arr)) return [];
    return arr.filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string').slice(-24);
  }catch(e){ return []; }
}

const ASK = {
  open: false,
  messages: askLoadHistory(),
  busy: false,
  phase: '',
  stream: '',
  error: '',
  context: null,
  turnStart: 0,
  image: '',
  imageName: '',
  token: 0,
  draft: '',
  retry: null,
  pendingImage: null,
  symbols: false,
  lastFocus: null
};
let askBooted = false;

function askSave(){
  try{
    const slim = ASK.messages.slice(-24).map(m => {
      const o = { role: m.role, text: askClip(m.text, 6000), ts: m.ts || 0 };
      if(m.role === 'user'){
        if(m.apiText) o.apiText = askClip(m.apiText, 6500);
        if(m.hasImage) o.hasImage = true;
        if(m.transcript) o.transcript = askClip(m.transcript, 3000);
      }
      if(m.stopped) o.stopped = true;
      return o;
    });
    localStorage.setItem(ASK_STORE_KEY, JSON.stringify(slim));
  }catch(e){}
}

/* ---------- 上下文构造 ---------- */
function askCtxForQuestion(q){
  const s = SUBJECT_MAP[q.subject] || { name: q.subject || '高中' };
  const opts = q.options && q.options.length
    ? '\n选项：' + q.options.map((o, i) => `${(typeof LETTERS !== 'undefined' && LETTERS[i]) || String.fromCharCode(65 + i)}. ${o}`).join('；')
    : '';
  let ans = '';
  try{ ans = formatBankAnswer(q); }catch(e){ ans = String(q.answer == null ? '' : q.answer); }
  const detail = [
    `学科：${s.name}；题型：${typeof typeLabel==='function'?typeLabel(q.type):(q.type || '题目')}；难度：${q.difficulty || '未标注'}；知识点：${q.kp || '综合'}；来源：${q.origin || q.source || '站内题库'}`,
    `题目：\n${askClip(q.stem, 2600)}${opts}`,
    `参考答案：${askClip(ans, 1200)}`,
    `解析：${askClip(q.explanation || '暂无', 2200)}`,
    q.tip ? `破题提示：${askClip(q.tip, 500)}` : ''
  ].filter(Boolean).join('\n');
  return {
    label: `${s.name} · ${q.kp || '题目答疑'}`,
    detail,
    source: 'question',
    chips: ['这道题怎么入手？先给我一点提示', '请分步详细讲解这道题', '这道题最容易错在哪？', '给我一道同考点的变式题'],
    followups: ['这道题还有其他解法吗？', '我卡住的那一步能再讲讲吗？', '给我一道同考点变式题练练', '帮我总结这类题的通用步骤']
  };
}

function askCtxForKnowledge(k){
  const s = SUBJECT_MAP[k.subject] || { name: k.subject || '高中' };
  const core = (k.core || []).map(c => `· ${c.h}：${c.p}`).join('\n');
  const detail = [
    `知识点：${k.title}（${s.name} · ${k.tag || ''}）`,
    `一句话导语：${k.lead || ''}`,
    core ? `核心讲解：\n${core}` : '',
    k.formulas && k.formulas.length ? `关键公式：\n${k.formulas.join('\n')}` : '',
    k.pitfalls && k.pitfalls.length ? `易错点：\n${k.pitfalls.map(p => '· ' + p).join('\n')}` : '',
    k.exam ? `高考链接：${k.exam}` : '',
    k.explain ? `详细讲解：${k.explain}` : '',
    k.memory ? `记忆口诀：${k.memory}` : ''
  ].filter(Boolean).join('\n');
  return {
    label: `${s.name} · ${k.title}`,
    detail: askClip(detail, 3800),
    source: 'knowledge',
    chips: ['用最通俗的话把「' + askClip(k.title, 16) + '」讲一遍', '这个知识点高考通常怎么考？', '出 2 道小题考考我', '帮我编一个好记的口诀'],
    followups: ['再举一个生活化的例子', '这个知识点和什么容易混淆？', '给我一道变式题练练', '帮我总结成 3 句话']
  };
}

function askCtxForHot(h, sid){
  const s = SUBJECT_MAP[sid || h.subject] || { name: '高中' };
  const detail = [
    `高频考点：${h.name}（${s.name}，热度 ${h.heat || '—'}/5）`,
    `常见题型：${h.forms || ''}`,
    `命题趋势：${h.trend || ''}`,
    `拿分动作：${h.action || ''}`,
    h.why ? `为什么高频：${h.why}` : '',
    h.trap ? `常见失分陷阱：${h.trap}` : '',
    h.example ? `真题示例：${h.example}` : '',
    h.detail ? `详细讲解：${h.detail}` : ''
  ].filter(Boolean).join('\n');
  return {
    label: `${s.name} · 高频考点「${h.name}」`,
    detail: askClip(detail, 3600),
    source: 'hot',
    chips: ['这个考点一般怎么命题？', '给我一个通用答题模板', '这个考点最容易丢分在哪？', '出 1 道题现场练一下'],
    followups: ['再帮我细化一下答题步骤', '能举个高考真题的例子吗？', '给我一道变式题', '帮我总结成 3 句口诀']
  };
}

function askCtxForCard(card){
  const s = SUBJECT_MAP[card.subject] || { name: '高中' };
  const detail = [
    `复习卡片 · ${s.name} · ${card.tag || ''}`,
    `问题：${card.front || ''}`,
    `参考答案：${card.back || ''}`,
    card.anchor ? `记忆锚点：${card.anchor}` : '',
    card.detail ? `详细解释：${card.detail}` : ''
  ].filter(Boolean).join('\n');
  return {
    label: `${s.name} · 复习卡片「${askClip(card.front, 18)}」`,
    detail: askClip(detail, 2800),
    source: 'card',
    chips: ['这张卡片怎么记最牢？', '帮我编一个好记的口诀', '这个知识点容易和什么混淆？', '出 1 道题考考我'],
    followups: ['换个更简单的记法', '为什么会容易混淆？', '给我一道同类题']
  };
}

function askCtxForMistake(q, meta){
  const s = SUBJECT_MAP[q.subject] || { name: '高中' };
  let ans = '';
  try{ ans = formatBankAnswer(q); }catch(e){ ans = String(q.answer == null ? '' : q.answer); }
  const opts = q.options && q.options.length
    ? '\n选项：' + q.options.map((o, i) => `${(typeof LETTERS !== 'undefined' && LETTERS[i]) || String.fromCharCode(65 + i)}. ${o}`).join('；')
    : '';
  const detail = [
    `错题 · ${s.name} · ${q.kp || '综合'}`,
    `题目：\n${askClip(q.stem, 2400)}${opts}`,
    `正确答案：${askClip(ans, 1000)}`,
    `原解析：${askClip(q.explanation || '', 1800)}`,
    meta && meta.cause ? `学生标记的错因：${meta.cause}` : '',
    meta && meta.note ? `学生订正笔记：${askClip(meta.note, 500)}` : ''
  ].filter(Boolean).join('\n');
  return {
    label: `${s.name} · 错题精讲`,
    detail,
    source: 'mistake',
    chips: ['我为什么做错了？问题出在哪一步？', '这类题的通用步骤是什么？', '给我一道同类变式题', '帮我编一句不再犯错的提醒'],
    followups: ['我可能还漏了哪个易错点？', '换个更简单的讲法', '给我一道同类题巩固']
  };
}

function askCurrentCard(){
  try{
    if(typeof getCardDeck !== 'function' || typeof cardsUI === 'undefined') return null;
    const deck = getCardDeck();
    return deck && deck.length ? deck[cardsUI.index] : null;
  }catch(e){ return null; }
}

function askCurrentHot(){
  try{
    const list = HOT.filter(h => h.subject === hotUI.subject);
    return list[hotUI.active] || null;
  }catch(e){ return null; }
}

function askPageContext(){
  try{
    const route = typeof currentView === 'string' ? currentView : '';
    if(route === 'knowledge'){
      if(typeof knowledgeUI !== 'undefined' && knowledgeUI.openId){
        const k = KNOWLEDGE.find(x => x.id === knowledgeUI.openId);
        if(k) return askCtxForKnowledge(k);
      }
      if(typeof knowledgeUI !== 'undefined' && knowledgeUI.subject !== 'all'){
        const s = SUBJECT_MAP[knowledgeUI.subject];
        if(s) return {
          label: `${s.name} · 知识梳理`,
          detail: `学生正在浏览 ${s.name} 知识点列表。${s.desc || ''}。复习重点：${s.focus || ''}。`,
          source: 'page',
          chips: ['这个学科最该先复习哪几块？', '帮我排一个本学科复习顺序', '怎么用思维导图串联这个学科？', '这个学科最容易丢分在哪？'],
          followups: ['再具体说说第一步怎么做', '给我一个 20 分钟的小任务', '推荐先刷哪类题']
        };
      }
    }
    if(route === 'hot'){
      const h = askCurrentHot();
      if(h) return askCtxForHot(h);
    }
    if(route === 'cards'){
      const c = askCurrentCard();
      if(c) return askCtxForCard(c);
    }
    if(route === 'bank' && typeof bankUI !== 'undefined'){
      const focused = bankUI.focusId && typeof BANK !== 'undefined' ? BANK.find(x => x.id === bankUI.focusId) : null;
      if(focused) return askCtxForQuestion(focused);
      const sid = bankUI.subject;
      const s = (sid && sid !== 'all' && SUBJECT_MAP[sid]) ? SUBJECT_MAP[sid] : null;
      if(s || sid === 'all'){
        const name = s ? s.name : '全科';
        const typeText = bankUI.type === 'all' ? '不限' : (typeof typeLabel === 'function' ? typeLabel(bankUI.type) : (bankUI.type || '不限'));
        const diffText = bankUI.difficulty === 'all' ? '不限' : (bankUI.difficulty || '不限');
        const sourceText = bankUI.source === 'all' ? '不限' : (bankUI.source || '不限');
        const regionText = bankUI.region === 'all' ? '不限' : (bankUI.region || '不限');
        const statusMap = { all: '不限', todo: '未做', wrong: '错题 / 待巩固', done: '已掌握', bookmarked: '已收藏' };
        const statusText = statusMap[bankUI.status] || bankUI.status || '不限';
        const kw = String(bankUI.query || '').trim();
        return {
          label: `${name} · 题库筛选`,
          detail: `学生正在按条件浏览${name}题库。当前筛选：来源 ${sourceText}，地区 ${regionText}，题型 ${typeText}，难度 ${diffText}，作答状态 ${statusText}${kw ? `，搜索关键词“${kw}”` : ''}。`,
          source: 'page',
          chips: ['根据我的情况，下一步该练哪类题？', '这科有哪些必考题型？', '给我一个 15 分钟刷题计划', '正确率总上不去怎么办？'],
          followups: ['再详细一点', '给我一道变式题', '帮我总结这类题的套路']
        };
      }
    }
    if(route === 'maps' && typeof mapUI !== 'undefined' && SUBJECT_MAP[mapUI.subject]){
      const s = SUBJECT_MAP[mapUI.subject];
      return {
        label: `${s.name} · 思维导图`,
        detail: `学生正在看 ${s.name} 的思维导图。${s.desc || ''}。复习重点：${s.focus || ''}。`,
        source: 'page',
        chips: ['帮我理清这科的主干逻辑', '哪些分支最容易混淆？', '怎么把导图变成答题框架？', '这个学科先学哪一块？'],
        followups: ['能举个例子吗？', '再说得具体一点', '给我一道综合题']
      };
    }
    if(route === 'lab'){
      return {
        label: '互动实验室',
        detail: '学生正在使用站内互动实验室（数学/物理/化学/生物/地理/语文/英语工具）。',
        source: 'page',
        chips: ['这个实验背后的原理是什么？', '高考会怎么考这个知识点？', '帮我用一个生活中的例子解释', '给我一道相关练习题'],
        followups: ['再讲简单一点', '举一个高考题例子', '我该怎么记住它？']
      };
    }
    if(route === 'solver'){
      return {
        label: 'AI 解题工坊',
        detail: '学生正在使用整题深度解答工坊（支持输入或上传题目图片）。',
        source: 'page',
        chips: ['完整解答和快速答疑有什么区别？', '怎么把一道压轴题拆成小问？', '考试时如何检查计算？', '怎么避免看懂了却不会做？'],
        followups: ['再具体讲讲', '给我一个可执行的步骤', '举个例子']
      };
    }
    if(route === 'mistakes'){
      return {
        label: '错题本复盘',
        detail: '学生正在查看错题本与错因统计。',
        source: 'page',
        chips: ['帮我制定错题复盘计划', '错题总是一错再错怎么办？', '怎么给错题归类？', '只做错题能够提分吗？'],
        followups: ['再给一个更具体的安排', '如果时间不够怎么办？', '举个今天的例子']
      };
    }
  }catch(e){}
  return null;
}

function askSnapshot(){
  let text = '【学生当前学习状态（供你因材施教，不必在回答中逐条复述）】';
  try{
    const today = typeof todayActivity === 'function' ? todayActivity() : null;
    const due = typeof dueCards === 'function' ? dueCards().length : 0;
    const streak = typeof computeStreak === 'function' ? computeStreak() : 0;
    const doneToday = today && today.qids ? today.qids.length : 0;
    const st = (typeof S !== 'undefined' && S.qstate) ? S.qstate : {};
    const wrong = [];
    const by = {};
    if(typeof BANK !== 'undefined' && BANK.length){
      BANK.forEach(q => {
        const x = st[q.id];
        if(x && (x.status === 'wrong' || x.status === 'review')){ wrong.push(q); by[q.subject] = (by[q.subject] || 0) + 1; }
      });
    } else {
      for(const id of Object.keys(st)){
        const x = st[id];
        if(x && (x.status === 'wrong' || x.status === 'review')){
          const sid = typeof bankSubjectFromId === 'function' ? bankSubjectFromId(id) : '';
          if(sid) by[sid] = (by[sid] || 0) + 1;
          wrong.push({id, subject:sid});
        }
      }
    }
    const weak = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([sid, n]) => `${(SUBJECT_MAP[sid] && SUBJECT_MAP[sid].name) || sid} ${n} 道`).join('、');
    const readKn = (typeof S !== 'undefined' && S.read) ? Object.keys(S.read).length : 0;
    text += `今天已完成 ${doneToday} 道题；错题本待订正 ${wrong.length} 道${weak ? '（主要分布：' + weak + '）' : ''}；记忆卡片到期 ${due} 张；已读知识点 ${readKn} 个；连续学习 ${streak} 天。`;
  }catch(e){ text += '暂时无法读取学习状态。'; }
  return text;
}

function askBuildApiText(text, ctx){
  let out = String(text || '').trim();
  if(ctx && ctx.detail){
    out += `\n\n【当前页面上下文（仅供你参考，不要在回答里照抄）】\n主题：${ctx.label || '当前页面'}\n${askClip(ctx.detail, 3400)}`;
  }
  return out;
}

function askBuildMessages(){
  const hist = ASK.messages.filter(m => m.role === 'user' || m.role === 'assistant');
  const sliced = hist.slice(-16);
  const msgs = [{ role: 'system', content: ASK_SYSTEM_PROMPT + '\n\n' + askSnapshot() + '\n\n【本次输出硬性要求】只输出给学生的最终回答，从结论或答案直接开始；不要出现“嗯、用户问的是、让我分析、我们需要、好的，我来”等任何思考过程或铺垫。' }];
  let start = 0;
  if(sliced.length > 12){ start = sliced.length - 12; if(sliced[start].role === 'assistant' && start > 0) start--; }
  for(let i = start; i < sliced.length; i++){
    const m = sliced[i];
    msgs.push({ role: m.role, content: m.role === 'user' ? (m.apiText || m.text || '') : (m.text || '') });
  }
  return msgs;
}

function askFriendlyError(e){
  let m = '';
  try{ m = aiFriendlyError(e); }catch(err){ m = String((e && e.message) || e || '回答失败'); }
  m = m.replace(/「开始深度解答」/g, '「发送」')
       .replace(/左侧文字框/g, '输入框')
       .replace(/切到「本地模型与作图」[^。；]*/g, '也可以先到「AI 解题工坊」用本地学科引擎核对')
       .replace(/「本地模型与作图」/g, '「AI 解题工坊」');
  return m.length > 260 ? m.slice(0, 260) + '…' : m;
}

/* ---------- 渲染 ---------- */
function askHTMLMessages(){
  let html = '';
  if(!ASK.messages.length && !ASK.busy){
    html = `
      <div class="ask-welcome">
        <span class="ask-welcome-ico">${ic('sparkles', 24)}</span>
        <h3>卡住了？直接问。</h3>
        <p>概念没懂、题目没思路、作文不会改、计划排不开……都可以问。回答会像打字一样实时出现，还能接着追问。</p>
        <div class="ask-welcome-tags"><span>概念秒讲</span><span>题目点拨</span><span>记忆口诀</span><span>复习规划</span></div>
        <p class="ask-welcome-tip">${ic('shield', 13)} 支持文字、粘贴或上传题目图片；对话只保存在这台设备上。</p>
      </div>`;
  } else {
    html += ASK.messages.map((m, i) => askMsgHTML(m, i)).join('');
  }
  if(ASK.busy) html += askStreamHTML();
  return html;
}

function askMsgHTML(m, idx){
  if(m.role === 'user'){
    const body = m.text ? mathHTML(m.text) : '请看这道题。';
    return `<div class="ask-msg ask-msg-user" data-idx="${idx}">
      <div class="ask-msg-wrap">
        <div class="ask-bubble">${body}${m.hasImage ? `<span class="ask-img-tag">${ic('layers', 12)} 附题目图片</span>` : ''}${m.transcript ? `<details class="ask-transcript"><summary>查看图片转写</summary><pre>${esc(m.transcript)}</pre></details>` : ''}</div>
        <div class="ask-msg-meta">${m.ts ? fmtClock(m.ts) : '刚刚'}</div>
      </div>
    </div>`;
  }
  const actions = `<div class="ask-msg-actions">
      <button type="button" data-ask-action="copy" data-idx="${idx}">${ic('copy', 12)} 复制</button>
    </div>`;
  return `<div class="ask-msg ask-msg-ai${m.stopped ? ' is-stopped' : ''}" data-idx="${idx}">
    <span class="ask-mini-avatar">AI</span>
    <div class="ask-msg-wrap">
      <div class="ask-bubble"><div class="ask-msg-body ai-answer-body">${aiMarkdown(m.text || '')}</div>${actions}</div>
      <div class="ask-msg-meta">问AI${m.stopped ? ' · 已停止生成' : ''} · ${m.ts ? fmtClock(m.ts) : ''}</div>
    </div>
  </div>`;
}

function askStreamHTML(){
  const label = ASK.phase === 'vision' ? '正在识别题目图片…' : (ASK.phase === 'wait' ? '正在连接答疑通道…' : '正在思考，马上回答…');
  const body = ASK.stream ? aiMarkdown(ASK.stream) : `<span class="ask-typing"><i></i><i></i><i></i></span>`;
  return `<div class="ask-msg ask-msg-ai is-streaming" id="askStreamMsg">
    <span class="ask-mini-avatar">AI</span>
    <div class="ask-msg-wrap">
      <div class="ask-bubble"><div class="ask-msg-body ai-answer-body" id="askStreamBody">${body}</div></div>
      <div class="ask-msg-meta" id="askStreamMeta">${label}</div>
    </div>
  </div>`;
}

function askChipList(){
  if(ASK.busy) return [];
  const ctx = ASK.context;
  if(ASK.messages.length === 0 || ASK.messages.length <= ASK.turnStart){
    if(ctx && ctx.chips && ctx.chips.length) return ctx.chips.slice(0, 4);
    return ['帮我安排今天接下来的复习', '这道题没思路，怎么切入？', '给我一个快速记忆口诀', '一考试就紧张怎么调整？'];
  }
  if(ctx && ctx.followups && ctx.followups.length) return ctx.followups.slice(0, 4);
  return ['换个更通俗的说法', '再举一个例子', '给我一道变式题练练', '帮我总结成 3 句话'];
}

function askRenderContext(){
  const el = document.getElementById('askContext'); if(!el) return;
  const c = ASK.context;
  if(!c){ el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<div class="ask-ctx-card"><span class="ask-ctx-ico">${ic('pin', 13)}</span><div><small>正在围绕</small><b>${esc(c.label || '当前页面')}</b></div><button type="button" data-ask-action="clear-context" aria-label="移除当前上下文" title="不带上当前页面内容">×</button></div>`;
}

function askRenderMessages(){
  const box = document.getElementById('askMessages'); if(!box) return;
  box.innerHTML = askHTMLMessages();
  box.scrollTop = box.scrollHeight;
}

function askRenderChips(){
  const el = document.getElementById('askChips'); if(!el) return;
  const chips = askChipList();
  if(!chips.length){ el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = chips.map(q => `<button type="button" class="ask-chip" data-ask-action="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('');
}

function askRenderAttach(){
  const el = document.getElementById('askAttachPreview'); if(!el) return;
  if(!ASK.image){ el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<div class="ask-attach-item"><img src="${ASK.image}" alt="待提问的题目图片"><div><b>${esc(ASK.imageName || '题目图片')}</b><span>发送后先识别题目，再实时解答</span></div><button type="button" data-ask-action="remove-image" aria-label="移除图片">×</button></div>`;
}

function askRenderSymbols(){
  const el = document.getElementById('askSymbols'); if(!el) return;
  el.hidden = !ASK.symbols;
  const btn = document.getElementById('askSymToggle');
  if(btn){ btn.classList.toggle('on', ASK.symbols); btn.setAttribute('aria-expanded', ASK.symbols ? 'true' : 'false'); }
}

function askSyncStatus(){
  const st = document.getElementById('askStatusText'); const dot = document.getElementById('askStatusDot');
  if(!st) return;
  if(ASK.busy){ st.textContent = ASK.phase === 'vision' ? '正在识别图片…' : '正在实时回答…'; if(dot) dot.className = 'ask-dot busy'; }
  else if(ASK.error){ st.textContent = '通道有点忙，可点重试'; if(dot) dot.className = 'ask-dot warn'; }
  else { st.textContent = '在线 · 实时答疑'; if(dot) dot.className = 'ask-dot'; }
}

function askSyncComposer(){
  const send = document.getElementById('askSend');
  if(send){
    send.textContent = ASK.busy ? '停止' : '发送';
    send.classList.toggle('is-stop', ASK.busy);
    send.setAttribute('aria-label', ASK.busy ? '停止生成' : '发送问题');
  }
  askRenderAttach(); askRenderSymbols(); askSyncStatus();
}

function askRenderAll(){
  askRenderContext();
  askRenderMessages();
  askRenderChips();
  askSyncComposer();
  const err = document.getElementById('askError');
  if(err){
    if(ASK.error && !ASK.busy){
      err.hidden = false;
      err.innerHTML = `<div class="ask-err-box">${ic('flag', 14)}<div><b>${esc(ASK.error)}</b>${ASK.retry ? '<button type="button" class="ask-retry-btn" data-ask-action="retry">重试</button>' : ''}</div></div>`;
    } else { err.hidden = true; err.innerHTML = ''; }
  }
}

function askScrollBottom(){
  const box = document.getElementById('askMessages'); if(box) box.scrollTop = box.scrollHeight;
}

function askPaintStream(visible){
  const body = document.getElementById('askStreamBody');
  if(!body) return;
  const box = document.getElementById('askMessages');
  const near = box ? (box.scrollHeight - box.scrollTop - box.clientHeight < 180) : true;
  body.innerHTML = visible ? aiMarkdown(visible) : '<span class="ask-typing"><i></i><i></i><i></i></span>';
  const meta = document.getElementById('askStreamMeta'); if(meta) meta.textContent = '正在实时回答…';
  if(box && near) box.scrollTop = box.scrollHeight;
}

function askAutoGrow(ta){
  if(!ta) return;
  try{
    ta.style.height = 'auto';
    ta.style.height = Math.min(132, Math.max(42, ta.scrollHeight)) + 'px';
  }catch(e){}
}

/* ---------- 交互动作 ---------- */
function askInject(){
  if(document.getElementById('askDrawer')) return;
  const root = document.createElement('div');
  root.id = 'askRoot';
  root.innerHTML = `
    <div class="ask-scrim" id="askScrim" hidden></div>
    <aside class="ask-drawer" id="askDrawer" role="dialog" aria-modal="true" aria-label="问AI 实时答疑" aria-hidden="true">
      <header class="ask-head">
        <div class="ask-brand">
          <span class="ask-brand-ico">${ic('sparkles', 19)}</span>
          <div><b>问AI <em>实时答疑</em></b><span class="ask-status"><i class="ask-dot" id="askStatusDot"></i><span id="askStatusText">在线 · 实时答疑</span></span></div>
        </div>
        <div class="ask-head-actions">
          <button type="button" class="ask-hbtn" data-ask-action="solver" title="整题深解去 AI 解题工坊">${ic('layers', 14)}<span>整题深解</span></button>
          <button type="button" class="ask-hbtn" data-ask-action="clear" title="清空当前对话">${ic('rotate', 14)}<span>清空</span></button>
          <button type="button" class="ask-close" data-ask-action="close" aria-label="关闭问AI">×</button>
        </div>
      </header>
      <div class="ask-context" id="askContext" hidden></div>
      <div class="ask-messages" id="askMessages" aria-live="polite"></div>
      <div class="ask-error" id="askError" hidden></div>
      <div class="ask-chips" id="askChips" aria-label="快捷问题"></div>
      <div class="ask-compose">
        <div class="ask-attach-preview" id="askAttachPreview" hidden></div>
        <div class="ask-symbols" id="askSymbols" hidden>${ASK_SYMBOLS.map(s => `<button type="button" data-ask-action="sym" data-sym="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        <div class="ask-input-wrap">
          <textarea id="askInput" rows="1" placeholder="问概念、问题目思路、问计划……" aria-label="输入要问 AI 的问题"></textarea>
          <button type="button" class="ask-send" id="askSend" aria-label="发送问题">发送</button>
        </div>
        <div class="ask-compose-bar">
          <div class="ask-compose-tools">
            <button type="button" class="ask-tool" data-ask-action="pick-image" title="上传题目图片">${ic('layers', 14)} 题目图片</button>
            <button type="button" class="ask-tool" id="askSymToggle" data-ask-action="toggle-symbols" aria-expanded="false" title="插入数学符号">∑ 符号</button>
          </div>
          <span class="ask-compose-hint">Enter 发送 · Shift+Enter 换行</span>
        </div>
        <div class="ask-foot-note">回答仅供学习参考，请以教材和题目原文为准 · 支持直接粘贴截图</div>
      </div>
    </aside>
    <button type="button" class="ask-fab" id="askFab" data-ask-open aria-label="打开问AI 实时答疑">
      <span class="ask-fab-ico">${ic('sparkles', 18)}</span><span class="ask-fab-label">问AI</span><span class="ask-fab-live"></span>
    </button>
    <input type="file" id="askFile" accept="image/*" hidden>`;
  document.body.appendChild(root);
}

function askResizeAndScroll(){
  const input = document.getElementById('askInput');
  if(input){ askAutoGrow(input); }
}

function askOpen(context, opts){
  opts = opts || {};
  askInject();
  if(typeof closeSearch === 'function'){ try{ closeSearch(); }catch(e){} }
  if(typeof closeExt === 'function'){ try{ closeExt(); }catch(e){} }
  const newCtx = context !== undefined ? context : askPageContext();
  const oldLabel = ASK.context && ASK.context.label;
  const newLabel = newCtx && newCtx.label;
  if(newLabel !== oldLabel){
    ASK.context = newCtx || null;
    ASK.turnStart = ASK.messages.length;
  } else if(newCtx){
    ASK.context = newCtx;
  }
  ASK.open = true;
  ASK.lastFocus = document.activeElement;
  const drawer = document.getElementById('askDrawer');
  const scrim = document.getElementById('askScrim');
  const fab = document.getElementById('askFab');
  if(scrim) scrim.hidden = false;
  if(drawer){ drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
  if(fab) fab.classList.add('is-hidden');
  document.body.classList.add('ask-open');
  document.querySelectorAll('[data-ask-open]').forEach(b => { if(!b.classList.contains('ask-fab')) b.classList.add('is-active'); });
  askRenderAll();
  const input = document.getElementById('askInput');
  if(input){
    if(opts.draft != null){ ASK.draft = String(opts.draft); input.value = ASK.draft; }
    else if(input.value !== ASK.draft){ input.value = ASK.draft || ''; }
    setTimeout(() => { try{ input.focus(); }catch(e){} askResizeAndScroll(); }, 60);
  }
}

function askClose(){
  if(!ASK.open) return;
  ASK.open = false;
  const drawer = document.getElementById('askDrawer');
  const scrim = document.getElementById('askScrim');
  const fab = document.getElementById('askFab');
  if(drawer){ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
  if(fab) fab.classList.remove('is-hidden');
  document.body.classList.remove('ask-open');
  document.querySelectorAll('[data-ask-open]').forEach(b => b.classList.remove('is-active'));
  setTimeout(() => { if(!ASK.open && scrim) scrim.hidden = true; }, 260);
  try{ if(ASK.lastFocus && ASK.lastFocus.focus) ASK.lastFocus.focus(); }catch(e){}
}

async function askRequest(token, msg){
  let lastPaint = 0;
  const onDelta = (content) => {
    if(token !== ASK.token) return;
    const vis = aiVisibleStream(content || '', 'ask');
    ASK.stream = vis;
    const now = Date.now();
    if(now - lastPaint < 65) return;
    lastPaint = now;
    askPaintStream(vis);
  };
  try{
    const msgs = askBuildMessages();
    const raw = await aiChat(msgs, { maxTokens: 1800, timeout: 120000, temperature: 0.35, onDelta });
    if(token !== ASK.token) return false;
    const clean = aiCleanLatex(aiStripThinking(aiStripFence(raw)));
    if(!clean) throw new Error('模型暂时没有返回有效回答，请点重试。');
    ASK.messages.push({ role: 'assistant', text: clean, ts: Date.now() });
    ASK.busy = false; ASK.phase = ''; ASK.stream = ''; ASK.error = ''; ASK.retry = null;
    askSave();
    askRenderAll();
    const input = document.getElementById('askInput');
    if(input && ASK.open){ try{ input.focus(); }catch(e){} }
    return true;
  }catch(e){
    if(token !== ASK.token) return false;
    ASK.busy = false; ASK.phase = ''; ASK.stream = '';
    ASK.error = askFriendlyError(e);
    ASK.retry = { msg };
    askRenderAll();
    return false;
  }
}

async function askSend(preset){
  if(ASK.busy) return;
  let typed = preset != null ? String(preset) : String(ASK.draft || '');
  typed = typed.trim();
  if(!typed && !ASK.image){
    const input = document.getElementById('askInput');
    if(input){ input.focus(); input.classList.add('is-shake'); setTimeout(() => input.classList.remove('is-shake'), 420); }
    if(typeof toast === 'function') toast('先输入问题，或添加一张题目图片', 'flag');
    return;
  }
  const ctx = ASK.context ? { label: ASK.context.label, detail: ASK.context.detail, source: ASK.context.source } : null;
  const imgData = ASK.image, imgName = ASK.imageName;
  ASK.error = ''; ASK.retry = null;
  if(preset != null || typed){
    ASK.draft = '';
    const input = document.getElementById('askInput');
    if(input){ input.value = ''; askAutoGrow(input); }
  }
  const msg = { role: 'user', text: typed || '请讲解这道题（图片）', ts: Date.now(), hasImage: !!imgData };
  if(imgData) msg.imageName = imgName || '题目图片';
  msg.ctx = ctx;
  ASK.messages.push(msg);
  ASK.image = ''; ASK.imageName = '';
  if(imgData){
    ASK.pendingImage = { data: imgData, name: imgName || '题目图片' };
    ASK.busy = true; ASK.phase = 'vision'; ASK.stream = '';
    askRenderAll(); askSyncComposer();
    const token = ++ASK.token;
    try{
      const vu = await aiVisionImage(imgData);
      const vr = await aiReadQuestionImage(vu);
      if(token !== ASK.token) return false;
      ASK.pendingImage = null;
      msg.transcript = vr.text || '';
      if(!msg.transcript) throw new Error('没有从图片中识别出题目文字，请换一张更清晰的图片。');
      const q = (typed ? typed + '\n\n' : '') + '【图片题目转写】\n' + msg.transcript + (typed ? '' : '\n\n请先告诉我这道题怎么入手，再分步讲解。');
      msg.apiText = askBuildApiText(q, ctx);
      ASK.phase = 'chat'; ASK.stream = '';
      askSave(); askRenderAll();
      return await askRequest(token, msg);
    }catch(e){
      if(token !== ASK.token) return false;
      ASK.pendingImage = null;
      if(ASK.messages[ASK.messages.length - 1] === msg) ASK.messages.pop();
      ASK.image = imgData; ASK.imageName = imgName || '题目图片';
      ASK.busy = false; ASK.phase = ''; ASK.stream = '';
      ASK.error = '图片读题失败：' + askFriendlyError(e);
      ASK.retry = null;
      askSave(); askRenderAll(); askSyncComposer();
      return false;
    }
  }
  msg.apiText = askBuildApiText(typed, ctx);
  ASK.busy = true; ASK.phase = 'chat'; ASK.stream = '';
  askSave(); askRenderAll();
  const token = ++ASK.token;
  return await askRequest(token, msg);
}

function askRetry(){
  if(ASK.busy || !ASK.retry) return;
  const msg = ASK.retry.msg;
  ASK.error = ''; ASK.retry = null;
  ASK.busy = true; ASK.phase = 'chat'; ASK.stream = '';
  const token = ++ASK.token;
  askRenderAll();
  askRequest(token, msg);
}

function askStop(){
  if(!ASK.busy) return;
  ASK.token++;
  const wasVision = ASK.phase === 'vision';
  const partial = (ASK.stream || '').trim();
  const last = ASK.messages[ASK.messages.length - 1];
  if(wasVision && ASK.pendingImage){
    if(last && last.role === 'user' && last.hasImage) ASK.messages.pop();
    ASK.image = ASK.pendingImage.data;
    ASK.imageName = ASK.pendingImage.name;
    ASK.pendingImage = null;
    ASK.error = '已停止识别图片，可重新发送。';
    ASK.retry = null;
  } else if(partial && last && last.role === 'user'){
    ASK.messages.push({ role: 'assistant', text: partial + '\n\n（已停止生成）', ts: Date.now(), stopped: true });
    ASK.error = ''; ASK.retry = null;
  } else if(last && last.role === 'user'){
    ASK.error = '已停止生成，可以点“重试”继续。';
    ASK.retry = { msg: last };
  }
  ASK.busy = false; ASK.phase = ''; ASK.stream = '';
  askSave(); askRenderAll(); askSyncComposer();
  if(typeof toast === 'function') toast(partial ? '已停止生成，保留已输出内容' : '已停止生成', 'check');
}

function askClear(){
  ASK.token++;
  ASK.pendingImage = null;
  ASK.messages = []; ASK.busy = false; ASK.phase = ''; ASK.stream = '';
  ASK.error = ''; ASK.retry = null; ASK.image = ''; ASK.imageName = '';
  ASK.context = askPageContext(); ASK.turnStart = 0;
  askSave(); askRenderAll(); askSyncComposer();
  const input = document.getElementById('askInput');
  if(input){ input.value = ASK.draft = ''; askAutoGrow(input); input.focus(); }
}

function askCopy(idx){
  const m = ASK.messages[idx];
  if(!m || m.role !== 'assistant') return;
  const text = String(m.text || '').replace(/\n\n（已停止生成）$/, '');
  const done = () => { if(typeof toast === 'function') toast('回答已复制', 'check'); };
  try{
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, () => { try{ aiFallbackCopy(text); done(); }catch(e){} });
    } else { aiFallbackCopy(text); done(); }
  }catch(e){ try{ aiFallbackCopy(text); done(); }catch(err){} }
}

function askOpenSolver(){
  let carried=false;
  try{
    const lastQ = (ASK.messages || []).slice().reverse().find(m => m && m.role === 'user');
    const qtext = (ASK.draft && ASK.draft.trim()) ? ASK.draft.trim() : (lastQ ? String(lastQ.text || '').trim() : '');
    if(qtext){
      SOLVER_UI.text = qtext; SOLVER_UI.ran = false; SOLVER_UI.model = null; SOLVER_UI.params = null; SOLVER_UI.result = null; SOLVER_UI.missing = [];
      SOLVERX.result = null; SOLVERX.lastSubject = null;
      carried = true;
    }
    if(ASK.image){
      AI_UI.image = ASK.image; AI_UI.rawImage = ASK.image; AI_UI.rotation = 0; AI_UI.imageName = ASK.imageName || '题目图片';
      AI_UI.ocrText = ''; AI_UI.ocrError = ''; AI_UI.ocrEngine = ''; AI_UI.ocrPasses = 0; AI_UI.ocrFixes = [];
      AI_UI.answer = ''; AI_UI.thinking = ''; AI_UI.error = ''; AI_UI.notice = ''; AI_UI.lastQuestion = ''; AI_UI.analysis = null; AI_UI.stream = ''; AI_UI.phase = ''; AI_UI.answerMeta = '';
      carried = true;
    }
    SOLVERX.panelTab = 'ai';
  }catch(e){}
  askClose();
  if(typeof toast === 'function') toast(carried ? '已带入题目，点击「开始深度解答」继续' : '已打开 AI 解题工坊，可粘贴整题或上传截图', 'layers');
  if(typeof go === 'function') go('solver');
}

function askImageFromFile(file){
  if(!file){ return; }
  if(!/^image\//i.test(file.type || '')){ if(typeof toast === 'function') toast('请选择图片文件（PNG / JPG / WebP）', 'flag'); return; }
  if(file.size > 12 * 1024 * 1024){ if(typeof toast === 'function') toast('图片最大 12MB，请先裁剪或压缩后再试', 'flag'); return; }
  const fr = new FileReader();
  fr.onload = () => {
    ASK.image = String(fr.result || '');
    ASK.imageName = file.name || '题目图片';
    askRenderAttach();
    const input = document.getElementById('askInput');
    if(input){ try{ input.focus(); }catch(e){} }
  };
  fr.onerror = () => { if(typeof toast === 'function') toast('图片读取失败，请重试', 'flag'); };
  fr.readAsDataURL(file);
}

function askInsertSym(sym){
  const input = document.getElementById('askInput'); if(!input || !sym) return;
  const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
  const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : start;
  input.value = input.value.slice(0, start) + sym + input.value.slice(end);
  ASK.draft = input.value;
  input.focus();
  try{ const pos = start + sym.length; input.setSelectionRange(pos, pos); }catch(e){}
  askAutoGrow(input);
}

function askTriggerContext(el){
  if(!el || !el.dataset) return askPageContext();
  if(el.dataset.askQid){
    const q = (typeof BANK !== 'undefined') ? BANK.find(x => x.id === el.dataset.askQid) : null;
    if(q) return askCtxForQuestion(q);
  }
  if(el.dataset.askKid){
    const k = (typeof KNOWLEDGE !== 'undefined') ? KNOWLEDGE.find(x => x.id === el.dataset.askKid) : null;
    if(k) return askCtxForKnowledge(k);
  }
  if(el.dataset.askMistake){
    const q = (typeof BANK !== 'undefined') ? BANK.find(x => x.id === el.dataset.askMistake) : null;
    if(q){
      let meta = {};
      try{ meta = (typeof S !== 'undefined' && S.mistakeMeta && S.mistakeMeta[q.id]) ? S.mistakeMeta[q.id] : {}; }catch(e){}
      return askCtxForMistake(q, meta);
    }
  }
  if(el.hasAttribute('data-ask-card')){
    const c = askCurrentCard();
    if(c) return askCtxForCard(c);
  }
  if(el.hasAttribute('data-ask-hot')){
    const h = askCurrentHot();
    if(h) return askCtxForHot(h);
  }
  return askPageContext();
}

function initAskAI(){
  if(askBooted) return;
  askBooted = true;
  askInject();
  const root = document.getElementById('askRoot');
  if(!root) return;
  root.addEventListener('click', (e) => {
    const scrim = e.target && e.target.id === 'askScrim';
    const btn = e.target && e.target.closest ? e.target.closest('[data-ask-action]') : null;
    if(!btn){
      if(scrim) askClose();
      return;
    }
    const act = btn.dataset.askAction;
    if(act === 'close') askClose();
    else if(act === 'clear') askClear();
    else if(act === 'stop') askStop();
    else if(act === 'retry') askRetry();
    else if(act === 'copy') askCopy(Number(btn.dataset.idx));
    else if(act === 'solver') askOpenSolver();
    else if(act === 'clear-context'){
      ASK.context = null;
      askRenderContext(); askRenderChips();
      if(typeof toast === 'function') toast('已移除当前页面上下文', 'check');
    }
    else if(act === 'pick-image'){ const f = document.getElementById('askFile'); if(f) f.click(); }
    else if(act === 'remove-image'){ ASK.image = ''; ASK.imageName = ''; askRenderAttach(); }
    else if(act === 'toggle-symbols'){ ASK.symbols = !ASK.symbols; askRenderSymbols(); }
    else if(act === 'sym'){ askInsertSym(btn.dataset.sym || ''); }
    else if(act === 'chip'){ askSend(btn.dataset.q || btn.textContent || ''); }
  });
  const input = document.getElementById('askInput');
  if(input){
    input.addEventListener('input', () => { ASK.draft = input.value; askAutoGrow(input); });
    input.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229){
        e.preventDefault();
        askSend();
      }
    });
  }
  const send = document.getElementById('askSend');
  if(send){
    send.addEventListener('click', (e) => {
      e.preventDefault();
      if(ASK.busy) askStop(); else askSend();
    });
  }
  const file = document.getElementById('askFile');
  if(file){
    file.addEventListener('change', () => {
      const f = file.files && file.files[0];
      askImageFromFile(f);
      try{ file.value = ''; }catch(e){}
    });
  }
  document.addEventListener('paste', (e) => {
    if(!ASK.open) return;
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for(let i = 0; i < items.length; i++){
      if(items[i].type && items[i].type.indexOf('image/') === 0){
        const f = items[i].getAsFile();
        if(f){ e.preventDefault(); askImageFromFile(f); break; }
      }
    }
  });
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('[data-ask-open],[data-ask-qid],[data-ask-kid],[data-ask-mistake],[data-ask-card],[data-ask-hot]') : null;
    if(!el) return;
    e.preventDefault();
    if(el.id === 'askFab' && ASK.open){ askClose(); return; }
    askOpen(askTriggerContext(el));
  }, false);
  window.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && ASK.open){
      const srch = document.getElementById('searchOverlay');
      if(srch && !srch.hidden) return;
      e.stopPropagation();
      askClose();
    }
  }, true);
  window.addEventListener('hashchange', () => { if(ASK.open) askClose(); });
}

/* ---- app-tools.js ---- */
/* ================= 学习锦囊：公式速查 / 备考方法 / 新高考常识 ================= */
const toolsUI = {tab:'formulas', subject:'all', query:'', openId:null, methodId:'m-plan', policyId:'p-mode'};
const TOOL_TABS = [['formulas','公式速查'],['methods','备考方法'],['policy','新高考常识']];

function toolsFilteredFormulas(){
  const q=toolsUI.query.trim().toLowerCase();
  return FORMULAS.filter(f=>{
    if(toolsUI.subject!=='all' && f.subject!==toolsUI.subject) return false;
    if(!q) return true;
    const hay=[f.name,f.formula,f.cond,f.tip,SUBJECT_MAP[f.subject].name].join(' ').toLowerCase();
    return hay.includes(q);
  });
}
function formulaListHTML(){
  const list=toolsFilteredFormulas();
  if(!list.length) return `<div class="empty-state card"><div class="es-icon">${ic('book',26)}</div><h4>没有找到匹配的公式</h4><p>试试更短的关键词，例如“导数”“平抛”“遗传”“赋分”，或切换到其他学科。</p><div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="formula-clear">清空搜索</button></div></div>`;
  let last='';
  return list.map(f=>{
    const s=SUBJECT_MAP[f.subject]; let head='';
    if(toolsUI.subject==='all' && f.subject!==last){ head=`<div class="fm-group-title" style="${subjStyle(f.subject)}"><i></i>${esc(s.name)}<span>${list.filter(x=>x.subject===f.subject).length} 条</span></div>`; last=f.subject; }
    return `${head}<article class="formula-card ${toolsUI.openId===f.id?'focus':''}" id="fm-${f.id}" style="${subjStyle(f.subject)}">
      <div class="fm-top"><span class="badge badge-subject">${esc(s.name)}</span><h4>${mathHTML(f.name)}</h4></div>
      <div class="fm-expression">${mathHTML(f.formula)}</div>
      <div class="fm-row"><label>适用条件 / 说明</label><p>${mathHTML(f.cond)}</p></div>
      <div class="fm-tip">${ic('bulb',15)}<p><b>用法提醒：</b>${mathHTML(f.tip)}</p></div>
    </article>`;
  }).join('');
}
function formulaTabHTML(){
  const pills=`<button type="button" class="sub-pill ${toolsUI.subject==='all'?'on':''}" data-action="tools-subject" data-val="all"><i style="background:var(--green)"></i>全部</button>`+
    SUBJECTS.map(s=>`<button type="button" class="sub-pill ${toolsUI.subject===s.id?'on':''}" style="${subjStyle(s.id)}" data-action="tools-subject" data-val="${s.id}"><i></i>${esc(s.name)}</button>`).join('');
  const list=toolsFilteredFormulas();
  return `
    <div class="filter-panel card compact">
      <div class="filter-top" style="margin-bottom:12px">
        <div class="search-box">${ic('search',17)}<input id="formulaSearch" type="search" placeholder="搜索公式、定理、答题模型，例如“正弦定理”“平抛”“等级赋分”…" value="${esc(toolsUI.query)}" autocomplete="off"></div>
        <button type="button" id="formulaClearBtn" class="btn btn-outline btn-sm ${toolsUI.query.trim()?'':'hidden'}" data-action="formula-clear">${ic('close',13)} 清空搜索</button>
        <span class="fm-count">共 <b>${list.length}</b> 条</span>
      </div>
      <div class="subject-pills">${pills}</div>
    </div>
    <div id="formulaList" class="formula-list">${formulaListHTML()}</div>`;
}
function updateToolsFormulas(){
  const list=document.getElementById('formulaList'); if(list) list.innerHTML=formulaListHTML();
  const cnt=document.querySelector('.fm-count b'); if(cnt) cnt.textContent=toolsFilteredFormulas().length;
  if(typeof persistUISoon==='function') persistUISoon();
}
function methodDetailHTML(m){
  const cols=m.steps?`<div class="method-steps">${m.steps.map((s,i)=>`<div class="method-step"><span class="ms-num">${String(i+1).padStart(2,'0')}</span><div><h4>${mathHTML(s.h)}</h4><p>${mathHTML(s.p)}</p></div></div>`).join('')}</div>`:'';
  const table=m.table?`<div class="table-scroll"><table class="time-table"><thead><tr><th>学科</th><th>考试时长</th><th>建议时间分配</th></tr></thead><tbody>${m.table.map(r=>`<tr><td><b>${esc(r.subject)}</b></td><td class="mono">${esc(r.total)}</td><td>${esc(r.plan)}</td></tr>`).join('')}</tbody></table></div>`:'';
  return `<div class="eyebrow">${esc(m.tag)}</div><h3>${esc(m.title)}</h3><p class="tools-lead">${esc(m.lead)}</p>${cols}${table}<div class="tools-note">${ic('info',15)}<span>${esc(m.note)}</span></div>`;
}
function methodsTabHTML(){
  const cur=METHODS.find(m=>m.id===toolsUI.methodId)||METHODS[0];
  return `
    <div class="tools-layout">
      <aside class="tools-menu card">
        <div class="tools-menu-title">备考锦囊 · ${METHODS.length} 篇</div>
        ${METHODS.map(m=>`<button type="button" class="tools-menu-item ${m.id===cur.id?'on':''}" data-action="tools-method" data-id="${m.id}"><span class="tm-ico">${ic(m.id==='m-plan'?'calendar':m.id==='m-wrong'?'flag':m.id==='m-time'?'clock':m.id==='m-paper'?'bank':m.id==='m-memory'?'cards':'bulb',16)}</span><span><b>${esc(m.tag)}</b><small>${esc(m.title.split('：')[0])}</small></span></button>`).join('')}
      </aside>
      <section class="tools-detail card" id="toolsDetail">${methodDetailHTML(cur)}</section>
    </div>`;
}
function policyTabHTML(){
  const cur=POLICY.blocks.find(b=>b.id===toolsUI.policyId)||POLICY.blocks[0];
  return `
    <div class="policy-intro card">${ic('compass',20)}<p>${esc(POLICY.intro)}</p></div>
    <div class="tools-layout">
      <aside class="tools-menu card">
        <div class="tools-menu-title">新高考常识 · ${POLICY.blocks.length} 个主题</div>
        ${POLICY.blocks.map(b=>`<button type="button" class="tools-menu-item ${b.id===cur.id?'on':''}" data-action="tools-policy" data-id="${b.id}"><span class="tm-ico">${ic(b.id==='p-mode'?'layers':b.id==='p-grade'?'target':b.id==='p-choice'?'compass':b.id==='p-volunteer'?'book':'flag',16)}</span><span><b>${esc(b.tag)}</b><small>${esc(b.title)}</small></span></button>`).join('')}
      </aside>
      <section class="tools-detail card" id="toolsDetail">
        <div class="eyebrow">新高考 · ${esc(cur.tag)}</div><h3>${esc(cur.title)}</h3>
        <ul class="policy-list">${cur.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        ${cur.id==='p-grade'?`<div class="grade-table-wrap"><table class="grade-table"><thead><tr><th>等级</th><th>考生比例（约）</th><th>赋分区间</th></tr></thead><tbody><tr><td><b>A</b></td><td>15%</td><td>100—86</td></tr><tr><td><b>B</b></td><td>35%</td><td>85—71</td></tr><tr><td><b>C</b></td><td>35%</td><td>70—56</td></tr><tr><td><b>D</b></td><td>13%</td><td>55—41</td></tr><tr><td><b>E</b></td><td>2%</td><td>40—30</td></tr></tbody></table><p class="grade-note">赋分起点 30 分。上表为常见比例与区间，若当年政策调整以官方文件为准。</p></div>`:''}
        <div class="tools-note">${ic('info',15)}<span>${esc(POLICY.note)}</span></div>
      </section>
    </div>`;
}
function toolsBodyHTML(){
  if(toolsUI.tab==='methods') return methodsTabHTML();
  if(toolsUI.tab==='policy') return policyTabHTML();
  return formulaTabHTML();
}
function refreshToolsBody(){
  const el=document.getElementById('toolsBody'); if(!el) return;
  el.innerHTML=toolsBodyHTML();
  if(typeof persistUISoon==='function') persistUISoon();
}
function renderTools(){
  const tabs=TOOL_TABS.map(([id,label])=>`<button type="button" role="tab" aria-selected="${toolsUI.tab===id?'true':'false'}" class="${toolsUI.tab===id?'on':''}" data-action="tools-tab" data-val="${id}">${label}</button>`).join('');
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">学习 · 锦囊</div>
        <h2>学习锦囊</h2>
        <p>七科公式与答题模型速查、学习锦囊与备考方法、考场时间分配，以及新高考选科、志愿填报与备考健康常识。</p>
      </div>
      <div class="page-stats">
        <div class="pstat"><b>${FORMULAS.length}</b><span>公式与模型</span></div>
        <div class="pstat"><b>${METHODS.length}</b><span>备考方法</span></div>
        <div class="pstat"><b>${POLICY.blocks.length}</b><span>政策主题</span></div>
      </div>
    </div>
    <div class="lab-tabs tools-tabs" role="tablist" aria-label="学习锦囊分类">${tabs}</div>
    <div id="toolsBody" role="tabpanel">${toolsBodyHTML()}</div>`;
}
function handleToolsClick(el, action){
  if(!action || !(action.startsWith('tools-') || action.startsWith('formula-'))) return false;
  if(action==='tools-tab'){
    const next=el.dataset.val || 'formulas';
    toolsUI.tab=next;
    document.querySelectorAll('.tools-tabs [data-action="tools-tab"]').forEach(btn=>{
      const on=btn.dataset.val===next;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    refreshToolsBody();
    return true;
  }
  if(action==='tools-subject'){
    toolsUI.subject=el.dataset.val; toolsUI.openId=null; refreshToolsBody(); return true;
  }
  if(action==='formula-clear'){
    toolsUI.query=''; toolsUI.openId=null; refreshToolsBody();
    return true;
  }
  if(action==='tools-method'){
    toolsUI.methodId=el.dataset.id; refreshToolsBody();
    if(window.matchMedia('(max-width: 980px)').matches){ setTimeout(()=>document.getElementById('toolsDetail')?.scrollIntoView({behavior:'smooth',block:'start'}),40); }
    return true;
  }
  if(action==='tools-policy'){
    toolsUI.policyId=el.dataset.id; refreshToolsBody();
    if(window.matchMedia('(max-width: 980px)').matches){ setTimeout(()=>document.getElementById('toolsDetail')?.scrollIntoView({behavior:'smooth',block:'start'}),40); }
    return true;
  }
  return false;
}
function toolsAfterInput(t){
  if(t && t.id==='formulaSearch' && currentView==='tools' && toolsUI.tab==='formulas'){
    toolsUI.query=t.value; toolsUI.openId=null;
    const btn=document.getElementById('formulaClearBtn'); if(btn) btn.classList.toggle('hidden', !t.value.trim());
    updateToolsFormulas();
    return true;
  }
  return false;
}

/* ---- app-hub.js ---- */
/* ================= 学习管理：专注番茄钟 · 四象限任务 · 错题本 ================= */
const MISTAKE_CAUSES = ['概念不清', '审题失误', '计算错误', '方法不会', '遗忘滑坡', '表达不规范'];
const QUADRANTS = [
  {id:1, name:'重要且紧急', hint:'马上做：临近截止的作业、明天要考的内容', color:'#D70015'},
  {id:2, name:'重要不紧急', hint:'计划做：薄弱专题、错题复盘、长期积累', color:'#0071E3'},
  {id:3, name:'紧急不重要', hint:'快速处理或求助：临时通知、借还物品', color:'#B25000'},
  {id:4, name:'不重要不紧急', hint:'压缩或舍弃：无目的刷手机、发呆', color:'#8E8E93'}
];
const hubUI = {
  mistakeSubject:'all', mistakeCause:'all', mistakeView:'pending', mistakeQuery:'', mistakeLimit:10,
  focusRunning:false, focusEndAt:null, focusMode:'work', focusWork:25, focusBreak:5, focusRemaining:25*60,
  taskQuadrant:2
};
function hubFocusLog(){ const k=dateKey(); if(!S.focusLog[k]) S.focusLog[k]={sessions:0, minutes:0}; return S.focusLog[k]; }
function hubWeekMinutes(){
  let m=0; for(let i=0;i<7;i++){ const a=S.focusLog[dateKey(addDays(new Date(),-i))]; if(a) m+=a.minutes||0; } return m;
}
function hubTimerLabel(){
  return hubUI.focusMode==='work' ? '专注' : '休息';
}
function hubRingOffset(){
  const total=(hubUI.focusMode==='work'?hubUI.focusWork:hubUI.focusBreak)*60;
  const pct=Math.max(0,Math.min(1, hubUI.focusRemaining/Math.max(1,total)));
  return 2*Math.PI*45*(1-pct);
}
function hubClockTick(){
  if(!hubUI.focusRunning || !hubUI.focusEndAt) return;
  hubUI.focusRemaining=Math.max(0, Math.round((hubUI.focusEndAt-Date.now())/1000));
  const clock=document.getElementById('focusClock'); if(clock) clock.textContent=fmtTime(hubUI.focusRemaining);
  const ring=document.getElementById('focusRing'); if(ring) ring.style.strokeDashoffset=hubRingOffset().toFixed(1);
  if(hubUI.focusRemaining<=0) hubFinishPhase();
}
function hubFinishPhase(){
  const wasWork=hubUI.focusMode==='work';
  hubUI.focusRunning=false; hubUI.focusEndAt=null;
  if(wasWork){
    const log=hubFocusLog(); log.sessions=(log.sessions||0)+1; log.minutes=(log.minutes||0)+hubUI.focusWork; saveState();
    hubUI.focusMode='break'; hubUI.focusRemaining=hubUI.focusBreak*60;
    toast(`完成 1 个番茄钟，休息 ${hubUI.focusBreak} 分钟`,'check');
  } else {
    hubUI.focusMode='work'; hubUI.focusRemaining=hubUI.focusWork*60;
    toast('休息结束，开始下一个专注时段','play');
  }
  if(currentView==='focus'){ viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome(); }
  if(typeof persistUI==='function') persistUI();
}
function hubToggleTimer(){
  if(hubUI.focusRunning){
    hubUI.focusRemaining=Math.max(0, Math.round((hubUI.focusEndAt-Date.now())/1000));
    hubUI.focusRunning=false; hubUI.focusEndAt=null;
  } else {
    if(hubUI.focusRemaining<=0) hubUI.focusRemaining=(hubUI.focusMode==='work'?hubUI.focusWork:hubUI.focusBreak)*60;
    hubUI.focusRunning=true; hubUI.focusEndAt=Date.now()+hubUI.focusRemaining*1000;
  }
  if(currentView==='focus'){ viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome(); }
  if(typeof persistUI==='function') persistUI();
}
function hubResetTimer(){
  hubUI.focusRunning=false; hubUI.focusEndAt=null;
  hubUI.focusRemaining=(hubUI.focusMode==='work'?hubUI.focusWork:hubUI.focusBreak)*60;
  if(currentView==='focus'){ viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome(); }
  if(typeof persistUI==='function') persistUI();
}
function renderFocus(){
  const log=hubFocusLog(); const total=(hubUI.focusMode==='work'?hubUI.focusWork:hubUI.focusBreak)*60;
  const tasks=(S.tasks||[]).slice().sort((a,b)=>(a.done?1:0)-(b.done?1:0)||a.quadrant-b.quadrant||b.ts-a.ts);
  const todo=tasks.filter(t=>!t.done).length;
  const qOpts=QUADRANTS.map(q=>`<option value="${q.id}" ${hubUI.taskQuadrant===q.id?'selected':''}>${q.id} · ${q.name}</option>`).join('');
  const taskRows=tasks.length?tasks.map(t=>{
    const q=QUADRANTS.find(x=>x.id===t.quadrant)||QUADRANTS[3];
    return `<div class="task-row ${t.done?'done':''}" style="--qc:${q.color}">
      <button type="button" class="task-check" data-hub-action="task-toggle" data-id="${t.id}" aria-label="${t.done?'恢复任务':'完成任务'}">${ic('check',13)}</button>
      <div class="task-main"><b>${esc(t.text)}</b><span>${q.id} · ${q.name}${t.done?' · 已完成':''}</span></div>
      <button type="button" class="link-btn task-del" data-hub-action="task-del" data-id="${t.id}">删除</button>
    </div>`;
  }).join(''):`<div class="hub-empty-sm">还没有任务。把今天最想完成的一件事写下来，再放进对应象限。</div>`;
  const modeBtns=`<button type="button" class="${hubUI.focusMode==='work'?'on':''}" data-hub-action="focus-mode" data-val="work" ${hubUI.focusRunning?'disabled':''}>专注</button><button type="button" class="${hubUI.focusMode==='break'?'on':''}" data-hub-action="focus-mode" data-val="break" ${hubUI.focusRunning?'disabled':''}>休息</button>`;
  const workChips=[15,25,45,60].map(v=>`<button type="button" class="${hubUI.focusWork===v?'on':''}" data-hub-action="focus-work" data-val="${v}" ${hubUI.focusRunning?'disabled':''}>${v} 分钟</button>`).join('');
  const breakChips=[5,10,15].map(v=>`<button type="button" class="${hubUI.focusBreak===v?'on':''}" data-hub-action="focus-break" data-val="${v}" ${hubUI.focusRunning?'disabled':''}>${v} 分钟</button>`).join('');
  const ringLen=(2*Math.PI*45).toFixed(1);
  return `
  <div class="page-head">
    <div>
      <div class="eyebrow">专注 · 计划</div>
      <h2>专注番茄钟</h2>
      <p>用番茄钟守住专注时段，用四象限分清轻重缓急，让计划真正落到可执行的行动上。</p>
    </div>
    <div class="page-stats">
      <div class="pstat"><b>${log.sessions||0}</b><span>今日番茄</span></div>
      <div class="pstat"><b>${log.minutes||0}</b><span>今日专注分钟</span></div>
      <div class="pstat"><b>${todo}</b><span>待办任务</span></div>
    </div>
  </div>
  <div class="hub-grid">
    <section class="focus-card card">
      <div class="solver-card-head"><h3>番茄专注钟</h3><span class="solver-tag">${hubUI.focusRunning?'计时进行中':'准备开始'}</span></div>
      <div class="focus-mode-switch">${modeBtns}</div>
      <div class="focus-ring-wrap">
        <svg class="focus-ring" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="45" class="ring-bg"/><circle cx="55" cy="55" r="45" id="focusRing" class="ring-fg" stroke-dasharray="${ringLen}" stroke-dashoffset="${hubRingOffset().toFixed(1)}"/></svg>
        <div class="focus-ring-center"><span>${hubTimerLabel()}</span><b id="focusClock">${fmtTime(hubUI.focusRemaining)}</b><em>${hubUI.focusRunning?'保持专注，远离手机':'一次只做一件事'}</em></div>
      </div>
      <div class="focus-actions">
        <button type="button" class="btn btn-primary btn-lg" data-hub-action="focus-toggle">${hubUI.focusRunning?'暂停':'开始'+hubTimerLabel()}</button>
        <button type="button" class="btn ghost" data-hub-action="focus-reset">重置</button>
      </div>
      <div class="focus-durations">
        <div><span>专注时长</span>${workChips}</div>
        <div><span>休息时长</span>${breakChips}</div>
      </div>
      <p class="solver-note">建议每完成 4 个专注番茄钟进行一次 15–25 分钟的长休息。计时只在本地浏览器中运行，不联网、不上传任何数据。</p>
    </section>
    <section class="task-card card">
      <div class="solver-card-head"><h3>今日任务 · 四象限</h3><span class="solver-tag">${tasks.length} 项任务</span></div>
      <div class="task-add">
        <input id="hubTaskInput" type="text" maxlength="80" placeholder="例如：整理数学数列错题 3 道" autocomplete="off" aria-label="新任务内容" onkeydown="if(event.key==='Enter'){event.preventDefault();this.parentElement.querySelector('[data-hub-action=&quot;task-add&quot;]').click();}">
        <select id="hubTaskQuadrant" aria-label="任务象限">${qOpts}</select>
        <button type="button" class="btn btn-primary sm" data-hub-action="task-add">添加</button>
      </div>
      <div class="quad-legend">${QUADRANTS.map(q=>`<span style="--qc:${q.color}"><i></i>${q.id} ${q.name}</span>`).join('')}</div>
      <div class="task-list">${taskRows}</div>
    </section>
  </div>
  <div class="hub-methods">
    <div class="hub-method card"><b>番茄工作法</b><span>选定一项任务，专注 25 分钟不中断，结束后休息 5 分钟；每 4 个番茄时段再长休息一次。</span></div>
    <div class="hub-method card"><b>四象限法则</b><span>先把任务按“重要 / 紧急”分类，优先完成重要且紧急，把重要不紧急排进固定时段，避免被琐事推着走。</span></div>
    <div class="hub-method card"><b>先回忆后作业</b><span>写作业前花 10–15 分钟不翻书回忆当天知识框架，再动笔；卡壳处就是要回炉的薄弱点。</span></div>
    <div class="hub-method card"><b>睡前日测 · 周末周测</b><span>睡前梳理当天要点，周末按学科列提纲自测；及时复习比长时间集中突击更能减少遗忘。</span></div>
  </div>`;
}

/* ---------- 错题本 ---------- */
function hubMeta(qid){
  if(!S.mistakeMeta[qid]) S.mistakeMeta[qid]={cause:'', note:'', ts:Date.now(), fixedAt:null};
  return S.mistakeMeta[qid];
}
function hubAllMistakes(){
  const items=[];
  BANK.forEach(q=>{
    const st=S.qstate[q.id]; const meta=S.mistakeMeta[q.id];
    const bad=st && ['wrong','review','viewed'].includes(st.status);
    if(bad || meta) items.push({kind:'bank', q, meta:meta||{ts:0, fixedAt:null}, st});
  });
  const quizWrong=(S.quizWrongs||[]).map(w=>typeof w==='string'?w:w.qid);
  new Set(quizWrong).forEach(qid=>{
    const q=QUIZ.find(x=>x.id===qid); if(!q) return;
    const meta=S.mistakeMeta[qid]||{ts:0, fixedAt:null};
    items.push({kind:'quiz', q, meta, st:null});
  });
  return items.sort((a,b)=>(b.meta.ts||0)-(a.meta.ts||0));
}
function hubMistakeFiltered(all){
  const q=hubUI.mistakeQuery.trim().toLowerCase();
  return all.filter(it=>{
    const fixed=!!it.meta.fixedAt;
    if(hubUI.mistakeView==='pending' && fixed) return false;
    if(hubUI.mistakeView==='fixed' && !fixed) return false;
    if(hubUI.mistakeSubject!=='all' && it.q.subject!==hubUI.mistakeSubject) return false;
    if(hubUI.mistakeCause!=='all'){
      if(hubUI.mistakeCause==='none'){ if(it.meta.cause) return false; }
      else if(it.meta.cause!==hubUI.mistakeCause) return false;
    }
    if(q){
      const hay=[it.q.stem, it.q.options?it.q.options.join(' '):'', it.q.answer, it.q.explanation, it.q.kp, it.meta.note||'', SUBJECT_MAP[it.q.subject].name].join(' ').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
}
function hubMistakeListHTML(items){
  const visible=items.slice(0, hubUI.mistakeLimit);
  if(!items.length) return `<div class="empty-state card"><div class="es-icon">${ic('flag',26)}</div><h4>${hubUI.mistakeView==='fixed'?'还没有已掌握的错题':'这个条件下没有错题'}</h4><p>在题库作答时答错、查看答案或自评“仍需巩固”的题目，以及知识问答中答错的题目，都会自动进入错题本。也可以先去做几道题试试。</p><div class="empty-actions"><button type="button" class="btn btn-primary btn-sm" data-action="goto" data-route="bank">去题库练习</button></div></div>`;
  return visible.map(it=>{
    const q=it.q, meta=it.meta||{}, fixed=!!meta.fixedAt;
    const hasOpts=Array.isArray(q.options)&&q.options.length;
    let opts='';
    if(hasOpts){
      const ans=q.answer;
      opts=`<div class="mistake-opts">${q.options.map((o,i)=>{
        const ok=Array.isArray(ans)?ans.includes(i):ans===i;
        return `<span class="${ok?'ok':''}">${LETTERS[i]}．${mathHTML(o)}${ok?' ✓':''}</span>`;
      }).join('')}</div>`;
    }
    const causeOpts=`<option value="">未归因</option>${MISTAKE_CAUSES.map(c=>`<option value="${c}" ${meta.cause===c?'selected':''}>${c}</option>`).join('')}`;
    return `<article class="mistake-card card ${fixed?'is-fixed':''}" id="mistake-${q.id}" style="${subjStyle(q.subject)}">
      <div class="q-top">
        <div class="q-meta">${subjectBadge(q.subject)}<span class="badge badge-${it.kind==='bank'?bankSourceClass(q):'soft'}">${esc(it.kind==='bank'?q.source:'知识问答')}</span>${q.kp?`<span class="badge badge-soft">${mathHTML(q.kp)}</span>`:''}${fixed?'<span class="q-status ok">已掌握</span>':'<span class="q-status bad">待订正</span>'}</div>
        <span class="q-origin">${esc(it.kind==='bank'?q.origin:'知识问答 · '+SUBJECT_MAP[q.subject].name)}</span>
      </div>
      <div class="mistake-stem">${mathHTML(q.stem)}</div>
      ${opts}
      <div class="mistake-answer"><b>正确答案：</b>${mathHTML(formatBankAnswer(q))}</div>
      <div class="mistake-explain"><b>解析：</b>${mathHTML(q.explanation)}</div>
      <div class="mistake-meta-row">
        <label>错因<select data-hub-change="mistake-cause" data-qid="${q.id}">${causeOpts}</select></label>
        <label class="mistake-note-label">订正笔记 / 提醒自己
          <textarea data-hub-input="mistake-note" data-qid="${q.id}" rows="2" placeholder="例如：漏看定义域；下次先画数轴再取交集……">${esc(meta.note||'')}</textarea>
        </label>
      </div>
      <div class="mistake-actions">
        ${it.kind==='bank'?`<button type="button" class="btn btn-soft btn-sm" data-ask-mistake="${q.id}">${ic('sparkles',14)} 问AI精讲</button>`:''}
        <button type="button" class="btn btn-outline btn-sm" data-hub-action="mistake-retry" data-qid="${q.id}" data-kind="${it.kind}">${ic('rotate',14)} 重新作答</button>
        <button type="button" class="btn ${fixed?'btn-outline':'btn-primary'} btn-sm" data-hub-action="mistake-fix" data-qid="${q.id}">${fixed?'重新加入待订正':'标记已掌握'}</button>
        <button type="button" class="link-btn" data-hub-action="mistake-remove" data-qid="${q.id}" data-kind="${it.kind}">移出错题本</button>
      </div>
    </article>`;
  }).join('') + (items.length>visible.length?`<div class="mistake-more"><button type="button" class="btn btn-outline" data-hub-action="mistake-more">加载更多错题（还有 ${items.length-visible.length} 道）</button></div>`:'');
}
function renderMistakeStats(all, filtered){
  const pending=all.filter(x=>!x.meta.fixedAt);
  const fixedCount=all.length-pending.length;
  const bySub={}; pending.forEach(it=>{bySub[it.q.subject]=(bySub[it.q.subject]||0)+1;});
  const byCause={}; all.forEach(it=>{if(it.meta.cause) byCause[it.meta.cause]=(byCause[it.meta.cause]||0)+1;});
  const subjStats=SUBJECTS.filter(s=>bySub[s.id]).map(s=>`<div class="mistake-stat-row"><span style="color:${s.color}">${s.name}</span><div class="bar"><i style="width:${Math.min(100, bySub[s.id]/Math.max(1,pending.length)*100)}%;background:${s.color}"></i></div><b>${bySub[s.id]}</b></div>`).join('') || '<span class="muted">暂无待订正错题</span>';
  const causeStats=MISTAKE_CAUSES.map(c=>byCause[c]?`<span class="cause-chip">${c} <b>${byCause[c]}</b></span>`:'').join('') || '<span class="muted">还没有归因记录，给错题选一个错因吧</span>';
  return `<div class="mistake-stats-grid">
    <div class="mistake-stat-card"><b>${pending.length}</b><span>待订正</span></div>
    <div class="mistake-stat-card"><b>${fixedCount}</b><span>已掌握</span></div>
    <div class="mistake-stat-card wide"><div class="mistake-stat-label">各科待订正分布</div>${subjStats}</div>
    <div class="mistake-stat-card wide"><div class="mistake-stat-label">错因分布（全部记录）</div><div class="cause-chips">${causeStats}</div></div>
  </div>`;
}
function updateMistakeList(){
  const all=hubAllMistakes(); const list=hubMistakeFiltered(all);
  const stats=document.getElementById('mistakeStats'); if(stats) stats.innerHTML=renderMistakeStats(all, list);
  const box=document.getElementById('mistakeList'); if(box) box.innerHTML=hubMistakeListHTML(list);
  const count=document.getElementById('mistakeCount'); if(count) count.textContent=`当前筛选 ${list.length} 道`;
  if(typeof persistUISoon==='function') persistUISoon();
}
function renderMistakes(){
  const all=hubAllMistakes(); const list=hubMistakeFiltered(all);
  const subjOpts=`<option value="all">全部科目</option>${SUBJECTS.map(s=>`<option value="${s.id}" ${hubUI.mistakeSubject===s.id?'selected':''}>${s.name} (${all.filter(x=>x.q.subject===s.id&&!x.meta.fixedAt).length})</option>`).join('')}`;
  const causeOpts=`<option value="all">全部错因</option><option value="none" ${hubUI.mistakeCause==='none'?'selected':''}>未归因</option>${MISTAKE_CAUSES.map(c=>`<option value="${c}" ${hubUI.mistakeCause===c?'selected':''}>${c}</option>`).join('')}`;
  const viewBtn=(v,l)=>`<button type="button" class="${hubUI.mistakeView===v?'on':''}" data-hub-action="mistake-view" data-val="${v}">${l}</button>`;
  return `
  <div class="page-head">
    <div>
      <div class="eyebrow">练习 · 错题</div>
      <h2>错题本</h2>
      <p>自动收集题库答错、看答案和标记待巩固的题，以及知识问答错题；按错因归类，写下订正提醒，再重做巩固。</p>
    </div>
    <div class="page-stats">
      <div class="pstat"><b>${all.length}</b><span>错题总数</span></div>
      <div class="pstat"><b>${all.filter(x=>!x.meta.fixedAt).length}</b><span>待订正</span></div>
      <div class="pstat"><b>${MISTAKE_CAUSES.length}</b><span>错因分类</span></div>
    </div>
  </div>
  <div id="mistakeStats">${renderMistakeStats(all,list)}</div>
  <div class="mistake-filters card">
    <div class="mistake-view-tabs">${viewBtn('pending','待订正')}${viewBtn('fixed','已掌握')}${viewBtn('all','全部')}</div>
    <select id="mistakeSubject" aria-label="按科目筛选">${subjOpts}</select>
    <select id="mistakeCause" aria-label="按错因筛选">${causeOpts}</select>
    <input id="mistakeSearch" type="search" value="${esc(hubUI.mistakeQuery)}" placeholder="搜索题干、考点、笔记…" aria-label="搜索错题">
    <span id="mistakeCount" class="mistake-count">当前筛选 ${list.length} 道</span>
  </div>
  <div id="mistakeList" class="mistake-list">${hubMistakeListHTML(list)}</div>`;
}

/* ---------- 事件 ---------- */
function handleHubClick(el, action){
  if(!action || !(action.startsWith('focus-') || action.startsWith('task-') || action.startsWith('mistake-'))) return false;
  if(action==='focus-toggle'){ hubToggleTimer(); return true; }
  if(action==='focus-reset'){ hubResetTimer(); return true; }
  if(action==='focus-mode'){
    if(hubUI.focusRunning) return true;
    hubUI.focusMode=el.dataset.val; hubUI.focusRemaining=(hubUI.focusMode==='work'?hubUI.focusWork:hubUI.focusBreak)*60;
    viewEl.innerHTML=renderFocus(); bindViewHandlers(); if(typeof persistUI==='function') persistUI(); return true;
  }
  if(action==='focus-work'){
    if(hubUI.focusRunning) return true;
    hubUI.focusWork=Number(el.dataset.val)||25; if(hubUI.focusMode==='work') hubUI.focusRemaining=hubUI.focusWork*60;
    viewEl.innerHTML=renderFocus(); bindViewHandlers(); if(typeof persistUI==='function') persistUI(); return true;
  }
  if(action==='focus-break'){
    if(hubUI.focusRunning) return true;
    hubUI.focusBreak=Number(el.dataset.val)||5; if(hubUI.focusMode==='break') hubUI.focusRemaining=hubUI.focusBreak*60;
    viewEl.innerHTML=renderFocus(); bindViewHandlers(); if(typeof persistUI==='function') persistUI(); return true;
  }
  if(action==='task-add'){
    const inp=document.getElementById('hubTaskInput'); const sel=document.getElementById('hubTaskQuadrant');
    const text=(inp?inp.value:'').trim(); if(!text){ toast('先写下要完成的任务','bulb'); return true; }
    S.tasks.unshift({id:'t'+Date.now()+Math.floor(Math.random()*1000), text:text.slice(0,80), quadrant:Number(sel?sel.value:2)||2, done:false, ts:Date.now()});
    saveState(); viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome();
    setTimeout(()=>document.getElementById('hubTaskInput')?.focus(),20);
    return true;
  }
  if(action==='task-toggle'){
    const t=(S.tasks||[]).find(x=>x.id===el.dataset.id); if(t){ t.done=!t.done; if(t.done) t.doneAt=Date.now(); saveState(); viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome(); }
    return true;
  }
  if(action==='task-del'){
    S.tasks=(S.tasks||[]).filter(x=>x.id!==el.dataset.id); saveState(); viewEl.innerHTML=renderFocus(); bindViewHandlers(); updateChrome(); return true;
  }
  if(action==='mistake-view'){ hubUI.mistakeView=el.dataset.val; hubUI.mistakeLimit=10; renderView('mistakes'); return true; }
  if(action==='mistake-more'){ hubUI.mistakeLimit+=10; updateMistakeList(); return true; }
  if(action==='mistake-fix'){
    const qid=el.dataset.qid; const meta=hubMeta(qid);
    if(meta.fixedAt){
      meta.fixedAt=null; meta.ts=Date.now();
      if(S.qstate[qid]){ S.qstate[qid].status='review'; S.qstate[qid].ts=Date.now(); }
      toast('已重新加入待订正','rotate');
    }
    else {
      meta.fixedAt=Date.now(); meta.ts=meta.ts||Date.now();
      if(S.qstate[qid]){ S.qstate[qid].status='mastered'; S.qstate[qid].ts=Date.now(); }
      toast('已标记掌握，移到“已掌握”','check');
    }
    saveState(); updateChrome(); updateMistakeList(); return true;
  }
  if(action==='mistake-remove'){
    const qid=el.dataset.qid, kind=el.dataset.kind; const meta=S.mistakeMeta[qid];
    if(meta){ delete S.mistakeMeta[qid]; }
    if(S.qstate[qid] && ['wrong','review','viewed'].includes(S.qstate[qid].status)){ S.qstate[qid].status='mastered'; S.qstate[qid].ts=Date.now(); }
    S.quizWrongs=(S.quizWrongs||[]).filter(w=>(typeof w==='string'?w:w.qid)!==qid);
    saveState(); updateChrome(); updateMistakeList(); toast('已移出错题本','check'); return true;
  }
  if(action==='mistake-retry'){
    const qid=el.dataset.qid, kind=el.dataset.kind;
    if(kind==='bank'){
      const q=BANK.find(x=>x.id===qid); if(!q) return true;
      delete S.qstate[qid]; delete bankUI.drafts[qid]; saveState();
      Object.assign(bankUI,{subject:q.subject, source:'all', region:'all', type:'all', difficulty:'all', status:'all', query:'', focusId:q.id, limit:6});
      go('bank'); requestScroll('#q-'+q.id,'center');
    } else {
      startQuiz({subject:'all', count:1, forcedId:qid});
    }
    return true;
  }
  return false;
}
function hubAfterChange(t){
  if(currentView==='mistakes' && t && t.matches){
    if(t.matches('#mistakeSubject')){ hubUI.mistakeSubject=t.value; hubUI.mistakeLimit=10; updateMistakeList(); return true; }
    if(t.matches('#mistakeCause')){ hubUI.mistakeCause=t.value; hubUI.mistakeLimit=10; updateMistakeList(); return true; }
    if(t.matches('[data-hub-change="mistake-cause"]')){
      const meta=hubMeta(t.dataset.qid); meta.cause=t.value; meta.ts=Date.now(); meta.fixedAt=meta.fixedAt||null; saveState(); updateMistakeList(); return true;
    }
  }
  if(currentView==='focus' && t && t.id==='hubTaskQuadrant'){ hubUI.taskQuadrant=Number(t.value)||2; if(typeof persistUI==='function') persistUI(); return true; }
  return false;
}
function hubAfterInput(t){
  if(!t) return false;
  if(currentView==='mistakes' && t.id==='mistakeSearch'){ hubUI.mistakeQuery=t.value; hubUI.mistakeLimit=10; updateMistakeList(); return true; }
  if(currentView==='mistakes' && t.dataset && t.dataset.hubInput==='mistake-note'){
    const meta=hubMeta(t.dataset.qid); meta.note=t.value; meta.ts=meta.ts||Date.now(); saveState(); return true;
  }
  return false;
}
function hubAfterRender(){
  if(currentView==='focus'){ hubInitTimer(); }
}
function hubInitTimer(){
  if(window.__hubTimerStarted) return;
  window.__hubTimerStarted=true;
  setInterval(hubClockTick, 500);
}

/* ---- app-boot.js ---- */
/* ================= 事件委托、快捷键与启动 ================= */
function toast(msg, iconName='check'){
  const root=document.getElementById('toastRoot'); if(!root) return;
  while(root.children.length>=3) root.removeChild(root.firstElementChild);
  const el=document.createElement('div'); el.className='toast';
  el.innerHTML=ic(iconName,15);
  const span=document.createElement('span'); span.textContent=msg; el.appendChild(span);
  root.appendChild(el);
  setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),240); }, 2600);
}
function closeSidebar(){
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('scrim')?.classList.remove('show');
}
function openSubjectKnowledge(sid){
  const first=KNOWLEDGE.find(k=>k.subject===sid);
  knowledgeUI.subject=sid; knowledgeUI.query=''; knowledgeUI.openId=first?first.id:undefined;
  go('knowledge');
}
function bootMistakeMeta(qid){
  if(!S.mistakeMeta) S.mistakeMeta={};
  if(!S.mistakeMeta[qid]) S.mistakeMeta[qid]={cause:'',note:'',ts:Date.now(),fixedAt:null};
  return S.mistakeMeta[qid];
}
function refreshHot(){
  viewEl.innerHTML=renderHot(); bindViewHandlers();
  if(typeof persistUI==='function') persistUI();
}
function refreshMaps(){
  viewEl.innerHTML=renderMaps(); bindViewHandlers();
  if(typeof persistUI==='function') persistUI();
}
function refreshQuizSetup(){
  stopQuizTimer();
  viewEl.innerHTML=renderQuiz(); bindViewHandlers(); updateChrome();
  if(typeof persistUI==='function') persistUI();
}
function bindViewHandlers(){
  viewEl.onclick=onViewClick;
  viewEl.onchange=onViewChange;
  viewEl.oninput=onViewInput;
}
function onViewClick(e){
  const el=e.target.closest ? e.target.closest('[data-action],[data-hub-action]') : null;
  if(!el || !(viewEl.contains(el) || (el.closest && el.closest('#plotCard')))) return;
  const action=el.dataset.action || el.dataset.hubAction;

  /* 知识点微课视频 / 学习管理 / 互动实验室 / 学习锦囊 */
  if(typeof handleKnvClick==='function' && handleKnvClick(el, action)) return;
  if(typeof handleHubClick==='function' && handleHubClick(el, el.dataset.hubAction || action)) return;
  if(typeof handleLabClick==='function' && handleLabClick(el, action)) return;
  if(typeof handleToolsClick==='function' && handleToolsClick(el, action)) return;
  if(typeof handleSolverClick==='function' && handleSolverClick(el, action)) return;

  /* 通用 */
  if(action==='goto'){ go(el.dataset.route); return; }
  if(action==='start-review'){ startReview(); return; }
  if(action==='goto-bank'){ go('bank'); return; }
  if(action==='goto-hot'){ go('hot'); return; }
  if(action==='goto-curve'){ go('curve'); return; }

  /* 首页 */
  if(action==='toggle-daily'){ homeUI.revealDaily=!homeUI.revealDaily; renderView('home'); return; }
  if(action==='open-daily'){ openBankQuestion(el.dataset.qid); return; }
  if(action==='open-subject'){ openSubjectKnowledge(el.dataset.subject); return; }
  if(action==='plan-go'){
    const r=el.dataset.route;
    if(r==='cards' && dueCards().length>0){ startReview(); } else { go(r); }
    return;
  }
  if(action==='quick-quiz'){ startQuiz({subject:'all', count:10}); return; }
  if(action==='reload-view'){ renderView(currentView); return; }
  if(action==='open-hot'){
    const sid=el.dataset.subject; const name=el.dataset.name;
    const open=()=>{
      hotUI.subject=sid; hotUI.active=Math.max(0, HOT.filter(h=>h.subject===sid).findIndex(h=>h.name===name));
      go('hot');
    };
    if(typeof dataReady==='function' && dataReady('hot')) open();
    else ensureData(['hot']).then(open).catch(()=>toast('高频考点加载失败，请检查网络后重试','flag'));
    return;
  }

  /* 题库 */
  if(action==='bank-filter'){
    const key=el.dataset.key, val=el.dataset.val;
    bankUI[key]=val; bankUI.limit=6; bankUI.focusId=null;
    renderView('bank');
    return;
  }
  if(action==='clear-bank-filters'){
    Object.assign(bankUI,{subject:'all',source:'all',region:'all',type:'all',difficulty:'all',status:'all',query:'',limit:6,focusId:null,drafts:{}});
    renderView('bank');
    return;
  }
  if(action==='pick-option'){
    const qid=el.dataset.qid, i=Number(el.dataset.index);
    const q=BANK.find(x=>x.id===qid); if(!q || S.qstate[qid]) return;
    if(q.type==='multi'){
      let arr=Array.isArray(bankUI.drafts[qid])?bankUI.drafts[qid].slice():[];
      arr=arr.includes(i)?arr.filter(x=>x!==i):[...arr,i].sort((a,b)=>a-b);
      bankUI.drafts[qid]=arr;
    } else {
      bankUI.drafts[qid]=i;
    }
    updateBankResults(qid);
    return;
  }
  if(action==='submit-answer'){
    const qid=el.dataset.qid; const q=BANK.find(x=>x.id===qid); if(!q||S.qstate[qid]) return;
    const draft=bankUI.drafts[qid]; if(draft==null || (Array.isArray(draft)&&!draft.length)) return;
    let ok=false;
    if(Array.isArray(q.answer)){ const a=Array.isArray(draft)?draft.slice().sort((x,y)=>x-y):[draft]; ok=a.length===q.answer.length&&a.every((v,i)=>v===q.answer[i]); }
    else ok=draft===q.answer;
    S.qstate[qid]={status:ok?'correct':'wrong', selected:draft, attempts:1, ts:Date.now()};
    if(!ok){ const meta=bootMistakeMeta(qid); meta.fixedAt=null; meta.ts=Date.now(); }
    else if(S.mistakeMeta && S.mistakeMeta[qid]){ S.mistakeMeta[qid].fixedAt=Date.now(); S.mistakeMeta[qid].ts=Date.now(); }
    delete bankUI.drafts[qid];
    const tr=todayActivity(); if(!tr.qids.includes(qid)) tr.qids.push(qid);
    saveState(); updateChrome(); updateBankResults(qid);
    toast(ok?'回答正确，已计入今日进度':'答错了，解析已展开，可稍后重做', ok?'check':'bulb');
    return;
  }
  if(action==='reveal-answer'){
    const qid=el.dataset.qid; const q=BANK.find(x=>x.id===qid); if(!q||S.qstate[qid]) return;
    S.qstate[qid]={status:'viewed', selected:null, attempts:1, ts:Date.now()};
    const meta=bootMistakeMeta(qid); meta.fixedAt=null; meta.ts=Date.now();
    const tr=todayActivity(); if(!tr.qids.includes(qid)) tr.qids.push(qid);
    saveState(); updateChrome(); updateBankResults(qid);
    return;
  }
  if(action==='self-assess'){
    const qid=el.dataset.qid; const status=el.dataset.status;
    if(!S.qstate[qid]) return;
    S.qstate[qid].status=status; S.qstate[qid].ts=Date.now();
    const meta=bootMistakeMeta(qid);
    if(status==='review'){ meta.fixedAt=null; meta.ts=Date.now(); }
    else if(status==='mastered'){ meta.fixedAt=Date.now(); meta.ts=meta.ts||Date.now(); }
    saveState(); updateChrome(); updateBankResults(qid);
    toast(status==='mastered'?'已标记为「掌握」':'已加入「待巩固」，可稍后重做', status==='mastered'?'check':'flag');
    return;
  }
  if(action==='retry-question'){
    const qid=el.dataset.qid; delete S.qstate[qid]; delete bankUI.drafts[qid];
    saveState(); updateChrome(); updateBankResults();
    toast('已清除本题作答，可以重新练习','rotate');
    return;
  }
  if(action==='toggle-bookmark'){
    const qid=el.dataset.qid; const i=S.bookmarks.indexOf(qid);
    const on=i>=0; if(on) S.bookmarks.splice(i,1); else S.bookmarks.push(qid);
    saveState();
    if(bankUI.status==='bookmarked'){ updateChrome(); updateBankResults(); return; }
    el.classList.toggle('active', !on);
    el.setAttribute('aria-label', !on?'取消收藏':'收藏本题');
    el.title=!on?'取消收藏':'收藏本题';
    return;
  }
  if(action==='bank-load-more'){ bankUI.limit+=6; updateBankResults(); return; }
  if(action==='bank-random'){
    const list=bankFiltered(); if(!list.length) return;
    const q=list[Math.floor(Math.random()*list.length)];
    bankUI.focusId=q.id; bankUI.limit=6;
    updateBankResults(q.id);
    setTimeout(()=>document.getElementById('q-'+q.id)?.scrollIntoView({behavior:'smooth',block:'center'}),30);
    toast(`抽到：${SUBJECT_MAP[q.subject].name} · ${q.kp}`,'shuffle');
    return;
  }

  /* 知识点 */
  if(action==='kn-subject'){
    knowledgeUI.subject=el.dataset.val; knowledgeUI.query=''; knowledgeUI.openId=undefined;
    renderView('knowledge');
    return;
  }
  if(action==='kn-clear-search'){
    knowledgeUI.query=''; knowledgeUI.openId=undefined;
    renderView('knowledge');
    return;
  }
  if(action==='toggle-kn'){
    const id=el.dataset.id;
    knowledgeUI.openId=knowledgeUI.openId===id?null:id;
    updateKnowledgeContent();
    if(knowledgeUI.openId){
      setTimeout(()=>{
        const c=document.getElementById('kn-'+id); if(!c) return;
        const r=c.getBoundingClientRect();
        if(r.top<78 || r.top>window.innerHeight*0.55) c.scrollIntoView({behavior:'smooth',block:'start'});
      },30);
    }
    return;
  }
  if(action==='open-kn'){
    const id=el.dataset.id; knowledgeUI.openId=id;
    updateKnowledgeContent();
    setTimeout(()=>document.getElementById('kn-'+id)?.scrollIntoView({behavior:'smooth',block:'start'}),30);
    return;
  }
  if(action==='toggle-read'){
    const id=el.dataset.id; const on=!S.read[id];
    if(on) S.read[id]=true; else delete S.read[id];
    saveState(); updateChrome(); updateKnowledgeContent();
    toast(on?'已标记为已读':'已取消已读标记', on?'check':'rotate');
    return;
  }
  if(action==='kn-to-bank'){
    const sid=el.dataset.subject;
    Object.assign(bankUI,{subject:sid,source:'all',region:'all',type:'all',difficulty:'all',status:'all',query:'',limit:6,focusId:null,drafts:{}});
    go('bank');
    return;
  }

  /* 思维导图 */
  if(action==='map-subject'){
    mapUI.subject=el.dataset.val; mapUI.collapsed={}; mapUI.selected={type:'branch',bi:0,ci:null};
    refreshMaps();
    return;
  }
  if(action==='map-zoom'){
    const z=mapUI.zoom||1, v=el.dataset.val;
    if(v==='in') mapUI.zoom=Math.min(1.6, Math.round((z+0.15)*100)/100);
    else if(v==='out') mapUI.zoom=Math.max(0.6, Math.round((z-0.15)*100)/100);
    else mapUI.zoom=1;
    refreshMaps();
    centerMapSelected();
    return;
  }
  if(action==='map-expand'){ mapUI.collapsed={}; refreshMaps(); return; }
  if(action==='map-collapse'){
    mapUI.collapsed={0:true,1:true,2:true,3:true};
    mapUI.selected={type:'root',bi:null,ci:null};
    refreshMaps();
    return;
  }
  if(action==='map-reset'){
    mapUI.collapsed={}; mapUI.selected={type:'branch',bi:0,ci:null};
    refreshMaps();
    return;
  }
  if(action==='map-root'){
    mapUI.selected={type:'root',bi:null,ci:null};
    refreshMaps();
    return;
  }
  if(action==='map-branch'){
    const bi=Number(el.dataset.bi);
    if(mapUI.collapsed[bi]) delete mapUI.collapsed[bi]; else mapUI.collapsed[bi]=true;
    mapUI.selected={type:'branch',bi,ci:null};
    refreshMaps();
    return;
  }
  if(action==='map-leaf'){
    const bi=Number(el.dataset.bi), ci=Number(el.dataset.ci);
    delete mapUI.collapsed[bi];
    mapUI.selected={type:'leaf',bi,ci};
    refreshMaps();
    centerMapSelected();
    if(window.matchMedia('(max-width: 980px)').matches){
      setTimeout(()=>document.getElementById('mapSide')?.scrollIntoView({behavior:'smooth',block:'start'}),40);
    }
    return;
  }
  if(action==='map-to-bank'){
    const sid=el.dataset.subject;
    Object.assign(bankUI,{subject:sid,source:'all',region:'all',type:'all',difficulty:'all',status:'all',query:'',limit:6,focusId:null,drafts:{}});
    go('bank');
    return;
  }
  if(action==='map-to-knowledge'){
    openSubjectKnowledge(el.dataset.subject);
    return;
  }
  if(action==='map-open-knowledge'){
    const sid=el.dataset.subject||mapUI.subject;
    const target=KNOWLEDGE.find(k=>k.id===el.dataset.kid && k.subject===sid) || KNOWLEDGE.find(k=>k.id===el.dataset.kid) || KNOWLEDGE.find(k=>k.subject===sid);
    if(!target){ toast('未找到对应知识点','flag'); return; }
    knowledgeUI.subject=target.subject; knowledgeUI.query=''; knowledgeUI.openId=target.id;
    go('knowledge');
    const scrollToKn=()=>{ const c=document.getElementById('kn-'+target.id); if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); };
    setTimeout(scrollToKn,160); setTimeout(scrollToKn,520);
    return;
  }

  /* 高频考点 */
  if(action==='hot-subject'){
    hotUI.subject=el.dataset.val; hotUI.active=0;
    refreshHot();
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }
  if(action==='hot-pick'){
    const idx=Number(el.dataset.index);
    hotUI.active=idx;
    if(typeof persistUI==='function') persistUI();
    const list=HOT.filter(h=>h.subject===hotUI.subject);
    document.querySelectorAll('.hot-row').forEach((r,i)=>r.classList.toggle('on', i===idx));
    const detail=document.getElementById('hotDetail');
    if(detail) detail.innerHTML=hotDetailHTML(list, idx, hotUI.subject);
    if(window.matchMedia('(max-width: 980px)').matches && detail){
      setTimeout(()=>detail.scrollIntoView({behavior:'smooth',block:'start'}),40);
    }
    return;
  }
  if(action==='hot-to-bank'){
    const sid=el.dataset.subject;
    Object.assign(bankUI,{subject:sid,source:'all',region:'all',type:'all',difficulty:'all',status:'all',query:'',limit:6,focusId:null,drafts:{}});
    go('bank');
    return;
  }
  if(action==='hot-to-map'){
    const sid=el.dataset.subject;
    mapUI.subject=sid; mapUI.collapsed={}; mapUI.selected={type:'branch',bi:0,ci:null};
    go('maps');
    return;
  }

  /* 复习卡片 */
  if(action==='cards-filter'){
    cardsUI[el.dataset.key]=el.dataset.val; cardsUI.index=0; cardsUI.flipped=false;
    refreshCards();
    return;
  }
  if(action==='flip-card'){ toggleCardFlip(); return; }
  if(action==='shuffle-cards'){ shuffleCards(); return; }
  if(action==='card-prev'){ moveCard(-1); return; }
  if(action==='card-next'){ moveCard(1); return; }
  if(action==='grade-card'){ gradeCard(el.dataset.grade); return; }
  if(action==='jump-card'){ jumpToCard(el.dataset.id); return; }

  /* 知识问答 */
  if(action==='quiz-subject'){ quizUI.subject=el.dataset.val; refreshQuizSetup(); return; }
  if(action==='quiz-count'){ quizUI.count=Number(el.dataset.val); refreshQuizSetup(); return; }
  if(action==='quiz-start'){ startQuiz({subject:quizUI.subject, count:quizUI.count}); return; }
  if(action==='quiz-quit'){
    stopQuizTimer(); quizUI.phase='setup'; quizUI.selected=null; quizUI.questions=[]; quizUI.idx=0; quizUI.answers=[]; quizUI.elapsed=0;
    if(typeof persistUI==='function') persistUI();
    viewEl.innerHTML=renderQuiz(); bindViewHandlers(); updateChrome();
    toast('已退出本轮，成绩未保存','rotate');
    return;
  }
  if(action==='quiz-answer'){ answerQuizOption(Number(el.dataset.index)); return; }
  if(action==='quiz-next'){ nextQuiz(); return; }
  if(action==='quiz-retry'){ startQuiz({subject:quizUI.subject, count:quizUI.count}); return; }
  if(action==='quiz-setup'){
    stopQuizTimer(); quizUI.phase='setup'; quizUI.selected=null; quizUI.questions=[]; quizUI.idx=0; quizUI.answers=[]; quizUI.elapsed=0;
    if(typeof persistUI==='function') persistUI();
    viewEl.innerHTML=renderQuiz(); bindViewHandlers(); updateChrome();
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }
  if(action==='quiz-to-bank'){
    const sid=el.dataset.subject;
    Object.assign(bankUI,{subject:sid,source:'all',region:'all',type:'all',difficulty:'all',status:'all',query:'',limit:6,focusId:null,drafts:{}});
    go('bank');
    return;
  }
}
function onViewChange(e){
  const t=e.target;
  if(typeof handleKnvChange==='function' && handleKnvChange(t)) return;
  if(typeof hubAfterChange==='function' && hubAfterChange(t)) return;
  if(typeof labAfterChange==='function' && labAfterChange(t)) return;
  if(currentView==='bank' && t.matches && t.matches('[data-bank-select]')){
    bankUI[t.dataset.bankSelect]=t.value; bankUI.limit=6; bankUI.focusId=null;
    renderView('bank');
  }
}
function onViewInput(e){
  const t=e.target;
  if(typeof handleKnvInput==='function' && handleKnvInput(t)) return;
  if(typeof hubAfterInput==='function' && hubAfterInput(t)) return;
  if(typeof labAfterInput==='function' && labAfterInput(t)) return;
  if(typeof toolsAfterInput==='function' && toolsAfterInput(t)) return;
  if(typeof solverAfterInput==='function' && solverAfterInput(t)) return;
  if(t.id==='bankSearch' && currentView==='bank'){
    bankUI.query=t.value; bankUI.limit=6; bankUI.focusId=null;
    updateBankResults();
    return;
  }
  if(t.id==='knSearch' && currentView==='knowledge'){
    knowledgeUI.query=t.value; knowledgeUI.openId=undefined;
    const clearBtn=document.getElementById('knClearBtn');
    if(clearBtn) clearBtn.classList.toggle('hidden', !t.value.trim());
    updateKnowledgeContent();
    return;
  }
  if(t.id==='curveDay' && currentView==='curve'){
    updateCurveSlider(t.value);
  }
}

/* ---------- 键盘 ---------- */
function isTypingTarget(t){
  if(!t) return false;
  const tag=(t.tagName||'').toLowerCase();
  return tag==='input'||tag==='textarea'||tag==='select'||t.isContentEditable;
}
function onGlobalKeydown(e){
  const overlay=document.getElementById('searchOverlay');
  const searchOpen=overlay && !overlay.hidden;
  if(e.key==='Escape' && currentView==='focus' && document.getElementById('hubTaskInput')===document.activeElement){ e.target.blur(); return; }
  const extOverlay=document.getElementById('extOverlay');
  const plotCard=document.getElementById('plotCard');
  if(e.key==='Escape' && plotCard && plotCard.classList.contains('is-full')){ closePlotFull(); return; }
  if(e.key==='Escape' && extOverlay && !extOverlay.hidden){ closeExtTool(); return; }
  if(e.key==='Escape'){
    if(searchOpen){ closeSearch(); return; }
    closeSidebar();
    return;
  }
  if(searchOpen) return;
  if(isTypingTarget(e.target)) return;

  if(e.key==='/' && !e.metaKey && !e.ctrlKey && !e.altKey){
    e.preventDefault(); openSearch(''); return;
  }
  if(currentView==='maps' && (e.key==='Enter' || e.key===' ') && !e.metaKey && !e.ctrlKey && !e.altKey){
    const node=e.target && e.target.closest ? e.target.closest('.map-node') : null;
    if(node){
      e.preventDefault();
      node.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
      const sel=document.querySelector('.map-node.sel');
      if(sel && sel.focus){ try{ sel.focus({preventScroll:true}); }catch(err){} }
      return;
    }
  }
  if(currentView!=='cards') return;
  if(e.metaKey||e.ctrlKey||e.altKey) return;
  const tag=(e.target.tagName||'').toLowerCase();
  const interactive=['button','a','summary'].includes(tag);
  if(e.code==='Space' || e.key===' '){
    if(interactive && !e.target.closest('#flashcard')) return;
    e.preventDefault(); toggleCardFlip(); return;
  }
  if(e.key==='ArrowLeft'){ e.preventDefault(); moveCard(-1); return; }
  if(e.key==='ArrowRight'){ e.preventDefault(); moveCard(1); return; }
  if(cardsUI.flipped && ['1','2','3'].includes(e.key)){
    e.preventDefault();
    gradeCard(e.key==='1'?'forgot':e.key==='2'?'fuzzy':'easy');
  }
}

/* ---------- 初始化 ---------- */
function initApp(){
  if(typeof SITE_META === 'undefined' && typeof normalizeAllContentText==='function') normalizeAllContentText();
  if(typeof restoreUIFromState==='function') restoreUIFromState();
  renderSideNav();
  if(typeof initAskAI==='function') initAskAI();
  if(typeof initExtOverlay==='function') initExtOverlay();
  if(typeof initLabWindows==='function') initLabWindows();
  if(typeof initKnvEvents==='function') initKnvEvents();
  if(typeof hubInitTimer==='function') hubInitTimer();
  if(typeof aiRestoreLastSession==='function') aiRestoreLastSession();
  const rawRoute=location.hash.replace(/^#\/?/,'').split('?')[0];
  let initialRoute=ROUTES[rawRoute]?rawRoute:null;
  if(!initialRoute && rawRoute){ initialRoute='nf'; }
  if(!initialRoute){
    const resumeRoutes=['bank','knowledge','maps','hot','cards','curve','quiz','mistakes','tools','focus'];
    const savedRoute=(typeof S!=='undefined' && S && S.lastRoute) || '';
    initialRoute=(!rawRoute && resumeRoutes.includes(savedRoute)) ? savedRoute : 'home';
    try{ history.replaceState(null,'','#/'+initialRoute); }catch(err){ location.hash='#/'+initialRoute; }
  }
  const sidebar=document.getElementById('sidebar');
  const scrim=document.getElementById('scrim');
  document.getElementById('menuBtn')?.addEventListener('click',()=>{
    sidebar.classList.add('open'); scrim.classList.add('show');
  });
  scrim?.addEventListener('click',closeSidebar);
  document.getElementById('sideNav')?.addEventListener('click',e=>{
    if(e.target.closest('a') || e.target.closest('[data-ask-open]')) closeSidebar();
  });
  document.getElementById('sideFocus')?.addEventListener('click',e=>{
    if(e.target.closest('[data-side-action="review"]')) startReview();
  });
  document.getElementById('searchBtn')?.addEventListener('click',()=>openSearch(''));
  document.getElementById('searchClose')?.addEventListener('click',closeSearch);
  const overlay=document.getElementById('searchOverlay');
  overlay?.addEventListener('click',e=>{ if(e.target===overlay) closeSearch(); });
  const searchInput=document.getElementById('searchInput');
  searchInput?.addEventListener('input',()=>updateSearchResults(searchInput.value));
  searchInput?.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      const first=document.querySelector('#searchBody .sr-item');
      if(first){ e.preventDefault(); first.click(); }
    }
  });
  document.getElementById('searchBody')?.addEventListener('click',e=>{
    const retry=e.target.closest('[data-action="search-retry"]');
    if(retry){
      DATA_READY.delete('search'); delete DATA_PROMISES['search']; SEARCH_MISSING=[];
      if(typeof searchBootLoading!=='undefined') searchBootLoading=true;
      openSearch(searchInput.value||'');
      return;
    }
    const sugg=e.target.closest('[data-suggest]');
    if(sugg){
      searchInput.value=sugg.dataset.suggest; updateSearchResults(searchInput.value); searchInput.focus();
      return;
    }
    const item=e.target.closest('[data-sr-type]');
    if(item) openSearchResult(item.dataset.srType, item.dataset.srId);
  });
  window.addEventListener('keydown',onGlobalKeydown);
  window.addEventListener('pagehide',()=>{ if(typeof persistUI==='function') persistUI(); });
  let labResizeTimer=null;
  window.addEventListener('resize',()=>{
    if(currentView!=='lab' && currentView!=='solver') return;
    clearTimeout(labResizeTimer);
    labResizeTimer=setTimeout(()=>{
      if(currentView==='lab'){
        if(typeof labDraw==='function') labDraw();
        if(typeof labPlusUpdate==='function') labPlusUpdate();
      }
      if(currentView==='solver' && typeof drawSolverPlots==='function') drawSolverPlots();
      if(currentView==='solver' && typeof sxDraw==='function') sxDraw();
    },120);
  });
  window.addEventListener('hashchange',()=>{
    const route=parseHashRoute();
    closeSearch(); closeSidebar();
    if(route!=='quiz' && quizUI.phase==='playing' && quizUI.startTime){
      quizUI.elapsed=Math.max(0, Math.floor((Date.now()-quizUI.startTime)/1000));
    }
    if(route!=='quiz') stopQuizTimer();
    if(typeof persistUI==='function') persistUI();
    window.scrollTo({top:0,behavior:'auto'});
    renderView(route);
  });
  window.__GAK_BOOTED__=true;
  renderView(parseHashRoute());
}
initApp();