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

    const { bio } = await request.json();

    // 验证bio长度
    if (bio && bio.length > 500) {
      return NextResponse.json({ error: '个人简介不能超过500个字符' }, { status: 400 });
    }

    // 更新bio
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { bio: bio || null },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        bio: true,
        userType: true,
        role: true,
        isEmailVerified: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ 
      message: '个人简介更新成功',
      user: updatedUser
    });

  } catch (error) {
    console.error('更新个人简介失败:', error);
    return NextResponse.json({ 
      error: '更新个人简介失败' 
    }, { status: 500 });
  }
} 