'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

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
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="glass-card p-8 text-center">
            <div className="animate-pulse">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Loading schools...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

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
        <div className="max-w-7xl mx-auto py-8 px-4">
          {/* 页面标题 */}
          <div className="text-center mb-12">
            <div className="glass-card p-8 mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                {t('schools.title')}
              </h1>
              <p className="text-xl text-gray-700 mb-6 font-medium">
                {t('schools.subtitle')}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="glass px-6 py-3 rounded-full">
                  <span className="text-white text-sm font-medium">🏫 {schools.length} {t('schools.schools_count')}</span>
                </div>
                <div className="glass px-6 py-3 rounded-full">
                  <span className="text-white text-sm font-medium">🌍 {t('schools.multi_curriculum')}</span>
                </div>
                <div className="glass px-6 py-3 rounded-full">
                  <span className="text-white text-sm font-medium">📚 {t('schools.quality_education')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 学校列表 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                      <h2 className="text-xl font-bold text-gray-800 mb-2">
                        {school.name}
                      </h2>
                      {school.nameEn && (
                        <p className="text-sm text-gray-700 mb-3 font-medium">
                          {school.nameEn}
                        </p>
                      )}
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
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
                         <p className="text-sm text-gray-700 leading-relaxed mb-4 font-medium">
                           {t(descriptionKey)}
                         </p>
                       )
                     }
                     
                     // 如果没有找到对应的翻译键，使用数据库中的描述
                     return school.description ? (
                       <p className="text-sm text-gray-700 leading-relaxed mb-4 font-medium">
                         {school.description}
                       </p>
                     ) : null
                   })()}
                </div>

                {/* 学校信息 */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <span className="text-blue-500 text-lg">📍</span>
                    <p className="text-sm text-gray-800 flex-1 font-medium">{school.address}</p>
                  </div>
                  
                  {school.phone && (
                    <div className="flex items-center space-x-3">
                      <span className="text-green-500 text-lg">📞</span>
                      <p className="text-sm text-gray-800 font-medium">{school.phone}</p>
                    </div>
                  )}
                  
                  {school.email && (
                    <div className="flex items-center space-x-3">
                      <span className="text-purple-500 text-lg">✉️</span>
                      <p className="text-sm text-gray-800 font-medium">{school.email}</p>
                    </div>
                  )}
                  
                                     {school.curriculum && (
                     <div className="flex items-center space-x-3">
                       <span className="text-orange-500 text-lg">📚</span>
                       <p className="text-sm text-gray-800 font-medium">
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
                      <p className="text-sm text-gray-800 font-medium">{t('schools.founded_year')} {school.founded}</p>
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
          <div className="glass-card p-8 mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {t('schools.about_title')}
            </h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto font-medium">
              {t('schools.about_description')}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">🌍</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{t('schools.international_education')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">📚</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{t('schools.diverse_curriculum')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">👥</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{t('schools.cultural_exchange')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-lg">🎓</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{t('schools.quality_faculty')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 