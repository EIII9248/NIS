import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 获取家长交流帖子列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const schoolId = searchParams.get('schoolId');
    const category = searchParams.get('category');

    const where: any = {};
    
    if (schoolId && schoolId !== 'all') {
      where.schoolId = schoolId;
    }
    
    if (category && category !== 'all') {
      where.category = category;
    }

    const posts = await prisma.parentPost.findMany({
      where,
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
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ posts });

  } catch (error) {
    console.error('获取家长交流帖子错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

// 创建家长交流帖子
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

    const { title, content, schoolId, category, originalLanguage = 'zh' } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: '用户未登录' }, { status: 401 });
    }

    if (!title || !content || !schoolId) {
      return NextResponse.json(
        { error: '标题、内容和学校为必填项' },
        { status: 400 }
      );
    }

    // 检查学校是否存在
    const school = await prisma.school.findUnique({
      where: { id: schoolId }
    });

    if (!school) {
      return NextResponse.json(
        { error: '学校不存在' },
        { status: 404 }
      );
    }

    // 创建帖子
    const post = await prisma.parentPost.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        originalLanguage,
        authorId: userId,
        schoolId,
        category: category || 'GENERAL'
      },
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
        }
      }
    });

    return NextResponse.json({
      message: '帖子发布成功',
      post
    });

  } catch (error) {
    console.error('创建家长交流帖子错误:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
} 