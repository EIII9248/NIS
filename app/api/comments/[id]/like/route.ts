import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const commentId = params.id;
    
    // 从请求头获取token
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any;
    const userId = decoded.userId;

    // 检查评论是否存在
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        likes: {
          where: { userId }
        }
      }
    });

    if (!comment) {
      return NextResponse.json({ error: '评论不存在' }, { status: 404 });
    }

    // 检查是否已经点赞
    const existingLike = comment.likes[0];

    if (existingLike) {
      // 取消点赞
      await prisma.commentLike.delete({
        where: { id: existingLike.id }
      });

      return NextResponse.json({ 
        message: '取消点赞成功',
        liked: false
      });
    } else {
      // 添加点赞
      await prisma.commentLike.create({
        data: {
          userId,
          commentId
        }
      });

      return NextResponse.json({ 
        message: '点赞成功',
        liked: true
      });
    }
  } catch (error) {
    console.error('评论点赞操作失败:', error);
    return NextResponse.json({ error: '操作失败' }, { status: 500 });
  }
} 