import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, username, inviteCode } = await request.json();

    // 验证邀请码
    let userRole = 'SCHOOL_MEMBER';
    let isAdminRegistration = false;
    
    if (inviteCode) {
      if (inviteCode === 'longliveccp') {
        userRole = 'ADMIN';
        isAdminRegistration = true;
      } else {
        return NextResponse.json(
          { error: '邀请码无效' },
          { status: 400 }
        );
      }
    }

    // 验证邮箱格式（只有非管理员注册才限制邮箱后缀）
    if (!isAdminRegistration && (!email || !email.endsWith('@nis.ac.th'))) {
      return NextResponse.json(
        { error: '只有 @nis.ac.th 后缀的邮箱才能注册' },
        { status: 400 }
      );
    }

    // 检查邮箱是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: '该邮箱已被注册' },
        { status: 400 }
      );
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 12);

    // 创建用户
    const user = await prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
        name,
        userType: 'SCHOOL_MEMBER',
        role: userRole,
        isEmailVerified: true, // 学校邮箱自动验证
      }
    });

    return NextResponse.json({
      message: inviteCode ? '注册成功！您已成为管理员' : '注册成功',
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name,
        userType: user.userType,
        role: user.role,
        isEmailVerified: user.isEmailVerified
      }
    });

  } catch (error) {
    console.error('邮箱验证错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 