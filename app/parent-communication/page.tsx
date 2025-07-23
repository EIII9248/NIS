'use client';

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Link from 'next/link';

interface SchoolInfo {
  id: string;
  name: string;
  nameEn: string;
  website: string;
  address: string;
  phone: string;
  email: string;
  admissionsEmail: string;
  admissionsPhone: string;
  description: string;
  features: string[];
  logo: string;
}

const schools: SchoolInfo[] = [
  {
    id: 'nis',
    name: '纳卡蒙托国际学校',
    nameEn: 'Nakornpayap International School (NIS)',
    website: 'https://www.nis.ac.th/',
    address: '240 Moo 6, San Phi Sua, Muang, Chiang Mai 50300, Thailand',
    phone: '+66 53 110 680',
    email: 'info@nis.ac.th',
    admissionsEmail: 'info@nis.ac.th',
    admissionsPhone: '+66 53 110 680 ext. 0',
    description: 'NIS成立于1993年，是一所综合性、世俗化的国际学校，使用美国课程体系，为全球社区所有年级的学生提供适合文化和语言需求的教育。',
    features: [
      '美国课程体系',
      'K-12全年龄段教育',
      'AP课程项目',
      '艺术和体育项目',
      '大学升学指导',
      '现代化设施'
    ],
    logo: '🏫'
  },
  {
    id: 'cmis',
    name: '清迈国际学校',
    nameEn: 'Chiang Mai International School (CMIS)',
    website: 'https://cmis.ac.th/',
    address: '13 Chetupon Rd. Chiang Mai, Thailand 50000',
    phone: '+66 52 135072',
    email: 'info@cmis.ac.th',
    admissionsEmail: 'admissions@cmis.ac.th',
    admissionsPhone: '+66 52 135072',
    description: 'CMIS是清迈最古老的国际学校，由泰国基督教会拥有和运营，提供美国课程体系，在关怀的基督教社区中追求教育卓越。',
    features: [
      '美国课程体系',
      '基督教背景',
      '多元化教师团队',
      'K-12教育',
      '艺术和音乐项目',
      '社区服务'
    ],
    logo: '⛪'
  },
  {
    id: 'lanna',
    name: '兰纳国际学校',
    nameEn: 'Lanna International School Thailand (LIST)',
    website: 'https://www.lannaist.ac.th/',
    address: '166 Moo 10 Baan Waen, Hang Dong, Chiang Mai 50230, Thailand',
    phone: '+66 52 000 838',
    email: 'info@lannaist.ac.th',
    admissionsEmail: 'admissions@lannaist.ac.th',
    admissionsPhone: '+66 52 000 838',
    description: 'LANNA成立于1993年，是泰国北部首屈一指的英国国际学校，为2-18岁学生提供优质教育，培养全球公民意识。',
    features: [
      '英国国家课程',
      '剑桥国际课程',
      '2-18岁全年龄段',
      'STEAM实验室',
      '体育设施',
      '社区服务'
    ],
    logo: '🇬🇧'
  },
  {
    id: 'ptis',
    name: '普瑞姆国际学校',
    nameEn: 'Prem Tinsulanonda International School (PTIS)',
    website: 'https://ptis.ac.th/',
    address: '234 Moo 3, Tambon Mae Rim, Amphur Mae Rim, Chiang Mai 50180, Thailand',
    phone: '+66 53 301 500',
    email: 'info@ptis.ac.th',
    admissionsEmail: 'admissions@ptis.ac.th',
    admissionsPhone: '+66 53 301 500',
    description: 'PTIS是一所IB世界学校，提供从幼儿园到12年级的IB课程，致力于培养具有国际视野的终身学习者。',
    features: [
      'IB国际文凭课程',
      'PYP、MYP、DP全体系',
      '寄宿制学校',
      '国际学生社区',
      '艺术和体育项目',
      '可持续发展教育'
    ],
    logo: '🌍'
  }
];

