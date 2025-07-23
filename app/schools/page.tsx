'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SchoolLogo from '../components/SchoolLogo'

interface School {
  id: string
  name: string
  nameEn?: string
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
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await fetch('/api/schools')
        if (response.ok) {
          const data = await response.json()
          setSchools(data.schools)
        }
      } catch (error) {
        console.error('Failed to fetch schools:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSchools()
  }, [])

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
                  <span className="text-red-700 font-semibold text-sm md:text-base">{schools.length} {t('schools.schools_count')}</span>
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

          {/* 学校列表 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {schools.map((school: School, index: number) => (
              <div 
                key={school.id} 
                className="post-card card-hover fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* 学校头部 */}
                <div className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <SchoolLogo 
                          schoolName={school.name} 
                          size={36} 
                          className="w-9 h-9"
                        />
                        <h2 className="text-xl font-bold text-black">
                          {school.name}
                        </h2>
                      </div>
                      {school.nameEn && (
                        <p className="text-sm text-black mb-3 font-medium">
                          {school.nameEn}
                        </p>
                      )}
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">
                        {school.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  
                                     {(() => {
                     // 根据学校名称获取对应的翻译键
                     const getDescriptionKey = (schoolName: string) => {
                       const nameLower = schoolName.toLowerCase()
                       if (nameLower.includes('american pacific')) return 'schools.apis_description'
                       if (nameLower.includes('chiang mai international') && !nameLower.includes('montessori')) return 'schools.cmis_description'
                       if (nameLower.includes('montessori')) return 'schools.cmmis_description'
                       if (nameLower.includes('christliche deutsche')) return 'schools.cdsc_description'
                       if (nameLower.includes('grace international')) return 'schools.gis_description'
                       if (nameLower.includes('lanna international')) return 'schools.list_description'
                       if (nameLower.includes('meritton')) return 'schools.mbis_description'
                       if (nameLower.includes('nakornpayap')) return 'schools.nis_description'
                       if (nameLower.includes('panyaden')) return 'schools.pis_description'
                       return null
                     }
                     
                     const descriptionKey = getDescriptionKey(school.name)
                     if (descriptionKey) {
                       return (
                         <p className="text-sm text-black leading-relaxed mb-4 font-medium">
                           {t(descriptionKey)}
                         </p>
                       )
                     }
                     
                     // 如果没有找到对应的翻译键，使用数据库中的描述
                     return school.description ? (
                       <p className="text-sm text-black leading-relaxed mb-4 font-medium">
                         {school.description}
                       </p>
                     ) : null
                   })()}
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
                         {(() => {
                           // 根据课程信息获取对应的翻译键
                           const getCurriculumKey = (curriculum: string) => {
                             const curriculumLower = curriculum.toLowerCase()
                             if (curriculumLower.includes('美国课程')) return 'curriculum.american'
                             if (curriculumLower.includes('英国课程')) return 'curriculum.british'
                             if (curriculumLower.includes('德国课程')) return 'curriculum.german'
                             if (curriculumLower.includes('蒙台梭利') || curriculumLower.includes('montessori')) return 'curriculum.montessori'
                             if (curriculumLower.includes('ib课程') || curriculumLower.includes('ib curriculum')) return 'curriculum.ib'
                             if (curriculumLower.includes('新加坡课程')) return 'curriculum.singapore'
                             if (curriculumLower.includes('佛教') || curriculumLower.includes('buddhist')) return 'curriculum.buddhist'
                             if (curriculumLower.includes('k-12')) return 'curriculum.k12'
                             if (curriculumLower.includes('igcse') || curriculumLower.includes('a-level')) return 'curriculum.igcse'
                             return null
                           }
                           
                           const curriculumKey = getCurriculumKey(school.curriculum)
                           if (curriculumKey) {
                             return t(curriculumKey)
                           }
                           
                           // 如果没有找到对应的翻译键，使用数据库中的课程信息
                           return school.curriculum
                         })()}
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
                  <button className="btn-gradient-secondary flex-1 text-sm py-2">
                    {t('schools.send_feedback')}
                  </button>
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