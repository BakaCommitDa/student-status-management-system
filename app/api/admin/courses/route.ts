import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'course-catalog.json');

async function ensureFile() {
  try { await fs.access(dataFilePath); } catch { await fs.mkdir(path.dirname(dataFilePath), { recursive: true }); await fs.writeFile(dataFilePath, '[]', 'utf-8'); }
}

async function readCourses() {
  await ensureFile();
  const raw = await fs.readFile(dataFilePath, 'utf-8');
  return JSON.parse(raw || '[]');
}

async function writeCourses(courses: any[]) {
  await fs.writeFile(dataFilePath, JSON.stringify(courses, null, 2), 'utf-8');
}

export async function GET() {
  const courses = await readCourses();
  return NextResponse.json({ courses });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { courseName, courseType, courseCategory, credits } = body;
    if (!courseName || !courseType || !courseCategory) {
      return NextResponse.json({ error: '参数不完整' }, { status: 400 });
    }
    const courses = await readCourses();
    const id = `C${Date.now()}`;
    const newCourse = { id, courseName, courseType, courseCategory, credits: Number(credits) || 2 };
    courses.push(newCourse);
    await writeCourses(courses);
    return NextResponse.json({ success: true, course: newCourse });
  } catch (e) {
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { id } = body as { id?: string };
    const url = new URL(request.url);
    const idFromQuery = url.searchParams.get('id') || undefined;
    const targetId = id || idFromQuery;

    if (!targetId) {
      return NextResponse.json({ error: '缺少课程ID' }, { status: 400 });
    }

    const courses = await readCourses();
    const idx = courses.findIndex((c: any) => c.id === targetId);
    if (idx === -1) {
      return NextResponse.json({ error: '课程不存在' }, { status: 404 });
    }

    const removed = courses.splice(idx, 1)[0];
    await writeCourses(courses);

    // 同步删除所有学生该选修课的选课记录
    const prisma = new PrismaClient();
    // 为兼容本项目其他路由，按需设置数据库连接字符串
    if (!process.env.DATABASE_URL) {
      process.env.DATABASE_URL = "mysql://root:3456789@localhost:3306/student-status-management-system";
    }
    const deleteResult = await prisma.studentselectedcourse.deleteMany({
      where: {
        courseName: removed.courseName,
        courseType: removed.courseType,
        courseCategory: removed.courseCategory,
      },
    });

    return NextResponse.json({ success: true, removed, removedSelections: deleteResult.count });
  } catch (e) {
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
