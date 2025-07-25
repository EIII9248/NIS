import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

// 获取帖子的评论
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const postId = params.id;

    // 递归函数：获取评论的所有回复
    const getCommentWithReplies = async (commentId: string): Promise<any> => {
      const comment = await prisma.comment.findUnique({
        where: { id: commentId },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              userType: true
            }
          },
          likes: {
            select: {
              userId: true
            }
          },
          _count: {
            select: {
              likes: true,
              replies: true
            }
          }
        }
      });

      if (!comment) return null;

      // 获取直接回复
      const directReplies = await prisma.comment.findMany({
        where: { parentId: commentId },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              userType: true
            }
          },
          likes: {
            select: {
              userId: true
            }
          },
          _count: {
            select: {
              likes: true,
              replies: true
            }
          }
        },
        orderBy: {
          createdAt: 'asc'
        }
      });

      // 递归获取每个回复的子回复
      const repliesWithChildren = await Promise.all(
        directReplies.map(async (reply) => {
          const children = await getCommentWithReplies(reply.id);
          return {
            ...reply,
            replies: children?.replies || []
          };
        })
      );

      return {
        ...comment,
        replies: repliesWithChildren
      };
    };

    // 获取顶级评论
    const topLevelComments = await prisma.comment.findMany({
      where: { 
        postId,
        parentId: null // 只获取顶级评论
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // 为每个顶级评论获取完整的回复树
    const comments = await Promise.all(
      topLevelComments.map(comment => getCommentWithReplies(comment.id))
    );

    return NextResponse.json({ comments });

  } catch (error) {
    console.error('获取评论错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

// 添加评论
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { content, authorId } = await request.json();
    const postId = params.id;

    if (!authorId) {
      return NextResponse.json(
        { error: '用户未登录' },
        { status: 401 }
      );
    }

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: '评论内容不能为空' },
        { status: 400 }
      );
    }

    // 检查帖子是否存在
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    // 检查是否为每日首次评论
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const user = await prisma.user.findUnique({
      where: { id: authorId },
      select: {
        id: true,
        lastCommentDate: true,
        experience: true
      }
    });

    let experienceGained = 0;
    let isFirstCommentOfDay = false;

    if (user) {
      const lastCommentDate = user.lastCommentDate;
      if (!lastCommentDate || lastCommentDate < today) {
        // 这是今天的第一次评论
        isFirstCommentOfDay = true;
        experienceGained = 3;
        
        // 更新用户经验值和最后评论日期
        await prisma.user.update({
          where: { id: authorId },
          data: {
            experience: {
              increment: 3
            },
            lastCommentDate: new Date()
          }
        });
      }
    }

    // 创建评论
    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        authorId,
        postId
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            userType: true
          }
        }
      }
    });

    return NextResponse.json({
      message: '评论成功',
      comment,
      experienceGained,
      isFirstCommentOfDay
    });

  } catch (error) {
    console.error('添加评论错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 