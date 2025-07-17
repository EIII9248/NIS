import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { sendEmail, generateVerificationEmail, storeVerificationCode } from '@/app/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // 验证邮箱格式
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: '请输入有效的邮箱地址' },
        { status: 400 }
      );
    }

    // 检查用户是否存在
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return NextResponse.json(
        { error: '该邮箱未注册，请先注册账户' },
        { status: 400 }
      );
    }

    // 生成6位数字验证码
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // 存储验证码
    storeVerificationCode(email, verificationCode);

    // 发送验证码邮件
    const emailContent = generateVerificationEmail(email, verificationCode);
    const emailSent = await sendEmail(emailContent);

    if (emailSent) {
      return NextResponse.json({
        message: '验证码已发送到您的邮箱',
        // 注意：在生产环境中不应该返回验证码
        code: verificationCode // 仅用于演示
      });
    } else {
      return NextResponse.json(
        { error: '邮件发送失败，请稍后重试' },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('发送验证码错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

 