export default function ParentCommunicationPage() {
  const { t } = useLanguage();
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleSchoolClick = (school: SchoolInfo) => {
    setSelectedSchool(school);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSchool(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">家长交流中心</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            了解清迈主要国际学校的招生信息，与学校建立联系，为孩子的教育选择提供支持
          </p>
        </div>

        {/* 学校列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {schools.map((school) => (
            <div
              key={school.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => handleSchoolClick(school)}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">{school.logo}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{school.name}</h3>
                  <p className="text-sm text-gray-600">{school.nameEn}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 line-clamp-3">{school.description}</p>
              
              <div className="space-y-2 mb-4">
                                 <div className="flex items-center space-x-2 text-sm text-gray-600">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                   </svg>
                   <a 
                     href={`tel:${school.phone}`}
                     className="hover:text-blue-600"
                   >
                     {school.phone}
                   </a>
                 </div>
                                 <div className="flex items-center space-x-2 text-sm text-gray-600">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                   </svg>
                   <a 
                     href={`mailto:${school.email}?subject=咨询 - ${school.name}`}
                     className="hover:text-blue-600"
                   >
                     {school.email}
                   </a>
                 </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {school.features.slice(0, 3).map((feature, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                查看详细信息
              </button>
            </div>
          ))}
        </div>

        {/* 联系信息汇总 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">招生联系信息汇总</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold">学校名称</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold">招生电话</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold">招生邮箱</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold">地址</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold">网站</th>
                </tr>
              </thead>
              <tbody>
                {schools.map((school) => (
                  <tr key={school.id} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-4 py-3">
                      <div>
                        <div className="font-medium">{school.name}</div>
                        <div className="text-sm text-gray-600">{school.nameEn}</div>
                      </div>
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      <a href={`tel:${school.admissionsPhone}`} className="text-blue-600 hover:text-blue-800">
                        {school.admissionsPhone}
                      </a>
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      <a 
                        href={`mailto:${school.admissionsEmail}?subject=招生咨询 - ${school.name}&body=尊敬的${school.name}招生办：%0D%0A%0D%0A您好！%0D%0A%0D%0A我想了解贵校的招生信息，包括：%0D%0A1. 入学要求和申请流程%0D%0A2. 学费和费用详情%0D%0A3. 课程设置和教学特色%0D%0A4. 校园设施和住宿安排%0D%0A5. 其他相关信息%0D%0A%0D%0A请提供详细的招生资料，谢谢！%0D%0A%0D%0A此致%0D%0A敬礼%0D%0A%0D%0A联系方式：%0D%0A姓名：%0D%0A电话：%0D%0A邮箱：`} 
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {school.admissionsEmail}
                      </a>
                    </td>
                    <td className="border border-gray-200 px-4 py-3 text-sm">{school.address}</td>
                    <td className="border border-gray-200 px-4 py-3">
                      <a
                        href={school.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        访问网站
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 学校详情模态框 */}
        {showModal && selectedSchool && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-5xl">{selectedSchool.logo}</div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800">{selectedSchool.name}</h2>
                      <p className="text-lg text-gray-600">{selectedSchool.nameEn}</p>
                    </div>
                  </div>
                  <button
                    onClick={closeModal}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* 左侧信息 */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">学校介绍</h3>
                    <p className="text-gray-700 mb-6">{selectedSchool.description}</p>

                    <h3 className="text-xl font-semibold mb-4">联系方式</h3>
                    <div className="space-y-3">
                                             <div className="flex items-center space-x-3">
                         <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                         <a 
                           href={`tel:${selectedSchool.phone}`}
                           className="text-gray-700 hover:text-blue-600"
                         >
                           总机: {selectedSchool.phone}
                         </a>
                       </div>
                       <div className="flex items-center space-x-3">
                         <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                         <a 
                           href={`tel:${selectedSchool.admissionsPhone}`}
                           className="text-gray-700 hover:text-blue-600"
                         >
                           招生办: {selectedSchool.admissionsPhone}
                         </a>
                       </div>
                                             <div className="flex items-center space-x-3">
                         <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                         </svg>
                         <a 
                           href={`mailto:${selectedSchool.email}?subject=咨询 - ${selectedSchool.name}`}
                           className="text-gray-700 hover:text-blue-600"
                         >
                           邮箱: {selectedSchool.email}
                         </a>
                       </div>
                      <div className="flex items-center space-x-3">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-gray-700">{selectedSchool.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* 右侧信息 */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">学校特色</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {selectedSchool.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 space-y-3">
                      <a
                        href={selectedSchool.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md text-center transition-colors"
                      >
                        访问学校官网
                      </a>
                      <a
                        href={`mailto:${selectedSchool.admissionsEmail}?subject=招生咨询 - ${selectedSchool.name}&body=尊敬的${selectedSchool.name}招生办：%0D%0A%0D%0A您好！%0D%0A%0D%0A我想了解贵校的招生信息，包括：%0D%0A1. 入学要求和申请流程%0D%0A2. 学费和费用详情%0D%0A3. 课程设置和教学特色%0D%0A4. 校园设施和住宿安排%0D%0A5. 其他相关信息%0D%0A%0D%0A请提供详细的招生资料，谢谢！%0D%0A%0D%0A此致%0D%0A敬礼%0D%0A%0D%0A联系方式：%0D%0A姓名：%0D%0A电话：%0D%0A邮箱：`}
                        className="block w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-md text-center transition-colors"
                      >
                        发送招生咨询邮件
                      </a>
                      <a
                        href={`tel:${selectedSchool.admissionsPhone}`}
                        className="block w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-md text-center transition-colors"
                      >
                        拨打招生电话
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 