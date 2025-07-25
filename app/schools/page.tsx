'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SchoolLogo from '../components/SchoolLogo'
import Link from 'next/link'

interface School {
  id: string
  name: string
  nameEn?: string
  abbreviation?: string
  description?: string
  address: string
  phone?: string
  email?: string
  curriculum?: string
  founded?: number
  website?: string
  logo?: string
}

export default function SchoolsPage() {
  const { t } = useLanguage()
  const [schools, setSchools] = useState<School[]>([])
  const [filteredSchools, setFilteredSchools] = useState<School[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await fetch('/api/schools')
        if (response.ok) {
          const data = await response.json()
          setSchools(data.schools)
          setFilteredSchools(data.schools)
        }
      } catch (error) {
        console.error('Failed to fetch schools:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSchools()
  }, [])

  // 搜索功能
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSchools(schools)
    } else {
      const filtered = schools.filter(school => 
        school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (school.nameEn && school.nameEn.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (school.abbreviation && school.abbreviation.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (school.description && school.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (school.curriculum && school.curriculum.toLowerCase().includes(searchTerm.toLowerCase()))
      )
      setFilteredSchools(filtered)
    }
  }, [searchTerm, schools])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="glass-card p-8 text-center">
            <div className="animate-pulse">
              <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Loading schools...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative z-10">
        {/* 主要内容 */}
        <div className="max-w-7xl mx-auto py-4 md:py-8 px-4">
          {/* 页面标题 */}
          <div className="text-center mb-8 md:mb-12">
            <div className="glass-card p-4 md:p-8 mb-6 md:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-red-700 mb-3 md:mb-4">
                {t('schools.title')}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 md:mb-6 font-medium">
                {t('schools.subtitle')}
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-6">
                <div className="flex items-center space-x-1 md:space-x-2 bg-red-50 px-2 md:px-4 py-1 md:py-2 rounded border border-red-200">
                  <span className="text-lg md:text-xl">🏫</span>
                  <span className="text-red-700 font-semibold text-sm md:text-base">{filteredSchools.length} {t('schools.schools_count')}</span>
                </div>
                <div className="flex items-center space-x-1 md:space-x-2 bg-blue-50 px-2 md:px-4 py-1 md:py-2 rounded border border-blue-200">
                  <span className="text-lg md:text-xl">🌍</span>
                  <span className="text-blue-700 font-semibold text-sm md:text-base">{t('schools.multi_curriculum')}</span>
                </div>
                <div className="flex items-center space-x-2 bg-green-50 px-2 md:px-4 py-1 md:py-2 rounded border border-green-200">
                  <span className="text-lg md:text-xl">📚</span>
                  <span className="text-green-700 font-semibold text-sm md:text-base">{t('schools.quality_education')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 搜索框 */}
          <div className="glass-card p-4 md:p-6 mb-6 md:mb-8">
            <div className="flex justify-end">
              <div className="w-full max-w-md">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg">🔍</span>
                  </div>
                  <input
                    type="text"
                    placeholder="搜索学校名称、缩写、课程类型..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-700 placeholder-gray-400 font-medium"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      <span className="text-lg">✕</span>
                    </button>
                  )}
                </div>
                {searchTerm && (
                  <div className="mt-3 text-right">
                    <span className="text-sm text-gray-600">
                      找到 {filteredSchools.length} 所学校
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 学校列表 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {filteredSchools.map((school: School, index: number) => (
              <div 
                key={school.id} 
                className="post-card card-hover fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* 学校头部 */}
                <div className="mb-6">
                  <div className="flex items-start gap-3 mb-4">
                    <SchoolLogo 
                      schoolName={school.name} 
                      size={48} 
                      className="w-12 h-12 flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-xl font-bold text-black">
                          {school.name}
                        </h2>
                        {school.abbreviation && (
                          <div className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                            {school.abbreviation}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                     {school.description && (
                       <p className="text-sm text-black leading-relaxed mb-4 font-medium">
                         {school.description}
                       </p>
                     )}
                </div>

                {/* 学校信息 */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <span className="text-blue-500 text-lg">📍</span>
                    <p className="text-sm text-black flex-1 font-medium">{school.address}</p>
                  </div>
                  
                  {school.phone && (
                    <div className="flex items-center space-x-3">
                      <span className="text-green-500 text-lg">📞</span>
                      <p className="text-sm text-black font-medium">{school.phone}</p>
                    </div>
                  )}
                  
                  {school.email && (
                    <div className="flex items-center space-x-3">
                      <span className="text-purple-500 text-lg">✉️</span>
                      <p className="text-sm text-black font-medium">{school.email}</p>
                    </div>
                  )}
                  
                                     {school.curriculum && (
                     <div className="flex items-center space-x-3">
                       <span className="text-orange-500 text-lg">📚</span>
                       <p className="text-sm text-black font-medium">
                         {school.curriculum}
                       </p>
                     </div>
                   )}
                  
                  {school.founded && (
                    <div className="flex items-center space-x-3">
                      <span className="text-pink-500 text-lg">📅</span>
                      <p className="text-sm text-black font-medium">{t('schools.founded_year')} {school.founded}</p>
                    </div>
                  )}
                </div>

                {/* 操作按钮 */}
                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                  {school.website && (
                    <a
                      href={school.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient flex-1 text-center text-sm py-2"
                    >
                      {t('schools.visit_website')}
                    </a>
                  )}
                  <Link
                    href={`/parent-communication?schoolId=${school.id}`}
                    className="btn-gradient-secondary flex-1 text-sm py-2 text-center"
                  >
                    询问其他家长
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* 底部信息 */}
          <div className="glass-card p-4 md:p-8 mt-8 md:mt-12 text-center">
            <h3 className="text-lg md:text-xl font-semibold text-black mb-3 md:mb-4">
              {t('schools.about_title')}
            </h3>
            <p className="text-black mb-4 md:mb-6 max-w-3xl mx-auto font-medium text-sm md:text-base">
              {t('schools.about_description')}
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">🌍</span>
                </div>
                <p className="text-sm text-black font-medium">{t('schools.international_education')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">📚</span>
                </div>
                <p className="text-sm text-black font-medium">{t('schools.diverse_curriculum')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">👥</span>
                </div>
                <p className="text-sm text-black font-medium">{t('schools.cultural_exchange')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">🎓</span>
                </div>
                <p className="text-sm text-black font-medium">{t('schools.quality_faculty')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 