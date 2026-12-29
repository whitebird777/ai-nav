// 数据查询函数 — 从 Supabase 获取工具和分类

import { supabase } from './supabase'
import type { Tool, Category, ToolWithCategory } from './types'

// ==================== 分类 ====================

export async function getCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true })

    // Supabase 不可用（域名失效/网络/表问题）时返回空数据，不崩构建
    if (error) {
      console.warn('getCategories: returning empty,', error.message)
      return []
    }
    return data || []
  } catch (e) {
    console.warn('getCategories: returning empty,', e)
    return []
  }
}

// ==================== 工具 ====================

export async function getTools(options?: {
  category?: string
  search?: string
  featured?: boolean
}): Promise<ToolWithCategory[]> {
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
    console.warn('getTools: returning empty,', error.message)
    return []
  }

  return (data || []).map((item) => {
    const tool = item as unknown as Tool
    const cat = (item as Record<string, unknown>).categories as Record<string, string | null> | null
    return {
      ...tool,
      category_name: cat?.name ?? '',
      category_name_en: cat?.name_en ?? null,
      category_slug: cat?.slug ?? '',
    } satisfies ToolWithCategory
  })
  } catch (e) {
    console.warn('getTools: returning empty,', e)
    return []
  }
}

export async function getToolBySlug(
  slug: string
): Promise<ToolWithCategory | null> {
  try {
  const { data, error } = await supabase
    .from('tools')
    .select('*, categories!inner(name, name_en, slug)')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // not found
    console.warn('getToolBySlug: returning null,', error.message)
    return null
  }

  const tool = data as unknown as Tool
  const cat = (data as Record<string, unknown>).categories as Record<string, string | null> | null
  return {
    ...tool,
    category_name: cat?.name ?? '',
    category_name_en: cat?.name_en ?? null,
    category_slug: cat?.slug ?? '',
  } satisfies ToolWithCategory
  } catch (e) {
    console.warn('getToolBySlug: returning null,', e)
    return null
  }
}

export async function getToolSlugs(): Promise<string[]> {
  try {
    const { data, error } = await supabase.from('tools').select('slug')
    if (error) {
      console.warn('getToolSlugs: returning empty,', error.message)
      return []
    }
    return (data || []).map((t: { slug: string }) => t.slug)
  } catch (e) {
    console.warn('getToolSlugs: returning empty,', e)
    return []
  }
}

export async function getCategorySlugs(): Promise<string[]> {
  try {
    const { data, error } = await supabase.from('categories').select('slug')
    if (error) {
      console.warn('getCategorySlugs: returning empty,', error.message)
      return []
    }
    return (data || []).map((c: { slug: string }) => c.slug)
  } catch (e) {
    console.warn('getCategorySlugs: returning empty,', e)
    return []
  }
}
