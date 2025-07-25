'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../components/AuthProvider';
import { useLanguage } from '../contexts/LanguageContext';

interface School {
  id: string;
  name: string;
  nameEn: string;
  abbreviation: string;
}

interface ParentPost {
  id: string;
  title: string;
  content: string;
  originalLanguage: string;
  translatedContent?: string;
  targetLanguage?: string;
  isTranslated: boolean;
  showTranslation?: boolean;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
  };
  school: {
    id: string;
    name: string;
    nameEn: string;
    abbreviation: string;
  };
  category: string;
  parentLikes: Array<{
    userId: string;
  }>;
  _count: {
    parentComments: number;
    parentLikes: number;
  };
  createdAt: string;
}

const categories = [
  { value: 'all', label: '全部' },
  { value: 'ADMISSION', label: '招生咨询' },
  { value: 'ACADEMIC', label: '学术问题' },
  { value: 'ADMINISTRATIVE', label: '行政管理' },
  { value: 'OTHER', label: '其他问题' }
];

export default function ParentCommunicationPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { t } = useLanguage();
  const [posts, setPosts] = useState<ParentPost[]>([]);
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedSchool, setSelectedSchool] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPostForm, setShowPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ 
    title: '', 
    content: '', 
    schoolId: '', 
    category: 'GENERAL' 
  });
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSchools();
    fetchPosts();
  }, [selectedSchool, selectedCategory]);

  // 处理URL参数，自动选择学校
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const schoolId = urlParams.get('schoolId');
    if (schoolId) {
      setSelectedSchool(schoolId);
      // 同时设置发帖表单的学校选择
      setNewPost(prev => ({ ...prev, schoolId }));
    }
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch('/api/schools');
      const data = await response.json();
      if (response.ok) {
        setSchools(data.schools);
      }
    } catch (error) {
      console.error('获取学校列表失败:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (selectedSchool !== 'all') params.append('schoolId', selectedSchool);
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      
      const response = await fetch(`/api/parent-posts?${params}`);
      const data = await response.json();
      if (response.ok) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('获取家长交流帖子失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }
    
    if (!newPost.schoolId) {
      setMessage('请选择学校');
      return;
    }
    
    try {
      const response = await fetch('/api/parent-posts', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...newPost,
          authorId: user?.id
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('发帖成功！');
        setNewPost({ title: '', content: '', schoolId: '', category: 'GENERAL' });
        setShowPostForm(false);
        fetchPosts();
      } else {
        setMessage(data.error || '发帖失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleTranslate = async (postId: string, text: string, from: string, to: string) => {
    try {
      console.log('开始翻译:', { postId, text, from, to });
      
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, from, to })
      });

      const data = await response.json();
      console.log('翻译响应:', data);
      
      if (response.ok) {
        // 更新帖子的翻译状态
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === postId 
              ? { 
                  ...post, 
                  translatedContent: data.translatedText,
                  isTranslated: true,
                  targetLanguage: to
                }
              : post
          )
        );
        console.log('翻译成功，已更新帖子状态');
        return data.translatedText;
      } else {
        console.error('翻译API返回错误:', data.error);
        alert('翻译失败: ' + (data.error || '未知错误'));
      }
    } catch (error) {
      console.error('翻译失败:', error);
      alert('翻译失败，请检查网络连接');
    }
    return text;
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-red-800 mb-4">{t('parent_communication.title')}</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            家长与学校老师、招生办的交流平台，支持多语言翻译，促进家校沟通
          </p>
        </div>

        {/* 筛选和发帖区域 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* 学校选择 */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">选择学校</label>
                <select
                  value={selectedSchool}
                  onChange={(e) => setSelectedSchool(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">全部学校</option>
                  {schools.map((school) => (
                    <option key={school.id} value={school.id}>
                      {school.name} ({school.abbreviation})
                    </option>
                  ))}
                </select>
              </div>

              {/* 分类选择 */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">选择分类</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 发帖按钮 */}
            {isLoggedIn && (
              <button
                onClick={() => setShowPostForm(!showPostForm)}
                className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-md transition-colors font-medium"
              >
                {showPostForm ? '取消发帖' : '发表帖子'}
              </button>
            )}
          </div>

          {/* 发帖表单 */}
          {showPostForm && (
            <div className="mt-6 p-6 bg-gray-50 rounded-lg">
              <form onSubmit={handleSubmitPost}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">选择学校 *</label>
                    <select
                      value={newPost.schoolId}
                      onChange={(e) => setNewPost(prev => ({ ...prev, schoolId: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">请选择学校</option>
                      {schools.map((school) => (
                        <option key={school.id} value={school.id}>
                          {school.name} ({school.abbreviation})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">选择分类</label>
                    <select
                      value={newPost.category}
                      onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.slice(1).map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">标题 *</label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入标题"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">内容 *</label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    placeholder="请输入内容"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                  >
                    发表帖子
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPostForm(false)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
                  >
                    取消
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* 消息提示 */}
        {message && (
          <div className="mb-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded">
            {message}
          </div>
        )}

        {/* 帖子列表 */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">加载中...</p>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {post.author.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{post.author.name}</p>
                      <p className="text-sm text-gray-600">{post.school.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-1">
                      {getCategoryLabel(post.category)}
                    </span>
                    <p className="text-sm text-gray-600">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-700">{post.content}</p>
                    {post.isTranslated && post.translatedContent && (
                      <button
                        onClick={() => {
                          setPosts(prevPosts => 
                            prevPosts.map(p => 
                              p.id === post.id 
                                ? { ...p, showTranslation: !p.showTranslation }
                                : p
                            )
                          );
                        }}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium ml-2"
                      >
                        {post.showTranslation ? '显示原文' : '显示翻译'}
                      </button>
                    )}
                  </div>
                  {post.isTranslated && post.translatedContent && post.showTranslation && (
                    <div className="mt-3 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
                      <p className="text-sm text-gray-600 mb-1">翻译版本:</p>
                      <p className="text-gray-700">{post.translatedContent}</p>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>💬 {post._count.parentComments} 条评论</span>
                    <span>❤️ {post._count.parentLikes} 个点赞</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => router.push(`/parent-communication/post/${post.id}`)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      查看详情
                    </button>
                    <button
                      onClick={async () => {
                        await handleTranslate(post.id, post.content, 'zh', 'en');
                      }}
                      className="text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      {post.isTranslated ? '重新翻译' : '翻译'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无帖子</h3>
              <p className="text-gray-600 mb-4">快来发表第一个帖子，与学校建立联系吧！</p>
              {isLoggedIn && (
                <button
                  onClick={() => setShowPostForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
                >
                  发表第一个帖子
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 