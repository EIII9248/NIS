'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    name: '',
    parentEmail: '',
    parentUsername: '',
    parentPassword: '',
    parentName: ''
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    if (step === 1) {
      try {
        const response = await fetch('/api/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            username: formData.username,
            password: formData.password,
            name: formData.name
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          setMessage('学校邮箱注册成功！');
          setStep(2);
        } else {
          setMessage(data.error || '注册失败');
        }
      } catch (error) {
        setMessage('网络错误');
      }
    } else {
      try {
        const response = await fetch('/api/auth/associate-parent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            schoolEmail: formData.email,
            parentEmail: formData.parentEmail,
            parentUsername: formData.parentUsername,
            parentPassword: formData.parentPassword,
            parentName: formData.parentName
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          setMessage('家长账户关联成功！');
          router.push('/forum');
        } else {
          setMessage(data.error || '关联失败');
        }
      } catch (error) {
        setMessage('网络错误');
      }
    }
  };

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

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="glass-card p-8 w-full max-w-lg fade-in">
          {/* 返回按钮 */}
          <div className="text-center mb-6">
            <button
              onClick={() => router.push('/')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors mx-auto font-medium"
            >
              <span className="text-xl">←</span>
              <span>返回主页</span>
            </button>
          </div>

          {/* 标题 */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">{step === 1 ? '🏫' : '👨‍👩‍👧‍👦'}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {step === 1 ? '学校邮箱注册' : '家长账户关联'}
            </h1>
            <p className="text-gray-700 font-medium">
              {step === 1 ? '创建您的学校成员账户' : '关联家长账户，共同参与讨论'}
            </p>
          </div>

          {/* 步骤指示器 */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-700'
              }`}>
                1
              </div>
              <div className={`w-12 h-1 ${
                step >= 2 ? 'bg-blue-500' : 'bg-gray-300'
              }`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-700'
              }`}>
                2
              </div>
            </div>
          </div>

          {/* 消息提示 */}
          {message && (
            <div className={`glass p-4 mb-6 rounded-xl fade-in ${
              message.includes('成功') 
                ? 'message-success' 
                : 'message-error'
            }`}>
              <p className="text-sm font-medium">
                {message}
              </p>
            </div>
          )}

          {/* 注册表单 */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    学校邮箱 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="yourname@nis.ac.th"
                    className="input-modern w-full"
                  />
                  <p className="text-xs text-gray-600 mt-1 font-medium">只有 @nis.ac.th 后缀的邮箱才能注册</p>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    用户名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="请输入用户名"
                    className="input-modern w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="请输入真实姓名"
                    className="input-modern w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    密码 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="请输入密码"
                    className="input-modern w-full"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="glass p-4 rounded-xl mb-6">
                  <p className="text-sm text-gray-700 mb-2 font-medium">已注册的学校邮箱：</p>
                  <p className="font-semibold text-gray-800">{formData.email}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    家长邮箱 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.parentEmail}
                    onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                    placeholder="parent@example.com"
                    className="input-modern w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    家长用户名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentUsername}
                    onChange={(e) => handleInputChange('parentUsername', e.target.value)}
                    placeholder="请输入家长用户名"
                    className="input-modern w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    家长姓名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => handleInputChange('parentName', e.target.value)}
                    placeholder="请输入家长真实姓名"
                    className="input-modern w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    家长密码 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.parentPassword}
                    onChange={(e) => handleInputChange('parentPassword', e.target.value)}
                    placeholder="请输入家长密码"
                    className="input-modern w-full"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="btn-gradient w-full py-4 text-lg font-semibold"
            >
              {step === 1 ? '注册学校邮箱' : '关联家长账户'}
            </button>

            {step === 2 && (
              <button
                type="button"
                onClick={() => router.push('/forum')}
                className="btn-gradient-secondary w-full py-3 text-sm font-medium"
              >
                跳过家长关联，直接进入论坛
              </button>
            )}
          </form>

          {/* 登录链接 */}
          <div className="text-center mt-8 pt-6 border-t border-gray-100">
            <p className="text-gray-700 text-sm font-medium">
              已有账户？
              <button
                onClick={() => router.push('/login')}
                className="text-blue-700 hover:text-blue-900 font-semibold ml-1 transition-colors"
              >
                立即登录
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 