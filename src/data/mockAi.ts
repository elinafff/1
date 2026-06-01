/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pet, Message } from '../types';

interface MedicalAnalysis {
  text: string;
  symptomSeverity?: 'info' | 'warning' | 'critical';
  triageRecommendation?: string;
  possibleCauses?: string[];
  careSteps?: string[];
}

// Pre-defined expert answers for realistic pet symptom matching
export function analyzeSymptom(input: string, pet?: Pet): MedicalAnalysis {
  const query = input.toLowerCase();
  const petName = pet ? pet.name : '您的宠物';
  const petTypeName = pet ? (pet.type === 'dog' ? '狗狗' : pet.type === 'cat' ? '猫咪' : '小宠') : '宠物';

  // Issue 1: Vomiting (呕吐)
  if (query.includes('吐') || query.includes('等吐') || query.includes('呕')) {
    return {
      text: `收到关于 **${petName}** 出现呕吐症状的心因咨询。呕吐是${petTypeName}非常常见的非特异性症状，可能只是偶尔的胃部不适，也可能预示着严重的潜在疾病。以下是针对 **${petName}** 此时状况的医学建议：`,
      symptomSeverity: 'warning',
      triageRecommendation: '⚠️ 留观咨询 (建议密切关注，若伴随精神极度委靡请立即送医)',
      possibleCauses: [
        '饮食不当（如进食过快、摄入变质或不耐受的食物）',
        '寄生虫感染或体内毛球症（特别是猫咪）',
        '急性胃肠炎（可能因温差或细菌感染引起）',
        '病毒性传染病（如犬细小病毒、猫瘟病毒等）',
        '误食异物导致的消化道梗阻（需紧急放射学检查）'
      ],
      careSteps: [
        '**禁食禁水观察**：建议先禁食禁水 4-6 小时，让胃黏膜得到休息。若期间未再引发呕吐，可少量提供温水。',
        '**调整清淡饮食**：禁食结束后，首次喂食应选择极易消化的食物，如水煮鸡胸肉碎混稀饭，或处方易消化罐头，量控制在平时的1/3。',
        '**观察呕吐物性状**：记录呕吐物是未消化食物、黄水白沫，还是带血。黄水通常伴随空腹，带血或深色物必须高度警惕。',
        '**排查异物风险**：回想家中是否有缺失的玩具零件、塑料袋、绿植或线头等可能被误食的情况。'
      ]
    };
  }

  // Issue 2: Diarrhea / Loose stool (拉肚子 / 腹泻 / 软便)
  if (query.includes('拉') || query.includes('稀') || query.includes('腹泻') || query.includes('软便') || query.includes('便秘')) {
    return {
      text: `检测到 **${petName}** 涉及排便异常（腹泻/软便）的情境解析。${petTypeName}的消化道十分敏感，肠道菌群失调非常容易引起此类症状。我们将根据临床常识提炼科学建议：`,
      symptomSeverity: 'warning',
      triageRecommendation: '⚠️ 留观咨询 (软便可在家护理，水样便或果冻血便请立即检查)',
      possibleCauses: [
        '突然换粮未遵循“七天换粮法”，导致胃肠不适应',
        '受凉或天气转冷导致肠蠕动加快、肠痉挛',
        '寄生虫活动（如滴虫、球虫、蛔虫等）活跃',
        '沙门氏菌或大肠杆菌性急性肠炎'
      ],
      careSteps: [
        '**补充肠道有益菌**：可立即口服宠物专用益生菌（如布拉迪酵母菌），帮助紊乱的肠道重新建立菌群屏障。',
        '**补充水分防脱水**：腹泻极易导致水分和电解质流失。可以使用口服补液盐（可在温水中冲泡极少量）补充电解质。',
        '**保持臀部和环境清洁**：腹泻后的排泄物可能沾染体毛，需及时用宠物湿纸巾清理，防止二次舔舐造成反复感染。',
        '**近日内驱虫排查**：确认上次体内驱虫的具体日期，若已超过3个月，建议在排便好转后尽快进行针对性驱虫。'
      ]
    };
  }

  // Issue 3: Loss of appetite / Lethargy / Weakness (精神不好 / 不吃东西 / 委靡 / 绝食)
  if (query.includes('不吃') || query.includes('精神不好') || query.includes('不食') || query.includes('绝食') || query.includes('委靡') || query.includes('趴') || query.includes('虚弱')) {
    return {
      text: `**${petName}** 当前精神状态欠佳且伴有食欲下降，这通常是${petTypeName}生病、发热、疼痛或内脏不适的核心信号。宠物往往擅长隐藏不适，当表现出退缩、不理人、拒食时，必须引以为戒：`,
      symptomSeverity: 'warning',
      triageRecommendation: '⚠️ 密切观察 (若 refusal feed 超过 24 小时，幼龄宠物超过 12 小时需立即见医生)',
      possibleCauses: [
        '体内潜在剧烈疼痛（如关节炎、胰腺炎、结石等）',
        '口腔问题（如牙龈炎、口炎、掉牙痛等导致想吃但不敢张口）',
        '处于发热状态（各种感染引发的免疫应答）',
        '情绪不适或环境应激（如新搬家、家里来了陌生人或宠物）'
      ],
      careSteps: [
        '**测量基础体温**：若有宠物红外耳温枪，可进行测量。猫狗正常体温为 38.0℃ - 39.2℃，高于 39.5℃ 即为发烧。',
        '**尝试温热适口性好的食物**：将湿粮罐头微波稍稍加热（温热即可，忌烫）以散发肉香，或挑到手心上引诱其舔舐。',
        '**按压检查身体痛点**：轻柔触摸宠物的腹部、背部、关节，查看在按到某一特定位置时是否会发出哈气、呜呜声、挣扎或闪躲，以此排查局部疼痛。',
        '**提供完全安静、光线暗淡的休息环境**：避免人声喧哗，给足其安全感，持续关注其小便和排便排气情况。'
      ]
    };
  }

  // Issue 4: Skin scratching / Hair loss (皮肤病 / 痒 / 掉毛 / 癣 / 红疹 / 抓挠)
  if (query.includes('痒') || query.includes('掉毛') || query.includes('红') || query.includes('红斑') || query.includes('秃') || query.includes('抓') || query.includes('癣') || query.includes('皮肤')) {
    return {
      text: `了解到关于 **${petName}** 抓挠身体、皮肤发红或有局部脱毛掉毛的症状描述。皮肤病虽然少有危及生命的隐患，但极为折磨宠物精神，极易因不断抓挠舔咬继发深层严重细菌感染：`,
      symptomSeverity: 'info',
      triageRecommendation: '🏡 居家科学护理及专科排查 (可在做好防护前提下按步骤逐步照料)',
      possibleCauses: [
        '体外寄生虫（跳蚤、疥螨、蠕形螨、耳痒螨等）叮咬刺激',
        '真菌感染（猫癣、小孢子菌感染，高发于潮湿季节）',
        '过敏性皮炎（对特定食物蛋白、空气环境花粉、粉尘、甚至洗澡香波过敏）',
        '潮湿环境或洗澡后未彻底吹干造成的细菌性脓皮症'
      ],
      careSteps: [
        '**首要步骤：佩戴伊丽莎白圈（颈圈）**：防止 **${petName}** 继续舔咬、抓挠受损区域，这可以阻断“抓痒越烈--创面越大--感染越重”的恶性循环。',
        '**安全的外用杀菌抑菌**：可先用温和的宠物洗必泰溶液或宠物皮肤专用的银离子喷剂进行局部消炎与杀菌。',
        '**彻底做一次体外驱虫**：使用大品牌高效体外驱虫药（如超可信、贝卫多、爱沃克等），确保体内外没有寄生虫骚扰。',
        '**补充卵磷脂和不饱和脂肪酸（Omega-3/6）**：日常膳食中添加宠物鱼油或卵磷脂，有效提升皮肤屏障修护能力，缓解干燥脱屑。'
      ]
    };
  }

  // Issue 5: Traumatic Injury / Bleeding / Fracture (受伤 / 流血 / 瘸腿 / 骨折 / 摔)
  if (query.includes('伤') || query.includes('血') || query.includes('摔') || query.includes('瘸') || query.includes('瘸腿') || query.includes('跛') || query.includes('骨折')) {
    return {
      text: `提示！检测到 **${petName}** 目前涉及外伤、出血或行走步态异常（瘸腿坡行）。这往往由碰撞、滑倒、高空坠落（特别是折耳猫或关节退化犬）或者尖锐异物刺伤所致，处理必须注意自身防护与动物安抚：`,
      symptomSeverity: 'critical',
      triageRecommendation: '🚨 紧急避险与重症就诊 (急需限动止血并送医拍摄X光片检查)',
      possibleCauses: [
        '四肢骨骼骨折，肌肉、韧带严重扭伤或拉伤',
        '关节脱位、退行性骨病急性发作，或髌骨脱位（小型犬如泰迪、博美极其高发）',
        '爪部及肉垫被玻璃碎、钉子、荆棘割伤流血',
        '内脏受碰撞出血（通常伴有呼吸浅快、可视粘膜苍白）'
      ],
      careSteps: [
        '**避免二次伤害：限制运动**：立刻将 **${petName}** 转移到空间狭小、铺设软垫的笼子或纸箱中，禁止其跳跃蹦跑。',
        '**明处伤口压迫止血**：若是明显外伤出血，立即用干净的纱布或无菌棉签按压创面 3-5 分钟直至血流减缓，切忌乱涂爽身粉或红药水。',
        '**不要强行抚摸扭伤部位**：疼痛中的宠物情绪极易失控，强行检查可能导致 **${petName}** 出于防御本能咬伤主人。',
        '**警惕高空坠落的内伤**：若不慎从高空坠下，就算外表无流血，也急需进行腹腔超声和胸腔X线检查，排除创伤性气胸及内脏脏器碎裂。'
      ]
    };
  }

  // Generic prompt helper
  return {
    text: `你好！我是 **智能宠物医师 AI**。很高兴为您和 **${petName}** 提供健康咨询和科学喂养建议。

我已充分登记了 **${petName}** (${petTypeName} / ${pet ? pet.breed : '未知品种'} / ${pet ? pet.ageYears + '岁' + pet.ageMonths + '个月' : '未知年龄'}) 的基础设定。

我检测到您提问探讨的方向较广或包含日常护理疑问。为了帮您进行更针对性的深度剖析，您可以围绕以下几个核心细节展开描述：
1. **该症状持续时间**（例如：是一天内突然出现，还是断断续续几周了）？
2. **精神和食欲表现**（是否依然活蹦乱跳爱吃零食，还是整天嗜睡只趴着）？
3. **大小便状况**（猫狗尿液颜色有无异常？大便是否成型）？
4. **近期饮食变动**（近期是否有换粮、使用了新零食、或者可能偷吃了桌上的菜）？

若您遇到 **呕吐、拉肚子、皮肤红疹、虚弱绝食、外伤骨折** 等常见健康困扰，均可直接向我叙述，我会立即输出专业的兽医指引！`,
    symptomSeverity: 'info',
    triageRecommendation: '🏡 科学养宠咨询 (日常喂养、精细照料学问与预防防病机制指南)',
    possibleCauses: [
      '缺乏专业、体系化的宠物管家膳食配方建议',
      '气候多变或季节转换引起的敏感期微小不适',
      '需要定期执行而尚未执行到位的疫苗/免疫及驱虫计划'
    ],
    careSteps: [
      '**建立每日状态日记**：记录爱宠的每日食量、运动时长以及粪便照片。',
      '**按时完成基础免疫**：犬猫每年按期注射核心联苗（如妙三多/卫佳八）以及狂犬疫苗。',
      '**提供恒定干净饮水**：推荐使用宠物过滤循环饮水机，诱导爱宠并促进多喝水，预防肾病痛下水道结石。'
    ]
  };
}
