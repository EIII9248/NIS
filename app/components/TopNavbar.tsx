'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from './AuthProvider'
import { usePathname } from 'next/navigation'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function TopNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isLoggedIn, user, logout } = useAuth()
  const pathname = usePathname()
  const { t } = useLanguage()
  


  return (
    <nav className="bg-red-700 shadow-lg border-b border-red-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 md:h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-1 md:space-x-2">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-red-700 font-bold text-xs md:text-sm">清</span>
              </div>
              <span className="text-base md:text-xl font-semibold text-white">{t('schools.title')}</span>
            </Link>
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link 
              href="/" 
              className="text-white hover:text-red-200 px-3 py-2 text-sm font-medium transition-colors"
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/schools" 
              className="text-white hover:text-red-200 px-3 py-2 text-sm font-medium transition-colors"
            >
              {t('nav.schools')}
            </Link>
            <Link 
              href="/forum" 
              className="text-white hover:text-red-200 px-3 py-2 text-sm font-medium transition-colors"
            >
              {t('nav.forum')}
            </Link>
            <Link 
              href="/parent-communication" 
              className="text-white hover:text-red-200 px-3 py-2 text-sm font-medium transition-colors"
            >
              {t('parent_communication.parent_communication')}
            </Link>
          </div>

          {/* Right side - Language Switcher and Auth */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <LanguageSwitcher />
            
            {/* Forum specific actions - Hidden on mobile */}
            {pathname === '/forum' && isLoggedIn && (
              <Link
                href="/forum#post"
                className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-medium transition-colors"
              >
                发布新帖
              </Link>
            )}
            
            {/* Auth buttons */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-2 md:space-x-3">
                <span className="hidden sm:block text-gray-700 text-xs md:text-sm font-medium">
                  {t('nav.welcome')}，{user?.name || user?.username}
                </span>
                <Link
                  href="/profile"
                  className="bg-green-600 hover:bg-green-700 text-white px-2 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>{t('profile.title')}</span>
                </Link>
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-2 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-medium transition-colors"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1 md:space-x-2">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-medium transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-medium transition-colors"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                href="/" 
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.home')}
              </Link>
              <Link 
                href="/schools" 
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.schools')}
              </Link>
              <Link 
                href="/forum" 
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.forum')}
              </Link>
              <Link 
                href="/parent-communication" 
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                家长交流
              </Link>
              
              {/* Mobile auth info */}
              {isLoggedIn && (
                <div className="px-3 py-2 border-t border-gray-200 mt-2">
                  <p className="text-xs text-gray-600 font-medium mb-2">
                    {t('nav.welcome')}，{user?.name || user?.username}
                  </p>
                  <Link 
                    href="/profile" 
                    className="block px-3 py-2 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    个人主页
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
} 