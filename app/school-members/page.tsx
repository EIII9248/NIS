'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthProvider';
import { useLanguage } from '../contexts/LanguageContext';

interface SchoolMember {
  id: string;
  name: string;
  email: string;
  username: string;
  userType: string;
  createdAt: string;
  avatar?: string;
}

interface SchoolGroup {
  name: string;
  nameEn: string;
  members: SchoolMember[];
  totalMembers: number;
}

export default function SchoolMembersPage() {
  const { isLoggedIn, user } = useAuth();
  const { t } = useLanguage();
  const [schoolGroups, setSchoolGroups] = useState<SchoolGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [showMemberModal, setShowMemberModal] = useState(false);

  useEffect(() => {
    fetchSchoolMembers();
  }, []);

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

  const handleSchoolClick = (schoolDomain: string) => {
    setSelectedSchool(schoolDomain);
    setShowMemberModal(true);
  };

  const getMemberTypeText = (userType: string) => {
    switch (userType) {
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

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="text-2xl font-bold text-center mb-4">请先登录</h1>
          <p className="text-gray-600 text-center mb-6">您需要登录后才能查看学校成员</p>
          <div className="flex space-x-4">
            <a href="/login" className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md text-center hover:bg-blue-700">
              登录
            </a>
            <a href="/register" className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md text-center hover:bg-green-700">
              注册
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">学校成员</h1>
          <p className="text-xl text-gray-600">查看各国际学校的注册成员</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">加载中...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolGroups.map((school) => {
              const schoolInfo = getSchoolInfo(school.name);
              return (
                <div
                  key={school.name}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => handleSchoolClick(school.name)}
                >
                  {/* 学校头部 */}
                  <div className={`bg-gradient-to-r ${schoolInfo.color} p-6 text-white`}>
                    <h3 className="text-lg font-bold mb-2">{schoolInfo.name}</h3>
                    <p className="text-sm opacity-90">{schoolInfo.nameEn}</p>
                  </div>
                  
                  {/* 学校信息 */}
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-4">{schoolInfo.description}</p>
                    
                    {/* 成员统计 */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-gray-800">{school.totalMembers}</span>
                      <span className="text-sm text-gray-500">注册成员</span>
                    </div>
                    
                    {/* 成员类型分布 */}
                    <div className="space-y-2">
                      {school.members.slice(0, 3).map((member) => (
                        <div key={member.id} className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {member.name?.charAt(0) || member.username?.charAt(0) || 'U'}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">
                              {member.name || member.username}
                            </p>
                            <p className="text-xs text-gray-500">{getMemberTypeText(member.userType)}</p>
                          </div>
                        </div>
                      ))}
                      {school.totalMembers > 3 && (
                        <p className="text-xs text-gray-500 text-center">
                          还有 {school.totalMembers - 3} 位成员...
                        </p>
                      )}
                    </div>
                    
                    {/* 点击查看按钮 */}
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                      查看所有成员
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 成员详情模态框 */}
        {showMemberModal && selectedSchool && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* 模态框头部 */}
              <div className={`bg-gradient-to-r ${getSchoolInfo(selectedSchool).color} p-6 text-white`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{getSchoolInfo(selectedSchool).name}</h2>
                    <p className="text-lg opacity-90">{getSchoolInfo(selectedSchool).nameEn}</p>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {schoolGroups
                    .find(school => school.name === selectedSchool)
                    ?.members.map((member) => (
                      <div key={member.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold">
                              {member.name?.charAt(0) || member.username?.charAt(0) || 'U'}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-800 truncate">
                              {member.name || member.username}
                            </h4>
                            <p className="text-sm text-gray-500">{member.email}</p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {getMemberTypeText(member.userType)}
                          </span>
                          <span className="text-xs text-gray-500">
                            注册于 {new Date(member.createdAt).toLocaleDateString('zh-CN')}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 