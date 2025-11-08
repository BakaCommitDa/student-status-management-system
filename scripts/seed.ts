import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';

// 加载环境变量
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('开始初始化数据库...');

  // 创建管理员账号
  const admin = await prisma.adminaccount.upsert({
    where: { id: 'admin001' },
    update: {},
    create: {
      id: 'admin001',
      password: 'admin123',
      role: 'admin'
    }
  });
  console.log('管理员账号创建成功:', admin);

  // 创建测试学生账号
  const student1 = await prisma.studentaccount.upsert({
    where: { id: '2021001' },
    update: {},
    create: {
      id: '2021001',
      password: '123456',
      role: 'student'
    }
  });

  const studentPersonal1 = await prisma.studentpersonal.upsert({
    where: { id: '2021001' },
    update: {},
    create: {
      id: '2021001',
      academicStatus: '在读',
      gpa: 3.8,
      intellectualScore: 85,
      totalCredits: 120,
      retakeStatus: '无'
    }
  });

  // 添加选修课程
  await prisma.studentselectedcourse.createMany({
    data: [
      {
        studentId: '2021001',
        courseName: '高等数学',
        courseType: '必修',
        courseCategory: '理工类',
        credits: 4
      },
      {
        studentId: '2021001',
        courseName: '大学英语',
        courseType: '必修',
        courseCategory: '人文类',
        credits: 3
      },
      {
        studentId: '2021001',
        courseName: '计算机基础',
        courseType: '选修',
        courseCategory: '科技类',
        credits: 2
      },
      {
        studentId: '2021001',
        courseName: '艺术欣赏',
        courseType: '选修',
        courseCategory: '人文类',
        credits: 1
      }
    ]
  });

  console.log('测试数据创建完成！');
  console.log('管理员账号: admin001, 密码: admin123');
  console.log('学生账号: 2021001, 密码: 123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
