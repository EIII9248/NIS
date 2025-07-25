'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../components/AuthProvider';
import RecursiveComment from '../components/RecursiveComment';
import EmojiPicker from '../components/EmojiPicker';
import { useLanguage } from '../contexts/LanguageContext';

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
    role: string;
  };
  createdAt: string;
  likes: Array<{
    userId: string;
  }>;
  replies?: Comment[];
  _count: {
    likes: number;
    replies: number;
  };
}

interface Post {
  id: string;
  title: string;
  content: string;
  isAnonymous: boolean;
  media?: string;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
    role: string;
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
  const { t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', isAnonymous: false, media: [] as string[] });
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [message, setMessage] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [comments, setComments] = useState<{ [postId: string]: Comment[] }>({});
  const [newComment, setNewComment] = useState<{ [postId: string]: string }>({});
  const [newReply, setNewReply] = useState<{ [commentId: string]: string }>({});
  const [showReplyForm, setShowReplyForm] = useState<{ [commentId: string]: boolean }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [currentCommentField, setCurrentCommentField] = useState<string>('');
  
  // 调试信息
  console.log('Forum - 当前用户信息:', user);
  console.log('Forum - 用户角色:', user?.role);
  console.log('Forum - 是否登录:', isLoggedIn);
  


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

  const handleFileUpload = async (files: FileList) => {
    setUploadingFiles(true);
    const uploadedUrls: string[] = [];
    
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        
        const data = await response.json();
        if (response.ok) {
          uploadedUrls.push(data.url);
        } else {
          setMessage(`文件 ${file.name} 上传失败: ${data.error}`);
          return;
        }
      }
      
      setNewPost(prev => ({
        ...prev,
        media: [...prev.media, ...uploadedUrls]
      }));
      setMessage('文件上传成功！');
    } catch (error) {
      console.error('文件上传失败:', error);
      setMessage('文件上传失败');
    } finally {
      setUploadingFiles(false);
    }
  };

  const removeMedia = (index: number) => {
    setNewPost(prev => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index)
    }));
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
          title: newPost.title,
          content: newPost.content,
          authorId: user?.id,
          isAnonymous: newPost.isAnonymous,
          media: newPost.media.length > 0 ? JSON.stringify(newPost.media) : null,
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('发帖成功！');
        setNewPost({ title: '', content: '', isAnonymous: false, media: [] });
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
      setMessage(t('forum.comment_empty'));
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
        let messageText = t('forum.comment_success');
        if (data.isFirstCommentOfDay && data.experienceGained > 0) {
          messageText = `${t('forum.comment_success')}🎉 ${t('forum.experience_gained').replace('{amount}', data.experienceGained)}`;
        }
        setMessage(messageText);
        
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
        
        // 如果获得了经验，刷新用户信息
        if (data.isFirstCommentOfDay && data.experienceGained > 0) {
          console.log(`用户获得了 ${data.experienceGained} 经验值！`);
        }
      } else {
        setMessage(data.error || t('forum.comment_failed'));
      }
    } catch (error) {
      setMessage(t('forum.network_error'));
    }
  };

  const handleCommentLike = async (commentId: string, postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    try {
      const response = await fetch(`/api/comments/${commentId}/like`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (response.ok) {
        fetchComments(postId);
      } else {
        setMessage(data.error || '操作失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleReply = async (commentId: string, postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    const content = newReply[commentId];
    if (!content || content.trim().length === 0) {
      setMessage('请输入回复内容');
      return;
    }

    try {
      const response = await fetch(`/api/comments/${commentId}/reply`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          content: content.trim()
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('回复成功！');
        setNewReply(prev => ({ ...prev, [commentId]: '' }));
        setShowReplyForm(prev => ({ ...prev, [commentId]: false }));
        fetchComments(postId);
      } else {
        setMessage(data.error || '回复失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const toggleReplyForm = (commentId: string) => {
    setShowReplyForm(prev => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  const handleReplyChange = (commentId: string, value: string) => {
    setNewReply(prev => ({ ...prev, [commentId]: value }));
  };

  const handleCancelReply = (commentId: string) => {
    setShowReplyForm(prev => ({ ...prev, [commentId]: false }));
    setNewReply(prev => ({ ...prev, [commentId]: '' }));
  };

  const handleEmojiSelect = (emoji: string) => {
    if (currentCommentField === 'main') {
      setNewComment(prev => ({
        ...prev,
        [expandedPost || '']: (prev[expandedPost || ''] || '') + emoji
      }));
    } else if (currentCommentField.startsWith('reply-')) {
      const commentId = currentCommentField.replace('reply-', '');
      setNewReply(prev => ({
        ...prev,
        [commentId]: (prev[commentId] || '') + emoji
      }));
    }
  };

  const openEmojiPicker = (fieldType: string) => {
    setCurrentCommentField(fieldType);
    setShowEmojiPicker(true);
  };

  const handleDeletePost = async (postId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    const confirmMessage = user?.role === 'ADMIN' 
      ? '确定要以管理员身份删除这个帖子吗？此操作不可撤销。'
      : '确定要删除这个帖子吗？此操作不可撤销。';

    if (!confirm(confirmMessage)) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage(user?.role === 'ADMIN' ? '管理员删除帖子成功！' : '帖子删除成功！');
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
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      <div className="relative z-10">
        {/* 主要内容 */}
        <div className="max-w-6xl mx-auto py-4 md:py-8 px-4">
          {/* 页面标题和发帖按钮 */}
          <div className="text-center mb-6 md:mb-8">
            <div className="glass-card p-4 md:p-8 mb-6 md:mb-8 border-l-4 border-red-700">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-red-800 mb-3 md:mb-4">{t('forum.title')}</h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-800 mb-4 md:mb-6 font-medium">{t('forum.subtitle')}</p>
              {isLoggedIn ? (
                <button
                  onClick={() => setShowPostForm(!showPostForm)}
                  className="btn-gradient w-full sm:w-auto"
                >
                  {showPostForm ? t('forum.cancel_post') : t('forum.publish_post')}
                </button>
              ) : (
                <p className="text-gray-600 text-sm md:text-base">{t('forum.please_login')}</p>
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
                    <span className={`status-badge ${
                      user?.role === 'ADMIN' ? 'status-admin' : 
                      user?.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'
                    }`}>
                      {user?.role === 'ADMIN' ? '管理员' : 
                       user?.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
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
                {t('forum.publish_post')}
              </h2>
              <form onSubmit={handleSubmitPost}>
                <div className="mb-4 md:mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">
                    {t('forum.post_title')}
                  </label>
                  <input
                    type="text"
                    required
                    className="input-modern w-full"
                    placeholder={t('forum.post_title_placeholder')}
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  />
                </div>
                <div className="mb-4 md:mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">
                    {t('forum.post_content')}
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="input-modern w-full resize-none"
                    placeholder={t('forum.post_content_placeholder')}
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  />
                </div>
                <div className="mb-4 md:mb-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newPost.isAnonymous}
                      onChange={(e) => setNewPost({...newPost, isAnonymous: e.target.checked})}
                      className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                    <span className="text-sm font-semibold text-gray-700">
                      🕵️ {t('forum.anonymous_post')}
                    </span>
                  </label>
                </div>
                
                {/* 媒体上传 */}
                <div className="mb-4 md:mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">
                    📷 {t('forum.add_media')}
                  </label>
                  <div className="space-y-3">
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
                      className="input-modern w-full"
                      disabled={uploadingFiles}
                    />
                    {uploadingFiles && (
                      <div className="text-sm text-blue-600 flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                        {t('forum.uploading')}
                      </div>
                    )}
                    
                    {/* 已上传的媒体预览 */}
                    {newPost.media.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {newPost.media.map((url, index) => (
                          <div key={index} className="relative group">
                            {url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                              <img
                                src={url}
                                alt={`媒体 ${index + 1}`}
                                className="w-full h-24 object-cover rounded-lg"
                              />
                            ) : (
                              <video
                                src={url}
                                className="w-full h-24 object-cover rounded-lg"
                                controls
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => removeMedia(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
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
                        <Link 
                          href={post.isAnonymous && user?.role !== 'ADMIN' ? '#' : `/user/${post.author.id}`}
                          className={`w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r ${post.isAnonymous && user?.role !== 'ADMIN' ? 'from-gray-500 to-gray-600' : 'from-red-600 to-red-700'} rounded-full flex items-center justify-center hover:scale-105 transition-transform cursor-pointer`}
                          onClick={post.isAnonymous && user?.role !== 'ADMIN' ? (e) => e.preventDefault() : undefined}
                        >
                          <span className="text-white font-bold text-xs md:text-sm">
                            {post.isAnonymous && user?.role !== 'ADMIN' ? '?' : post.author.name.charAt(0).toUpperCase()}
                          </span>
                        </Link>
                        <div>
                          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1">{post.title}</h3>
                          <div className="flex flex-wrap items-center gap-2 md:gap-3">
                            <Link 
                              href={post.isAnonymous && user?.role !== 'ADMIN' ? '#' : `/user/${post.author.id}`}
                              className={`text-xs md:text-sm font-medium transition-colors cursor-pointer ${
                                post.isAnonymous && user?.role !== 'ADMIN' 
                                  ? 'text-gray-500 hover:text-gray-600' 
                                  : 'text-gray-700 hover:text-blue-600'
                              }`}
                              onClick={post.isAnonymous && user?.role !== 'ADMIN' ? (e) => e.preventDefault() : undefined}
                            >
                              {post.isAnonymous && user?.role !== 'ADMIN' ? '匿名用户' : post.author.name}
                            </Link>
                            {post.isAnonymous && user?.role !== 'ADMIN' ? (
                              <span className="status-badge status-anonymous">
                                🕵️ 匿名
                              </span>
                            ) : (
                              <span className={`status-badge ${
                                post.author.role === 'ADMIN' ? 'status-admin' : 
                                post.author.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'
                              }`}>
                                {post.author.role === 'ADMIN' ? '管理员' : 
                                 post.author.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                              </span>
                            )}
                            <span className="text-xs text-gray-600 font-medium">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {(isAuthor || user?.role === 'ADMIN') && (
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="text-red-500 hover:text-red-700 transition-colors p-2"
                          title={user?.role === 'ADMIN' ? '管理员删除帖子' : '删除帖子'}
                        >
                          🗑️
                        </button>
                      )}
                    </div>

                    {/* 帖子内容 */}
                    <div className="mb-4 md:mb-6">
                      <p className="text-gray-800 leading-relaxed whitespace-pre-wrap font-medium text-sm md:text-base">{post.content}</p>
                    </div>

                    {/* 媒体内容 */}
                    {post.media && (
                      <div className="mb-4 md:mb-6">
                        {(() => {
                          try {
                            const mediaUrls = JSON.parse(post.media);
                            if (Array.isArray(mediaUrls) && mediaUrls.length > 0) {
                              return (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                  {mediaUrls.map((url, index) => (
                                    <div key={index} className="relative group">
                                      {url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                                        <img
                                          src={url}
                                          alt={`媒体 ${index + 1}`}
                                          className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                                          onClick={() => window.open(url, '_blank')}
                                        />
                                      ) : (
                                        <video
                                          src={url}
                                          className="w-full h-48 object-cover rounded-lg"
                                          controls
                                          preload="metadata"
                                        />
                                      )}
                                    </div>
                                  ))}
                                </div>
                              );
                            }
                          } catch (error) {
                            console.error('解析媒体数据失败:', error);
                          }
                          return null;
                        })()}
                      </div>
                    )}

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
                        {expandedPost === post.id ? t('forum.hide_comments') : t('forum.view_comments')}
                      </button>
                    </div>

                    {/* 评论区域 */}
                    {expandedPost === post.id && (
                      <div className="mt-4 md:mt-6 border-t border-gray-100 pt-4 md:pt-6 fade-in">
                        <h4 className="font-semibold mb-3 md:mb-4 text-gray-800 flex items-center text-sm md:text-base">
                          <span className="mr-1 md:mr-2">💬</span>
                          {t('forum.comments')} ({post._count.comments})
                        </h4>
                        
                        {/* 添加评论 */}
                        {isLoggedIn && (
                          <div className="mb-4 md:mb-6">
                            <div className="relative">
                              <textarea
                                placeholder={t('forum.comment_placeholder')}
                                className="input-modern w-full mb-2 md:mb-3 resize-none pr-12"
                                rows={2}
                                value={newComment[post.id] || ''}
                                onChange={(e) => setNewComment(prev => ({
                                  ...prev,
                                  [post.id]: e.target.value
                                }))}
                              />
                              <button
                                type="button"
                                onClick={() => openEmojiPicker('main')}
                                className="absolute top-2 right-2 text-xl hover:text-red-600 transition-colors"
                                title="添加表情包"
                              >
                                😊
                              </button>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleComment(post.id)}
                                className="btn-gradient text-xs md:text-sm"
                              >
                                {t('forum.comment_success').replace('！', '')}
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 评论列表 */}
                        <div className="space-y-3 md:space-y-4">
                          {comments[post.id]?.map((comment) => (
                            <RecursiveComment
                              key={comment.id}
                              comment={comment}
                              postId={post.id}
                              level={0}
                              currentUserId={user?.id}
                              onLike={handleCommentLike}
                              onReply={handleReply}
                              onToggleReply={toggleReplyForm}
                              showReplyForm={showReplyForm}
                              newReply={newReply}
                              onReplyChange={handleReplyChange}
                              onCancelReply={handleCancelReply}
                              onOpenEmojiPicker={openEmojiPicker}
                            />
                          ))}
                          {(!comments[post.id] || comments[post.id].length === 0) && (
                            <div className="text-center py-6 md:py-8">
                              <p className="text-gray-600 text-xs md:text-sm font-medium">{t('forum.no_comments')}</p>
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
      
      {/* 表情包选择器 */}
      <EmojiPicker
        isOpen={showEmojiPicker}
        onClose={() => setShowEmojiPicker(false)}
        onEmojiSelect={handleEmojiSelect}
      />
    </div>
  );
} 