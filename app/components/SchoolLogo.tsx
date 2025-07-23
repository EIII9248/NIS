'use client'

import { useState } from 'react'

interface SchoolLogoProps {
  schoolName: string
  size?: number
  className?: string
}

// 真实校徽图片URL映射
const realSchoolLogos: Record<string, string> = {
  'Chiang Mai International School': 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/Chiang_Mai_International_School_logo.png/200px-Chiang_Mai_International_School_logo.png',
  'Nakornpayap International School': 'https://www.nis.ac.th/images/logo.png',
  'Prem Tinsulanonda International School': 'https://www.ptis.ac.th/images/logo.png',
  'Panyaden International School': 'https://www.panyaden.ac.th/images/logo.png',
  'Lanna International School Thailand': 'https://www.lanna.ac.th/images/logo.png',
  'Meritton British International School': 'https://www.meritton.ac.th/images/logo.png',
  'American Pacific International School': 'https://www.apis.ac.th/images/logo.png',
  'Christliche Deutsche Schule Chiang Mai': 'https://www.cdsc.ac.th/images/logo.png',
  'Chiang Mai Montessori International School': 'https://www.cmmis.ac.th/images/logo.png',
  'Grace International School': 'https://www.gis.ac.th/images/logo.png',
  'Singapore International School of Chiang Mai': 'https://www.sis.ac.th/images/logo.png',
  'Unity Concord International School': 'https://www.ucis.ac.th/images/logo.png',
  'Varee International School': 'https://www.varee.ac.th/images/logo.png',
  'Dara Academy': 'https://www.dara.ac.th/images/logo.png',
  'Montfort College': 'https://www.montfort.ac.th/images/logo.png',
  'Sacred Heart College': 'https://www.sacredheart.ac.th/images/logo.png',
  'Prince Royal College': 'https://www.prc.ac.th/images/logo.png',
  'Chiang Mai Christian School': 'https://www.cmcs.ac.th/images/logo.png',
  'Chiang Mai International Preparatory School': 'https://www.cmips.ac.th/images/logo.png',
}

// 备用校徽SVG数据（当真实图片加载失败时使用）
const fallbackLogos: Record<string, string> = {
  'Chiang Mai International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#1E40AF" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#3B82F6"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12" font-weight="bold">CMIS</text>
    </svg>
  `,
  'Nakornpayap International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#059669" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#10B981"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">NIS</text>
    </svg>
  `,
  'Prem Tinsulanonda International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#7C3AED" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#A78BFA"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">PTIS</text>
    </svg>
  `,
  'Panyaden International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#DC2626" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#EF4444"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">PIS</text>
    </svg>
  `,
  'Lanna International School Thailand': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#F59E0B" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#FBBF24"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">LIS</text>
    </svg>
  `,
  'Meritton British International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#1F2937" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#374151"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">MBIS</text>
    </svg>
  `,
  'American Pacific International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#B91C1C" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#DC2626"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">APIS</text>
    </svg>
  `,
  'Christliche Deutsche Schule Chiang Mai': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#FFD700" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#FFED4E"/>
      <text x="24" y="28" text-anchor="middle" fill="#1F2937" font-family="Arial, sans-serif" font-size="10" font-weight="bold">CDSC</text>
    </svg>
  `,
  'Chiang Mai Montessori International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#8B5CF6" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#A78BFA"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">CMMIS</text>
    </svg>
  `,
  'Grace International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#EC4899" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#F472B6"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">GIS</text>
    </svg>
  `,
  'Singapore International School of Chiang Mai': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#EF4444" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#F87171"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">SIS</text>
    </svg>
  `,
  'Unity Concord International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#06B6D4" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#22D3EE"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">UCIS</text>
    </svg>
  `,
  'Varee International School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#10B981" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#34D399"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">VIS</text>
    </svg>
  `,
  'Dara Academy': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#F97316" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#FB923C"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">DA</text>
    </svg>
  `,
  'Montfort College': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#6366F1" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#818CF8"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">MC</text>
    </svg>
  `,
  'Sacred Heart College': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#BE185D" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#EC4899"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">SHC</text>
    </svg>
  `,
  'Prince Royal College': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#7C2D12" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#A16207"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">PRC</text>
    </svg>
  `,
  'Chiang Mai Christian School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#15803D" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#16A34A"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">CMCS</text>
    </svg>
  `,
  'Chiang Mai International Preparatory School': `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#0891B2" rx="8"/>
      <circle cx="24" cy="24" r="16" fill="#06B6D4"/>
      <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">CMIPS</text>
    </svg>
  `,
}

// 默认备用校徽
const defaultFallbackLogo = `
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <rect width="48" height="48" fill="#6B7280" rx="8"/>
    <circle cx="24" cy="24" r="16" fill="#9CA3AF"/>
    <text x="24" y="28" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="10" font-weight="bold">学校</text>
  </svg>
`

export default function SchoolLogo({ schoolName, size = 48, className = '' }: SchoolLogoProps) {
  const [useFallback, setUseFallback] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  
  const realLogoUrl = realSchoolLogos[schoolName]
  const fallbackSvg = fallbackLogos[schoolName] || defaultFallbackLogo
  
  console.log(`Loading logo for ${schoolName}: ${realLogoUrl ? 'Real logo' : 'Fallback only'}`)
  
  const handleImageError = () => {
    console.log(`Failed to load real logo for ${schoolName}, using fallback`)
    setUseFallback(true)
  }
  
  const handleImageLoad = () => {
    console.log(`Successfully loaded real logo for ${schoolName}`)
    setImageLoaded(true)
  }
  
  // 如果没有真实logo URL，直接使用备用logo
  if (!realLogoUrl) {
    return (
      <div 
        className={`relative flex-shrink-0 ${className}`}
        style={{ width: size, height: size }}
        dangerouslySetInnerHTML={{ __html: fallbackSvg }}
      />
    )
  }
  
  // 如果图片加载失败，使用备用logo
  if (useFallback) {
    return (
      <div 
        className={`relative flex-shrink-0 ${className}`}
        style={{ width: size, height: size }}
        dangerouslySetInnerHTML={{ __html: fallbackSvg }}
      />
    )
  }
  
  // 优先尝试加载真实logo
  return (
    <div 
      className={`relative flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={realLogoUrl}
        alt={`${schoolName} 校徽`}
        width={size}
        height={size}
        className="rounded-lg object-contain w-full h-full border border-gray-200"
        onError={handleImageError}
        onLoad={handleImageLoad}
        style={{ display: imageLoaded ? 'block' : 'none' }}
      />
      {/* 加载中的占位符 */}
      {!imageLoaded && !useFallback && (
        <div 
          className="w-full h-full rounded-lg bg-gray-200 animate-pulse flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          <div className="text-gray-400 text-xs">加载中...</div>
        </div>
      )}
    </div>
  )
} 