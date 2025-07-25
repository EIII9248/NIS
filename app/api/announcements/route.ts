import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 获取公告列表
export async function GET(request: NextRequest) {
  try {
    // 获取用户信息（如果已登录）
    const authHeader = request.headers.get('authorization');
    let userSchool = null;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.substring(7);
        const decoded = jwt.verify(token, JWT_SECRET) as any;
        const userId = decoded.userId;
        
        const user = await prisma.user.findUnique({
          where: { id: userId },
          include: { school: true },
        });
        
        if (user?.school?.abbreviation) {
          userSchool = user.school.abbreviation;
        } else if (user?.email) {
          // 根据邮箱域名推断学校
          const emailDomain = user.email.split('@')[1];
          if (emailDomain) {
            // 映射邮箱域名到学校缩写
            const domainToSchool: { [key: string]: string } = {
              'nis.ac.th': 'NIS',
              'cmis.ac.th': 'CMIS',
              'pis.ac.th': 'PIS',
              'ptis.ac.th': 'PTIS',
              'list.ac.th': 'LIST',
              'mbis.ac.th': 'MBIS',
              'apis.ac.th': 'APIS',
              'cdsc.ac.th': 'CDSC',
              'cmmis.ac.th': 'CMMIS',
              'gisthailand.org': 'GIS',
              'varee.ac.th': 'VIS',
              'dara.ac.th': 'DA',
              'montfort.ac.th': 'MC',
              'sacredheart.ac.th': 'SHC',
              'prc.ac.th': 'PRC',
              'cmcs.ac.th': 'CMCS',
              'cmips.ac.th': 'CMIPS',
              'siscm.ac.th': 'SISCM',
              'ucis.ac.th': 'UCIS',
              'panyaden.ac.th': 'PIS'
            };
            userSchool = domainToSchool[emailDomain] || null;
          }
        }
      } catch (error) {
        // Token无效，继续执行
      }
    }

    // 构建查询条件
    const whereCondition: any = {
      isActive: true,
    };

    // 如果用户有学校，只显示面向该学校或全部学校的公告
    if (userSchool) {
      whereCondition.OR = [
        { targetSchool: 'ALL' },
        { targetSchool: userSchool },
      ];
    }

    const announcements = await prisma.announcement.findMany({
      where: whereCondition,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 10, // 只获取最新的10条公告
    });

    return NextResponse.json({ announcements });
  } catch (error) {
    console.error('获取公告失败:', error);
    return NextResponse.json({ error: '获取公告失败' }, { status: 500 });
  }
}

// 创建新公告（仅管理员）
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

    // 检查用户是否为管理员
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: '权限不足，需要管理员权限' }, { status: 403 });
    }

    const { title, content, type = 'GENERAL', targetSchool = 'ALL' } = await request.json();

    if (!title || !content) {
      return NextResponse.json({ error: '标题和内容不能为空' }, { status: 400 });
    }

    const announcement = await prisma.announcement.create({
      data: {
        title,
        content,
        type,
        targetSchool,
        authorId: userId,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
    });

    return NextResponse.json({ announcement });
  } catch (error) {
    console.error('创建公告失败:', error);
    return NextResponse.json({ error: '创建公告失败' }, { status: 500 });
  }
} 