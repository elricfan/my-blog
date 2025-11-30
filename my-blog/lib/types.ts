// lib/types.ts

// 定义文章的数据结构，要和你 Supabase 里的表结构一致
export interface Post {
  id: number;          // 你的 id 是 int8，这里用 number
  created_at: string;  // 时间通常返回字符串
  title: string;
  content: string;
}