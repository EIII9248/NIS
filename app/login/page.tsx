'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../components/AuthProvider';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [loginMethod, setLoginMethod] = useState<'password' | 'code'>('password');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    code: ''
  });
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendCode = async () => {
    if (!formData.email || !formData.email.includes('@')) {
      setMessage('请输入有效的邮箱地址');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/send-verification-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage(`验证码已发送！验证码：${data.code}（仅用于演示）`);
        setCodeSent(true);
        setCountdown(60);
        
        // 倒计时
        const timer = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setMessage(data.error || '发送验证码失败');
      }
    } catch (error) {
      setMessage('网络错误');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    if (loginMethod === 'password') {
      // 密码登录
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          login(data.user, data.token);
          setMessage('登录成功！正在跳转...');
          setTimeout(() => {
            router.push('/forum');
          }, 1000);
        } else {
          setMessage(data.error || '登录失败');
        }
      } catch (error) {
        setMessage('网络错误');
      }
    } else {
      // 验证码登录
      try {
        const response = await fetch('/api/auth/verify-code-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            code: formData.code
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          login(data.user, data.token);
          setMessage('登录成功！正在跳转...');
          setTimeout(() => {
            router.push('/forum');
          }, 1000);
        } else {
          setMessage(data.error || '登录失败');
        }
      } catch (error) {
        setMessage('网络错误');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="glass-card p-8 w-full max-w-md fade-in">
          {/* 返回按钮 */}
          <div className="text-center mb-6">
            <button
              onClick={() => router.push('/')}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors mx-auto font-medium"
            >
              <span className="text-xl">←</span>
              <span>返回主页</span>
            </button>
          </div>

          {/* 标题 */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔐</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">欢迎回来</h1>
            <p className="text-gray-700 font-medium">登录您的NIS论坛账户</p>
          </div>

          {/* 登录方式切换 */}
          <div className="glass p-1 rounded-xl mb-6">
            <div className="flex">
              <button
                onClick={() => setLoginMethod('password')}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                  loginMethod === 'password' 
                    ? 'bg-white text-gray-800 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-800'
                }`}
              >
                🔑 密码登录
              </button>
              <button
                onClick={() => setLoginMethod('code')}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                  loginMethod === 'code' 
                    ? 'bg-white text-gray-800 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-800'
                }`}
              >
                📱 验证码登录
              </button>
            </div>
          </div>

          {/* 消息提示 */}
          {message && (
            <div className={`glass p-4 mb-6 rounded-xl fade-in ${
              message.includes('成功') 
                ? 'message-success' 
                : message.includes('验证码') 
                ? 'message-info'
                : 'message-error'
            }`}>
              <p className="text-sm font-medium">
                {message}
              </p>
            </div>
          )}

          {/* 登录表单 */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                邮箱地址
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="yourname@nis.ac.th"
                className="input-modern w-full"
              />
            </div>

            {loginMethod === 'password' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3">
                  密码
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="请输入密码"
                    className="input-modern w-full pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3">
                  验证码
                </label>
                <div className="flex space-x-3">
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.code}
                    onChange={(e) => handleInputChange('code', e.target.value)}
                    placeholder="6位验证码"
                    className="input-modern flex-1"
                  />
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={isLoading || countdown > 0}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      countdown > 0 || isLoading
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'btn-gradient'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : isLoading ? '发送中...' : '发送'}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-gradient w-full py-4 text-lg font-semibold"
            >
              {isLoading ? '登录中...' : '登录'}
            </button>
          </form>

          {/* 注册链接 */}
          <div className="text-center mt-8 pt-6 border-t border-gray-100">
            <p className="text-gray-700 text-sm font-medium">
              还没有账户？
              <button
                onClick={() => router.push('/register')}
                className="text-blue-700 hover:text-blue-900 font-semibold ml-1 transition-colors"
              >
                立即注册
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 