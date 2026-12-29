// 数据查询函数 — 优先从 Supabase 获取工具和分类；
// Supabase 不可用（项目暂停/域名失效/网络错误）或返回空数据时，
// 回退到仓库种子 SQL 生成的静态数据（fallback-data.ts），避免首页空白。

import { supabase } from './supabase'
import {
  fallbackCategories,
  fallbackTools,
  fallbackToolDescriptions,
} from './fallback-data'
import type { Tool, Category, ToolWithCategory } from './types'

// Supabase 失败后 5 分钟内不再重复请求，避免构建时每个页面都等一次超时；
// 过期后自动重试，数据库恢复即可切回。
let supabaseDownUntil = 0
function supabaseDown(): boolean {
  return Date.now() < supabaseDownUntil
}
function markSupabaseDown(): void {
  supabaseDownUntil = Date.now() + 5 * 60 * 1000
}

function withCategory(item: Record<string, unknown>): ToolWithCategory {
  const tool = item as unknown as Tool
  const cat = item.categories as Record<string, string | null> | null
  return {
    ...tool,
    category_name: cat?.name ?? '',
    category_name_en: cat?.name_en ?? null,
    category_slug: cat?.slug ?? '',
  } satisfies ToolWithCategory
}

function fallbackFiltered(options?: {
  category?: string
  search?: string
  featured?: boolean
}): ToolWithCategory[] {
  let result = [...fallbackTools]
  if (options?.category) {
    result = result.filter((t) => t.category_slug === options.category)
  }
  if (options?.search) {
    const q = options.search.toLowerCase()
    result = result.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.description_en ?? '').toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    )
  }
  if (options?.featured) {
    result = result.filter((t) => t.featured)
  }
  // 精选工具排前面，其余保持种子数据顺序
  return result.sort((a, b) => Number(b.featured) - Number(a.featured))
}

function fallbackBySlug(slug: string): ToolWithCategory | null {
  const tool = fallbackTools.find((t) => t.slug === slug)
  if (!tool) return null
  const long = fallbackToolDescriptions[slug]
  return long ? { ...tool, ...long } : tool
}

// ==================== 分类 ====================

export async function getCategories(): Promise<Category[]> {
  if (supabaseDown()) return fallbackCategories
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      markSupabaseDown()
    console.warn('getCategories: using static fallback,', error.message)
      return fallbackCategories
    }
    if (!data || data.length === 0) {
      markSupabaseDown()
      return fallbackCategories
    }
    return data
  } catch (e) {
    markSupabaseDown()
    console.warn('getCategories: using static fallback,', e)
    return fallbackCategories
  }
}

// ==================== 工具 ====================

export async function getTools(options?: {
  category?: string
  search?: string
  featured?: boolean
}): Promise<ToolWithCategory[]> {
  if (supabaseDown()) return fallbackFiltered(options)
  try {
    let query = supabase
      .from('tools')
      .select('*, categories!inner(name, name_en, slug)')
      .order('created_at', { ascending: false })

    if (options?.category) {
      query = query.eq('categories.slug', options.category)
    }
    if (options?.search) {
      // 搜索工具名、描述、标签
      query = query.or(
        `name.ilike.%${options.search}%,description.ilike.%${options.search}%,description_en.ilike.%${options.search}%`
      )
    }
    if (options?.featured) {
      query = query.eq('featured', true)
    }

    const { data, error } = await query

    if (error) {
      markSupabaseDown()
    console.warn('getTools: using static fallback,', error.message)
      return fallbackFiltered(options)
    }

    const tools = (data || []).map((item) =>
      withCategory(item as Record<string, unknown>)
    )
    // 数据库返回空（项目被回收/表被清空）时同样兜底；
    // 带搜索条件时空结果可能是真的没搜到，不强行塞数据。
    if (tools.length === 0 && !options?.search) {
      markSupabaseDown()
      return fallbackFiltered(options)
    }
    return tools
  } catch (e) {
    markSupabaseDown()
    console.warn('getTools: using static fallback,', e)
    return fallbackFiltered(options)
  }
}

export async function getToolBySlug(
  slug: string
): Promise<ToolWithCategory | null> {
  if (supabaseDown()) return fallbackBySlug(slug)
  try {
    const { data, error } = await supabase
      .from('tools')
      .select('*, categories!inner(name, name_en, slug)')
      .eq('slug', slug)
      .single()

    if (error) {
      // 数据库正常但确实没有这个工具时，先看静态数据里有没有；
      // 只有非 not-found 错误才判定 Supabase 不可用并熔断。
      if (error.code !== 'PGRST116') markSupabaseDown()
    console.warn('getToolBySlug: using static fallback,', error.message)
      return fallbackBySlug(slug)
    }

    return withCategory(data as Record<string, unknown>)
  } catch (e) {
    markSupabaseDown()
    console.warn('getToolBySlug: using static fallback,', e)
    return fallbackBySlug(slug)
  }
}

export async function getToolSlugs(): Promise<string[]> {
  if (supabaseDown()) return fallbackTools.map((t) => t.slug)
  try {
    const { data, error } = await supabase.from('tools').select('slug')
    if (error) {
      markSupabaseDown()
    console.warn('getToolSlugs: using static fallback,', error.message)
      return fallbackTools.map((t) => t.slug)
    }
    const slugs = (data || []).map((t: { slug: string }) => t.slug)
    if (slugs.length === 0) {
      markSupabaseDown()
      return fallbackTools.map((t) => t.slug)
    }
    return slugs
  } catch (e) {
    markSupabaseDown()
    console.warn('getToolSlugs: using static fallback,', e)
    return fallbackTools.map((t) => t.slug)
  }
}

export async function getCategorySlugs(): Promise<string[]> {
  if (supabaseDown()) return fallbackCategories.map((c) => c.slug)
  try {
    const { data, error } = await supabase.from('categories').select('slug')
    if (error) {
      markSupabaseDown()
    console.warn('getCategorySlugs: using static fallback,', error.message)
      return fallbackCategories.map((c) => c.slug)
    }
    const slugs = (data || []).map((c: { slug: string }) => c.slug)
    if (slugs.length === 0) {
      markSupabaseDown()
      return fallbackCategories.map((c) => c.slug)
    }
    return slugs
  } catch (e) {
    markSupabaseDown()
    console.warn('getCategorySlugs: using static fallback,', e)
    return fallbackCategories.map((c) => c.slug)
  }
}
