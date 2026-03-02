import Link from 'next/link';
import { Card , CardContent, CardHeader, CardTitle, CardDescription} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
// 这是一个服务端组件 (Server Component)
// 注意：这里不需要 'use client'，因为它在服务器端运行

async function getUsers() {
  // 模拟从接口获取数据
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  
  if (!res.ok) {
    throw new Error('获取数据失败');
  }
  
  return res.json();
}

export default async function UsersPage() {
  // 直接 await 获取数据，不需要 useEffect，不需要 loading 状态位
  const users = await getUsers();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">用户列表 (SSR 渲染)</h1>
      <ul className="space-y-2">
        {users.map((user: any) => (
          <li key={user.id}>
            <Link 
              href={`/users/${user.id}`}
              className="block p-4 border rounded shadow-sm hover:bg-gray-50 transition-colors"
            >
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}