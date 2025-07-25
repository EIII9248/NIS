import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 超级管理员邮箱
const SUPER_ADMIN_EMAIL = 'siriusha19@gmail.com';

export async function POST(request: NextRequest) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    // 获取当前用户信息
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, role: true }
    });

    if (!currentUser) {
      return NextResponse.json({ error: '用户不存在' }, { status: 404 });
    }

    // 检查是否为超级管理员
    if (currentUser.email !== SUPER_ADMIN_EMAIL) {
      return NextResponse.json({ error: '权限不足' }, { status: 403 });
    }

    const { targetUserId, action } = await request.json();

    if (!targetUserId || !action) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }

    if (!['grant_admin', 'revoke_admin'].includes(action)) {
      return NextResponse.json({ error: '无效的操作' }, { status: 400 });
    }

    // 获取目标用户信息
    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true, email: true, username: true, role: true }
    });

    if (!targetUser) {
      return NextResponse.json({ error: '目标用户不存在' }, { status: 404 });
    }

    // 不能修改超级管理员
    if (targetUser.email === SUPER_ADMIN_EMAIL) {
      return NextResponse.json({ error: '不能修改超级管理员权限' }, { status: 403 });
    }

    let newRole = targetUser.role;
    let message = '';

    if (action === 'grant_admin') {
      if (targetUser.role === 'ADMIN') {
        return NextResponse.json({ error: '该用户已经是管理员' }, { status: 400 });
      }
      newRole = 'ADMIN';
      message = `已将 ${targetUser.username} 设为管理员`;
    } else if (action === 'revoke_admin') {
      if (targetUser.role !== 'ADMIN') {
        return NextResponse.json({ error: '该用户不是管理员' }, { status: 400 });
      }
      newRole = 'SCHOOL_MEMBER';
      message = `已移除 ${targetUser.username} 的管理员权限`;
    }

    // 更新用户角色
    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: { role: newRole },
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        name: true,
        bio: true,
        avatar: true,
        userType: true,
        experience: true,
        isEmailVerified: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ 
      message,
      user: updatedUser
    });

  } catch (error) {
    console.error('管理用户角色失败:', error);
    return NextResponse.json({ 
      error: '操作失败' 
    }, { status: 500 });
  }
}

// 获取所有用户列表（仅超级管理员可访问）
export async function GET(request: NextRequest) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    // 获取当前用户信息
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true }
    });

    if (!currentUser) {
      return NextResponse.json({ error: '用户不存在' }, { status: 404 });
    }

    // 检查是否为超级管理员
    if (currentUser.email !== SUPER_ADMIN_EMAIL) {
      return NextResponse.json({ error: '权限不足' }, { status: 403 });
    }

    // 获取所有用户
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        name: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ users });

  } catch (error) {
    console.error('获取用户列表失败:', error);
    return NextResponse.json({ 
      error: '获取用户列表失败' 
    }, { status: 500 });
  }
} 