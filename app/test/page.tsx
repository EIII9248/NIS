'use client';

import { useState } from 'react';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-800 mb-4">测试页面</h1>
        <p className="text-xl text-gray-700">路由工作正常！</p>
      </div>
    </div>
  )
} 