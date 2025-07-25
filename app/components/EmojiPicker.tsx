'use client';

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const emojis = [
  { emoji: '😊', name: '微笑' },
  { emoji: '🥰', name: '爱心' },
  { emoji: '😛', name: '吐舌头' },
  { emoji: '😱', name: '惊吓' },
  { emoji: '😎', name: '酷' },
  { emoji: '😡', name: '愤怒' },
  { emoji: '😏', name: '坏笑' },
  { emoji: '😅', name: '汗' },
  { emoji: '😭', name: '哭泣' },
  { emoji: '😏', name: '得意' },
  { emoji: '😈', name: '恶魔' },
  { emoji: '🤮', name: '呕吐' },
  { emoji: '🤞', name: '手指心' },
  { emoji: '🤞', name: '害羞' },
  { emoji: '🤣', name: '大笑' },
  { emoji: '🤗', name: '拥抱' },
  { emoji: '🤢', name: '恶心' },
];

export default function EmojiPicker({ onEmojiSelect, isOpen, onClose }: EmojiPickerProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmojis = emojis.filter(emoji =>
    emoji.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-4 max-w-sm w-full mx-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
                              <h3 className="text-lg font-semibold text-gray-800">{t('forum.emoji_picker_title')}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ×
          </button>
        </div>
        
        <div className="mb-4">
          <input
            type="text"
            placeholder={t('forum.emoji_search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        
        <div className="grid grid-cols-6 gap-2 max-h-64 overflow-y-auto">
          {filteredEmojis.map((emoji, index) => (
            <button
              key={index}
              onClick={() => handleEmojiClick(emoji.emoji)}
              className="w-10 h-10 text-2xl hover:bg-gray-100 rounded-md flex items-center justify-center transition-colors"
              title={emoji.name}
            >
              {emoji.emoji}
            </button>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            {t('forum.emoji_click_hint')}
          </p>
        </div>
      </div>
    </div>
  );
} 