export interface SchoolDetail {
  id: string;
  name: string;
  principal: string;
  mission: string;
  tuition: {
    preK?: string;
    elementary: string;
    middleSchool: string;
    highSchool: string;
  };
  studentInfo: {
    totalStudents: string;
    classSize: string;
    nationalityDistribution: string;
    notes?: string;
  };
}

export const schoolDetails: SchoolDetail[] = [
  {
    id: 'apis',
    name: 'American Pacific International School (APIS)',
    principal: 'Dr. Sarah Johnson',
    mission: '培养具有全球视野和批判性思维的未来领袖，通过美式教育体系为学生提供卓越的学术体验。',
    tuition: {
      preK: '฿300,000',
      elementary: '฿400,000 - ฿500,000',
      middleSchool: '฿500,000 - ฿600,000',
      highSchool: '฿600,000 - ฿800,000'
    },
    studentInfo: {
      totalStudents: '约500-600人（主校区+小学部）',
      classSize: '幼儿园（PK-K3）20人/班，1-6年级26人/班，7-12年级32人/班',
      nationalityDistribution: '泰国37%，中国33%，美国4%，韩国5%，其他（包括混血学生）21%',
      notes: '中国学生比例较高（部分年级超50%），需联系学校（info@apis.ac.th）确认最新数据。'
    }
  },
  {
    id: 'cmis',
    name: 'Chiang Mai International School (CMIS)',
    principal: 'Mr. David Thompson',
    mission: '为学生提供全面的国际教育，培养具有创新精神和跨文化理解能力的全球公民。',
    tuition: {
      preK: '฿300,000',
      elementary: '฿350,000 - ฿450,000',
      middleSchool: '฿450,000 - ฿550,000',
      highSchool: '฿550,000 - ฿650,000'
    },
    studentInfo: {
      totalStudents: '约520人',
      classSize: '平均25人/班',
      nationalityDistribution: '泰国33%，多重国籍25%，韩国13%，美国12%，中国5%，英国4%，其他8%',
      notes: '中国学生比例较低（不到15人），入学英语要求高。联系邮箱：info@cmis.ac.th。'
    }
  },
  {
    id: 'cdsc',
    name: 'Christian German School Chiang Mai (CDSC)',
    principal: 'Dr. Hans Mueller',
    mission: '结合德国教育传统与基督教价值观，培养具有学术卓越和道德品格的学生。',
    tuition: {
      preK: '฿150,000',
      elementary: '฿200,000 - ฿300,000',
      middleSchool: '฿300,000 - ฿350,000',
      highSchool: '฿350,000 - ฿450,000'
    },
    studentInfo: {
      totalStudents: '未公开具体数据，估计100-200人（小型学校）',
      classSize: '未公开，预计15-20人/班（基于德国课程学校特点）',
      nationalityDistribution: '未公开，预计以德国、泰国及其他欧洲国家学生为主',
      notes: '需联系学校（info@cdsc.ac.th）获取准确信息。'
    }
  },
  {
    id: 'gis',
    name: 'Grace International School (GIS)',
    principal: 'Mrs. Jennifer Lee',
    mission: '在基督教环境中提供优质的国际教育，培养具有信仰、品格和学术能力的学生。',
    tuition: {
      preK: '฿180,000',
      elementary: '฿200,000 - ฿300,000',
      middleSchool: '฿300,000 - ฿450,000',
      highSchool: '฿450,000 - ฿600,000'
    },
    studentInfo: {
      totalStudents: '约600人',
      classSize: '未公开，估计20-25人/班（基于美国课程学校标准）',
      nationalityDistribution: '未公开，预计以欧美、泰国及少数中国学生为主',
      notes: '服务宣教士家庭，需联系学校（info@gisthailand.org）确认。'
    }
  },
  {
    id: 'list',
    name: 'Lanna International School Thailand (LIST)',
    principal: 'Dr. Michael Chen',
    mission: '融合泰国文化与国际化教育，培养具有文化敏感性和全球竞争力的学生。',
    tuition: {
      preK: '฿240,000',
      elementary: '฿300,000 - ฿400,000',
      middleSchool: '฿400,000 - ฿500,000',
      highSchool: '฿500,000 - ฿620,000'
    },
    studentInfo: {
      totalStudents: '约540人',
      classSize: '最多20人/班',
      nationalityDistribution: '中国12-15%，泰国及其他国家为主（40+国家）',
      notes: '英制学校，学位紧张，需联系学校（info@list.ac.th）。'
    }
  },
  {
    id: 'montfort',
    name: 'Montfort College',
    principal: 'Brother Anthony',
    mission: '在天主教传统基础上提供全面的教育，培养具有服务精神和学术成就的学生。',
    tuition: {
      elementary: '฿80,000',
      middleSchool: '฿100,000 - ฿150,000',
      highSchool: '฿150,000 - ฿200,000'
    },
    studentInfo: {
      totalStudents: '约3000人（包括泰国课程、双语及国际部）',
      classSize: '国际部约25人/班',
      nationalityDistribution: '泰国学生占多数，混血学生约25%，中国学生较少',
      notes: '需联系学校（info@montfort.ac.th）确认国际部数据。'
    }
  },
  {
    id: 'nis',
    name: 'Nakornpayap International School (NIS)',
    principal: 'Dr. Robert Wilson',
    mission: '提供创新的国际教育，培养具有创造力、领导力和全球视野的学生。',
    tuition: {
      preK: '฿150,000',
      elementary: '฿200,000 - ฿250,000',
      middleSchool: '฿250,000 - ฿350,000',
      highSchool: '฿350,000 - ฿450,000'
    },
    studentInfo: {
      totalStudents: '约400人',
      classSize: '约25人/班，中国学生比例30-50%',
      nationalityDistribution: '未公开具体比例，泰国、中国、欧美学生为主',
      notes: '需联系学校（info@nis.ac.th）获取最新数据。'
    }
  },
  {
    id: 'panyaden',
    name: 'Panyaden International School',
    principal: 'Ms. Lisa Anderson',
    mission: '结合佛教智慧与现代教育，培养具有环保意识和内心平静的学生。',
    tuition: {
      preK: '฿200,000',
      elementary: '฿250,000 - ฿350,000',
      middleSchool: '฿350,000 - ฿450,000',
      highSchool: '฿450,000 - ฿500,000'
    },
    studentInfo: {
      totalStudents: '约320人',
      classSize: '最多25人/班',
      nationalityDistribution: '中国约25%，泰国及混血学生为主',
      notes: '需联系学校（info@panyaden.ac.th）确认。'
    }
  },
  {
    id: 'ptis',
    name: 'Prem Tinsulanonda International School (PTIS)',
    principal: 'Dr. Christopher Brown',
    mission: '提供世界级的国际教育，培养具有学术卓越和社会责任感的学生。',
    tuition: {
      preK: '฿400,000',
      elementary: '฿450,000 - ฿600,000',
      middleSchool: '฿600,000 - ฿700,000',
      highSchool: '฿700,000 - ฿800,000'
    },
    studentInfo: {
      totalStudents: '约500人',
      classSize: '最多20人/班',
      nationalityDistribution: '来自40+国家，中国约15%',
      notes: 'IB课程学校，入学要求高，需联系（info@ptis.ac.th）。'
    }
  },
  {
    id: 'prc',
    name: 'Prince Royal College (PRC)',
    principal: 'Mr. Somchai Srisomboon',
    mission: '传承泰国皇家教育传统，培养具有民族自豪感和国际视野的学生。',
    tuition: {
      elementary: '฿50,000',
      middleSchool: '฿60,000 - ฿80,000',
      highSchool: '฿80,000 - ฿100,000'
    },
    studentInfo: {
      totalStudents: '未公开，估计1000-2000人（包括双语及泰国课程）',
      classSize: '未公开，预计25-30人/班（基于双语学校特点）',
      nationalityDistribution: '泰国学生占多数，少量中国及其他国家学生',
      notes: '需联系学校（info@prc.ac.th）确认。'
    }
  },
  {
    id: 'siscm',
    name: 'Singapore International School of Chiang Mai (SISCM)',
    principal: 'Ms. Tan Wei Ling',
    mission: '采用新加坡教育模式，培养具有严谨学术态度和创新能力的学生。',
    tuition: {
      preK: '฿150,000',
      elementary: '฿200,000 - ฿300,000',
      middleSchool: '฿300,000 - ฿400,000',
      highSchool: '฿400,000 - ฿450,000'
    },
    studentInfo: {
      totalStudents: '约109人（仅幼儿园和小学）',
      classSize: '未公开，估计15-20人/班（基于小型学校规模）',
      nationalityDistribution: '中国20%，泰国及其他国家为主',
      notes: '中学需转曼谷校区，联系邮箱：info@siscm.ac.th。'
    }
  },
  {
    id: 'ucis',
    name: 'Unity Concord International School (UCIS)',
    principal: 'Dr. Emily Davis',
    mission: '促进多元文化融合，培养具有包容精神和全球竞争力的学生。',
    tuition: {
      preK: '฿200,000',
      elementary: '฿250,000 - ฿350,000',
      middleSchool: '฿350,000 - ฿450,000',
      highSchool: '฿450,000 - ฿500,000'
    },
    studentInfo: {
      totalStudents: '约600-750人（2017年150人，近年增长4-5倍）',
      classSize: '约20-25人/班',
      nationalityDistribution: '中国约33%，泰国及其他国家为主',
      notes: '英语门槛较低，需联系学校（info@ucis.ac.th）。'
    }
  },
  {
    id: 'varee',
    name: 'Varee International School',
    principal: 'Mr. James Smith',
    mission: '提供平衡的国际教育，培养具有学术能力和个人品格的学生。',
    tuition: {
      preK: '฿180,000',
      elementary: '฿220,000 - ฿300,000',
      middleSchool: '฿300,000 - ฿400,000',
      highSchool: '฿400,000 - ฿450,000'
    },
    studentInfo: {
      totalStudents: '约500-600人',
      classSize: '约25人/班，中国学生比例50%或更高',
      nationalityDistribution: '中国50%+，泰国及混血学生为主',
      notes: '需联系学校（info@varee.ac.th）确认最新数据。'
    }
  }
];

export const getSchoolDetail = (schoolName: string): SchoolDetail | undefined => {
  return schoolDetails.find(detail => 
    detail.name.toLowerCase().includes(schoolName.toLowerCase()) ||
    schoolName.toLowerCase().includes(detail.name.toLowerCase())
  );
}; 