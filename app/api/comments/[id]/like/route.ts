import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    const commentId = params.id;

    if (!userId) {
      return NextResponse.json({ error: '用户未登录' }, { status: 401 });
    }

    // 检查评论是否存在
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      return NextResponse.json({ error: '评论不存在' }, { status: 404 });
    }

    // 检查是否已经点赞
    const existingLike = await prisma.commentLike.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId,
        },
      },
    });

    if (existingLike) {
      // 如果已经点赞，则取消点赞
      await prisma.commentLike.delete({
        where: {
          userId_commentId: {
            userId,
            commentId,
          },
        },
      });

      return NextResponse.json({ 
        message: '取消点赞成功',
        liked: false
      });
    } else {
      // 如果未点赞，则添加点赞
      await prisma.commentLike.create({
        data: {
          userId,
          commentId,
        },
      });

      return NextResponse.json({ 
        message: '点赞成功',
        liked: true
      });
    }

  } catch (error) {
    console.error('评论点赞错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
} 