'use client';

import Link from 'next/link';
import { useAuth } from './components/AuthProvider';
import { useLanguage } from './contexts/LanguageContext';
import { useState, useEffect } from 'react';

export default function Home() {
  const { isLoggedIn, user, logout } = useAuth();
  const { t } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative z-10">
        {/* 主要内容 */}
        <main className="container mx-auto px-4 py-4 md:py-8">
          <div className={`max-w-4xl mx-auto text-center ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* 主标题区域 */}
            <div className="glass-card mb-6 md:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-red-700">
                {t('home.title')}
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 md:mb-3 text-gray-700">
                {t('home.subtitle')}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4 md:mb-6 max-w-2xl mx-auto px-2">
                {t('home.description')}
              </p>
              
              {/* 特色标签 - 简洁设计 */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-4 md:mb-6">
                <div className="flex items-center space-x-1 md:space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200">
                  <span className="text-lg md:text-xl">🏫</span>
                  <span className="text-red-700 font-semibold text-sm md:text-base">{t('home.school_members')}</span>
                </div>
                <Link href="/parent-communication" className="flex items-center space-x-1 md:space-x-2 bg-blue-50 px-2 md:px-4 py-1 md:py-2 rounded border border-blue-200 hover:bg-blue-100 transition-colors">
                  <span className="text-lg md:text-xl">👨‍👩‍👧‍👦</span>
                  <span className="text-blue-700 font-semibold text-sm md:text-base">{t('home.parent_communication')}</span>
                </Link>
                <div className="flex items-center space-x-2 bg-green-50 px-2 md:px-4 py-1 md:py-2 rounded border border-green-200">
                  <span className="text-lg md:text-xl">💬</span>
                  <span className="text-green-700 font-semibold text-sm md:text-base">{t('home.real_time_interaction')}</span>
                </div>
              </div>
            </div>

            {/* 功能卡片区域 */}
            {isLoggedIn ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                <Link href="/forum" className="card-hover">
                  <div className="glass-card text-center h-full">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                      <span className="text-white text-lg md:text-xl">💬</span>
                    </div>
                    <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.enter_forum')}</h3>
                    <p className="text-gray-600 text-xs md:text-sm">{t('home.participate_discussion')}</p>
                  </div>
                </Link>
                
                <Link href="/schools" className="card-hover">
                  <div className="glass-card text-center h-full">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                      <span className="text-white text-lg md:text-xl">🏫</span>
                    </div>
                    <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.view_schools')}</h3>
                    <p className="text-gray-600 text-xs md:text-sm">{t('home.school_info')}</p>
                  </div>
                </Link>
                
                <Link href="/profile" className="card-hover sm:col-span-2 lg:col-span-1">
                  <div className="glass-card text-center h-full">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-2 md:mb-3">
                      <span className="text-white text-lg md:text-xl">👤</span>
                    </div>
                    <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-gray-800">{t('home.personal_center')}</h3>
                    <p className="text-gray-600 text-xs md:text-sm">{t('home.manage_account')}</p>
                  </div>
                </Link>
              </div>
            ) : (
              <div className="glass-card p-6 md:p-12 mb-6 md:mb-12">
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-gray-800">
                  {t('home.join_community')}
                </h3>
                <p className="text-gray-700 mb-6 md:mb-8 max-w-2xl mx-auto font-medium text-sm md:text-base">
                  {t('home.email_requirement')}
                </p>
                
                {/* 重新设计的按钮布局 */}
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
                  <Link href="/register" className="btn-gradient w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                    {t('home.register_account')}
                  </Link>
                  <Link href="/login" className="btn-gradient-secondary w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                    {t('nav.login')}
                  </Link>
                  <Link href="/schools" className="btn-gradient-success w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold">
                    {t('home.view_schools')}
                  </Link>
                </div>
              </div>
            )}

            {/* 特色功能展示 - 更紧凑的设计 */}
            <div className="glass-card p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-gray-800">{t('home.platform_features')}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                <div className="text-center">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                    <span className="text-white text-xs">🔐</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.security_verification')}</h4>
                  <p className="text-xs text-gray-600">{t('home.email_verification')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                    <span className="text-white text-xs">👥</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.role_management')}</h4>
                  <p className="text-xs text-gray-600">{t('home.school_parents')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                    <span className="text-white text-xs">💬</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.real_time_interaction_desc')}</h4>
                  <p className="text-xs text-gray-600">{t('home.like_comment_feedback')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2">
                    <span className="text-white text-xs">📱</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.responsive_design')}</h4>
                  <p className="text-xs text-gray-600">{t('home.various_devices')}</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* 页脚 */}
        <footer className="bg-gray-800 py-4 md:py-6 mt-6 md:mt-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-300 text-xs md:text-sm">
              {t('footer.copyright')}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
} 