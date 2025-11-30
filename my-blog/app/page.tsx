// app/page.tsx
import { supabase } from '@/lib/supabase'
import { Post } from '@/lib/types'
import Link from 'next/link'

export default async function Home() {
  // 1. 获取数据，并强制告诉 TS 返回的数据是 Post 数组
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching posts:", error);
    return <div>Error loading posts.</div>
  }

  // 这里做个类型断言，或者直接使用 data
  const posts = data as Post[];

  return (
    <main className="max-w-2xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-8">我的 TypeScript 博客</h1>
      
      <div className="space-y-4">
        {posts?.map((post) => (
          <div key={post.id} className="border p-4 rounded hover:bg-gray-50 transition">
            <Link href={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold text-blue-600">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-500 text-sm">
              发布于: {new Date(post.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}