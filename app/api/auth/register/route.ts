import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// 设置环境变量
process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { studentId, password, academicStatus } = await request.json();

    // 检查学号是否已存在
    const existingStudent = await prisma.studentaccount.findUnique({
      where: { id: studentId }
    });

    if (existingStudent) {
      return NextResponse.json({ error: '学号已存在' }, { status: 400 });
    }

    // 创建学生账号
    const studentAccount = await prisma.studentaccount.create({
      data: {
        id: studentId,
        password: password,
        role: 'student'
      }
    });

    // 创建学生个人信息
    // 学绩点、智育分数、取得学分数、补考重读情况由管理员设置，注册时默认为0或"无"
    const studentPersonal = await prisma.studentpersonal.create({
      data: {
        id: studentId,
        academicStatus: academicStatus || '在读',
        gpa: 0,
        intellectualScore: 0,
        totalCredits: 0,
        retakeStatus: '无'
      }
    });

    return NextResponse.json({
      success: true,
      message: '注册成功',
      user: {
        id: studentAccount.id,
        role: 'student',
        personalInfo: studentPersonal
      }
    });
  } catch (error) {
    console.error('注册错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
