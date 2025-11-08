import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'course-catalog.json');

async function ensureCatalogFile() {
  try {
    await fs.access(dataFilePath);
  } catch {
    const seed = [
      { id: 'C001', courseName: '艺术欣赏', courseType: '选修', courseCategory: '人文类', credits: 2 },
      { id: 'C002', courseName: '大学英语', courseType: '选修', courseCategory: '人文类', credits: 3 },
      { id: 'C003', courseName: 'Python编程基础', courseType: '选修', courseCategory: '科技类', credits: 2 },
      { id: 'C004', courseName: '数据结构', courseType: '辅修', courseCategory: '理工类', credits: 3 },
      { id: 'C005', courseName: '线性代数', courseType: '辅修', courseCategory: '理工类', credits: 3 },
      { id: 'C006', courseName: '摄影基础', courseType: '选修', courseCategory: '艺术类', credits: 2 },
      { id: 'C007', courseName: 'Web前端入门', courseType: '二专', courseCategory: '科技类', credits: 3 },
      { id: 'C008', courseName: '现代汉语', courseType: '选修', courseCategory: '人文类', credits: 2 }
    ];
    await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
    await fs.writeFile(dataFilePath, JSON.stringify(seed, null, 2), 'utf-8');
  }
}

async function readCatalog() {
  await ensureCatalogFile();
  const content = await fs.readFile(dataFilePath, 'utf-8');
  return JSON.parse(content);
}

export async function GET(_request: NextRequest) {
  const courses = await readCatalog();
  return NextResponse.json({ courses });
}
