'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../components/AuthProvider';

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
  };
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
  };
  createdAt: string;
  _count: {
    comments: number;
    likes: number;
  };
  likes: Array<{
    userId: string;
  }>;
}

export default function Forum() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [message, setMessage] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [comments, setComments] = useState<{ [postId: string]: Comment[] }>({});
  const [newComment, setNewComment] = useState<{ [postId: string]: string }>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/posts');
      const data = await response.json();
      if (response.ok) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('获取帖子失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchComments = async (postId: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}/comments`);
      const data = await response.json();
      if (response.ok) {
        setComments(prev => ({
          ...prev,
          [postId]: data.comments
        }));
      }
    } catch (error) {
      console.error('获取评论失败:', error);
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }
    
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newPost,
          authorId: user?.id
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('发帖成功！');
        setNewPost({ title: '', content: '' });
        setShowPostForm(false);
        fetchPosts();
      } else {
        setMessage(data.error || '发帖失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleLike = async (postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id })
      });

      const data = await response.json();
      
      if (response.ok) {
        setPosts(prev => prev.map(post => {
          if (post.id === postId) {
            const isLiked = post.likes.some(like => like.userId === user?.id);
            if (isLiked) {
              return {
                ...post,
                likes: post.likes.filter(like => like.userId !== user?.id),
                _count: { ...post._count, likes: post._count.likes - 1 }
              };
            } else {
              return {
                ...post,
                likes: [...post.likes, { userId: user?.id! }],
                _count: { ...post._count, likes: post._count.likes + 1 }
              };
            }
          }
          return post;
        }));
      } else {
        setMessage(data.error || '操作失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleComment = async (postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    const content = newComment[postId];
    if (!content || content.trim().length === 0) {
      setMessage('评论内容不能为空');
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: content.trim(),
          authorId: user?.id
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setComments(prev => ({
          ...prev,
          [postId]: [data.comment, ...(prev[postId] || [])]
        }));
        
        setNewComment(prev => ({
          ...prev,
          [postId]: ''
        }));
        
        setPosts(prev => prev.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              _count: { ...post._count, comments: post._count.comments + 1 }
            };
          }
          return post;
        }));
      } else {
        setMessage(data.error || '评论失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    if (!confirm('确定要删除这个帖子吗？此操作不可撤销。')) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('帖子删除成功！');
        fetchPosts();
      } else {
        setMessage(data.error || '删除失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const toggleComments = (postId: string) => {
    if (expandedPost === postId) {
      setExpandedPost(null);
    } else {
      setExpandedPost(postId);
      if (!comments[postId]) {
        fetchComments(postId);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative z-10">
        {/* 主要内容 */}
        <div className="max-w-6xl mx-auto py-4 md:py-8 px-4">
          {/* 页面标题和发帖按钮 */}
          <div className="text-center mb-6 md:mb-8">
            <div className="glass-card p-4 md:p-8 mb-6 md:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-red-700 mb-3 md:mb-4">NIS 学校论坛</h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 md:mb-6 font-medium">连接清迈国际学校师生家长的交流平台</p>
              {isLoggedIn ? (
                <button
                  onClick={() => setShowPostForm(!showPostForm)}
                  className="btn-gradient w-full sm:w-auto"
                >
                  {showPostForm ? '取消发帖' : '发布新帖'}
                </button>
              ) : (
                <p className="text-gray-600 text-sm md:text-base">请先登录才能发帖</p>
              )}
            </div>
          </div>

          {/* 用户信息卡片 */}
          {isLoggedIn && (
            <div className="glass-card p-4 md:p-6 mb-6 md:mb-8 fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-base md:text-lg">
                      {(user?.name || user?.username || 'U').charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-base md:text-lg font-semibold text-gray-800">
                      {user?.name || user?.username}
                    </p>
                    <span className={`status-badge ${user?.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'}`}>
                      {user?.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                    </span>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs md:text-sm text-gray-700 font-medium">欢迎来到论坛</p>
                  <p className="text-xs text-gray-600 font-medium">分享您的想法和经验</p>
                </div>
              </div>
            </div>
          )}

          {/* 消息提示 */}
          {message && (
            <div className={`glass p-4 mb-6 rounded-xl fade-in ${
              message.includes('成功') 
                ? 'message-success' 
                : message.includes('验证码') 
                ? 'message-info'
                : 'message-error'
            }`}>
              <p className="font-medium">
                {message}
              </p>
            </div>
          )}

          {/* 发帖表单 */}
          {showPostForm && isLoggedIn && (
            <div className="glass-card p-4 md:p-8 mb-6 md:mb-8 fade-in">
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-800 flex items-center">
                <span className="mr-2 md:mr-3">✍️</span>
                发布新帖
              </h2>
              <form onSubmit={handleSubmitPost}>
                <div className="mb-4 md:mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">
                    标题
                  </label>
                  <input
                    type="text"
                    required
                    className="input-modern w-full"
                    placeholder="请输入帖子标题..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  />
                </div>
                <div className="mb-4 md:mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">
                    内容
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="input-modern w-full resize-none"
                    placeholder="分享您的想法、经验或问题..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <button
                    type="submit"
                    className="btn-gradient w-full sm:w-auto"
                  >
                    发布帖子
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPostForm(false)}
                    className="btn-gradient-secondary w-full sm:w-auto"
                  >
                    取消
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 帖子列表 */}
          <div className="space-y-4 md:space-y-6">
            {isLoading ? (
              <div className="glass-card p-6 md:p-12 text-center">
                <div className="animate-pulse">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-full mx-auto mb-3 md:mb-4"></div>
                  <p className="text-gray-600 text-sm md:text-base">加载中...</p>
                </div>
              </div>
            ) : posts.length > 0 ? (
              posts.map((post) => {
                const isLiked = post.likes.some(like => like.userId === user?.id);
                const isAuthor = post.author.id === user?.id;
                
                return (
                  <div key={post.id} className="post-card card-hover fade-in">
                    {/* 帖子头部 */}
                    <div className="flex justify-between items-start mb-3 md:mb-4">
                      <div className="flex items-center space-x-2 md:space-x-3">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs md:text-sm">
                            {post.author.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1">{post.title}</h3>
                          <div className="flex flex-wrap items-center gap-2 md:gap-3">
                            <span className="text-xs md:text-sm text-gray-700 font-medium">{post.author.name}</span>
                            <span className={`status-badge ${post.author.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'}`}>
                              {post.author.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                            </span>
                            <span className="text-xs text-gray-600 font-medium">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {isAuthor && (
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="text-red-500 hover:text-red-700 transition-colors p-2"
                          title="删除帖子"
                        >
                          🗑️
                        </button>
                      )}
                    </div>

                    {/* 帖子内容 */}
                    <div className="mb-4 md:mb-6">
                      <p className="text-gray-800 leading-relaxed whitespace-pre-wrap font-medium text-sm md:text-base">{post.content}</p>
                    </div>

                    {/* 交互按钮 */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-gray-100 pt-3 md:pt-4 gap-3">
                      <div className="flex items-center space-x-3 md:space-x-4">
                        <button
                          onClick={() => handleLike(post.id)}
                          className={`interaction-btn ${isLiked ? 'active' : ''}`}
                        >
                          <span className="mr-1 md:mr-2 text-base md:text-lg">{isLiked ? '❤️' : '🤍'}</span>
                          <span className="font-medium text-xs md:text-sm">{post._count.likes}</span>
                        </button>
                        
                        <button
                          onClick={() => toggleComments(post.id)}
                          className="interaction-btn"
                        >
                          <span className="mr-1 md:mr-2 text-base md:text-lg">💬</span>
                          <span className="font-medium text-xs md:text-sm">{post._count.comments}</span>
                        </button>
                      </div>
                      
                      <button
                        onClick={() => toggleComments(post.id)}
                        className="text-red-700 hover:text-red-900 text-xs md:text-sm font-semibold transition-colors"
                      >
                        {expandedPost === post.id ? '收起评论' : '查看评论'}
                      </button>
                    </div>

                    {/* 评论区域 */}
                    {expandedPost === post.id && (
                      <div className="mt-4 md:mt-6 border-t border-gray-100 pt-4 md:pt-6 fade-in">
                        <h4 className="font-semibold mb-3 md:mb-4 text-gray-800 flex items-center text-sm md:text-base">
                          <span className="mr-1 md:mr-2">💬</span>
                          评论 ({post._count.comments})
                        </h4>
                        
                        {/* 添加评论 */}
                        {isLoggedIn && (
                          <div className="mb-4 md:mb-6">
                            <textarea
                              placeholder="写下你的评论..."
                              className="input-modern w-full mb-2 md:mb-3 resize-none"
                              rows={2}
                              value={newComment[post.id] || ''}
                              onChange={(e) => setNewComment(prev => ({
                                ...prev,
                                [post.id]: e.target.value
                              }))}
                            />
                            <button
                              onClick={() => handleComment(post.id)}
                              className="btn-gradient text-xs md:text-sm"
                            >
                              发表评论
                            </button>
                          </div>
                        )}

                        {/* 评论列表 */}
                        <div className="space-y-3 md:space-y-4">
                          {comments[post.id]?.map((comment) => (
                            <div key={comment.id} className="glass p-3 md:p-4 rounded-xl">
                              <div className="flex items-start space-x-2 md:space-x-3">
                                <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-white font-bold text-xs">
                                    {comment.author.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div className="flex-1">
                                  <div className="flex flex-wrap items-center gap-1 md:gap-2 mb-1 md:mb-2">
                                    <span className="font-semibold text-xs md:text-sm text-gray-800">
                                      {comment.author.name}
                                    </span>
                                    <span className={`status-badge ${comment.author.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'}`}>
                                      {comment.author.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                                    </span>
                                    <span className="text-xs text-gray-600 font-medium">
                                      {new Date(comment.createdAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                  <p className="text-xs md:text-sm text-gray-800 font-medium">{comment.content}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                          {(!comments[post.id] || comments[post.id].length === 0) && (
                            <div className="text-center py-6 md:py-8">
                              <p className="text-gray-600 text-xs md:text-sm font-medium">暂无评论，快来发表第一条评论吧！</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="glass-card p-6 md:p-12 text-center">
                <div className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <span className="text-2xl md:text-3xl">💬</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">暂无帖子</h3>
                <p className="text-gray-700 mb-4 md:mb-6 font-medium text-sm md:text-base">快来发布第一个帖子，开启讨论吧！</p>
                {isLoggedIn && (
                  <button
                    onClick={() => setShowPostForm(true)}
                    className="btn-gradient w-full sm:w-auto"
                  >
                    发布第一个帖子
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 