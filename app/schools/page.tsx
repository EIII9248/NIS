'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SchoolLogo from '../components/SchoolLogo'
import Link from 'next/link'
import { getSchoolDetail, SchoolDetail } from '../data/schoolDetails'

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
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null)
  const [schoolDetail, setSchoolDetail] = useState<SchoolDetail | null>(null)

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

  // 处理学校点击
  const handleSchoolClick = (school: School) => {
    console.log('School clicked:', school.name) // 添加调试日志
    setSelectedSchool(school)
    const detail = getSchoolDetail(school.name)
    console.log('School detail found:', detail) // 添加调试日志
    setSchoolDetail(detail || null)
  }

  // 关闭详情弹窗
  const closeDetail = () => {
    setSelectedSchool(null)
    setSchoolDetail(null)
  }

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
            <div className="flex justify-start">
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
                  <div className="mt-3 text-left">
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
                className="post-card card-hover fade-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleSchoolClick(school)}
              >
                {/* 学校头部 */}
                <div className="flex items-start space-x-3 mb-4">
                  <SchoolLogo 
                    schoolName={school.name} 
                    size={48} 
                    className="w-12 h-12 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{school.name}</h3>
                    {school.abbreviation && (
                      <span className="inline-block bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded">
                        {school.abbreviation}
                      </span>
                    )}
                  </div>
                </div>

                {/* 学校描述 */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">{school.description}</p>
                  <p className="text-sm text-gray-500">{school.curriculum}</p>
                </div>

                {/* 学校地址 */}
                <div className="flex items-start space-x-3 mb-4">
                  <span className="text-blue-500 text-lg">📍</span>
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent(school.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-black flex-1 font-medium hover:text-blue-600 hover:underline cursor-pointer transition-colors"
                    title="在Google Maps中查看位置"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {school.address}
                  </a>
                </div>

                {/* 学校联系信息 */}
                <div className="space-y-2 mb-4">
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
                </div>

                {/* 学校年份 */}
                {school.founded && (
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-orange-500 text-lg">📅</span>
                    <p className="text-sm text-black font-medium">建校年份 {school.founded}</p>
                  </div>
                )}

                {/* 操作按钮 */}
                <div className="flex space-x-2">
                  {school.website && (
                    <a
                      href={school.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient flex-1 text-center py-2 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      访问官网
                    </a>
                  )}
                  <Link
                    href={`/parent-communication?schoolId=${school.id}`}
                    className="btn-gradient-secondary flex-1 text-center py-2 text-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    询问其他家长
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 学校详情弹窗 */}
      {selectedSchool && schoolDetail && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeDetail}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 弹窗头部 */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <SchoolLogo 
                  schoolName={selectedSchool.name} 
                  size={48} 
                  className="w-12 h-12"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{schoolDetail.name}</h2>
                  <p className="text-gray-600">{selectedSchool.address}</p>
                </div>
              </div>
              <button
                onClick={closeDetail}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            {/* 弹窗内容 */}
            <div className="p-6 space-y-6">
              {/* 校长信息 */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">👨‍🏫 校长</h3>
                <p className="text-blue-800 font-medium">{schoolDetail.principal}</p>
              </div>

              {/* 学校使命 */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-900 mb-2">🎯 学校使命</h3>
                <p className="text-green-800">{schoolDetail.mission}</p>
              </div>

              {/* 学费信息 */}
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-900 mb-4">💰 学费信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {schoolDetail.tuition.preK && (
                    <div className="bg-white p-3 rounded border">
                      <h4 className="font-semibold text-gray-800">Pre-K</h4>
                      <p className="text-purple-700 font-medium">{schoolDetail.tuition.preK}</p>
                    </div>
                  )}
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">小学 (Elementary)</h4>
                    <p className="text-purple-700 font-medium">{schoolDetail.tuition.elementary}</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">初中 (Middle School)</h4>
                    <p className="text-purple-700 font-medium">{schoolDetail.tuition.middleSchool}</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">高中 (High School)</h4>
                    <p className="text-purple-700 font-medium">{schoolDetail.tuition.highSchool}</p>
                  </div>
                </div>
              </div>

              {/* 学生信息 */}
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-orange-900 mb-4">👥 学生信息</h3>
                <div className="space-y-4">
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800 mb-1">📊 学生人数</h4>
                    <p className="text-orange-700 font-medium">{schoolDetail.studentInfo.totalStudents}</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800 mb-1">👨‍👩‍👧‍👦 班级人数</h4>
                    <p className="text-orange-700 font-medium">{schoolDetail.studentInfo.classSize}</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800 mb-1">🌍 国籍分布</h4>
                    <p className="text-orange-700 font-medium">{schoolDetail.studentInfo.nationalityDistribution}</p>
                  </div>
                  {schoolDetail.studentInfo.notes && (
                    <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                      <h4 className="font-semibold text-yellow-800 mb-1">📝 备注</h4>
                      <p className="text-yellow-700 text-sm">{schoolDetail.studentInfo.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 学校基本信息 */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📚 学校信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedSchool.curriculum && (
                    <div>
                      <h4 className="font-semibold text-gray-700">课程体系</h4>
                      <p className="text-gray-600">{selectedSchool.curriculum}</p>
                    </div>
                  )}
                  {selectedSchool.founded && (
                    <div>
                      <h4 className="font-semibold text-gray-700">建校年份</h4>
                      <p className="text-gray-600">{selectedSchool.founded}</p>
                    </div>
                  )}
                  {selectedSchool.phone && (
                    <div>
                      <h4 className="font-semibold text-gray-700">联系电话</h4>
                      <p className="text-gray-600">{selectedSchool.phone}</p>
                    </div>
                  )}
                  {selectedSchool.email && (
                    <div>
                      <h4 className="font-semibold text-gray-700">邮箱</h4>
                      <p className="text-gray-600">{selectedSchool.email}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex space-x-4 pt-4 border-t border-gray-200">
                {selectedSchool.website && (
                  <a
                    href={selectedSchool.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient flex-1 text-center py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    访问官网
                  </a>
                )}
                <Link
                  href={`/parent-communication?schoolId=${selectedSchool.id}`}
                  className="btn-gradient-secondary flex-1 text-center py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  询问其他家长
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 