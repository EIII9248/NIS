import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 创建默认分类
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: '学校新闻' },
      update: {},
      create: {
        name: '学校新闻',
        description: '各学校的最新新闻和公告'
      }
    }),
    prisma.category.upsert({
      where: { name: '家长交流' },
      update: {},
      create: {
        name: '家长交流',
        description: '家长之间的经验分享和交流'
      }
    }),
    prisma.category.upsert({
      where: { name: '教师讨论' },
      update: {},
      create: {
        name: '教师讨论',
        description: '教师专业发展和教学经验分享'
      }
    }),
    prisma.category.upsert({
      where: { name: '学生生活' },
      update: {},
      create: {
        name: '学生生活',
        description: '学生校园生活和学习经验'
      }
    }),
    prisma.category.upsert({
      where: { name: '课程讨论' },
      update: {},
      create: {
        name: '课程讨论',
        description: '课程设置和教学方法讨论'
      }
    })
  ])

  // 创建清迈国际学校数据
  const schools = [
    {
      name: 'Panyaden International School',
      nameEn: 'Panyaden International School',
      abbreviation: 'PIS',
      address: '218 Moo 2, Namprae, Hang Dong, Chiang Mai',
      email: 'info@panyaden.ac.th',
      phone: '+66 53 426 618',
      website: 'https://www.panyaden.ac.th',
      description: '潘雅登国际学校是一所独特的佛教启发式双语学校，将现代教育与传统佛教价值观相结合。学校采用环保建筑，注重可持续发展教育，培养学生的环保意识和道德品格。',
      curriculum: '佛教启发、双语课程',
      founded: 2011,
      logo: '🏛️',
      sportsAwards: JSON.stringify([
        { sport: '足球', award: '清迈地区青少年足球联赛', ranking: '第2名', year: 2023 },
        { sport: '篮球', award: '国际学校篮球锦标赛', ranking: '第3名', year: 2023 },
        { sport: '游泳', award: '清迈游泳锦标赛', ranking: '第1名', year: 2022 }
      ])
    },
    {
      name: 'Prem Tinsulanonda International School',
      nameEn: 'Prem Tinsulanonda International School',
      abbreviation: 'PTIS',
      address: '234 Moo 3, Tambon Huai Sai, Mae Rim, Chiang Mai',
      email: 'info@ptis.ac.th',
      phone: '+66 53 301 500',
      website: 'https://www.ptis.ac.th',
      description: '提供IB课程的国际学校，拥有寄宿设施',
      curriculum: 'IB课程',
      founded: 2001,
      logo: '🎓',
      sportsAwards: JSON.stringify([
        { sport: '网球', award: '泰国国际学校网球锦标赛', ranking: '第1名', year: 2023 },
        { sport: '高尔夫', award: '清迈青少年高尔夫锦标赛', ranking: '第1名', year: 2023 },
        { sport: '游泳', award: 'IB学校游泳联赛', ranking: '第2名', year: 2023 },
        { sport: '足球', award: '北部地区足球联赛', ranking: '第3名', year: 2022 }
      ])
    },
    {
      name: 'Lanna International School Thailand',
      nameEn: 'Lanna International School Thailand',
      abbreviation: 'LIST',
      address: '300 Grandview Moo 10, Hang Dong Road, Chiang Mai',
      email: 'info@list.ac.th',
      phone: '+66 53 806 230',
      website: 'https://www.list.ac.th',
      description: '提供英国课程体系的国际学校',
      curriculum: '英国课程，IGCSE/A-Level',
      founded: 1993,
      logo: '🇬🇧'
    },
    {
      name: 'Meritton British International School',
      nameEn: 'Meritton British International School',
      abbreviation: 'MBIS',
      address: '99/79 Moo 1, Ban Waen, Hang Dong, Chiang Mai',
      email: 'info@mbis.ac.th',
      phone: '+66 52 030 063',
      website: 'https://www.mbis.ac.th',
      description: '小型英国课程国际学校，注重个性化教育',
      curriculum: '英国课程',
      founded: 2017,
      logo: '🏰'
    },
    {
      name: 'American Pacific International School',
      nameEn: 'American Pacific International School',
      abbreviation: 'APIS',
      address: '158/1 Moo 3, Hang Dong Road, Ban Waen, Chiang Mai',
      email: 'apis@apis.ac.th',
      phone: '+66 52 005 868',
      website: 'https://www.apis.ac.th',
      description: '提供美国课程体系的K-12国际学校',
      curriculum: '美国课程，K-12',
      founded: 1997,
      logo: '🇺🇸',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈国际学校篮球联赛', ranking: '第3名', year: 2023 },
        { sport: '排球', award: '北部地区排球联赛', ranking: '第1名', year: 2023 },
        { sport: '足球', award: '清迈地区足球联赛', ranking: '第3名', year: 2022 },
        { sport: '游泳', award: '美国课程学校游泳联赛', ranking: '第3名', year: 2022 }
      ])
    },
    {
      name: 'Chiang Mai International School',
      nameEn: 'Chiang Mai International School',
      abbreviation: 'CMIS',
      address: '13 Chetupon Road, Wat Ket, Chiang Mai',
      email: 'info@cmis.ac.th',
      phone: '+66 53 242 027',
      website: 'https://www.cmis.ac.th',
      description: 'CMIS是清迈最古老的国际学校，成立于1954年，提供完整的美国课程体系。学校拥有丰富的教学经验和优秀的师资团队，注重培养学生的批判性思维和全球视野。',
      curriculum: '美国课程',
      founded: 1954,
      logo: '🏫',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈国际学校篮球联赛', ranking: '第1名', year: 2023 },
        { sport: '足球', award: '泰国国际学校足球锦标赛', ranking: '第1名', year: 2023 },
        { sport: '排球', award: '北部地区排球联赛', ranking: '第2名', year: 2023 },
        { sport: '田径', award: '清迈田径锦标赛', ranking: '第1名', year: 2022 },
        { sport: '游泳', award: '美国课程学校游泳联赛', ranking: '第1名', year: 2022 }
      ])
    },
    {
      name: 'Christliche Deutsche Schule Chiang Mai',
      nameEn: 'Christian German School Chiang Mai',
      abbreviation: 'CDSC',
      address: '83/1 Moo 8, Buak Krok Nua, Saraphi, Chiang Mai',
      email: 'info@cdsc.ac.th',
      phone: '+66 53 816 624',
      website: 'https://www.cdsc.ac.th',
      description: '德语课程国际学校，基督教背景',
      curriculum: '德语课程',
      founded: 1994,
      logo: '🇩🇪'
    },
    {
      name: 'Chiang Mai Montessori International School',
      nameEn: 'Chiang Mai Montessori International School',
      abbreviation: 'CMMIS',
      address: '185/1 Moo 4, San Phisuea, Muang, Chiang Mai',
      email: 'info@cmmis.ac.th',
      phone: '+66 53 110 087',
      website: 'https://www.cmmis.ac.th',
      description: '采用蒙特梭利教育方法的国际学校',
      curriculum: '蒙特梭利方法',
      founded: 2007,
      logo: '🌱'
    },
    {
      name: 'Grace International School',
      nameEn: 'Grace International School',
      abbreviation: 'GIS',
      address: '88 Moo 3, T. Harbour, A. Doi Saket, Chiang Mai',
      email: 'info@gisthailand.org',
      phone: '+66 53 495 181',
      website: 'https://www.gisthailand.org',
      description: '基督教背景的美国课程国际学校',
      curriculum: '美国课程',
      founded: 1999,
      logo: '⛪'
    },
    {
      name: 'Nakornpayap International School',
      nameEn: 'Nakornpayap International School',
      abbreviation: 'NIS',
      address: '196 Kaew Nawarat Road, Wat Ket, Chiang Mai',
      email: 'info@nis.ac.th',
      phone: '+66 53 110 680',
      website: 'https://www.nis.ac.th',
      description: 'NIS是一所提供美国课程体系的国际学校，从幼儿园到12年级，注重学术卓越和品格培养。学校提供小班教学，师生比例低，确保每个学生都能得到个性化关注。',
      curriculum: '美国课程',
      founded: 1993,
      logo: '🌟',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈国际学校篮球联赛', ranking: '第2名', year: 2023 },
        { sport: '足球', award: '清迈地区足球联赛', ranking: '第1名', year: 2023 },
        { sport: '羽毛球', award: '泰国国际学校羽毛球锦标赛', ranking: '第1名', year: 2023 },
        { sport: '游泳', award: '清迈游泳锦标赛', ranking: '第2名', year: 2022 },
        { sport: '田径', award: '北部地区田径联赛', ranking: '第3名', year: 2022 }
      ])
    },
    {
      name: 'Varee International School',
      nameEn: 'Varee International School',
      abbreviation: 'VIS',
      address: '59 Moo 6, T. Nong Kwai, A. Hang Dong, Chiang Mai',
      email: 'info@varee.ac.th',
      phone: '+66 53 365 123',
      website: 'https://www.varee.ac.th',
      description: 'Varee国际学校是一所双语学校，提供泰语和英语双语教育。学校注重培养学生的语言能力和跨文化交流能力，同时保持对泰国文化的传承。',
      curriculum: '双语课程（泰语/英语）',
      founded: 2005,
      logo: '🌏',
      sportsAwards: JSON.stringify([
        { sport: '足球', award: '清迈双语学校足球联赛', ranking: '第1名', year: 2023 },
        { sport: '排球', award: '北部地区排球联赛', ranking: '第3名', year: 2023 },
        { sport: '游泳', award: '清迈游泳锦标赛', ranking: '第3名', year: 2022 }
      ])
    },
    {
      name: 'Dara Academy',
      nameEn: 'Dara Academy',
      abbreviation: 'DA',
      address: '139 Moo 2, T. Suthep, A. Muang, Chiang Mai',
      email: 'info@dara.ac.th',
      phone: '+66 53 278 123',
      website: 'https://www.dara.ac.th',
      description: 'Dara Academy是一所历史悠久的双语学校，提供泰语和英语双语教育。学校拥有优秀的师资团队和现代化的教学设施，注重学术卓越和品格培养。',
      curriculum: '双语课程（泰语/英语）',
      founded: 1988,
      logo: '🏛️',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈双语学校篮球联赛', ranking: '第1名', year: 2023 },
        { sport: '足球', award: '清迈地区足球联赛', ranking: '第2名', year: 2023 },
        { sport: '羽毛球', award: '清迈羽毛球锦标赛', ranking: '第1名', year: 2022 }
      ])
    },
    {
      name: 'Montfort College',
      nameEn: 'Montfort College',
      abbreviation: 'MC',
      address: '259 Moo 6, T. Suthep, A. Muang, Chiang Mai',
      email: 'info@montfort.ac.th',
      phone: '+66 53 277 456',
      website: 'https://www.montfort.ac.th',
      description: 'Montfort College是一所天主教背景的双语学校，提供泰语和英语双语教育。学校注重培养学生的道德品格和学术能力，同时传承天主教价值观。',
      curriculum: '双语课程（泰语/英语）',
      founded: 1932,
      logo: '⛪',
      sportsAwards: JSON.stringify([
        { sport: '足球', award: '清迈双语学校足球联赛', ranking: '第2名', year: 2023 },
        { sport: '篮球', award: '清迈双语学校篮球联赛', ranking: '第2名', year: 2023 },
        { sport: '排球', award: '北部地区排球联赛', ranking: '第1名', year: 2022 }
      ])
    },
    {
      name: 'Sacred Heart College',
      nameEn: 'Sacred Heart College',
      abbreviation: 'SHC',
      address: '239 Moo 6, T. Suthep, A. Muang, Chiang Mai',
      email: 'info@sacredheart.ac.th',
      phone: '+66 53 278 789',
      website: 'https://www.sacredheart.ac.th',
      description: 'Sacred Heart College是一所天主教背景的双语学校，提供泰语和英语双语教育。学校拥有悠久的历史传统，注重培养学生的学术能力和道德品格。',
      curriculum: '双语课程（泰语/英语）',
      founded: 1947,
      logo: '💝',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈双语学校篮球联赛', ranking: '第3名', year: 2023 },
        { sport: '足球', award: '清迈地区足球联赛', ranking: '第3名', year: 2023 },
        { sport: '游泳', award: '清迈游泳锦标赛', ranking: '第1名', year: 2022 }
      ])
    },
    {
      name: 'Prince Royal College',
      nameEn: 'Prince Royal College',
      abbreviation: 'PRC',
      address: '117 Moo 1, T. Suthep, A. Muang, Chiang Mai',
      email: 'info@prc.ac.th',
      phone: '+66 53 276 123',
      website: 'https://www.prc.ac.th',
      description: 'Prince Royal College是一所历史悠久的双语学校，提供泰语和英语双语教育。学校拥有优秀的师资团队和现代化的教学设施，注重学术卓越和品格培养。',
      curriculum: '双语课程（泰语/英语）',
      founded: 1906,
      logo: '👑',
      sportsAwards: JSON.stringify([
        { sport: '足球', award: '清迈双语学校足球联赛', ranking: '第3名', year: 2023 },
        { sport: '篮球', award: '清迈双语学校篮球联赛', ranking: '第1名', year: 2022 },
        { sport: '排球', award: '北部地区排球联赛', ranking: '第2名', year: 2022 }
      ])
    },
    {
      name: 'Chiang Mai Christian School',
      nameEn: 'Chiang Mai Christian School',
      abbreviation: 'CMCS',
      address: '123 Moo 4, T. Suthep, A. Muang, Chiang Mai',
      email: 'info@cmcs.ac.th',
      phone: '+66 53 279 456',
      website: 'https://www.cmcs.ac.th',
      description: 'Chiang Mai Christian School是一所基督教背景的双语学校，提供泰语和英语双语教育。学校注重培养学生的基督教价值观和学术能力。',
      curriculum: '双语课程（泰语/英语）',
      founded: 1952,
      logo: '✝️',
      sportsAwards: JSON.stringify([
        { sport: '篮球', award: '清迈双语学校篮球联赛', ranking: '第2名', year: 2022 },
        { sport: '足球', award: '清迈地区足球联赛', ranking: '第1名', year: 2022 },
        { sport: '羽毛球', award: '清迈羽毛球锦标赛', ranking: '第2名', year: 2022 }
      ])
    },
    {
      name: 'Chiang Mai International Preparatory School',
      nameEn: 'Chiang Mai International Preparatory School',
      abbreviation: 'CMIPS',
      address: '456 Moo 3, T. Mae Hia, A. Muang, Chiang Mai',
      email: 'info@cmips.ac.th',
      phone: '+66 53 234 567',
      website: 'https://www.cmips.ac.th',
      description: 'CMIPS是一所国际预备学校，提供双语教育，为学生在国际学校或海外学习做准备。学校注重语言能力和跨文化交流能力的培养。',
      curriculum: '双语课程（泰语/英语）',
      founded: 2010,
      logo: '🎯',
      sportsAwards: JSON.stringify([
        { sport: '足球', award: '清迈预备学校足球联赛', ranking: '第1名', year: 2023 },
        { sport: '篮球', award: '清迈预备学校篮球联赛', ranking: '第1名', year: 2023 },
        { sport: '游泳', award: '清迈游泳锦标赛', ranking: '第2名', year: 2022 }
      ])
    },
    {
      name: 'Singapore International School of Chiang Mai',
      nameEn: 'Singapore International School of Chiang Mai',
      abbreviation: 'SISCM',
      address: '10 Moo 6, San Phi Sua, Muang, Chiang Mai',
      email: 'info@siscm.ac.th',
      phone: '+66 53 110 099',
      website: 'https://www.siscm.ac.th',
      description: '提供新加坡课程体系的国际学校',
      curriculum: '新加坡课程',
      founded: 2000,
      logo: '🦁'
    },
    {
      name: 'Unity Concord International School',
      nameEn: 'Unity Concord International School',
      abbreviation: 'UCIS',
      address: '272 Moo 5, Chiang Mai-Lampang Road, Chiang Mai',
      email: 'info@ucis.ac.th',
      phone: '+66 53 110 488',
      website: 'https://www.ucis.ac.th',
      description: '提供美国课程体系的K-12国际学校',
      curriculum: '美国课程，K-12',
      founded: 2002,
      logo: '🤝'
    }
  ]

  for (const school of schools) {
    await prisma.school.upsert({
      where: { name: school.name },
      update: {},
      create: school
    })
  }

  console.log('数据库种子数据创建完成！')
  console.log(`创建了 ${categories.length} 个分类`)
  console.log(`创建了 ${schools.length} 所学校`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 