<template>
  <div class="w-full h-full flex justify-center items-center bg-slate-100">
    <el-scrollbar height="800px" style="width: 1000px;" class="flex justify-center items-center" ref="scrollbarRef">
      <el-timeline style="max-width: 600px">
        <el-timeline-item timestamp="史前时代" placement="top">
          <el-card>
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初创造宇宙。</p>
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初生出堕落母神，欲望母树，混沌之子。</p>
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初与堕落母神生出其他旧日，包括命运女神（长女），宿命之环，超星主宰，高维俯视者，不熄的呓语，原初饥饿，衰败君王等。</p>
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初陷入沉睡。</p>
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>沉睡中的最初造物主由于分裂倾向，精神分裂出上帝、天尊等人格。它们同样处在沉睡状态中，但开始利用自身掌控的权柄和非凡特性，间接隐秘地干涉影响着现实世界，为最初苏醒后的真正分裂做了很多准备。</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="第一纪 - 混沌纪元" placement="top">
          <el-card>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>真实历史</h4>
            <h4 class="ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>失落年代（0——564年，被刻意抹去了历史的年代）</h4>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>原初混沌苏醒，混沌的眷族从油井下、从火山底、从海底裂谷等地方出来。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>原初混沌彻底苏醒，人类毁灭大半，末日降临，就在这关键时刻，混乱到极点又疯狂到极点的原初混沌内部冲突，自我分裂，自我毁灭了，人类得到了拯救，而祂的破碎不仅产生了许多力量碎片，还撕扯来宇宙深处的“堕落母神”等宇宙支配者的部分神性。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>得到这些碎片的有人类，有动物，有残存的眷族，产生了各种各样的变异，比如巨人、精灵、恶魔；巨龙、羽蛇、兽人、娜迦、海怪；恶灵等生物。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初造物主分裂的“原初上帝”、“福生玄黄天尊”借助旧时代的布局，逐渐占据上风，一一击溃了别的源质（母巢和光之钥不包含在内），并且因为吞噬了第一份其他源质，祂们开始控制不住聚合本能，这标志着失落年代的结束，而祂们的强大完好让外神们暂时不敢靠近地球，只能隔着很远距离观察。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>这个年代的太阳由“原初上帝”充当。</p>
            <h4 class="ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>毁灭之年（564——566年）</h4>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>“混沌之子”成为“灯神”，预见到部分未来的“原初上帝”和“母巢”生下了欧弥贝拉和吉达斯，做了一些布置，“福生玄黄天尊”与“原初上帝”全面开战，自此“太阳”熄灭，黑暗降临，西大陆与外界隔绝。</p>
            <h4 class="ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>杀戮年代（567——981年）</h4>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>神战之后的世界逐渐恢复生机，原本被两位支柱压制的各个超凡族群失去枷锁，受疯狂状态和聚合本能的影响，既对付混沌的眷族，也彼此攻击，血染大地与海洋。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>欧弥贝拉作为“母巢”的长女、大地途径的神子，受自身母性本能影响，希望结束这样的混乱杀戮。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>仅靠祂自己一个显然不够，而吉达斯对此漠不关心，祂只希望找到承载了月亮途径唯一性的那具肉体，并通过母巢隔着屏障给予的恩赐，完成自我的晋升，最终，欧弥贝拉发现了在混乱疯狂里依旧守护父母尸骸的奥尔米尔，心有触动，帮助祂找回了一定的理性。</p>
            <p class="mb-2 ml-8"><span class="text-black-500 text-xl font-bold mr-2">·</span>吉达斯的死亡和奥尔米尔这位古神的诞生标志着第一纪元的结束——古神的诞生意味着最初造物主之外的生灵意志真正成为了神灵，屏障维持时间从这一刻开始计算。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>正神教会版本</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>“造物主从混沌中醒来，打破了幽暗，制造了第一缕光，自己则彻底融入宇宙，化身为万物，祂的身躯成为大地，成为星辰，祂的眼睛一只变为太阳，一只化作红月，祂的部分血液奔腾为大海与江河，滋润和孕育了生命；祂的肺部衍化成精灵；祂的心脏衍化成巨人；祂的肝脏衍化成树人；祂的脑袋衍化成巨龙；祂的肾脏衍化成羽蛇；祂的头发衍化成不死鸟；祂的耳朵衍化成魔狼；祂的嘴巴和牙齿衍化成异种；祂的剩余体液衍化成海怪，其中的精华是娜迦；祂的胃部、祂的小肠大肠、祂身体的恶之部位衍化成恶魔、恶灵与各种未知的邪恶存在，祂的精神化为永恒烈阳、风暴之主、知识与智慧之神；祂的智慧中诞生了人类，这就是第一纪，混沌纪元。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>精灵族版本</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>最初不知多少年是混沌的，黑暗的，疯狂的，缺乏文字资料遗留，等到超凡种族们逐渐获得了一定的理智，有了自己的文字，生灵才开始对历史有一定的认知。那个年代，古神相继现世，天空、大地、海洋、地底从绝对的无序慢慢过渡到了有一定的秩序，但除了暴虐和疯狂并存的古神们，没谁能弄清楚这个阶段究竟用了多少年，只知道很久很久，被各大超凡种族称为“萌芽年代”。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>精灵王在“萌芽年代”创造了精灵语，每一个单词的出现都伴随一位初代精灵的诞生，有多少精灵语单词就有多少位初代精灵。</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="第二纪 - 黑暗纪元" placement="top">
          <el-card>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>萌芽年代（0——1268年，其余古神逐渐登上舞台）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>混沌眷族逐渐消亡，巨人王、精灵王、异种王、巨龙、不死鸟、魔狼、海族和恶魔等争霸的奇幻时代到来，这个时候，除了异种和狼人，巨人、精灵、吸血鬼和人类还是作为一个族群存在，没有分离。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>火之初耀年代（又称巨人年代，1268——1730年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>人类建立了较为稳固的社会，让异种、恶魔和巨龙等只能居于下风，几方势力形成平衡（恶灵的破坏不分人类、恶魔还是巨龙等，得到了压制，变得稀少）。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>这一年代里，巨人、精灵、吸血鬼等非凡者成为人类族群里的领导、贵族，普通人类沦为奴隶，只少部分可以做平民。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>1730年前，太阳是超星主宰，但受到屏障影响，祂的光照无法进入，于是世界一片黑暗，这也是黑暗纪元这个名称的由来之一。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>双生年代（1730——1960年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>因第一块亵渎石板现，有普通者到神的路径，受到巨龙、异种和恶魔的挑拨，人类族群彻底分化，巨人等视自身为神之眷者，不再当自己为人类，随着吸血鬼始祖与异种王、毁灭魔狼的同归于尽（一场阴谋），巨人与精灵分裂，互指对方为背叛者，展开了长达两百三十年的战争，史称背叛者之战，其中巨龙和恶魔有三次参与。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>宁静年代（1960——2325年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>几片大陆平衡改变，巨人、精灵、巨龙、恶魔和不死鸟谁也奈何不了谁，有了长达三百六十五年的平静期，和平多过战争，一直沦为奴隶的人类至此彻底失去了历史，遗忘了史前的文明。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>黎明年代（2325年——2561年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>自称为‘上帝’的人类亚当出现。 亚当被人所铭记的第一战就是击杀了精灵王、巨龙之神（2348年），接着，巨人王和不死鸟始祖各自遭受重伤，一个将力量传给了下一代，一个最终隐蔽成为碎片，散乱于南大陆。 恶魔君王也受重创，以绝大部分恶魔和本身力量为祭品，将初始岛化为深渊，与外界封印，以此躲避“全知全能者”的光辉。 人类成为“全知全能者”的眷者，黑暗纪元结束。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>黑夜女神，大地母神和战神于本纪元末出现。</h4>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>精灵族版本</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>火之初耀年代： 八大古神分成两大阵营，“泛人类”对抗非人种族，抵御恶魔、魔狼的污染和侵蚀，其中，人类是作为巨人、精灵、血族附庸甚至奴隶存在的。该年代延续不到千年，在血族始祖莉莉丝、异种王克瓦希图恩、毁灭魔狼弗雷格拉在一场背叛里陨落后，“火之初耀年代”结束</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>双生年代： 几百年的战争之后，五大种族形成了新的平衡，北大陆、南大陆、东大陆、五大海洋恢复了一定的和平。由于这段时期巨人和巨龙相对强势，被称为“双生年代”。本年代之前，暴虐、残忍、冷酷、嗜杀的倾向普遍存在，多数时候生灵们似乎全部处于至少半失控的状态。 知道本世代，新生代的精灵和巨人们才变得较为理智，拥有情感。</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="第三纪 - 光辉纪元/灾变纪元" placement="top">
          <el-card>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>真实历史（光辉纪元）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>人类受到全知全能者眷顾，成为大陆的主宰，其他各族退缩，低下头颅，或隐匿，或居于险恶地带，唯有恶灵怨魂时不时出现，因第一块亵渎石板的影响，黑夜女神、战神、大地母神相继出世（不等于此时才成神），彼此联合，对抗上帝。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>当然，祂们和全知全能者还有着较大差距，好几次差点陨落。 就在全知全能者一方即将大获全胜时，祂自身出了问题。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>上帝分裂时，将原本最繁华的大陆（东大陆——欧洲残余和非洲残余的合体）化为了“神弃之地”，并制造出了第二块亵渎石板，记载了完整的十个冠冕、十二条路径。 近一千年的光辉纪元结束（光辉年代：0——1086年）</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>被隐藏后的历史（灾变纪元）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>各族退缩，黑夜女神、战神、大地母神等相继出世，人类得到空前发展，可是巨大的灾变又一次来袭，在众神庇佑下，人类总算免于灭绝，很多记载遗失，文明重新开始，几块大陆相隔（只有北大陆、南大陆还能通航）。（灾难年代：0——1086年）</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="第四纪 - 众神纪元" placement="top">
          <el-card>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>纷争年代（0——112年）：</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>围绕亵渎石板、堕落上帝、众神的争斗。魔女家族，黄昏隐士会，摩斯苦修会先后建立。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>在112年，所有的大群龙（如巨龙、巨王、巨王的后代、巨王的后代的后代等）都没有首领，成为了材料，被人类的军队屠杀，数量变得非常稀少。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>所罗门帝国（112——396年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>因六神之间的分裂，所罗门家族与堕落上帝合作，建立了一个统御北大陆的王朝，魔女家族等受到压制和打击，</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>而在南大陆，“死神”艾格斯家族趁这个空隙，统一了南大陆丰收平原，建立拜朗帝国。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>图铎—特伦索斯特联合帝国（396——510年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>六神消弭矛盾，重新联盟，在他们支持和帮助下，图铎和特伦索斯特家族篡夺了所罗门王朝（黑皇帝所罗门一世陨落），以双执政官（两个弑序亲王）、元老院的形式主宰北大陆，</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>同一时期，南大陆星星高原、帕斯河谷、哈加提草原上相继建立起帕斯、哈加提、高地等国家，臣服于艾格斯帝国。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>所罗门第二帝国（510——1047年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>图铎（图铎王朝）和特伦索斯特（特伦索斯特王朝）决裂，前者得到安提哥努斯、黄昏隐士会帮忙，获得成为“红祭司”的魔药，成为半疯的血皇帝，联合阿蒙、亚伯拉罕（门）家族，网罗雅各、塔玛拉（这时的塔玛拉是审判者）家族，背弃六神，又不投靠堕落上帝，自成一极。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>所罗门家族复辟，北大陆一分为三，开启了长达五百年的混乱时代。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>四皇之战（1047——1052年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>图铎帝国血皇帝陨落，王朝覆灭。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>图铎帝国覆灭前，南大陆死神（冥皇）忽然降临。 魔女仍在。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>所罗门新的黑皇帝陨落后，特伦索斯特的夜皇出现问题。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>安德雷拉德和贝利亚家族联手召唤出“深渊”，加入混战。 关键时刻，尤格斯.斯蒂亚诺趁机成神，成为扳回局势的重要砝码。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>夜皇陨落，碎片被战斗余波席卷，洒向各地，堕落上帝遭受重创，背负封印逃回神弃之地， 得到不少传承和好处的死神回归南大陆，艾因霍恩、奥古斯都、索伦、卡斯蒂亚各自受七神之一或之二支撑，建立了弗萨克帝国，鲁恩王国，因蒂斯王国，费内波特王国，七神教会开始追杀亵渎者和魔女们。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>七神之争（1053——1210年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>永恒烈阳和战神结盟（弗萨克帝国、因蒂斯王国），风暴之主和黑夜女神、工匠之神结盟（鲁恩王国），大地母神和知识智慧之神结盟（原费内波特王国），彼此征伐。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>这样维持了一百六十七年，谁知魔女和死神联合在了一起，而之前得到众多好处的死神疯了，但也更强了，甚至比当年的堕落上帝还强，想要吞噬七神中的某些位。</p>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>秩序阴影，命运隐士会、密修会建立。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>苍白年代（1210——1233年）</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>死亡和末日来袭，七神节节败退，终于，祂们重新坐在了一起，决定联手，一场毁天灭地的有预谋战争后，魔女重伤，死神陨落，南北大陆间的海洋宽了足足一倍，乱流和风暴笼罩了那里，隔绝了南北，七神都遭受重创，且屏障裂缝增多，不得不将神国搬到星界，无法离开，只能派化身降临现实。</p>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>整个第四纪，海族、巨龙等群龙无首，成为材料，遭受屠杀，数量变得非常稀少。</h4>
            <h4 class="font-bold"><span class="text-black-500 text-xl font-bold mr-2">·</span>被隐瞒后的历史</h4>
            <p class="mb-2 ml-4"><span class="text-black-500 text-xl font-bold mr-2">·</span>所罗门等家族与恶魔、魔女狼狈为奸，在“堕天使”这最大魔鬼的帮助下，与七神进行了长达千年的争斗，先是各有胜负，所罗门帝国、图铎帝国和特伦索斯特帝国交替建立（这里部分按照真实历史来，但隐藏了亵渎石板，具体力量体系等情况，也没具体讲南大陆的历史，只提了死神，只提了背叛者们），最终，七神获得了胜利，封印了堕天使，之后，又在魔女和死神的来袭里笑到了最后。</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="第五纪 - 黑铁纪元" placement="top">
          <el-card class="mb-4">
            <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>0——359年： 各国恢复元气，七大教会“处刑所”猎杀掌握神秘力量的人，民间非凡者逐渐成为传说故事。灵知会、生命学派建立。拜血教成立。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>359——621年： 在鲁恩、因蒂斯王国支持下，知识智慧之神教会与大地母神教会逐渐分裂。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>621——642年： 鲁恩王国与弗萨克帝国二十年战争失败，古精灵岛（苏尼亚岛）成为后者的领土，后者获得了关键的“南下通道”，因死亡和材料缺乏，非凡者们愈发稀少。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>642——870年： 因蒂斯王国和鲁恩王国的白蔷薇战争（后者胜）；两者加伦堡等国，与弗萨克帝国、费内波特王国的背誓之战（前两者胜，马锡、伦堡、塞加尔等国从费内波特王国北方分裂出来，知识教会独立）；因职阶往上稳固，新诞生的非凡者越来越少。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>870——1055年： 各国中央集权，消除公国伯国等存在，战争局部化，枪炮发明，和平更多，社会发展，很多人开始相信超凡力量只是传说故事，第五纪之前都是神话，记载不可信。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>055——1194年： 文艺繁盛，对宗教高压反思，1143年，因蒂斯王国的古斯塔夫家族迎来了一位“穿越者”罗塞尔，他发明蒸汽机，改良了帆船，接触到神秘领域，背后是工匠之神，在因蒂斯王国和弗萨克帝国的战争失败后，以上校的身份策动革命，推翻了虚弱的索伦家族，成立共和国，自任执政官（1173年）。 1174年，他制定《民法典》，发明了塔罗牌、波多纸牌（德州），另有一副真塔罗牌（亵渎之牌，含有二十二条路径的真正魔法纸牌），掀起工业革命。 1185到1192年，他南征北战，将伦堡等纳入保护，逼得鲁恩、弗萨克、费内波特王国低头，改共和国为帝国，自称凯撒。 1194年，他派出的船队因风暴和乱流的减弱发现航道，找到了南大陆，殖民时代到来。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>1195——1285年： 殖民时代开始，1198年，罗塞尔大帝遭遇背叛，被永恒烈阳教会、索伦家族和其他贵族联手刺杀，陨落于白枫宫，之后几番冲突，因索伦家族虚弱，难以服众，因蒂斯第二共和国成立，贵族们获得议院议员席位。国家实力大减。 得益于因蒂斯的混乱，鲁恩等国抓住机遇开启了工业化进程，南大陆殖民开始，将近一百年的战争后，拜朗帝国覆灭，帕斯（河谷）、哈加提（草原）、高地（星星高原）等国家政权沦为傀儡，北大陆四大国为争夺殖民地利益，爆发了多场战争。 要素黎明诞生于这个年代。铁血十字会、极光会出现。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>1285——1340年，殖民地第一轮利益分配结束，鲁恩王国成为最强国，弗萨克帝国和因蒂斯共和国非常不满意自身的收获，酝酿着再次掀起冲突。 心理炼金会成立。 1338年整年，鲁恩与弗萨克关系紧张，时有摩擦，但出现校级军官死亡的战争只有一场，那就是爆发于东拜朗科诺托的海战。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>1349年，鲁恩与弗萨克在东拜朗的摩擦以弗萨克获胜为结果。</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>1349年6月28日 周明瑞穿越为克莱恩.莫雷蒂</p>
          <p class="mb-2"><span class="text-black-500 text-xl font-bold mr-2">·</span>1350年秋季末，弗萨克帝国出动苏尼亚海舰队，趁着浓雾的遮掩，袭击了普利兹港橡树岛的皇家海军基地和周边区域的造船厂； 同时，其空中武装轰炸贝克兰德。鲁恩王国随即对弗萨克帝国宣战。 随后，苏尼亚海舰队撤离普利兹港，不知去向； 弗萨克双头巨人军团侵入凛冬郡安曼达山脉，遭遇激烈抵抗，未能通过几大要塞； 弗萨克征服舰队袭击间海东岸的康斯顿等重工业城市，与鲁恩王国的间海舰队爆发了一场大规模海战，各有损失； 东拜朗的弗萨克和鲁恩殖民军队在多个地方开战。 费内波特入侵伦堡。</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-scrollbar>
  </div>
</template>