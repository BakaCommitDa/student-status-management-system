import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 获取路径名
  const path = request.nextUrl.pathname;
  
  // 公开路径（不需要认证）
  const publicPaths = ['/', '/student/register'];
  
  // 如果访问的是公开路径，直接放行
  if (publicPaths.includes(path)) {
    return NextResponse.next();
  }
  
  // 检查学生页面访问权限
  if (path.startsWith('/student/')) {
    const studentId = request.cookies.get('studentId')?.value;
    if (!studentId) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
  
  // 检查管理员页面访问权限
  if (path.startsWith('/admin/')) {
    const adminId = request.cookies.get('adminId')?.value;
    if (!adminId) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * 匹配所有路径除了:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
