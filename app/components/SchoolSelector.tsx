'use client';

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface School {
  abbreviation: string;
  name: string;
  nameEn: string;
  curriculum: string;
  logo: string;
}

const schools: School[] = [
  // 主要国际学校
  { abbreviation: 'NIS', name: 'Nakornpayap International School', nameEn: 'Nakornpayap International School', curriculum: '美国课程', logo: '🌟' },
  { abbreviation: 'CMIS', name: 'Chiang Mai International School', nameEn: 'Chiang Mai International School', curriculum: '美国课程', logo: '🏫' },
  { abbreviation: 'PIS', name: 'Panyaden International School', nameEn: 'Panyaden International School', curriculum: '佛教启发、双语课程', logo: '🏛️' },
  { abbreviation: 'PTIS', name: 'Prem Tinsulanonda International School', nameEn: 'Prem Tinsulanonda International School', curriculum: 'IB课程', logo: '🎓' },
  { abbreviation: 'LIST', name: 'Lanna International School Thailand', nameEn: 'Lanna International School Thailand', curriculum: '英国课程，IGCSE/A-Level', logo: '🇬🇧' },
  { abbreviation: 'APIS', name: 'American Pacific International School', nameEn: 'American Pacific International School', curriculum: '美国课程，K-12', logo: '🇺🇸' },
  
  // 其他国际学校
  { abbreviation: 'CDSC', name: 'Christian German School Chiang Mai', nameEn: 'Christian German School Chiang Mai', curriculum: '德语课程', logo: '🇩🇪' },
  { abbreviation: 'GIS', name: 'Grace International School', nameEn: 'Grace International School', curriculum: '美国课程', logo: '⛪' },
  { abbreviation: 'SISCM', name: 'Singapore International School of Chiang Mai', nameEn: 'Singapore International School of Chiang Mai', curriculum: '新加坡课程', logo: '🦁' },
  { abbreviation: 'UCIS', name: 'Unity Concord International School', nameEn: 'Unity Concord International School', curriculum: '美国课程，K-12', logo: '🤝' },
  
  // 双语学校
  { abbreviation: 'VIS', name: 'Varee International School', nameEn: 'Varee International School', curriculum: '双语课程（泰语/英语）', logo: '🌏' },
  { abbreviation: 'MC', name: 'Montfort College', nameEn: 'Montfort College', curriculum: '双语课程（泰语/英语）', logo: '⛪' },
  { abbreviation: 'PRC', name: 'Prince Royal College', nameEn: 'Prince Royal College', curriculum: '双语课程（泰语/英语）', logo: '👑' },
];

export default function SchoolSelector() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: '全部学校', count: schools.length },
    { id: 'international', name: '主要国际学校', count: 6 },
    { id: 'other', name: '其他国际学校', count: 4 },
    { id: 'bilingual', name: '双语学校', count: 3 },
  ];

  const filteredSchools = schools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         school.abbreviation.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'international') return matchesSearch && schools.indexOf(school) < 6;
    if (selectedCategory === 'other') return matchesSearch && schools.indexOf(school) >= 6 && schools.indexOf(school) < 10;
    if (selectedCategory === 'bilingual') return matchesSearch && schools.indexOf(school) >= 10;
    
    return matchesSearch;
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">🏫 {t('schools.school_list')}</h3>
      
      {/* 搜索框 */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="搜索学校名称或缩写..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 分类标签 */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* 学校列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSchools.map(school => (
          <div key={school.abbreviation} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl">{school.logo}</span>
              <div>
                <h4 className="font-semibold text-gray-800">{school.abbreviation}</h4>
                <p className="text-xs text-gray-600">{school.nameEn}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">{school.name}</p>
            <p className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
              {school.curriculum}
            </p>
          </div>
        ))}
      </div>

      {filteredSchools.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">没有找到匹配的学校</p>
        </div>
      )}
    </div>
  );
} 