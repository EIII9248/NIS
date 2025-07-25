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
    gender: '',
    birthDate: '',
    age: '',
    school: '',
    inviteCode: '',
    parentEmail: '',
    parentUsername: '',
    parentPassword: '',
    parentName: ''
  });
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showParentPassword, setShowParentPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // 当出生日期改变时，自动计算年龄
    if (field === 'birthDate' && value) {
      const birthDate = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      setFormData(prev => ({
        ...prev,
        age: age.toString()
      }));
    }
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
            name: formData.name,
            gender: formData.gender,
            birthDate: formData.birthDate,
            age: formData.age,
            school: formData.school,
            inviteCode: formData.inviteCode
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
    <div className="min-h-screen bg-gray-50">
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="glass-card p-8 w-full max-w-lg fade-in">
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
                step >= 1 ? 'bg-red-600 text-white' : 'bg-gray-300 text-gray-700'
              }`}>
                1
              </div>
              <div className={`w-12 h-1 ${
                step >= 2 ? 'bg-red-600' : 'bg-gray-300'
              }`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-red-600 text-white' : 'bg-gray-300 text-gray-700'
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
                  <p className="text-xs text-gray-600 mt-1 font-medium">全清迈国际学校可以注册</p>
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
                    性别 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="input-modern w-full"
                  >
                    <option value="">请选择性别</option>
                    <option value="male">男生</option>
                    <option value="female">女生</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    出生日期 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.birthDate}
                    onChange={(e) => handleInputChange('birthDate', e.target.value)}
                    className="input-modern w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    年龄 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    placeholder="年龄"
                    min="1"
                    max="100"
                    className="input-modern w-full"
                    readOnly
                  />
                  <p className="text-xs text-gray-600 mt-1 font-medium">根据出生日期自动计算</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    学校 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.school}
                    onChange={(e) => handleInputChange('school', e.target.value)}
                    className="input-modern w-full"
                  >
                    <option value="">请选择学校</option>
                    <option value="NIS">纳卡蒙托国际学校 (NIS)</option>
                    <option value="CMIS">清迈国际学校 (CMIS)</option>
                    <option value="PTIS">普瑞姆国际学校 (PTIS)</option>
                    <option value="LIST">兰纳国际学校 (LIST)</option>
                    <option value="APIS">美国太平洋国际学校 (APIS)</option>
                    <option value="SISCM">新加坡国际学校清迈分校 (SISCM)</option>
                    <option value="UCIS">Unity Concord International School (UCIS)</option>
                    <option value="GIS">清迈花园国际学校 (GIS)</option>
                    <option value="CDSC">清迈德国基督教学校 (CDSC)</option>
                    <option value="Varee">Varee International School</option>
                    <option value="Grace">Grace International School</option>
                    <option value="CCIS">清迈中文国际学校 (CCIS)</option>
                    <option value="other">其他学校</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    密码 <span className="text-red-500">*</span>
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
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    邀请码 <span className="text-gray-500">(可选)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.inviteCode}
                    onChange={(e) => handleInputChange('inviteCode', e.target.value)}
                    placeholder="请输入邀请码（可选）"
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
                  <div className="relative">
                    <input
                      type={showParentPassword ? "text" : "password"}
                      required
                      value={formData.parentPassword}
                      onChange={(e) => handleInputChange('parentPassword', e.target.value)}
                      placeholder="请输入家长密码"
                      className="input-modern w-full pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowParentPassword(!showParentPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {showParentPassword ? (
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