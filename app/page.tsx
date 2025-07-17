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
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500"></div>
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      {/* 浮动装饰元素 */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-300/20 rounded-full blur-lg animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10">
        {/* 主要内容 */}
        <main className="flex min-h-screen flex-col items-center justify-start pt-16 p-8">
          <div className={`max-w-4xl w-full text-center fade-in ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* 主标题区域 */}
            <div className="glass-card p-12 mb-12">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black drop-shadow-lg">
                {t('home.title')}
              </h1>
              <h2 className="text-2xl md:text-4xl font-semibold mb-4 text-black drop-shadow-lg">
                {t('home.subtitle')}
              </h2>
              <p className="text-xl text-black mb-8 max-w-2xl mx-auto drop-shadow-md font-medium">
                {t('home.description')}
              </p>
              
              {/* 特色标签 - 简洁设计 */}
              <div className="flex flex-wrap justify-center gap-8 mb-8">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">🏫</span>
                  <span className="text-black text-xl font-semibold">{t('home.school_members')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">👨‍👩‍👧‍👦</span>
                  <span className="text-black text-xl font-semibold">{t('home.parent_communication')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">💬</span>
                  <span className="text-black text-xl font-semibold">{t('home.real_time_interaction')}</span>
                </div>
              </div>
            </div>

            {/* 功能卡片区域 */}
            {isLoggedIn ? (
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Link href="/forum" className="card-hover">
                  <div className="glass-card p-8 text-center h-full">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">💬</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{t('home.enter_forum')}</h3>
                    <p className="text-gray-600">{t('home.participate_discussion')}</p>
                  </div>
                </Link>
                
                <Link href="/schools" className="card-hover">
                  <div className="glass-card p-8 text-center h-full">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🏫</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{t('home.view_schools')}</h3>
                    <p className="text-gray-600">{t('home.school_info')}</p>
                  </div>
                </Link>
                
                <div className="glass-card p-8 text-center h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👤</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{t('home.personal_center')}</h3>
                  <p className="text-gray-600">{t('home.manage_account')}</p>
                </div>
              </div>
            ) : (
              <div className="glass-card p-12 mb-12" style={{borderRadius: '24px'}}>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">
                  {t('home.join_community')}
                </h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto font-medium">
                  {t('home.email_requirement')}
                </p>
                
                {/* 重新设计的按钮布局 */}
                <div className="flex flex-col lg:flex-row gap-4 justify-center items-center">
                  <Link href="/register" className="btn-gradient w-full lg:w-auto px-10 py-4 text-lg font-semibold">
                    {t('home.register_account')}
                  </Link>
                  <Link href="/login" className="btn-gradient-secondary w-full lg:w-auto px-10 py-4 text-lg font-semibold">
                    {t('nav.login')}
                  </Link>
                  <Link href="/schools" className="btn-gradient-success w-full lg:w-auto px-10 py-4 text-lg font-semibold">
                    {t('home.view_schools')}
                  </Link>
                </div>
              </div>
            )}

            {/* 特色功能展示 - 更紧凑的设计 */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">{t('home.platform_features')}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-xs">🔐</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.security_verification')}</h4>
                  <p className="text-xs text-gray-600">{t('home.email_verification')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-xs">👥</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.role_management')}</h4>
                  <p className="text-xs text-gray-600">{t('home.school_parents')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-white text-xs">💬</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-1 text-xs">{t('home.real_time_interaction_desc')}</h4>
                  <p className="text-xs text-gray-600">{t('home.like_comment_feedback')}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center mx-auto mb-2">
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
        <footer className="relative z-10 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-white text-sm drop-shadow-sm">
              {t('footer.copyright')}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
} 