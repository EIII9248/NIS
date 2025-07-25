import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 发送消息给招生办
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

    const { subject, content, schoolId } = await request.json();

    if (!subject || !content || !schoolId) {
      return NextResponse.json({ error: '主题、内容和学校ID不能为空' }, { status: 400 });
    }

    // 检查学校是否存在
    const school = await prisma.school.findUnique({
      where: { id: schoolId },
    });

    if (!school) {
      return NextResponse.json({ error: '学校不存在' }, { status: 404 });
    }

    // 创建消息
    const message = await prisma.admissionMessage.create({
      data: {
        subject,
        content,
        senderId: userId,
        schoolId,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            username: true,
            email: true,
          },
        },
        school: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          },
        },
      },
    });

    return NextResponse.json({ 
      message: '消息发送成功',
      data: message
    });

  } catch (error) {
    console.error('发送招生办消息失败:', error);
    return NextResponse.json({ 
      error: '发送消息失败，请稍后重试' 
    }, { status: 500 });
  }
}

// 获取用户发送的消息
export async function GET(request: NextRequest) {
  try {
    // 验证用户身份
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: '未授权访问' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const userId = decoded.userId;

    // 获取用户发送的消息
    const messages = await prisma.admissionMessage.findMany({
      where: { senderId: userId },
      include: {
        school: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ messages });

  } catch (error) {
    console.error('获取招生办消息失败:', error);
    return NextResponse.json({ 
      error: '获取消息失败，请稍后重试' 
    }, { status: 500 });
  }
} 