'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '../../components/AuthProvider';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  username: string;
  name: string;
  bio: string;
  userType: string;
  role: string;
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  isAnonymous: boolean;
  createdAt: string;
  _count: {
    comments: number;
    likes: number;
  };
}

export default function UserProfilePage() {
  const params = useParams();
  const userId = params.id as string;
  const { user: currentUser, isLoggedIn } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, [userId]);

  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      const url = new URL(`/api/user/${userId}`, window.location.origin);
      
      // 添加当前用户信息到查询参数
      if (currentUser) {
        url.searchParams.set('currentUserId', currentUser.id);
        url.searchParams.set('currentUserRole', currentUser.role || 'USER');
      }
      
      const response = await fetch(url.toString());
      const data = await response.json();
      
      if (response.ok) {
        setUser(data.user);
        setPosts(data.posts);
      } else {
        setError(data.error || '用户不存在');
      }
    } catch (error) {
      setError('获取用户信息失败');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">用户不存在</h1>
          <p className="text-gray-600 mb-6">{error || '该用户不存在或已被删除'}</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === user.id;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 用户信息卡片 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {(user.name || user.username || 'U').charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {user.name || user.username}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'ADMIN' ? 'bg-red-100 text-red-800' :
                    user.userType === 'SCHOOL_MEMBER' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {user.role === 'ADMIN' ? '管理员' :
                     user.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                  </span>
                  <span>注册于 {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              {isOwnProfile && (
                <Link
                  href="/profile"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  编辑个人资料
                </Link>
              )}
              {currentUser?.role === 'ADMIN' && (
                <Link
                  href="/admin/users"
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  <span className="mr-1">👥</span>
                  用户管理
                </Link>
              )}
            </div>
          </div>

          {/* 用户简介 */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">个人简介</h2>
            {user.bio ? (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">{user.bio}</p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 text-gray-500 italic">
                {isOwnProfile ? '您还没有设置个人简介' : '该用户还没有设置个人简介'}
              </div>
            )}
          </div>
        </div>

        {/* 发布的帖子 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            发布的帖子 ({posts.length})
          </h2>
          
          {posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Link href={`/forum#post-${post.id}`} className="block">
                        <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors mb-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                          {post.content}
                        </p>
                      </Link>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>发布于 {new Date(post.createdAt).toLocaleDateString()}</span>
                        <span>💬 {post._count.comments} 评论</span>
                        <span>❤️ {post._count.likes} 点赞</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 text-6xl mb-4">📝</div>
              <p className="text-gray-500 text-lg">
                {isOwnProfile ? '您还没有发布过帖子' : '该用户还没有发布过帖子'}
              </p>
              {isOwnProfile && (
                <Link
                  href="/forum"
                  className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
                >
                  去发布第一个帖子
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 