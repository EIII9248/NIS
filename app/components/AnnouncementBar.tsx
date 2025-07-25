'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from './AuthProvider';
import SchoolSelector from './SchoolSelector';

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  targetSchool?: string;
  createdAt: string;
  author: {
    name: string;
    username: string;
  };
}

export default function AnnouncementBar() {
  const { t } = useLanguage();
  const { isLoggedIn, user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSchoolSelector, setShowSchoolSelector] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    type: 'GENERAL',
    targetSchool: 'ALL'
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/announcements', { headers });
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(data.announcements);
      }
    } catch (error) {
      console.error(t('announcements.fetch_failed'), error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(newAnnouncement),
      });

      if (response.ok) {
        setShowCreateModal(false);
        setNewAnnouncement({ title: '', content: '', type: 'GENERAL', targetSchool: 'ALL' });
        fetchAnnouncements();
      } else {
        const data = await response.json();
        alert(data.error || t('announcements.create_failed'));
      }
    } catch (error) {
      console.error(t('announcements.create_failed'), error);
      alert(t('announcements.create_failed'));
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (!confirm(t('announcements.confirm_delete'))) return;
    
    try {
      const response = await fetch(`/api/announcements/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        fetchAnnouncements();
      } else {
        const data = await response.json();
        alert(data.error || t('announcements.delete_failed'));
      }
    } catch (error) {
      console.error(t('announcements.delete_failed'), error);
      alert(t('announcements.delete_failed'));
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'UPDATE':
        return 'bg-blue-100 text-blue-800';
      case 'MAINTENANCE':
        return 'bg-yellow-100 text-yellow-800';
      case 'FEATURE':
        return 'bg-green-100 text-green-800';
      case 'STUDENT_COUNCIL':
        return 'bg-purple-100 text-purple-800';
      case 'IMPORTANT_EVENT':
        return 'bg-red-100 text-red-800';
      case 'SCHOOL_NEWS':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'UPDATE':
        return '更新';
      case 'MAINTENANCE':
        return '维护';
      case 'FEATURE':
        return '新功能';
      case 'STUDENT_COUNCIL':
        return '学生会公告';
      case 'IMPORTANT_EVENT':
        return '重要事件';
      case 'SCHOOL_NEWS':
        return '学校新消息';
      default:
        return '一般';
    }
  };

  const getTargetSchoolText = (targetSchool?: string) => {
    switch (targetSchool) {
      case 'NIS':
        return 'NIS';
      case 'CMIS':
        return 'CMIS';
      case 'PIS':
        return 'PIS';
      case 'PTIS':
        return 'PTIS';
      case 'LIST':
        return 'LIST';
      case 'APIS':
        return 'APIS';
      case 'CDSC':
        return 'CDSC';
      case 'GIS':
        return 'GIS';
      case 'VIS':
        return 'VIS';
      case 'MC':
        return 'MC';
      case 'PRC':
        return 'PRC';
      case 'SISCM':
        return 'SISCM';
      case 'UCIS':
        return 'UCIS';
      case 'ALL':
        return '全部学校';
      default:
        return '全部学校';
    }
  };

  const getTargetSchoolColor = (targetSchool?: string) => {
    switch (targetSchool) {
      case 'NIS':
        return 'bg-orange-100 text-orange-800';
      case 'CMIS':
        return 'bg-teal-100 text-teal-800';
      case 'PIS':
        return 'bg-green-100 text-green-800';
      case 'PTIS':
        return 'bg-blue-100 text-blue-800';
      case 'LIST':
        return 'bg-red-100 text-red-800';
      case 'APIS':
        return 'bg-indigo-100 text-indigo-800';
      case 'CDSC':
        return 'bg-yellow-100 text-yellow-800';
      case 'GIS':
        return 'bg-cyan-100 text-cyan-800';
      case 'VIS':
        return 'bg-emerald-100 text-emerald-800';
      case 'MC':
        return 'bg-lime-100 text-lime-800';
      case 'PRC':
        return 'bg-violet-100 text-violet-800';
      case 'SISCM':
        return 'bg-slate-100 text-slate-800';
      case 'UCIS':
        return 'bg-stone-100 text-stone-800';
      case 'ALL':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {/* 公告栏标题和创建按钮 */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-800">📢 {t('announcements.title')}</h2>
          <button
            onClick={() => setShowSchoolSelector(true)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            title="查看所有学校"
          >
            🏫 查看学校列表
          </button>
        </div>
        {isLoggedIn && user?.role === 'ADMIN' && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            发布公告
          </button>
        )}
      </div>

      {/* 公告列表 */}
      {announcements.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-6xl mb-4">📢</div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{t('announcements.no_announcements')}</h3>
          <p className="text-gray-600">网站更新和重要信息将在这里发布</p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {announcement.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(announcement.type)}`}>
                    {getTypeText(announcement.type)}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTargetSchoolColor(announcement.targetSchool)}`}>
                    {getTargetSchoolText(announcement.targetSchool)}
                  </span>
                </div>
                {isLoggedIn && user?.role === 'ADMIN' && (
                  <button
                    onClick={() => handleDeleteAnnouncement(announcement.id)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    删除
                  </button>
                )}
              </div>
              
              <p className="text-gray-700 mb-4 whitespace-pre-wrap">
                {announcement.content}
              </p>
              
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>发布者: {announcement.author.name || announcement.author.username}</span>
                <span>{new Date(announcement.createdAt).toLocaleDateString('zh-CN')}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 创建公告模态框 */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-blue-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">{t('announcements.new_announcement')}</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-white hover:text-gray-200 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <form onSubmit={handleCreateAnnouncement} className="p-6">
              <div className="mb-4">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('announcements.announcement_title')} *
                  </label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                      placeholder={t('announcements.title_placeholder')}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('announcements.announcement_type')}
                  </label>
                  <select
                    value={newAnnouncement.type}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="GENERAL">{t('announcements.type_general')}</option>
                    <option value="UPDATE">{t('announcements.type_update')}</option>
                    <option value="MAINTENANCE">{t('announcements.type_maintenance')}</option>
                    <option value="FEATURE">{t('announcements.type_feature')}</option>
                    <option value="STUDENT_COUNCIL">{t('announcements.type_student_council')}</option>
                    <option value="IMPORTANT_EVENT">{t('announcements.type_important_event')}</option>
                    <option value="SCHOOL_NEWS">学校新消息</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('announcements.target_school')}
                  </label>
                  <select
                    value={newAnnouncement.targetSchool}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, targetSchool: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="ALL">{t('announcements.all_schools')}</option>
                    <optgroup label={t('announcements.main_international_schools')}>
                      <option value="NIS">NIS - Nakornpayap International School</option>
                      <option value="CMIS">CMIS - Chiang Mai International School</option>
                      <option value="PIS">PIS - Panyaden International School</option>
                      <option value="PTIS">PTIS - Prem Tinsulanonda International School</option>
                      <option value="LIST">LIST - Lanna International School Thailand</option>
                      <option value="APIS">APIS - American Pacific International School</option>
                    </optgroup>
                    <optgroup label={t('announcements.other_international_schools')}>
                      <option value="CDSC">CDSC - Christian German School Chiang Mai</option>
                      <option value="GIS">GIS - Grace International School</option>
                      <option value="SISCM">SISCM - Singapore International School of Chiang Mai</option>
                      <option value="UCIS">UCIS - Unity Concord International School</option>
                    </optgroup>
                    <optgroup label={t('announcements.bilingual_schools')}>
                      <option value="VIS">VIS - Varee International School</option>
                      <option value="MC">MC - Montfort College</option>
                      <option value="PRC">PRC - Prince Royal College</option>
                    </optgroup>
                  </select>
                </div>
              </div>
              
              <div className="mb-6">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('announcements.announcement_content')} *
                  </label>
                <textarea
                  value={newAnnouncement.content}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={6}
                  placeholder={t('announcements.content_placeholder')}
                  required
                />
              </div>
              
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
                >
                  {t('announcements.create_announcement')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md"
                >
                  {t('announcements.cancel')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 学校选择器模态框 */}
      {showSchoolSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-blue-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">{t('schools.school_list')}</h2>
                <button
                  onClick={() => setShowSchoolSelector(false)}
                  className="text-white hover:text-gray-200 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <SchoolSelector />
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 