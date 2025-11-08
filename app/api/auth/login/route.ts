import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// 设置环境变量
process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { id, password, role } = await request.json();

    if (role === 'student') {
      const student = await prisma.studentaccount.findUnique({
        where: { id },
        include: { studentpersonal: true }
      });

      if (!student || student.password !== password) {
        return NextResponse.json({ error: '学号或密码错误' }, { status: 401 });
      }

      return NextResponse.json({
        success: true,
        user: {
          id: student.id,
          role: 'student',
          personalInfo: student.studentpersonal
        }
      });
    } else if (role === 'admin') {
      const admin = await prisma.adminaccount.findUnique({
        where: { id }
      });

      if (!admin || admin.password !== password) {
        return NextResponse.json({ error: '管理员ID或密码错误' }, { status: 401 });
      }

      return NextResponse.json({
        success: true,
        user: {
          id: admin.id,
          role: 'admin'
        }
      });
    }

    return NextResponse.json({ error: '无效的角色' }, { status: 400 });
  } catch (error) {
    console.error('登录错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
