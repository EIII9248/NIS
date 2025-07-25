'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../components/AuthProvider';
import RecursiveComment from '../../../components/RecursiveComment';

interface ParentPost {
  id: string;
  title: string;
  content: string;
  originalLanguage: string;
  translatedContent?: string;
  targetLanguage?: string;
  isTranslated: boolean;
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

interface ParentComment {
  id: string;
  content: string;
  originalLanguage: string;
  translatedContent?: string;
  targetLanguage?: string;
  isTranslated: boolean;
  author: {
    id: string;
    name: string;
    username: string;
    userType: string;
  };
  createdAt: string;
  likes: Array<{
    userId: string;
  }>;
  replies?: ParentComment[];
  _count: {
    likes: number;
    replies: number;
  };
}

const categories = [
  { value: 'GENERAL', label: '一般问题' },
  { value: 'ADMISSION', label: '招生咨询' },
  { value: 'ACADEMIC', label: '学术问题' },
  { value: 'ADMINISTRATIVE', label: '行政管理' },
  { value: 'OTHER', label: '其他问题' }
];

export default function ParentPostDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user, isLoggedIn } = useAuth();
  const [post, setPost] = useState<ParentPost | null>(null);
  const [comments, setComments] = useState<ParentComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newReply, setNewReply] = useState<{ [commentId: string]: string }>({});
  const [showReplyForm, setShowReplyForm] = useState<{ [commentId: string]: boolean }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showTranslated, setShowTranslated] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchPost();
      fetchComments();
    }
  }, [params.id]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/parent-posts/${params.id}`);
      const data = await response.json();
      if (response.ok) {
        setPost(data.post);
      }
    } catch (error) {
      console.error('获取帖子失败:', error);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/parent-posts/${params.id}/comments`);
      const data = await response.json();
      if (response.ok) {
        setComments(data.comments);
      }
    } catch (error) {
      console.error('获取评论失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComment = async () => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    if (!newComment.trim()) {
      setMessage('评论内容不能为空');
      return;
    }

    try {
      const response = await fetch(`/api/parent-posts/${params.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newComment.trim(),
          authorId: user?.id
        })
      });

      const data = await response.json();
      if (response.ok) {
        setNewComment('');
        setMessage('评论成功！');
        fetchComments();
      } else {
        setMessage(data.error || '评论失败');
      }
    } catch (error) {
      setMessage('网络错误');
    }
  };

  const handleCommentLike = async (commentId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    try {
      const response = await fetch(`/api/parent-comments/${commentId}/like`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        fetchComments();
      }
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  const handleReply = async (commentId: string) => {
    if (!isLoggedIn) {
      setMessage('请先登录');
      return;
    }

    const replyContent = newReply[commentId];
    if (!replyContent?.trim()) {
      setMessage('回复内容不能为空');
      return;
    }

    try {
      const response = await fetch(`/api/parent-comments/${commentId}/reply`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          content: replyContent.trim(),
          authorId: user?.id
        })
      });

      if (response.ok) {
        setNewReply(prev => ({ ...prev, [commentId]: '' }));
        setShowReplyForm(prev => ({ ...prev, [commentId]: false }));
        fetchComments();
      }
    } catch (error) {
      console.error('回复失败:', error);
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

  const handleTranslate = async (text: string, from: string, to: string) => {
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, from, to })
      });

      const data = await response.json();
      if (response.ok) {
        return data.translatedText;
      }
    } catch (error) {
      console.error('翻译失败:', error);
    }
    return text;
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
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

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">帖子不存在</h2>
          <Link href="/parent-communication" className="text-blue-600 hover:text-blue-700">
            返回家长交流
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 返回按钮 */}
        <div className="mb-6">
          <Link 
            href="/parent-communication"
            className="inline-flex items-center text-blue-600 hover:text-blue-700"
          >
            ← 返回家长交流
          </Link>
        </div>

        {/* 帖子详情 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {post.author.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-lg">{post.author.name}</p>
                <p className="text-sm text-gray-600">{post.school.name}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-2">
                {getCategoryLabel(post.category)}
              </span>
              <p className="text-sm text-gray-600">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
          
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-gray-700 text-lg leading-relaxed">{post.content}</p>
              <button
                onClick={() => setShowTranslated(!showTranslated)}
                className="text-green-600 hover:text-green-700 text-sm font-medium ml-4"
              >
                {showTranslated ? '查看原文' : '翻译'}
              </button>
            </div>
            
            {showTranslated && (
              <div className="mt-4 p-4 bg-gray-50 rounded border-l-4 border-green-500">
                <p className="text-sm text-gray-600 mb-2">翻译版本:</p>
                <p className="text-gray-700">{post.translatedContent || '翻译中...'}</p>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>💬 {post._count.parentComments} 条评论</span>
              <span>❤️ {post._count.parentLikes} 个点赞</span>
            </div>
          </div>
        </div>

        {/* 消息提示 */}
        {message && (
          <div className="mb-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded">
            {message}
          </div>
        )}

        {/* 评论区域 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">评论 ({post._count.parentComments})</h2>
          
          {/* 发表评论 */}
          {isLoggedIn && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="写下你的评论..."
              />
              <div className="mt-3 flex justify-end">
                <button
                  onClick={handleComment}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                >
                  发表评论
                </button>
              </div>
            </div>
          )}

          {/* 评论列表 */}
          <div className="space-y-4">
            {comments.length > 0 ? (
              comments.map((comment) => (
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
                />
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">暂无评论，快来发表第一个评论吧！</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 