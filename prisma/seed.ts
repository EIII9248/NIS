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
      address: '218 Moo 2, Namprae, Hang Dong, Chiang Mai',
      email: 'info@panyaden.ac.th',
      phone: '+66 53 426 618',
      website: 'https://www.panyaden.ac.th',
      description: '佛教启发的双语国际学校，注重环保和可持续发展教育',
      curriculum: '佛教启发、双语课程',
      founded: 2011
    },
    {
      name: 'Prem Tinsulanonda International School',
      nameEn: 'Prem Tinsulanonda International School',
      address: '234 Moo 3, Tambon Huai Sai, Mae Rim, Chiang Mai',
      email: 'info@ptis.ac.th',
      phone: '+66 53 301 500',
      website: 'https://www.ptis.ac.th',
      description: '提供IB课程的国际学校，拥有寄宿设施',
      curriculum: 'IB课程',
      founded: 2001
    },
    {
      name: 'Lanna International School Thailand',
      nameEn: 'Lanna International School Thailand',
      address: '300 Grandview Moo 10, Hang Dong Road, Chiang Mai',
      email: 'info@list.ac.th',
      phone: '+66 53 806 230',
      website: 'https://www.list.ac.th',
      description: '提供英国课程体系的国际学校',
      curriculum: '英国课程，IGCSE/A-Level',
      founded: 1993
    },
    {
      name: 'Meritton British International School',
      nameEn: 'Meritton British International School',
      address: '99/79 Moo 1, Ban Waen, Hang Dong, Chiang Mai',
      email: 'info@mbis.ac.th',
      phone: '+66 52 030 063',
      website: 'https://www.mbis.ac.th',
      description: '小型英国课程国际学校，注重个性化教育',
      curriculum: '英国课程',
      founded: 2017
    },
    {
      name: 'American Pacific International School',
      nameEn: 'American Pacific International School',
      address: '158/1 Moo 3, Hang Dong Road, Ban Waen, Chiang Mai',
      email: 'apis@apis.ac.th',
      phone: '+66 52 005 868',
      website: 'https://www.apis.ac.th',
      description: '提供美国课程体系的K-12国际学校',
      curriculum: '美国课程，K-12',
      founded: 1997
    },
    {
      name: 'Chiang Mai International School',
      nameEn: 'Chiang Mai International School',
      address: '13 Chetupon Road, Wat Ket, Chiang Mai',
      email: 'info@cmis.ac.th',
      phone: '+66 53 242 027',
      website: 'https://www.cmis.ac.th',
      description: '清迈最古老的国际学校，提供美国课程',
      curriculum: '美国课程',
      founded: 1954
    },
    {
      name: 'Christliche Deutsche Schule Chiang Mai',
      nameEn: 'Christian German School Chiang Mai',
      address: '83/1 Moo 8, Buak Krok Nua, Saraphi, Chiang Mai',
      email: 'info@cdsc.ac.th',
      phone: '+66 53 816 624',
      website: 'https://www.cdsc.ac.th',
      description: '德语课程国际学校，基督教背景',
      curriculum: '德语课程',
      founded: 1994
    },
    {
      name: 'Chiang Mai Montessori International School',
      nameEn: 'Chiang Mai Montessori International School',
      address: '185/1 Moo 4, San Phisuea, Muang, Chiang Mai',
      email: 'info@cmmis.ac.th',
      phone: '+66 53 110 087',
      website: 'https://www.cmmis.ac.th',
      description: '采用蒙特梭利教育方法的国际学校',
      curriculum: '蒙特梭利方法',
      founded: 2007
    },
    {
      name: 'Grace International School',
      nameEn: 'Grace International School',
      address: '88 Moo 3, T. Harbour, A. Doi Saket, Chiang Mai',
      email: 'info@gisthailand.org',
      phone: '+66 53 495 181',
      website: 'https://www.gisthailand.org',
      description: '基督教背景的美国课程国际学校',
      curriculum: '美国课程',
      founded: 1999
    },
    {
      name: 'Nakornpayap International School',
      nameEn: 'Nakornpayap International School',
      address: '196 Kaew Nawarat Road, Wat Ket, Chiang Mai',
      email: 'info@nis.ac.th',
      phone: '+66 53 110 680',
      website: 'https://www.nis.ac.th',
      description: '多文化背景的美国课程国际学校',
      curriculum: '美国课程',
      founded: 1993
    },
    {
      name: 'Singapore International School of Chiang Mai',
      nameEn: 'Singapore International School of Chiang Mai',
      address: '10 Moo 6, San Phi Sua, Muang, Chiang Mai',
      email: 'info@siscm.ac.th',
      phone: '+66 53 110 099',
      website: 'https://www.siscm.ac.th',
      description: '提供新加坡课程体系的国际学校',
      curriculum: '新加坡课程',
      founded: 2000
    },
    {
      name: 'Unity Concord International School',
      nameEn: 'Unity Concord International School',
      address: '272 Moo 5, Chiang Mai-Lampang Road, Chiang Mai',
      email: 'info@ucis.ac.th',
      phone: '+66 53 110 488',
      website: 'https://www.ucis.ac.th',
      description: '提供美国课程体系的K-12国际学校',
      curriculum: '美国课程，K-12',
      founded: 2002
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