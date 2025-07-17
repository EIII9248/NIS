import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

interface RecoveryRequest {
  username: string;
  email: string;
  websiteUrl: string;
  newPassword?: string;
  recoveryCode?: string;
}

interface WordPressUser {
  ID: number;
  user_login: string;
  user_email: string;
  user_pass: string;
  user_status: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: RecoveryRequest = await request.json();
    const { username, email, websiteUrl, newPassword, recoveryCode } = body;

    // 验证必要字段
    if (!username || !email || !websiteUrl) {
      return NextResponse.json(
        { error: '缺少必要字段' },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '邮箱格式不正确' },
        { status: 400 }
      );
    }

    // 验证网站URL格式
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(websiteUrl)) {
      return NextResponse.json(
        { error: '网站地址格式不正确' },
        { status: 400 }
      );
    }

    // 第一步：验证管理员身份
    if (!newPassword && !recoveryCode) {
      const isValidAdmin = await validateAdminCredentials(username, email, websiteUrl);
      
      if (!isValidAdmin) {
        return NextResponse.json(
          { error: '管理员信息验证失败，请检查用户名和邮箱是否正确' },
          { status: 401 }
        );
      }

      // 生成恢复代码
      const recoveryCode = generateRecoveryCode();
      
      return NextResponse.json({
        success: true,
        message: '身份验证成功',
        recoveryCode,
        nextStep: 'reset_password'
      });
    }

    // 第二步：重置密码
    if (newPassword && recoveryCode) {
      const resetSuccess = await resetWordPressPassword(
        username, 
        email, 
        websiteUrl, 
        newPassword, 
        recoveryCode
      );

      if (!resetSuccess) {
        return NextResponse.json(
          { error: '密码重置失败，请检查恢复代码是否正确' },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message: '密码重置成功',
        nextStep: 'completed'
      });
    }

    return NextResponse.json(
      { error: '请求参数不正确' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Password recovery error:', error);
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    );
  }
}

async function validateAdminCredentials(
  username: string, 
  email: string, 
  websiteUrl: string
): Promise<boolean> {
  try {
    // 这里应该连接到WordPress数据库验证管理员信息
    // 由于这是示例代码，我们模拟验证过程
    
    // 实际实现应该：
    // 1. 连接到WordPress数据库
    // 2. 查询wp_users表
    // 3. 验证用户名和邮箱是否匹配
    // 4. 检查用户是否有管理员权限
    
    console.log('验证管理员信息:', { username, email, websiteUrl });
    
    // 模拟验证延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 这里返回true表示验证成功，实际应该根据数据库查询结果返回
    return true;
    
  } catch (error) {
    console.error('验证管理员信息失败:', error);
    return false;
  }
}

async function resetWordPressPassword(
  username: string,
  email: string,
  websiteUrl: string,
  newPassword: string,
  recoveryCode: string
): Promise<boolean> {
  try {
    // 验证密码强度
    if (!isStrongPassword(newPassword)) {
      throw new Error('密码强度不够');
    }

    // 验证恢复代码
    if (!validateRecoveryCode(recoveryCode)) {
      throw new Error('恢复代码无效');
    }

    // 加密新密码
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    
    // 这里应该更新WordPress数据库中的密码
    // 实际实现应该：
    // 1. 连接到WordPress数据库
    // 2. 更新wp_users表中对应用户的user_pass字段
    // 3. 清除任何现有的恢复代码
    
    console.log('重置密码:', { 
      username, 
      email, 
      websiteUrl, 
      hashedPassword: hashedPassword.substring(0, 20) + '...',
      recoveryCode 
    });
    
    // 模拟更新延迟
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return true;
    
  } catch (error) {
    console.error('重置密码失败:', error);
    return false;
  }
}

function generateRecoveryCode(): string {
  // 生成6位随机恢复代码
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function validateRecoveryCode(code: string): boolean {
  // 验证恢复代码格式
  const codeRegex = /^[A-Z0-9]{6}$/;
  return codeRegex.test(code);
}

function isStrongPassword(password: string): boolean {
  // 密码强度验证
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[@$!%*?&]/.test(password);
  
  return password.length >= minLength && 
         hasUpperCase && 
         hasLowerCase && 
         hasNumbers && 
         hasSpecialChar;
}

// 获取WordPress数据库配置的辅助函数
function getWordPressDBConfig(websiteUrl: string) {
  // 这里应该根据网站URL获取数据库配置
  // 实际实现可能需要：
  // 1. 读取wp-config.php文件
  // 2. 解析数据库连接信息
  // 3. 返回数据库配置对象
  
  return {
    host: 'localhost',
    user: 'wordpress_user',
    password: 'wordpress_password',
    database: 'wordpress_db'
  };
} 