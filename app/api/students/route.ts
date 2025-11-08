import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// 设置环境变量
process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";

const prisma = new PrismaClient();

// 获取所有学生信息
export async function GET(request: NextRequest) {
  try {
    console.log('开始获取学生信息...');
    const students = await prisma.studentpersonal.findMany({
      include: {
        studentaccount: true,
        studentselectedcourse: true
      }
    });

    console.log('找到学生数量:', students.length);
    console.log('学生列表:', students.map(s => ({ id: s.id, academicStatus: s.academicStatus })));

    return NextResponse.json({ students });
  } catch (error) {
    console.error('获取学生信息错误:', error);
    console.error('错误详情:', error instanceof Error ? error.message : '未知错误');
    console.error('错误堆栈:', error instanceof Error ? error.stack : '无堆栈信息');
    return NextResponse.json({ 
      error: '服务器错误',
      details: error instanceof Error ? error.message : '未知错误'
    }, { status: 500 });
  }
}

// 创建新学生
export async function POST(request: NextRequest) {
  try {
    const { studentId, password, academicStatus, gpa, intellectualScore, totalCredits, retakeStatus } = await request.json();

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
    const studentPersonal = await prisma.studentpersonal.create({
      data: {
        id: studentId,
        academicStatus: academicStatus || '在读',
        gpa: parseFloat(gpa) || 0,
        intellectualScore: parseFloat(intellectualScore) || 0,
        totalCredits: parseInt(totalCredits) || 0,
        retakeStatus: retakeStatus || '无'
      }
    });

    return NextResponse.json({
      success: true,
      message: '学生信息创建成功',
      student: {
        account: studentAccount,
        personal: studentPersonal
      }
    });
  } catch (error) {
    console.error('创建学生信息错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
