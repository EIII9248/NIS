'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthProvider';
import { useLanguage } from '../contexts/LanguageContext';
import SchoolLogo from '../components/SchoolLogo';
import Link from 'next/link';

interface School {
  id: string;
  name: string;
  nameEn?: string;
  abbreviation?: string;
  address: string;
  email?: string;
  phone?: string;
  website?: string;
  description?: string;
  curriculum?: string;
  founded?: number;
  logo?: string;
}

interface AdmissionMessage {
  id: string;
  subject: string;
  content: string;
  status: string;
  isRead: boolean;
  createdAt: string;
  school: {
    id: string;
    name: string;
    nameEn?: string;
  };
}

export default function AdmissionContactPage() {
  const { isLoggedIn, user, token } = useAuth();
  const { t } = useLanguage();
  const [schools, setSchools] = useState<School[]>([]);
  const [messages, setMessages] = useState<AdmissionMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSendMessage, setShowSendMessage] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      fetchSchools();
      fetchMessages();
    }
  }, [isLoggedIn]);

  const fetchSchools = async () => {
    try {
      const response = await fetch('/api/schools');
      if (response.ok) {
        const data = await response.json();
        setSchools(data.schools);
      }
    } catch (error) {
      console.error('获取学校列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/admission-messages', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages);
      }
    } catch (error) {
      console.error('获取消息失败:', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    
    if (!selectedSchool) {
      setMessage('请选择学校');
      return;
    }
    
    try {
      const response = await fetch('/api/admission-messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject,
          content,
          schoolId: selectedSchool.id,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('消息发送成功！');
        setShowSendMessage(false);
        setSelectedSchool(null);
        setSubject('');
        setContent('');
        fetchMessages(); // 刷新消息列表
      } else {
        setMessage(data.error || '发送失败，请重试');
      }
    } catch (error) {
      setMessage('网络错误，请重试');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="text-2xl font-bold text-center mb-4">请先登录</h1>
          <p className="text-gray-600 text-center mb-6">{t('admission.login_required')}</p>
          <div className="flex space-x-4">
            <Link href="/login" className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md text-center hover:bg-blue-700">
              登录
            </Link>
            <Link href="/register" className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md text-center hover:bg-green-700">
              注册
            </Link>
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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('admission.title')}</h1>
          <p className="text-gray-600">直接与各学校招生办沟通，获取最新招生信息</p>
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowSendMessage(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            发送新消息
          </button>
        </div>

        {/* 学校列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {schools.map((school) => (
            <div key={school.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <SchoolLogo 
                  schoolName={school.name} 
                  size={48} 
                  className="w-12 h-12 flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{school.name}</h3>
                    {school.abbreviation && (
                      <div className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                        {school.abbreviation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {school.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{school.description}</p>
              )}
              
              <div className="space-y-2 text-sm text-gray-600">
                {school.address && (
                  <div className="flex items-center">
                    <span className="mr-2">📍</span>
                    <span>{school.address}</span>
                  </div>
                )}
                {school.email && (
                  <div className="flex items-center">
                    <span className="mr-2">📧</span>
                    <span>{school.email}</span>
                  </div>
                )}
                {school.phone && (
                  <div className="flex items-center">
                    <span className="mr-2">📞</span>
                    <span>{school.phone}</span>
                  </div>
                )}
              </div>
              
              <button
                onClick={() => {
                  setSelectedSchool(school);
                  setShowSendMessage(true);
                }}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
              >
                {t('admission.contact_admission')}
              </button>
            </div>
          ))}
        </div>

        {/* 我的消息 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">我的消息</h2>
          
          {messages.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">还没有发送过消息</h3>
              <p className="text-gray-600 mb-4">{t('admission.start_contact')}</p>
              <button
                onClick={() => setShowSendMessage(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                发送第一条消息
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{msg.subject}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      msg.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                      msg.status === 'READ' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {msg.status === 'PENDING' ? '待处理' :
                       msg.status === 'READ' ? '已读' : '已回复'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3 line-clamp-2">{msg.content}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>发送给：{msg.school.name}</span>
                    <span>{new Date(msg.createdAt).toLocaleDateString('zh-CN')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 发送消息模态框 */}
        {showSendMessage && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">发送消息给招生办</h2>
              <form onSubmit={handleSendMessage}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择学校 *
                  </label>
                  <select
                    value={selectedSchool?.id || ''}
                    onChange={(e) => {
                      const school = schools.find(s => s.id === e.target.value);
                      setSelectedSchool(school || null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">请选择学校</option>
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>
                        {school.name} {school.nameEn && `(${school.nameEn})`}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    主题 *
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入消息主题"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    内容 *
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入详细内容..."
                    rows={6}
                    required
                  />
                </div>
                
                {message && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    message.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {message}
                  </div>
                )}
                
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
                  >
                    发送消息
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSendMessage(false);
                      setSelectedSchool(null);
                      setSubject('');
                      setContent('');
                      setMessage('');
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md"
                  >
                    取消
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 