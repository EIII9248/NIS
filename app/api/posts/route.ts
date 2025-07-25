import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

// 验证用户是否有发帖权限
async function validatePostingPermission(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    return { allowed: false, reason: '用户不存在' };
  }

  // 检查邮箱是否验证
  if (!user.isEmailVerified) {
    return { allowed: false, reason: '邮箱未验证' };
  }

  // 管理员可以发帖
  if (user.role === 'ADMIN') {
    return { allowed: true };
  }

  // 检查用户类型
  if (user.userType === 'GUEST') {
    return { allowed: false, reason: '访客用户无法发帖' };
  }

  // 检查邮箱后缀（学校成员或家长都可以发帖）
  if (user.userType === 'SCHOOL_MEMBER' && !user.email.endsWith('@nis.ac.th')) {
    return { allowed: false, reason: '只有学校邮箱用户才能发帖' };
  }

  return { allowed: true };
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, categoryId, authorId, isAnonymous, media } = await request.json();

    // 验证发帖权限
    const permission = await validatePostingPermission(authorId);
    if (!permission.allowed) {
      return NextResponse.json(
        { error: permission.reason },
        { status: 403 }
      );
    }

    // 创建帖子
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId,
        categoryId: categoryId || null,
        published: true,
        isAnonymous: isAnonymous || false,
        media: media || null,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            userType: true,
            email: true
          }
        },
        category: true
      }
    });

    return NextResponse.json({
      message: '发帖成功',
      post
    });

  } catch (error) {
    console.error('发帖错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const categoryId = searchParams.get('categoryId');

    const where = {
      published: true,
      ...(categoryId && { categoryId })
    };

    const posts = await prisma.post.findMany({
      where,
      select: {
        id: true,
        title: true,
        content: true,
        isAnonymous: true,
        media: true,
        createdAt: true,
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            userType: true,
            role: true
          }
        },
        category: true,
        likes: {
          select: {
            userId: true
          }
        },
        _count: {
          select: {
            comments: true,
            likes: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      skip: (page - 1) * limit,
      take: limit
    });

    const total = await prisma.post.count({ where });

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('获取帖子错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 