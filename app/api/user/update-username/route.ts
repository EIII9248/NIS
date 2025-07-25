import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function PUT(request: NextRequest) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    const { username } = await request.json();

    if (!username || username.trim().length < 2) {
      return NextResponse.json({ error: '用户名至少需要2个字符' }, { status: 400 });
    }

    // 检查用户名是否已被使用
    const existingUser = await prisma.user.findUnique({
      where: { username: username.trim() },
    });

    if (existingUser && existingUser.id !== userId) {
      return NextResponse.json({ error: '该用户名已被使用' }, { status: 400 });
    }

    // 更新用户名
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { username: username.trim() },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        bio: true,
        avatar: true,
        userType: true,
        role: true,
        experience: true,
        isEmailVerified: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ 
      message: '用户名更新成功',
      user: updatedUser
    });

  } catch (error) {
    console.error('更新用户名失败:', error);
    return NextResponse.json({ 
      error: '更新用户名失败' 
    }, { status: 500 });
  }
} 