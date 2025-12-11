export default defineEventHandler((event) => {
  const query = getQuery(event)
  console.log('event', event)
  console.log('query', query)
  const roadDetailInfo4 = {
    desc: '诡秘三途径之一，象征符号由象征隐秘的“无瞳之眼”和象征变化的“扭曲之线”构成。对应源质为源堡，相邻途径为偷盗者途径和学徒途径。主角克莱恩.莫雷蒂所在途径。',
    tarot: '愚者：大阿卡纳牌中第一张是愚人，“0”表示没有，就好像一无所知，又好像蕴含了比其它牌位更大的潜力。这张牌并没有特别的顺序定位，并不在1-21的顺序之中，是地位比较特殊的牌。之所以为0，也可以说是一切的开端或者终结。',
    relatedInfluence: ['密修会', '安提哥努斯家族'],
    representPerson: ['克莱恩.莫雷蒂', '安提哥努斯', '查拉图', '小查拉图', '罗萨戈', '科塔尔'],
    mythicalBiomorph: '伸出无数滑腻触手的幽深晦暗的蠕虫旋涡。\n蠕虫：即灵体之虫、灵之虫，与灵体一样完全透明的虫豸\n神话生物形态是趋于分裂的，对锚与非凡特性内的精神烙印的平衡的影响很敏感。',
    source: '源堡',
    relatedItems: ['幕布', '“愚者”牌', '许愿神灯', '安提哥努斯家族笔记', '安提哥努斯木偶', '厄运布偶', '全黑之眼', '谎言', '石像鬼眼镜', '昨日重现'],
  }
  if (query.name === '愚者') {
    return {
      status: 200,
      data: roadDetailInfo4
    }
  }
})