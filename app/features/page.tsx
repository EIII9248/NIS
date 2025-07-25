'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Link from 'next/link';
import SchoolLogo from '../components/SchoolLogo';

interface School {
  id: string;
  name: string;
  nameEn: string;
  abbreviation?: string;
  type: string;
  curriculum: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description?: string;
  founded?: number;
  sportsAwards?: string;
  logo?: string;
}

interface SportsAward {
  sport: string;
  award: string;
  ranking: string;
  year: number;
}

export default function Features() {
  const { t, currentLanguage } = useLanguage();
  const [schools, setSchools] = useState<School[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [translationsLoaded, setTranslationsLoaded] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('THB');
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  useEffect(() => {
    // 检查翻译是否已加载
    const checkTranslations = () => {
      const testKey = 'features.title';
      const translation = t(testKey);
      if (translation !== testKey) {
        setTranslationsLoaded(true);
      } else {
        // 如果翻译还没加载，继续检查
        setTimeout(checkTranslations, 100);
      }
    };
    
    checkTranslations();
  }, [t, currentLanguage]);

  useEffect(() => {
    // 添加一个小延迟来确保页面渲染完成后再加载数据
    const timer = setTimeout(() => {
      fetchSchools();
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // 点击外部关闭货币下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.currency-dropdown-container')) {
        setShowCurrencyDropdown(false);
      }
    };

    if (showCurrencyDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCurrencyDropdown]);

  const fetchSchools = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/schools');
      const data = await response.json();
      if (response.ok) {
        // Store raw school data without translations
        setSchools(data.schools);
      }
    } catch (error) {
      console.error('Failed to fetch schools:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSchools = schools.filter(school => {
    const matchesType = filterType === 'all' || school.type === filterType;
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         school.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (school.abbreviation && school.abbreviation.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const schoolTypes = [
    { value: 'all', label: t('features.all_schools') },
    { value: 'International', label: t('features.international_schools') },
    { value: 'Bilingual', label: t('features.bilingual_schools') },
    { value: 'Private', label: t('features.private_schools') }
  ];

  // 货币转换汇率（简化版，实际应用中应该使用实时汇率API）
  const exchangeRates = {
    THB: 1,
    CNY: 0.2, // 1 THB = 0.2 CNY
    KRW: 37, // 1 THB = 37 KRW
    JPY: 4.2, // 1 THB = 4.2 JPY
    MMK: 70, // 1 THB = 70 MMK
    GBP: 0.023, // 1 THB = 0.023 GBP
    USD: 0.029 // 1 THB = 0.029 USD
  };

  const currencies = [
    { code: 'THB', symbol: '฿', name: t('features.currency_thb') },
    { code: 'CNY', symbol: '¥', name: t('features.currency_cny') },
    { code: 'KRW', symbol: '₩', name: t('features.currency_krw') },
    { code: 'JPY', symbol: '¥', name: t('features.currency_jpy') },
    { code: 'MMK', symbol: 'K', name: t('features.currency_mmk') },
    { code: 'GBP', symbol: '£', name: t('features.currency_gbp') },
    { code: 'USD', symbol: '$', name: t('features.currency_usd') }
  ];

  // 货币转换函数
  const convertCurrency = (amount: number, fromCurrency: string, toCurrency: string) => {
    const thbAmount = amount / exchangeRates[fromCurrency as keyof typeof exchangeRates];
    return thbAmount * exchangeRates[toCurrency as keyof typeof exchangeRates];
  };

  // 格式化货币显示
  const formatCurrency = (amount: number, currency: string) => {
    const currencyInfo = currencies.find(c => c.code === currency);
    if (!currencyInfo) return `${amount} THB`;

    const formattedAmount = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);

    return `${currencyInfo.symbol}${formattedAmount} ${currencyInfo.name}`;
  };

  // 特色解释数据
  const featureExplanations = {
    '国际认证': {
      title: '国际认证',
      description: '学校获得国际教育机构认证，如CIS（国际学校理事会）、WASC（西部学校和学院协会）等，确保教育质量达到国际标准。',
      icon: '🏆'
    },
    '多语言教学': {
      title: '多语言教学',
      description: '学校提供多语言教学环境，通常包括英语、泰语、中文等，帮助学生掌握多种语言技能，适应国际化需求。',
      icon: '🌍'
    },
    '小班制': {
      title: '小班制',
      description: '班级人数较少，通常每班15-20人，确保每位学生都能得到充分的关注和个性化指导。',
      icon: '👥'
    },
    '现代化设施': {
      title: '现代化设施',
      description: '学校配备先进的教室、实验室、图书馆、体育设施等，为学生提供优质的学习和生活环境。',
      icon: '🏢'
    },
    '升学指导': {
      title: '升学指导',
      description: '提供专业的升学咨询服务，帮助学生规划未来学业和职业发展，包括大学申请指导等。',
      icon: '🎓'
    }
  };

  const handleFeatureClick = (feature: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setSelectedFeature(selectedFeature === feature ? null : feature);
  };

  // 如果翻译还没加载，显示加载状态
  if (!translationsLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading translations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 page-load">
      <div className="relative z-10">
        {/* Main Content */}
        <div className="max-w-7xl mx-auto py-4 md:py-8 px-4">
          {/* Page Title */}
          <div className="text-center mb-6 md:mb-8">
            <div className="glass-card p-4 md:p-8 mb-6 md:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-red-700 mb-3 md:mb-4">
                {t('schools.school_guide')}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 md:mb-6 font-medium">
                {t('schools.school_guide_subtitle')}
              </p>
              <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                <div className="flex items-center space-x-1 md:space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200">
                  <span className="text-lg md:text-xl">🏫</span>
                  <span className="text-red-700 font-semibold text-sm md:text-base">{schools.length} 所学校</span>
                </div>
                <div className="flex items-center space-x-1 md:space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200">
                  <span className="text-lg md:text-xl">🌍</span>
                  <span className="text-red-700 font-semibold text-sm md:text-base">多语言支持</span>
                </div>
                <div className="flex items-center space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200">
                  <span className="text-lg md:text-xl">📞</span>
                  <span className="text-red-700 font-semibold text-sm md:text-base">招生支持</span>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="glass-card p-4 md:p-6 mb-6 md:mb-8 card-enter" style={{ animationDelay: '0.3s' }}>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder={t('features.search_placeholder')}
                  className="input-modern w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                {schoolTypes.map(type => (
                  <button
                    key={type.value}
                    onClick={() => setFilterType(type.value)}
                    className={`px-3 md:px-4 py-2 rounded-md text-xs md:text-sm font-medium transition-colors ${
                      filterType === type.value
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 货币转换控制 */}
          <div className="glass-card p-4 md:p-6 mb-6 md:mb-8 currency-control-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">💱</span>
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-gray-800">
                    {t('features.currency_toggle')}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600">
                    {t('features.current_currency')}: {currencies.find(c => c.code === selectedCurrency)?.name}
                  </p>
                </div>
              </div>
              <div className="relative currency-dropdown-container">
                <button
                  onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                  className="currency-toggle"
                  title={t('features.currency_toggle')}
                >
                  <span className="text-lg">{currencies.find(c => c.code === selectedCurrency)?.symbol}</span>
                  <span className="ml-2">▼</span>
                </button>
                
                {/* 货币选择下拉菜单 */}
                {showCurrencyDropdown && (
                  <div 
                    className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] min-w-[140px] currency-dropdown"
                    onClick={(e) => e.stopPropagation()}
                    style={{ zIndex: 9999 }}
                  >
                    <div className="py-1">
                      {currencies.map((currency, index) => (
                        <button
                          key={currency.code}
                          onClick={() => {
                            setSelectedCurrency(currency.code);
                            setShowCurrencyDropdown(false);
                          }}
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors duration-150 flex items-center justify-between currency-option ${
                            selectedCurrency === currency.code ? 'bg-red-50 text-red-700 font-medium' : 'text-gray-700'
                          } ${selectedCurrency === currency.code ? 'border-l-4 border-red-500' : ''} ${
                            index === 0 ? 'rounded-t-lg' : ''
                          } ${
                            index === currencies.length - 1 ? 'rounded-b-lg' : ''
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="text-base font-medium">{currency.symbol}</span>
                            <span className="text-xs">{currency.name}</span>
                          </span>
                          {selectedCurrency === currency.code && (
                            <span className="text-red-500 text-sm">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* School List */}
          <div className="mb-4 text-center">
            <p className="text-sm text-gray-600 italic">
              💡 {t('features.click_card_hint') || '点击任意学校卡片查看详细信息'}
            </p>
            {selectedSchool && (
              <p className="text-xs text-red-600 mt-2">
                ✨ 卡片已展开，再次点击可收起
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 relative">
            {isLoading ? (
              <div className="glass-card p-6 md:p-12 text-center col-span-full card-enter">
                <div className="animate-pulse">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-full mx-auto mb-3 md:mb-4"></div>
                  <p className="text-gray-600 text-sm md:text-base">{t('features.loading')}</p>
                </div>
              </div>
            ) : filteredSchools.length > 0 ? (
              filteredSchools.map((school, index) => {
                const isSelected = selectedSchool?.id === school.id;
                
                return (
                  <div 
                    key={school.id} 
                    className={`glass-card p-4 md:p-6 card-hover cursor-pointer card-enter ${
                      isSelected 
                        ? 'ring-2 ring-red-500 ring-opacity-50 transform scale-[1.02] z-10 card-selected' 
                        : ''
                    }`}
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                    onClick={() => setSelectedSchool(isSelected ? null : school)}
                  >
                  <div className="mb-3 md:mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <SchoolLogo 
                            schoolName={school.name} 
                            size={40} 
                            className="md:w-12 md:h-12"
                          />
                          <h3 className="text-lg md:text-xl font-bold text-gray-800">{school.name}</h3>
                        </div>
                        {school.abbreviation && (
                          <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded font-medium mt-1">
                            {school.abbreviation}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">
                        {selectedSchool?.id === school.id ? t('features.hide_details') : t('features.view_details')}
                      </span>
                    </div>
                    <p className="text-sm md:text-base text-gray-700 mb-2">{school.nameEn}</p>
                    <div className="flex flex-wrap gap-1 md:gap-2 mb-2">
                      <span className="status-badge status-school">{school.type || 'International'}</span>
                      <span className="status-badge status-parent">{school.curriculum || 'International Curriculum'}</span>
                    </div>
                  </div>

                  <div className="mb-3 md:mb-4">
                    <p className="text-sm md:text-base text-gray-800 mb-2">
                      <strong>{t('features.grades')}:</strong> {t('features.default_grades')}
                    </p>
                    <p className="text-sm md:text-base text-gray-800 mb-2">
                      <strong>{t('features.tuition')}:</strong> {formatCurrency(convertCurrency(300000, 'THB', selectedCurrency), selectedCurrency)} - {formatCurrency(convertCurrency(800000, 'THB', selectedCurrency), selectedCurrency)}
                    </p>
                    <p className="text-sm md:text-base text-gray-800">
                      <strong>{t('features.languages')}:</strong> {[t('features.lang_english'), t('features.lang_thai'), t('features.lang_chinese'), t('features.lang_japanese'), t('features.lang_korean')].join(', ')}
                    </p>
                  </div>

                  {/* Detailed School Information */}
                  {selectedSchool?.id === school.id && (
                    <div className="border-t border-gray-200 pt-3 md:pt-4 mt-3 md:mt-4 fade-in" style={{ animationDelay: '0.2s' }}>
                      
                      {/* 学校简介和特色 - 横向布局 */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                        {/* 学校简介 - 最重要的信息 */}
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base flex items-center">
                            <span className="text-lg mr-2">🏫</span>
                            {t('features.school_introduction') || '学校简介'}
                          </h4>
                          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                            {school.description || t('features.default_description')}
                          </p>
                        </div>

                        {/* 学校特色 */}
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base flex items-center">
                            <span className="text-lg mr-2">⭐</span>
                            {t('features.school_features')}
                          </h4>
                          <div className="flex flex-wrap gap-1 md:gap-2">
                            {[t('features.feature_international'), t('features.feature_multilingual'), t('features.feature_small_class'), t('features.feature_modern_facilities'), t('features.feature_guidance')].map((feature: string, index: number) => (
                              <button
                                key={index}
                                onClick={(e) => handleFeatureClick(feature, e)}
                                className={`feature-tag bg-red-100 text-red-800 text-xs px-2 py-1 rounded ${
                                  selectedFeature === feature ? 'selected' : ''
                                }`}
                              >
                                {feature}
                              </button>
                            ))}
                          </div>
                          
                          {/* 特色解释窗口 */}
                          {selectedFeature && featureExplanations[selectedFeature as keyof typeof featureExplanations] && (
                            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg fade-in">
                              <div className="flex items-start gap-2">
                                <span className="text-lg">{featureExplanations[selectedFeature as keyof typeof featureExplanations].icon}</span>
                                <div className="flex-1">
                                  <h5 className="font-semibold text-blue-800 text-sm mb-1">
                                    {featureExplanations[selectedFeature as keyof typeof featureExplanations].title}
                                  </h5>
                                  <p className="text-blue-700 text-xs leading-relaxed">
                                    {featureExplanations[selectedFeature as keyof typeof featureExplanations].description}
                                  </p>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedFeature(null);
                                  }}
                                  className="text-blue-500 hover:text-blue-700 text-sm font-bold"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 招生办公室信息 */}
                      <div className="mb-4 md:mb-6">
                        <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base flex items-center">
                          <span className="text-lg mr-2">📞</span>
                          {t('features.admission_office')}
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                          <div>
                            <p className="text-xs md:text-sm text-gray-700 mb-1">
                              <strong>{t('features.phone')}:</strong>
                            </p>
                            <p className="text-sm md:text-base text-gray-800 font-medium">{school.phone || '+66 53 123 456'}</p>
                          </div>
                          <div>
                            <p className="text-xs md:text-sm text-gray-700 mb-1">
                              <strong>{t('features.email')}:</strong>
                            </p>
                            <p className="text-sm md:text-base text-gray-800 font-medium">{school.email || 'admission@school.edu.th'}</p>
                          </div>
                          <div>
                            <p className="text-xs md:text-sm text-gray-700 mb-2">
                              <strong>{t('features.address')}:</strong>
                            </p>
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.address + ', Chiang Mai, Thailand')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-200 group"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="text-lg">📍</span>
                              <div className="flex flex-col">
                                <span className="text-sm md:text-base text-blue-700 font-medium group-hover:text-blue-800">
                                  {school.address}
                                </span>
                                <span className="text-xs text-blue-500 group-hover:text-blue-600">
                                  {t('features.open_in_map')}
                                </span>
                              </div>
                              <span className="text-blue-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-1">
                                ↗
                              </span>
                            </a>
                          </div>
                          <div>
                            <p className="text-xs md:text-sm text-gray-700 mb-1">
                              <strong>{t('features.working_hours')}:</strong>
                            </p>
                            <p className="text-sm md:text-base text-gray-800 font-medium">{t('features.default_working_hours')}</p>
                          </div>
                        </div>
                      </div>

                      {/* 体育奖项 */}
                      {school.sportsAwards && (
                        <div className="mb-4 md:mb-6">
                          <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base flex items-center">
                            <span className="text-lg mr-2">🏆</span>
                            体育奖项
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                            {(() => {
                              try {
                                const awards: SportsAward[] = JSON.parse(school.sportsAwards);
                                return awards.map((award, index) => (
                                  <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-3">
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-lg">
                                        {award.sport === '足球' ? '⚽' : 
                                         award.sport === '篮球' ? '🏀' : 
                                         award.sport === '排球' ? '🏐' : 
                                         award.sport === '游泳' ? '🏊' : 
                                         award.sport === '网球' ? '🎾' : 
                                         award.sport === '高尔夫' ? '⛳' : 
                                         award.sport === '羽毛球' ? '🏸' : 
                                         award.sport === '田径' ? '🏃' : '🏆'}
                                      </span>
                                      <span className={`text-xs font-bold px-2 py-1 rounded ${
                                        award.ranking.includes('第1名') ? 'bg-yellow-500 text-white' :
                                        award.ranking.includes('第2名') ? 'bg-gray-400 text-white' :
                                        award.ranking.includes('第3名') ? 'bg-orange-600 text-white' : 'bg-blue-500 text-white'
                                      }`}>
                                        {award.ranking}
                                      </span>
                                    </div>
                                    <h5 className="font-semibold text-gray-800 text-sm mb-1">{award.sport}</h5>
                                    <p className="text-gray-700 text-xs mb-1">{award.award}</p>
                                    <p className="text-gray-500 text-xs">{award.year}年</p>
                                  </div>
                                ));
                              } catch (error) {
                                return <p className="text-gray-500 text-sm">暂无体育奖项信息</p>;
                              }
                            })()}
                          </div>
                        </div>
                      )}

                      {/* 操作按钮 */}
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={school.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gradient text-xs md:text-sm flex-1 text-center"
                        >
                          {t('features.visit_website')}
                        </a>
                        <button className="btn-gradient-secondary text-xs md:text-sm flex-1">
                          {t('features.contact_admission')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
              })
            ) : (
              <div className="glass-card p-6 md:p-12 text-center col-span-full">
                <div className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <span className="text-2xl md:text-3xl">🔍</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">{t('features.no_schools_found')}</h3>
                <p className="text-gray-700 mb-4 md:mb-6 font-medium text-sm md:text-base">{t('features.try_different_search')}</p>
              </div>
            )}
          </div>

          {/* Contact Us */}
          <div className="glass-card p-4 md:p-8 mt-6 md:mt-8 text-center">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-3 md:mb-4">
              {t('features.need_help_title')}
            </h3>
            <p className="text-gray-700 mb-4 md:mb-6 max-w-2xl mx-auto font-medium text-sm md:text-base">
              {t('features.need_help_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Link href="/forum" className="btn-gradient w-full sm:w-auto">
                {t('features.join_forum')}
              </Link>
              <Link href="/schools" className="btn-gradient-secondary w-full sm:w-auto">
                {t('features.view_all_schools')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 