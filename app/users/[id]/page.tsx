import Link from 'next/link';

async function getUser(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  
  if (!res.ok) {
    return null;
  }
  
  return res.json();
}

// 在 Next.js 15+ 中，params 是一个 Promise，需要 await
export default async function UserDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-500">用户未找到</h1>
        <Link href="/users" className="text-blue-500 hover:underline mt-4 inline-block">
          返回用户列表
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/users" className="text-blue-500 hover:underline mb-6 inline-block">
        ← 返回用户列表
      </Link>
      
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-500">ID: {id}</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700">
          <div className="flex border-b pb-2">
            <span className="font-semibold w-24">用户名:</span>
            <span>{user.username}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-24">邮箱:</span>
            <span>{user.email}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-24">电话:</span>
            <span>{user.phone}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-24">网站:</span>
            <span>{user.website}</span>
          </div>
          <div className="flex">
            <span className="font-semibold w-24">公司:</span>
            <span>{user.company.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
