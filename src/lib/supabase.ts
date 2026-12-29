import { createClient } from '@supabase/supabase-js'

// 环境变量缺失时用占位值，避免 createClient 在构建期直接抛错；
// 真正的查询失败由各数据函数捕获并返回空数据兜底。
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

// Supabase 域名失效/网络不通时给请求设超时，避免构建长时间挂起。
const fetchWithTimeout: typeof fetch = (input, init) =>
  fetch(input, {
    ...init,
    signal: init?.signal ?? AbortSignal.timeout(8000),
  })

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: { fetch: fetchWithTimeout },
})
