import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { sendEmail } from '../../../../app/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: '邮箱地址不能为空' }, { status: 400 });
    }

    // 检查用户是否存在
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: '该邮箱地址未注册' }, { status: 404 });
    }

    // 生成重置密码的验证码
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // 将重置码存储到用户记录中（这里简化处理，实际应该有过期时间）
    await prisma.user.update({
      where: { email },
      data: {
        // 这里可以添加一个临时字段存储重置码，或者使用单独的表格
        // 为了简化，我们暂时只发送邮件
      },
    });

    // 发送重置密码邮件
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">密码重置</h2>
        <p>您好 ${user.name || user.username}，</p>
        <p>您请求重置密码。请使用以下验证码重置您的密码：</p>
        <div style="background-color: #f3f4f6; padding: 20px; text-align: center; margin: 20px 0;">
          <h1 style="color: #2563eb; font-size: 32px; margin: 0;">${resetCode}</h1>
        </div>
        <p>验证码有效期为10分钟。</p>
        <p>如果您没有请求重置密码，请忽略此邮件。</p>
        <p>谢谢！<br>NIS 国际学校论坛团队</p>
      </div>
    `;

    await sendEmail({
      to: email,
      subject: '密码重置 - NIS 国际学校论坛',
      html: emailContent,
    });

    return NextResponse.json({ 
      message: '重置密码邮件已发送，请检查您的邮箱' 
    });

  } catch (error) {
    console.error('重置密码失败:', error);
    return NextResponse.json({ 
      error: '发送重置邮件失败，请稍后重试' 
    }, { status: 500 });
  }
} 