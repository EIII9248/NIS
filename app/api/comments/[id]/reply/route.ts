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

    const parentCommentId = params.id;
    const { content } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: '用户未登录' }, { status: 401 });
    }

    if (!content || content.trim().length === 0) {
      return NextResponse.json({ error: '回复内容不能为空' }, { status: 400 });
    }

    // 检查父评论是否存在
    const parentComment = await prisma.comment.findUnique({
      where: { id: parentCommentId },
      include: { post: true },
    });

    if (!parentComment) {
      return NextResponse.json({ error: '父评论不存在' }, { status: 404 });
    }

    // 创建回复
    const reply = await prisma.comment.create({
      data: {
        content: content.trim(),
        authorId: userId,
        postId: parentComment.postId,
        parentId: parentCommentId,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            userType: true,
          },
        },
      },
    });

    return NextResponse.json({
      message: '回复成功',
      reply,
    });

  } catch (error) {
    console.error('评论回复错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
} 