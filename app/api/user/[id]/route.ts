import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;
    
    // 获取当前用户信息（从请求头或查询参数）
    const currentUserId = request.nextUrl.searchParams.get('currentUserId');
    const currentUserRole = request.nextUrl.searchParams.get('currentUserRole');

    // 获取用户信息
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        bio: true,
        userType: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: '用户不存在' }, { status: 404 });
    }

    // 构建帖子查询条件
    const postWhere: any = { authorId: userId };
    
    // 如果不是查看自己的主页，且当前用户不是管理员，则隐藏匿名帖子
    if (currentUserId !== userId && currentUserRole !== 'ADMIN') {
      postWhere.isAnonymous = false;
    }

    // 获取用户发布的帖子
    const posts = await prisma.post.findMany({
      where: postWhere,
      select: {
        id: true,
        title: true,
        content: true,
        isAnonymous: true,
        createdAt: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      user,
      posts,
    });

  } catch (error) {
    console.error('获取用户信息失败:', error);
    return NextResponse.json({ 
      error: '获取用户信息失败' 
    }, { status: 500 });
  }
} 