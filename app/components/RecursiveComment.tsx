'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

interface CommentAuthor {
  id: string;
  name: string;
  username: string;
  userType: string;
  role: string;
}

interface Comment {
  id: string;
  content: string;
  author: CommentAuthor;
  createdAt: string;
  likes: Array<{ userId: string }>;
  replies?: Comment[];
  _count: {
    likes: number;
    replies: number;
  };
}

interface RecursiveCommentProps {
  comment: Comment;
  postId: string;
  level: number;
  currentUserId?: string;
  onLike: (commentId: string, postId: string) => void;
  onReply: (commentId: string, postId: string) => void;
  onToggleReply: (commentId: string) => void;
  showReplyForm: { [commentId: string]: boolean };
  newReply: { [commentId: string]: string };
  onReplyChange: (commentId: string, value: string) => void;
  onCancelReply: (commentId: string) => void;
  onOpenEmojiPicker: (fieldType: string) => void;
}

const RecursiveComment: React.FC<RecursiveCommentProps> = ({
  comment,
  postId,
  level,
  currentUserId,
  onLike,
  onReply,
  onToggleReply,
  showReplyForm,
  newReply,
  onReplyChange,
  onCancelReply,
  onOpenEmojiPicker
}) => {
  const { t } = useLanguage();
  const isLiked = comment.likes?.some(like => like.userId === currentUserId) || false;
  const maxLevel = 5; // 最大嵌套层级，防止过深
  const indentClass = level > 0 ? `ml-${Math.min(level * 4, 16)}` : '';
  const bgColor = level === 0 ? 'glass' : level === 1 ? 'bg-gray-50' : 'bg-gray-100';
  const avatarColor = level === 0 ? 'from-red-700 to-red-800' : 
                     level === 1 ? 'from-red-600 to-red-700' : 
                     level === 2 ? 'from-red-500 to-red-600' : 
                     level === 3 ? 'from-red-400 to-red-500' : 
                     'from-red-300 to-red-400';

  return (
    <div className={`${bgColor} p-2 md:p-3 rounded-lg ${indentClass} ${level > 0 ? 'border-l-2 border-gray-200' : ''}`}>
      <div className="flex items-start space-x-2">
        <Link 
          href={`/user/${comment.author.id}`}
          className={`w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r ${avatarColor} rounded-full flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform cursor-pointer`}
        >
          <span className="text-white font-bold text-xs">
            {comment.author.name.charAt(0).toUpperCase()}
          </span>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1 md:gap-2 mb-1">
            <Link 
              href={`/user/${comment.author.id}`}
              className="font-semibold text-xs text-gray-800 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {comment.author.name}
            </Link>
                                    <span className={`status-badge ${
                          comment.author.role === 'ADMIN' ? 'status-admin' : 
                          comment.author.userType === 'SCHOOL_MEMBER' ? 'status-school' : 'status-parent'
                        }`}>
                          {comment.author.role === 'ADMIN' ? '管理员' : 
                           comment.author.userType === 'SCHOOL_MEMBER' ? '学校成员' : '家长'}
                        </span>
            <span className="text-xs text-gray-600 font-medium">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
            {level > 0 && (
              <span className="text-xs text-gray-500">
                L{level}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-800 font-medium mb-2">{comment.content}</p>
          
          {/* 交互按钮 */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onLike(comment.id, postId)}
              className={`flex items-center space-x-1 text-xs transition-colors ${
                isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
              }`}
            >
              <span className="text-xs">{isLiked ? '❤️' : '🤍'}</span>
              <span className="font-medium">{comment._count?.likes || 0}</span>
            </button>
            
            {level < maxLevel && (
              <button
                onClick={() => onToggleReply(comment.id)}
                className="flex items-center space-x-1 text-xs text-gray-600 hover:text-blue-600 transition-colors"
              >
                <span className="text-xs">💬</span>
                                        <span className="font-medium">{t('forum.reply')}</span>
              </button>
            )}
            
            {comment._count?.replies > 0 && (
              <span className="text-xs text-gray-500">
                {t('forum.reply_count').replace('{count}', comment._count.replies.toString())}
              </span>
            )}
          </div>

          {/* 回复表单 */}
          {showReplyForm[comment.id] && level < maxLevel && (
            <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
              <div className="relative">
                <textarea
                  placeholder={t('forum.reply_placeholder').replace('{name}', comment.author.name)}
                  className="input-modern w-full mb-2 resize-none text-xs pr-10"
                  rows={2}
                  value={newReply[comment.id] || ''}
                  onChange={(e) => onReplyChange(comment.id, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => onOpenEmojiPicker(`reply-${comment.id}`)}
                  className="absolute top-1 right-1 text-lg hover:text-red-600 transition-colors"
                  title="添加表情包"
                >
                  😊
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onReply(comment.id, postId)}
                  className="btn-gradient text-xs"
                >
                  {t('forum.reply_success').replace('！', '')}
                </button>
                <button
                  onClick={() => onCancelReply(comment.id)}
                  className="text-gray-600 hover:text-gray-800 text-xs transition-colors"
                >
                  取消
                </button>
              </div>
            </div>
          )}

          {/* 递归显示子回复 */}
          {comment.replies && comment.replies.length > 0 && level < maxLevel && (
            <div className="mt-3 space-y-2">
              {comment.replies.map((reply) => (
                <RecursiveComment
                  key={reply.id}
                  comment={reply}
                  postId={postId}
                  level={level + 1}
                  currentUserId={currentUserId}
                  onLike={onLike}
                  onReply={onReply}
                  onToggleReply={onToggleReply}
                  showReplyForm={showReplyForm}
                  newReply={newReply}
                  onReplyChange={onReplyChange}
                  onCancelReply={onCancelReply}
                  onOpenEmojiPicker={onOpenEmojiPicker}
                />
              ))}
            </div>
          )}

          {/* 达到最大层级时的提示 */}
          {level >= maxLevel && comment._count?.replies > 0 && (
            <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-700">
                              💡 {t('forum.max_reply_level')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecursiveComment; 