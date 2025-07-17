import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

// 删除帖子
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await request.json();
    const postId = params.id;

    if (!userId) {
      return NextResponse.json(
        { error: '用户未登录' },
        { status: 401 }
      );
    }

    // 查找帖子
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: { author: true }
    });

    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    // 检查是否是帖子作者
    if (post.authorId !== userId) {
      return NextResponse.json(
        { error: '只有帖子作者才能删除帖子' },
        { status: 403 }
      );
    }

    // 删除帖子的所有相关数据（评论、点赞）
    await prisma.$transaction([
      prisma.comment.deleteMany({
        where: { postId }
      }),
      prisma.like.deleteMany({
        where: { postId }
      }),
      prisma.post.delete({
        where: { id: postId }
      })
    ]);

    return NextResponse.json({
      message: '帖子删除成功'
    });

  } catch (error) {
    console.error('删除帖子错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 