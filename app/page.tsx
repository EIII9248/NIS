'use client';

import Link from 'next/link';
import { useAuth } from './components/AuthProvider';
import { useLanguage } from './contexts/LanguageContext';
import { useState, useEffect } from 'react';
import AnnouncementBar from './components/AnnouncementBar';

interface SchoolMember {
  id: string;
  name: string;
  email: string;
  username: string;
  userType: string;
  role: string;
  createdAt: string;
  avatar?: string;
}

interface SchoolGroup {
  name: string;
  nameEn: string;
  members: SchoolMember[];
  totalMembers: number;
}

export default function Home() {
  const { isLoggedIn, user, logout } = useAuth();
  const { t } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);
  const [schoolGroups, setSchoolGroups] = useState<SchoolGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMemberModal, setShowMemberModal] = useState(false);


  useEffect(() => {
    setIsLoaded(true);
    if (isLoggedIn) {
      fetchSchoolMembers();
    }
  }, [isLoggedIn]);

  const fetchSchoolMembers = async () => {
    try {
      const response = await fetch('/api/school-members');
      if (response.ok) {
        const data = await response.json();
        setSchoolGroups(data.schools);
      }
    } catch (error) {
      console.error('获取学校成员失败:', error);
    } finally {
      setLoading(false);
    }
  };



  const getSchoolInfo = (schoolName: string) => {
    const schoolInfo = {
      'gmail.com': {
        name: '管理员',
        nameEn: 'Administrators',
        color: 'from-red-500 to-red-600',
        description: '系统管理员团队',
        website: '#'
      },
      'nis.ac.th': {
        name: '纳卡蒙托国际学校',
        nameEn: 'Nakornpayap International School (NIS)',
        color: 'from-blue-500 to-blue-600',
        description: '提供K-12国际教育，采用美国课程体系',
        website: 'https://www.nis.ac.th'
      },
      'cmis.ac.th': {
        name: '清迈国际学校',
        nameEn: 'Chiang Mai International School (CMIS)',
        color: 'from-green-500 to-green-600',
        description: '清迈最古老的国际学校，提供美国课程',
        website: 'https://cmis.ac.th'
      },
      'ptis.ac.th': {
        name: '普瑞姆国际学校',
        nameEn: 'Prem Tinsulanonda International School (PTIS)',
        color: 'from-purple-500 to-purple-600',
        description: '提供IB课程的国际学校',
        website: 'https://ptis.ac.th'
      },
      'lannaist.ac.th': {
        name: '兰纳国际学校',
        nameEn: 'Lanna International School Thailand (LIST)',
        color: 'from-orange-500 to-orange-600',
        description: '提供英国课程的国际学校',
        website: 'https://www.lannaist.ac.th'
      }
    };
    return schoolInfo[schoolName as keyof typeof schoolInfo] || {
      name: schoolName,
      nameEn: schoolName,
      color: 'from-gray-500 to-gray-600',
      description: '国际学校',
      website: '#'
    };
  };

  const getMemberTypeText = (member: SchoolMember) => {
    // 优先检查角色，如果是管理员则显示管理员
    if (member.role === 'ADMIN') {
      return '管理员';
    }
    
    // 然后检查用户类型
    switch (member.userType) {
      case 'SCHOOL_MEMBER':
        return '学校成员';
      case 'PARENT':
        return '家长';
      case 'GUEST':
        return '访客';
      default:
        return '用户';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="relative z-10">
        {/* 主要内容 */}
        <main className="container mx-auto px-4 py-4 md:py-8">
          <div className={`max-w-4xl mx-auto ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* 公告栏 */}
            <AnnouncementBar />
            
            <div className="text-center">
              {/* 主标题区域 */}
              <div className="glass-card mb-6 md:mb-8 border-l-4 border-red-700">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-red-800">
                  {t('home.title')}
                </h1>
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 md:mb-3 text-gray-800">
                  {t('home.subtitle')}
                </h2>
                <p className="text-base sm:text-lg text-gray-700 mb-4 md:mb-6 max-w-2xl mx-auto px-2">
                  {t('home.description')}
                </p>
                
                {/* 特色标签 - 简洁设计 */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-4 md:mb-6">
                  <Link href="/parent-communication" className="flex items-center space-x-1 md:space-x-2 bg-blue-50 px-2 md:px-4 py-1 md:py-2 rounded border border-blue-200 hover:bg-blue-100 transition-colors">
                    <span className="text-lg md:text-xl">👨‍👩‍👧‍👦</span>
                    <span className="text-blue-700 font-semibold text-sm md:text-base">{t('home.parent_communication')}</span>
                  </Link>
                  <Link href="/admission-contact" className="flex items-center space-x-1 md:space-x-2 bg-green-50 px-2 md:px-4 py-1 md:py-2 rounded border border-green-200 hover:bg-green-100 transition-colors">
                    <span className="text-lg md:text-xl">📞</span>
                    <span className="text-green-700 font-semibold text-sm md:text-base">联系招生办</span>
                  </Link>
                  <button 
                    onClick={() => {
                      if (isLoggedIn) {
                        fetchSchoolMembers();
                        setShowMemberModal(true);
                      } else {
                        alert('请先登录后查看学校成员');
                      }
                    }}
                    className="flex items-center space-x-1 md:space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200 hover:bg-red-100 transition-colors"
                  >
                    <span className="text-lg md:text-xl">🏫</span>
                    <span className="text-red-700 font-semibold text-sm md:text-base">{t('home.school_members')}</span>
                  </button>
                </div>
              </div>

              {/* 功能卡片区域 */}
              {isLoggedIn ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                  <Link href="/forum" className="card-hover">
                    <div className="glass-card text-center h-full">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                        <span className="text-white text-lg md:text-xl">💬</span>
                      </div>
                      <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.enter_forum')}</h3>
                      <p className="text-gray-600 text-xs md:text-sm">{t('home.participate_discussion')}</p>
                    </div>
                  </Link>
                  
                  <Link href="/schools" className="card-hover">
                    <div className="glass-card text-center h-full">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                        <span className="text-white text-lg md:text-xl">🏫</span>
                      </div>
                      <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.view_schools')}</h3>
                      <p className="text-gray-600 text-xs md:text-sm">{t('home.school_info')}</p>
                    </div>
                  </Link>
                  
                  <Link href="/admission-contact" className="card-hover">
                    <div className="glass-card text-center h-full">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                        <span className="text-white text-lg md:text-xl">📞</span>
                      </div>
                      <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">联系招生办</h3>
                      <p className="text-gray-600 text-xs md:text-sm">直接与学校招生办沟通</p>
                    </div>
                  </Link>
                  
                  <Link href="/profile" className="card-hover">
                    <div className="glass-card text-center h-full">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                        <span className="text-white text-lg md:text-xl">👤</span>
                      </div>
                      <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.personal_center')}</h3>
                      <p className="text-gray-600 text-xs md:text-sm">{t('home.manage_account')}</p>
                    </div>
                  </Link>
                </div>
              ) : (
                <div className="glass-card p-6 md:p-12 mb-6 md:mb-12">
                  <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-gray-800">
                    {t('home.join_community')}
                  </h3>
                  <p className="text-gray-700 mb-6 md:mb-8 max-w-2xl mx-auto font-medium text-sm md:text-base">
                    {t('home.email_requirement')}
                  </p>
                  
                  {/* 重新设计的按钮布局 */}
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
                    <Link href="/register" className="btn-gradient w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                      {t('home.register_account')}
                    </Link>
                    <Link href="/login" className="btn-gradient-secondary w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                      {t('nav.login')}
                    </Link>
                    <Link href="/schools" className="btn-gradient-success w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                      {t('home.view_schools')}
                    </Link>
                  </div>
                </div>
              )}

              {/* 特色功能展示 - 更紧凑的设计 */}
              <div className="glass-card p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-gray-800">{t('home.platform_features')}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                  <div className="text-center">
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                      <span className="text-white text-xs">🔐</span>
                    </div>
                    <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.security_verification')}</h4>
                    <p className="text-xs text-gray-600">{t('home.email_verification')}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                      <span className="text-white text-xs">👥</span>
                    </div>
                    <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.role_management')}</h4>
                    <p className="text-xs text-gray-600">{t('home.school_parents')}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                      <span className="text-white text-xs">💬</span>
                    </div>
                    <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.real_time_interaction_desc')}</h4>
                    <p className="text-xs text-gray-600">{t('home.like_comment_feedback')}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                      <span className="text-white text-xs">📱</span>
                    </div>
                    <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.responsive_design')}</h4>
                    <p className="text-xs text-gray-600">{t('home.various_devices')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* 成员详情模态框 */}
        {showMemberModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
              {/* 模态框头部 */}
              <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">学校成员</h2>
                    <p className="text-lg opacity-90">查看各国际学校的注册成员</p>
                  </div>
                  <button
                    onClick={() => setShowMemberModal(false)}
                    className="text-white hover:text-gray-200 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              {/* 成员列表 */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4">加载中...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {schoolGroups.map((school) => {
                      const schoolInfo = getSchoolInfo(school.name);
                      return (
                        <div key={school.name} className="bg-gray-50 rounded-lg p-4">
                          {/* 学校头部 */}
                          <div className={`bg-gradient-to-r ${schoolInfo.color} p-4 text-white rounded-t-lg -mt-4 -mx-4 mb-4`}>
                            <h3 className="text-lg font-bold mb-1">{schoolInfo.name}</h3>
                            <p className="text-sm opacity-90">{schoolInfo.nameEn}</p>
                          </div>
                          
                          {/* 学校描述 */}
                          <p className="text-gray-600 text-sm mb-4">{schoolInfo.description}</p>
                          
                          {/* 成员统计 */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xl font-bold text-gray-800">{school.totalMembers}</span>
                            <span className="text-sm text-gray-500">注册成员</span>
                          </div>
                          
                          {/* 成员列表 */}
                          <div className="space-y-3">
                            {school.members.map((member) => (
                              <div key={member.id} className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold">
                                    {member.name?.charAt(0) || member.username?.charAt(0) || 'U'}
                                  </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold text-gray-800 truncate">
                                    {member.name || member.username}
                                  </h4>
                                  <p className="text-sm text-gray-500">{member.email}</p>
                                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                    {getMemberTypeText(member)}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}



        {/* 页脚 */}
        <footer className="bg-gray-800 py-4 md:py-6 mt-6 md:mt-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-300 text-xs md:text-sm">
              {t('footer.copyright')}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
} 