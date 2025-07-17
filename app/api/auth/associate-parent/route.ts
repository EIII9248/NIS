import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { schoolEmail, parentEmail, parentName, parentUsername, parentPassword } = await request.json();

    // 验证学校邮箱是否存在且已验证
    const schoolUser = await prisma.user.findUnique({
      where: { 
        email: schoolEmail,
        isEmailVerified: true,
        userType: 'SCHOOL_MEMBER'
      }
    });

    if (!schoolUser) {
      return NextResponse.json(
        { error: '学校邮箱不存在或未验证' },
        { status: 400 }
      );
    }

    // 检查家长邮箱是否已存在
    const existingParent = await prisma.user.findUnique({
      where: { email: parentEmail }
    });

    if (existingParent) {
      return NextResponse.json(
        { error: '该家长邮箱已被注册' },
        { status: 400 }
      );
    }

    // 加密家长密码
    const hashedParentPassword = await bcrypt.hash(parentPassword, 12);

    // 创建家长用户
    const parentUser = await prisma.user.create({
      data: {
        email: parentEmail,
        username: parentUsername,
        password: hashedParentPassword,
        name: parentName,
        userType: 'PARENT',
        isEmailVerified: true,
        associatedEmail: schoolEmail, // 关联到学校邮箱
        schoolId: schoolUser.schoolId, // 继承学校ID
      }
    });

    return NextResponse.json({
      message: '家长账户关联成功',
      parent: {
        id: parentUser.id,
        email: parentUser.email,
        username: parentUser.username,
        name: parentUser.name,
        userType: parentUser.userType,
        associatedEmail: parentUser.associatedEmail
      }
    });

  } catch (error) {
    console.error('家长关联错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 