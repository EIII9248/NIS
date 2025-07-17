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
        <div className="glass-card p-8 w-full max-w-md fade-in">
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
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="请输入密码"
                  className="input-modern w-full"
                />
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