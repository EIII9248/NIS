'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthProvider';
import { useLanguage } from '../contexts/LanguageContext';
import Link from 'next/link';

interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
}

export default function ProfilePage() {
  const { isLoggedIn, user, token, updateUser, refreshUser } = useAuth();
  const { t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [showChangeUsername, setShowChangeUsername] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [usernameMessage, setUsernameMessage] = useState('');
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showEditBio, setShowEditBio] = useState(false);
  const [newBio, setNewBio] = useState('');
  const [bioMessage, setBioMessage] = useState('');
  const [showAvatarUpload, setShowAvatarUpload] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarMessage, setAvatarMessage] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [showSuperAdminPanel, setShowSuperAdminPanel] = useState(false);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [superAdminLoading, setSuperAdminLoading] = useState(false);
  const [superAdminMessage, setSuperAdminMessage] = useState('');

  useEffect(() => {
    if (isLoggedIn && user) {
      fetchUserPosts();
    }
  }, [isLoggedIn, user]);

  const fetchUserPosts = async () => {
    try {
      const response = await fetch('/api/posts/user-posts', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('获取用户帖子失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetMessage('');
    
    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: resetEmail }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setResetMessage('密码重置邮件已发送，请检查您的邮箱');
        setShowResetPassword(false);
        setResetEmail('');
      } else {
        setResetMessage(data.error || '发送失败，请重试');
      }
    } catch (error) {
      setResetMessage('网络错误，请重试');
    }
  };

  const handleChangeUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    setUsernameMessage('');
    
    try {
      const response = await fetch('/api/user/update-username', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ username: newUsername }),
      });

      const data = await response.json();
      
      if (response.ok) {
        console.log('Username update response:', data); // 添加调试日志
        setUsernameMessage('用户名更新成功！');
        setShowChangeUsername(false);
        setNewUsername('');
        // 更新本地用户信息
        if (data.user) {
          console.log('Calling updateUser with:', data.user); // 添加调试日志
          updateUser(data.user);
        }
      } else {
        setUsernameMessage(data.error || '更新失败，请重试');
      }
    } catch (error) {
      setUsernameMessage('网络错误，请重试');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage('');
    
    // 验证新密码
    if (newPassword.length < 6) {
      setPasswordMessage('新密码至少需要6个字符');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordMessage('新密码和确认密码不匹配');
      return;
    }
    
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          currentPassword,
          newPassword 
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setPasswordMessage('密码更改成功！');
        setShowChangePassword(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordMessage(data.error || '更改失败，请重试');
      }
    } catch (error) {
      setPasswordMessage('网络错误，请重试');
    }
  };

  const handleEditBio = async (e: React.FormEvent) => {
    e.preventDefault();
    setBioMessage('');
    
    try {
      const response = await fetch('/api/user/update-bio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ bio: newBio }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setBioMessage('个人简介更新成功！');
        setShowEditBio(false);
        setNewBio('');
        // 更新本地用户信息
        if (data.user) {
          updateUser(data.user);
          // 直接刷新页面以确保所有组件都更新
          window.location.reload();
        }
      } else {
        setBioMessage(data.error || '更新失败，请重试');
      }
    } catch (error) {
      setBioMessage('网络错误，请重试');
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      
      // 创建预览
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!avatarFile) {
      setAvatarMessage('请选择头像文件');
      return;
    }

    setUploadingAvatar(true);
    setAvatarMessage('');
    
    try {
      const formData = new FormData();
      formData.append('avatar', avatarFile);

      const response = await fetch('/api/user/upload-avatar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        setAvatarMessage('头像上传成功');
        setShowAvatarUpload(false);
        setAvatarFile(null);
        setAvatarPreview(null);
        refreshUser();
      } else {
        setAvatarMessage(data.error || '上传失败，请重试');
      }
    } catch (error) {
      setAvatarMessage('网络错误，请重试');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // 超级管理员功能
  const isSuperAdmin = user?.email === 'siriusha19@gmail.com';

  const fetchAllUsers = async () => {
    if (!isSuperAdmin) return;
    
    setSuperAdminLoading(true);
    try {
      const response = await fetch('/api/admin/manage-user-role', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setAllUsers(data.users);
      } else {
        console.error('获取用户列表失败');
      }
    } catch (error) {
      console.error('获取用户列表失败:', error);
    } finally {
      setSuperAdminLoading(false);
    }
  };

  const manageUserRole = async (targetUserId: string, action: 'grant_admin' | 'revoke_admin') => {
    if (!isSuperAdmin) return;
    
    setSuperAdminLoading(true);
    setSuperAdminMessage('');
    
    try {
      const response = await fetch('/api/admin/manage-user-role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ targetUserId, action }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuperAdminMessage(data.message);
        // 刷新用户列表
        fetchAllUsers();
      } else {
        setSuperAdminMessage(data.error || '操作失败');
      }
    } catch (error) {
      setSuperAdminMessage('网络错误，请重试');
    } finally {
      setSuperAdminLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="text-2xl font-bold text-center mb-4 text-red-800">请先登录</h1>
          <p className="text-gray-700 text-center mb-6">{t('profile.login_required')}</p>
          <div className="flex space-x-4">
            <Link href="/login" className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md text-center hover:bg-red-700">
              登录
            </Link>
            <Link href="/register" className="flex-1 bg-red-700 text-white py-2 px-4 rounded-md text-center hover:bg-red-800">
              注册
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 用户信息卡片 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative">
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt="头像" 
                  className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                />
              ) : (
                <div className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {user?.name?.charAt(0) || user?.username?.charAt(0) || 'U'}
                  </span>
                </div>
              )}
              <button
                onClick={() => setShowAvatarUpload(true)}
                className="absolute -bottom-1 -right-1 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full transition-colors"
                title="更换头像"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{user?.username}</h1>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-sm text-gray-500">
                注册时间: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('zh-CN') : '未知'}
              </p>
            </div>
          </div>

          {/* 用户统计 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">{posts.length}</div>
              <div className="text-sm text-gray-600">{t('profile.posts_count')}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                {posts.reduce((sum, post) => sum + post.likes, 0)}
              </div>
              <div className="text-sm text-gray-600">{t('profile.likes_received')}</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-600">
                {posts.reduce((sum, post) => sum + post.comments, 0)}
              </div>
              <div className="text-sm text-gray-600">{t('profile.comments_received')}</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {user?.experience || 0}
              </div>
              <div className="text-sm text-gray-600">{t('profile.experience')}</div>
            </div>
          </div>

          {/* 个人简介 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-gray-800">个人简介</h2>
              <button
                onClick={() => setShowEditBio(true)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                {t('profile.edit_bio')}
              </button>
            </div>
            {user?.bio ? (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">{user.bio}</p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 text-gray-500 italic">
                {t('profile.bio_placeholder')}
              </div>
            )}
          </div>

          {/* 操作按钮 */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setShowChangeUsername(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              更改用户名
            </button>
            <button
              onClick={() => setShowChangePassword(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              更改密码
            </button>
            <button
              onClick={() => setShowResetPassword(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              重置密码
            </button>
            <Link
              href="/forum"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              发布新帖
            </Link>
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin/users"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors flex items-center"
              >
                <span className="mr-1">👥</span>
                用户管理
              </Link>
            )}
            {isSuperAdmin && (
              <button
                onClick={() => {
                  setShowSuperAdminPanel(true);
                  fetchAllUsers();
                }}
                className="bg-red-800 hover:bg-red-900 text-white px-4 py-2 rounded-md transition-colors flex items-center border-2 border-red-300"
              >
                <span className="mr-1">👑</span>
                超级管理员
              </button>
            )}
          </div>
        </div>

        {/* 重置密码模态框 */}
        {showResetPassword && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold mb-4">重置密码</h2>
              <form onSubmit={handleResetPassword}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱地址
                  </label>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入您的邮箱"
                    required
                  />
                </div>
                {resetMessage && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    resetMessage.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {resetMessage}
                  </div>
                )}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
                  >
                    发送重置邮件
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetPassword(false);
                      setResetEmail('');
                      setResetMessage('');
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

        {/* 更改用户名模态框 */}
        {showChangeUsername && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold mb-4">更改用户名</h2>
              <form onSubmit={handleChangeUsername}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    当前用户名
                  </label>
                  <input
                    type="text"
                    value={user?.username || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                    disabled
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    新用户名 *
                  </label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="请输入新的用户名"
                    required
                    minLength={2}
                  />
                  <p className="text-xs text-gray-500 mt-1">用户名至少需要2个字符</p>
                </div>
                {usernameMessage && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    usernameMessage.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {usernameMessage}
                  </div>
                )}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md"
                  >
                    更新用户名
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowChangeUsername(false);
                      setNewUsername('');
                      setUsernameMessage('');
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

        {/* 编辑个人简介模态框 */}
        {showEditBio && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold mb-4">编辑个人简介</h2>
              <form onSubmit={handleEditBio}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    个人简介
                  </label>
                  <textarea
                    value={newBio}
                    onChange={(e) => setNewBio(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入您的个人简介..."
                    rows={6}
                    maxLength={500}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {newBio.length}/500 字符
                  </p>
                </div>
                {bioMessage && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    bioMessage.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {bioMessage}
                  </div>
                )}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
                  >
                    保存简介
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditBio(false);
                      setNewBio('');
                      setBioMessage('');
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

        {/* 更改密码模态框 */}
        {showChangePassword && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold mb-4">更改密码</h2>
              <form onSubmit={handleChangePassword}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    当前密码 *
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 pr-12"
                      placeholder="请输入当前密码"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {showCurrentPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    新密码 *
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 pr-12"
                      placeholder="请输入新密码"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {showNewPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">新密码至少需要6个字符</p>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    确认新密码 *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 pr-12"
                      placeholder="请再次输入新密码"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                {passwordMessage && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    passwordMessage.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {passwordMessage}
                  </div>
                )}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md"
                  >
                    更改密码
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowChangePassword(false);
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                      setPasswordMessage('');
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

        {/* 用户帖子列表 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">我的帖子</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 mt-2">加载中...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">还没有发布过帖子</h3>
              <p className="text-gray-600 mb-4">开始分享您的想法和经验吧！</p>
              <Link
                href="/forum"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                发布第一个帖子
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                      {post.title}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3 line-clamp-3">{post.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>{post.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>{post.comments}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 头像上传模态框 */}
        {showAvatarUpload && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4">更换头像</h3>
              
              <form onSubmit={handleAvatarUpload}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择头像图片
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">支持 JPG、PNG、GIF 格式，文件大小不超过 5MB</p>
                </div>

                {/* 头像预览 */}
                {avatarPreview && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      预览
                    </label>
                    <div className="flex justify-center">
                      <img 
                        src={avatarPreview} 
                        alt="头像预览" 
                        className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                      />
                    </div>
                  </div>
                )}

                {avatarMessage && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    avatarMessage.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {avatarMessage}
                  </div>
                )}

                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={uploadingAvatar || !avatarFile}
                    className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-md transition-colors"
                  >
                    {uploadingAvatar ? '上传中...' : '上传头像'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAvatarUpload(false);
                      setAvatarFile(null);
                      setAvatarPreview(null);
                      setAvatarMessage('');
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

        {/* 超级管理员面板 */}
        {showSuperAdminPanel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
              {/* 面板头部 */}
              <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">👑 超级管理员面板</h2>
                    <p className="text-lg opacity-90">管理用户权限 - 仅限超级管理员</p>
                  </div>
                  <button
                    onClick={() => setShowSuperAdminPanel(false)}
                    className="text-white hover:text-gray-200 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              {/* 消息提示 */}
              {superAdminMessage && (
                <div className={`p-4 mx-6 mt-4 rounded-lg ${
                  superAdminMessage.includes('成功') 
                    ? 'bg-green-100 text-green-800 border border-green-200' 
                    : 'bg-red-100 text-red-800 border border-red-200'
                }`}>
                  {superAdminMessage}
                </div>
              )}
              
              {/* 用户列表 */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                {superAdminLoading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4">加载中...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {allUsers.map((user) => (
                      <div key={user.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-bold">
                                {user.name?.charAt(0) || user.username?.charAt(0) || 'U'}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800">
                                {user.name || user.username}
                              </h4>
                              <p className="text-sm text-gray-500">{user.email}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  user.role === 'ADMIN' 
                                    ? 'bg-red-100 text-red-800' 
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                  {user.role === 'ADMIN' ? '👑 管理员' : '👤 普通用户'}
                                </span>
                                <span className="text-xs text-gray-400">
                                  注册于 {new Date(user.createdAt).toLocaleDateString('zh-CN')}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          {/* 操作按钮 */}
                          <div className="flex space-x-2">
                            {user.role !== 'ADMIN' ? (
                              <button
                                onClick={() => manageUserRole(user.id, 'grant_admin')}
                                disabled={superAdminLoading}
                                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                              >
                                设为管理员
                              </button>
                            ) : (
                              <button
                                onClick={() => manageUserRole(user.id, 'revoke_admin')}
                                disabled={superAdminLoading}
                                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                              >
                                移除管理员
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 