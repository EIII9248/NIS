import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

// 获取家长交流帖子详情
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const postId = params.id;

    const post = await prisma.parentPost.findUnique({
      where: { id: postId },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            userType: true
          }
        },
        school: {
          select: {
            id: true,
            name: true,
            nameEn: true,
            abbreviation: true
          }
        },
        parentLikes: {
          select: {
            userId: true
          }
        },
        _count: {
          select: {
            parentComments: true,
            parentLikes: true
          }
        }
      }
    });

    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({ post });

  } catch (error) {
    console.error('获取家长交流帖子详情错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 