'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { useLanguage } from '../../contexts/LanguageContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  username: string;
  name: string;
  role: string;
  userType: string;
  isEmailVerified: boolean;
  associatedEmail: string | null;
  schoolId: string | null;
  school: {
    name: string;
    abbreviation: string;
  } | null;
  createdAt: string;
  updatedAt: string;
  _count: {
    posts: number;
    comments: number;
    parentPosts: number;
    parentComments: number;
  };
}

export default function AdminUsersPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const { t } = useLanguage();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterUserType, setFilterUserType] = useState('all');

  useEffect(() => {
    // 检查管理员权限
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    if (user?.role !== 'ADMIN') {
      setError('权限不足，只有管理员才能访问此页面');
      setIsLoading(false);
      return;
    }

    fetchUsers();
  }, [isLoggedIn, user, router]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('未找到登录令牌');
        return;
      }

      const response = await fetch('/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      
      if (response.ok) {
        setUsers(data.users);
      } else {
        setError(data.error || '获取用户列表失败');
      }
    } catch (error) {
      setError('网络错误');
    } finally {
      setIsLoading(false);
    }
  };

  // 过滤用户
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesUserType = filterUserType === 'all' || user.userType === filterUserType;
    
    return matchesSearch && matchesRole && matchesUserType;
  });

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">管理员</span>;
      case 'USER':
        return <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-800 rounded-full">普通用户</span>;
      default:
        return <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">{role}</span>;
    }
  };

  const getUserTypeBadge = (userType: string) => {
    switch (userType) {
      case 'SCHOOL_MEMBER':
        return <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">学校成员</span>;
      case 'PARENT':
        return <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">家长</span>;
      case 'GUEST':
        return <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">访客</span>;
      default:
        return <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-800 rounded-full">{userType}</span>;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">访问被拒绝</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/" className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="max-w-7xl mx-auto py-6 px-4">
        {/* 页面标题 */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-red-800 mb-2">用户管理</h1>
              <p className="text-gray-600">管理员专用 - 查看所有注册用户信息</p>
            </div>
            <Link 
              href={`/user/${user?.id}`}
              className="btn-gradient-secondary"
            >
                              {t('profile.back_to_profile')}
            </Link>
          </div>
          
          {/* 统计信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-red-600">{users.length}</div>
              <div className="text-sm text-gray-600">总用户数</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-green-600">
                {users.filter(u => u.isEmailVerified).length}
              </div>
              <div className="text-sm text-gray-600">已验证邮箱</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-blue-600">
                {users.filter(u => u.userType === 'SCHOOL_MEMBER').length}
              </div>
              <div className="text-sm text-gray-600">学校成员</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-purple-600">
                {users.filter(u => u.userType === 'PARENT').length}
              </div>
              <div className="text-sm text-gray-600">家长用户</div>
            </div>
          </div>
        </div>

        {/* 搜索和过滤 */}
        <div className="glass-card p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">搜索用户</label>
              <input
                type="text"
                placeholder="搜索姓名、用户名或邮箱..."
                className="input-modern w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">角色筛选</label>
              <select
                className="input-modern w-full"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="all">所有角色</option>
                <option value="ADMIN">管理员</option>
                <option value="USER">普通用户</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">用户类型</label>
              <select
                className="input-modern w-full"
                value={filterUserType}
                onChange={(e) => setFilterUserType(e.target.value)}
              >
                <option value="all">所有类型</option>
                <option value="SCHOOL_MEMBER">学校成员</option>
                <option value="PARENT">家长</option>
                <option value="GUEST">访客</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchUsers}
                className="btn-gradient w-full"
              >
                刷新数据
              </button>
            </div>
          </div>
        </div>

        {/* 用户列表 */}
        <div className="glass-card p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">用户信息</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">角色/类型</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">学校</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">关联邮箱</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">注册时间</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">活跃度</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-semibold text-gray-800">{user.name || '未设置姓名'}</div>
                        <div className="text-sm text-gray-600">@{user.username}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                        {user.isEmailVerified && (
                          <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                            ✓ 已验证
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        {getRoleBadge(user.role)}
                        {getUserTypeBadge(user.userType)}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {user.school ? (
                        <div>
                          <div className="font-medium text-gray-800">{user.school.name}</div>
                          <div className="text-sm text-gray-600">{user.school.abbreviation}</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">未关联学校</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {user.associatedEmail ? (
                        <span className="text-sm text-blue-600">{user.associatedEmail}</span>
                      ) : (
                        <span className="text-gray-400">无</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">
                        <div className="font-medium text-gray-800">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-gray-500">
                          {new Date(user.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">
                        <div className="text-gray-800">
                          帖子: {user._count.posts + user._count.parentPosts}
                        </div>
                        <div className="text-gray-600">
                          评论: {user._count.comments + user._count.parentComments}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">暂无用户数据</div>
                <div className="text-gray-500 text-sm">尝试调整搜索条件或刷新数据</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 