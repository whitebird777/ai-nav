// 静态兜底数据 — 由仓库 sql/02_seed.sql、sql/04_expand_tools.sql、
// sql/05_enrich_descriptions.sql、sql/07_i18n_en_descriptions.sql、
// sql/08_ai_entertainment.sql 生成。Supabase 不可用时使用，避免首页空白；
// Supabase 恢复后数据查询仍优先走数据库。重新生成时按上述 SQL 同步本文件。

import type { Category, ToolWithCategory } from './types'

export const fallbackCategories: Category[] = [
  {
    "id": "fallback-category-entertainment",
    "slug": "entertainment",
    "name": "AI 娱乐",
    "name_en": "AI Playground",
    "icon": "🎮",
    "sort_order": 0,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-chat",
    "slug": "chat",
    "name": "AI 聊天",
    "name_en": "AI Chat",
    "icon": "💬",
    "sort_order": 1,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-image",
    "slug": "image",
    "name": "AI 图像",
    "name_en": "AI Image",
    "icon": "🖼️",
    "sort_order": 2,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-video",
    "slug": "video",
    "name": "AI 视频",
    "name_en": "AI Video",
    "icon": "🎬",
    "sort_order": 3,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-writing",
    "slug": "writing",
    "name": "AI 写作",
    "name_en": "AI Writing",
    "icon": "✍️",
    "sort_order": 4,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-productivity",
    "slug": "productivity",
    "name": "AI 效率",
    "name_en": "AI Productivity",
    "icon": "⚡",
    "sort_order": 5,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-code",
    "slug": "code",
    "name": "AI 编程",
    "name_en": "AI Coding",
    "icon": "💻",
    "sort_order": 6,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-music",
    "slug": "music",
    "name": "AI 音乐",
    "name_en": "AI Music",
    "icon": "🎵",
    "sort_order": 7,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-ppt",
    "slug": "ppt",
    "name": "AI PPT",
    "name_en": "AI PPT",
    "icon": "📊",
    "sort_order": 8,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-search",
    "slug": "search",
    "name": "AI 搜索",
    "name_en": "AI Search",
    "icon": "🔍",
    "sort_order": 9,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-agent",
    "slug": "agent",
    "name": "AI Agent",
    "name_en": "AI Agent",
    "icon": "🤖",
    "sort_order": 10,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-translate",
    "slug": "translate",
    "name": "AI 翻译",
    "name_en": "AI Translate",
    "icon": "🌐",
    "sort_order": 11,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-office",
    "slug": "office",
    "name": "AI 办公",
    "name_en": "AI Office",
    "icon": "💼",
    "sort_order": 12,
    "created_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fallback-category-design",
    "slug": "design",
    "name": "AI 设计",
    "name_en": "AI Design",
    "icon": "🎨",
    "sort_order": 13,
    "created_at": "2026-01-01T00:00:00.000Z"
  }
]

export const fallbackTools: ToolWithCategory[] = [
  {
    "id": "fallback-tool-chatgpt",
    "slug": "chatgpt",
    "name": "ChatGPT",
    "description": "OpenAI 出品的智能对话助手，支持写作、编程、分析等多种任务。",
    "description_en": "OpenAI's flagship AI chat assistant, built on the GPT series of large language models. Supporting text conversations, code generation, image understanding, data analysis, and more, ChatGPT has become one of the most widely used AI products",
    "url": "https://chatgpt.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "多模态",
      "GPT"
    ],
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-midjourney",
    "slug": "midjourney",
    "name": "Midjourney",
    "description": "目前最流行的 AI 图像生成工具，艺术风格丰富。",
    "description_en": "Currently the world's most popular AI image generation tool, renowned for its unique artistic style and exceptionally high image quality.",
    "url": "https://www.midjourney.com",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "艺术"
    ],
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png",
    "pricing": "paid",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-sora",
    "slug": "sora",
    "name": "Sora",
    "description": "OpenAI 推出的文本生成视频工具，画质惊人。",
    "description_en": "OpenAI's text-to-video generation model, considered a landmark product in the AI video generation space. Sora can generate up to 60 seconds of high-quality video from text descriptions, with image fidelity, physical world understanding, and",
    "url": "https://sora.com",
    "category_id": "fallback-category-video",
    "tags": [
      "视频生成",
      "文本转视频"
    ],
    "logo_url": null,
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-notion-ai",
    "slug": "notion-ai",
    "name": "Notion AI",
    "description": "集成在 Notion 中的 AI 写作助手，帮你整理思路、改写内容。",
    "description_en": "An AI writing assistant integrated into the globally renowned note-taking and collaboration tool Notion, seamlessly embedding AI capabilities into the document editing workflow.",
    "url": "https://www.notion.so/product/ai",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "笔记",
      "文档"
    ],
    "logo_url": "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-cursor",
    "slug": "cursor",
    "name": "Cursor",
    "description": "基于 VS Code 的 AI 编程编辑器，深度集成 AI 辅助编程。",
    "description_en": "An AI-powered code editor deeply optimized for VS Code, and one of the most popular AI coding tools among developers today.",
    "url": "https://cursor.sh",
    "category_id": "fallback-category-code",
    "tags": [
      "编程",
      "IDE",
      "代码生成"
    ],
    "logo_url": null,
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-gamma",
    "slug": "gamma",
    "name": "Gamma",
    "description": "AI 驱动的演示文稿工具，输入一句话即可生成 PPT。",
    "description_en": "An AI-powered presentation and document creation tool with the tagline \"create presentations like chatting.\" Gamma combines AI capabilities with elegant design templates, allowing users to input a topic and quickly generate structured prese",
    "url": "https://gamma.app",
    "category_id": "fallback-category-productivity",
    "tags": [
      "PPT",
      "演示",
      "文档"
    ],
    "logo_url": null,
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 效率",
    "category_name_en": "AI Productivity",
    "category_slug": "productivity"
  },
  {
    "id": "fallback-tool-deepseek",
    "slug": "deepseek",
    "name": "DeepSeek",
    "description": "国产大模型，免费使用，中文理解能力强。",
    "description_en": "DeepSeek's domestically-produced large model, which has garnered worldwide attention for its powerful reasoning capabilities and completely free pricing.",
    "url": "https://chat.deepseek.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "国产",
      "免费"
    ],
    "logo_url": null,
    "pricing": "free",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-kling",
    "slug": "kling",
    "name": "可灵 Kling",
    "description": "快手的 AI 视频生成工具，效果惊艳。",
    "description_en": "Kuaishou's AI video generation tool, which has garnered widespread global attention in the AI video space for its astonishing video quality and physical realism.",
    "url": "https://kling.kuaishou.com",
    "category_id": "fallback-category-video",
    "tags": [
      "视频生成",
      "国产"
    ],
    "logo_url": null,
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-claude",
    "slug": "claude",
    "name": "Claude",
    "description": "Anthropic 开发的 AI 助手，擅长长文本理解和创意写作，支持 200K 上下文窗口。",
    "description_en": "Anthropic's AI assistant, renowned for safety, reliability, and exceptional long-text comprehension. Claude supports a context window of up to 200K tokens, capable of processing entire books or large document collections in a single pass, e",
    "url": "https://claude.ai",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "长文本",
      "写作"
    ],
    "logo_url": "https://claude.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-gemini",
    "slug": "gemini",
    "name": "Gemini",
    "description": "Google 推出的多模态 AI 模型，深度集成 Google 生态，支持文本、图片、代码分析。",
    "description_en": "Google's multimodal AI model family, deeply integrated with the Google ecosystem (Gmail, Docs, YouTube, Search, etc.), supporting text, images, audio, video, and code inputs.",
    "url": "https://gemini.google.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "多模态",
      "Google"
    ],
    "logo_url": "https://www.google.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-tongyi",
    "slug": "tongyi",
    "name": "通义千问",
    "description": "阿里云推出的中文大模型，支持对话、文档分析、代码生成等多种场景。",
    "description_en": "Alibaba Cloud's large language model series, supporting conversation, document analysis, code generation, and more. Tongyi Qianwen excels in Chinese language understanding, with deep optimization for Chinese culture, business practices, and",
    "url": "https://tongyi.aliyun.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "国产",
      "阿里"
    ],
    "logo_url": "https://tongyi.aliyun.com/favicon.ico",
    "pricing": "free",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-kimi",
    "slug": "kimi",
    "name": "Kimi",
    "description": "月之暗面出品的长文本 AI 助手，支持 200 万字超长上下文，擅长文档阅读和分析。",
    "description_en": "Moonshot AI's long-text AI assistant, which rapidly gained popularity for its powerful ultra-long context processing capabilities.",
    "url": "https://kimi.moonshot.cn",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "长文本",
      "国产"
    ],
    "logo_url": "https://kimi.moonshot.cn/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-doubao",
    "slug": "doubao",
    "name": "豆包",
    "description": "字节跳动出品的 AI 对话助手，支持网页、App、小程序多端使用，中文体验流畅。",
    "description_en": "ByteDance's AI chat assistant, available across web, mobile app, mini-program, and desktop client. Doubao is powered by ByteDance's self-developed Doubao large model (ByteDance LLM), delivering a smooth and natural Chinese conversation expe",
    "url": "https://www.doubao.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "国产",
      "字节"
    ],
    "logo_url": "https://www.doubao.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-poe",
    "slug": "poe",
    "name": "Poe",
    "description": "Quora 出品的 AI 聚合平台，在一个界面使用 Claude、GPT、Gemini 等多种模型。",
    "description_en": "Quora's AI model aggregation platform, allowing users to access multiple mainstream AI models — including Claude, GPT, Gemini, Llama, and more — from a single interface.",
    "url": "https://poe.com",
    "category_id": "fallback-category-chat",
    "tags": [
      "对话",
      "聚合",
      "多模型"
    ],
    "logo_url": "https://poe.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 聊天",
    "category_name_en": "AI Chat",
    "category_slug": "chat"
  },
  {
    "id": "fallback-tool-dall-e",
    "slug": "dall-e",
    "name": "DALL-E",
    "description": "OpenAI 出品的 AI 图像生成工具，集成在 ChatGPT 中，文本理解能力强。",
    "description_en": "OpenAI's AI image generation model, now integrated into ChatGPT and Microsoft Designer. DALL-E 3 has significantly improved text understanding, accurately interpreting complex prompts and correctly rendering text and details within images,",
    "url": "https://openai.com/index/dall-e-3/",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "OpenAI"
    ],
    "logo_url": "https://openai.com/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-stable-diffusion",
    "slug": "stable-diffusion",
    "name": "Stable Diffusion",
    "description": "开源 AI 图像生成模型，支持本地部署，社区生态丰富，可控性极强。",
    "description_en": "Stability AI's open-source AI image generation model series, supporting local deployment and extensive customization. Stable Diffusion boasts the world's largest open-source image generation community, where users can fine-tune base models,",
    "url": "https://stability.ai",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "开源",
      "本地部署"
    ],
    "logo_url": "https://stability.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-leonardo",
    "slug": "leonardo",
    "name": "Leonardo AI",
    "description": "面向游戏和创意行业的 AI 图像生成平台，素材质量高，支持模型训练。",
    "description_en": "An AI image generation platform designed for game developers and creative professionals, excelling in game asset generation, character design, and environment concept art.",
    "url": "https://leonardo.ai",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "游戏",
      "素材"
    ],
    "logo_url": "https://leonardo.ai/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-yige",
    "slug": "yige",
    "name": "文心一格",
    "description": "百度推出的 AI 艺术创作平台，基于文心大模型，中文提示词理解优秀。",
    "description_en": "Baidu's AI art creation platform based on the Wenxin large model, focused on Chinese users' image generation needs. Yige has natural advantages in understanding Chinese prompts and Chinese cultural elements, accurately generating culturally",
    "url": "https://yige.baidu.com",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "国产",
      "百度"
    ],
    "logo_url": "https://yige.baidu.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-jimeng",
    "slug": "jimeng",
    "name": "即梦",
    "description": "字节跳动旗下的 AI 图像与视频创作平台，中文创意生成效果好。",
    "description_en": "ByteDance's AI image and video creation platform (formerly Jianying Dreamina), integrating image generation, video generation, and image editing capabilities.",
    "url": "https://jimeng.jianying.com",
    "category_id": "fallback-category-image",
    "tags": [
      "图像生成",
      "视频生成",
      "国产"
    ],
    "logo_url": null,
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 图像",
    "category_name_en": "AI Image",
    "category_slug": "image"
  },
  {
    "id": "fallback-tool-runway",
    "slug": "runway",
    "name": "Runway",
    "description": "专业级 AI 视频生成和编辑平台，支持文生视频、图生视频、视频编辑等功能。",
    "description_en": "A professional-grade AI video generation and editing platform, providing a complete toolchain from text-to-video and image-to-video generation to video editing and visual effects.",
    "url": "https://runwayml.com",
    "category_id": "fallback-category-video",
    "tags": [
      "视频生成",
      "视频编辑",
      "专业"
    ],
    "logo_url": "https://runwayml.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-pika",
    "slug": "pika",
    "name": "Pika",
    "description": "快速 AI 视频生成工具，操作简单，支持文本和图片生成创意短视频。",
    "description_en": "A fast AI video generation tool characterized by simplicity and creative fun. Pika allows users to quickly generate creative short videos through text descriptions or image uploads, requiring no professional video production experience and",
    "url": "https://pika.art",
    "category_id": "fallback-category-video",
    "tags": [
      "视频生成",
      "短视频"
    ],
    "logo_url": "https://pika.art/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-heygen",
    "slug": "heygen",
    "name": "HeyGen",
    "description": "AI 数字人视频生成平台，支持虚拟主播、多语言配音和口型同步。",
    "description_en": "An industry-leading AI digital human video generation platform, focused on virtual hosts, AI avatars, and multilingual video production.",
    "url": "https://www.heygen.com",
    "category_id": "fallback-category-video",
    "tags": [
      "数字人",
      "视频生成",
      "配音"
    ],
    "logo_url": "https://www.heygen.com/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-jianying",
    "slug": "jianying",
    "name": "剪映",
    "description": "字节跳动旗下视频编辑工具，集成 AI 剪辑、AI 调色、AI 字幕等功能。",
    "description_en": "ByteDance's nationally popular video editing tool, integrating rich AI features and serving as one of the most used video creation applications among Chinese users.",
    "url": "https://www.jianying.com",
    "category_id": "fallback-category-video",
    "tags": [
      "视频编辑",
      "AI剪辑",
      "国产"
    ],
    "logo_url": "https://www.jianying.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 视频",
    "category_name_en": "AI Video",
    "category_slug": "video"
  },
  {
    "id": "fallback-tool-jasper",
    "slug": "jasper",
    "name": "Jasper",
    "description": "面向营销团队的 AI 内容生成平台，支持博客、社媒、广告文案等多种内容类型。",
    "description_en": "An AI content generation platform designed for marketing teams, focused on the batch creation of marketing copy, blog posts, social media content, and advertising copy.",
    "url": "https://www.jasper.ai",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "营销",
      "英文"
    ],
    "logo_url": "https://www.jasper.ai/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-copy-ai",
    "slug": "copy-ai",
    "name": "Copy.ai",
    "description": "AI 营销文案生成工具，提供丰富的模板和工作流，适合增长团队使用。",
    "description_en": "An AI-powered marketing copy and sales content generation tool, offering rich templates and automated workflows. Copy.ai helps sales and marketing teams rapidly generate high-quality emails, advertising copy, social media content, product d",
    "url": "https://www.copy.ai",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "营销",
      "文案"
    ],
    "logo_url": "https://www.copy.ai/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-grammarly",
    "slug": "grammarly",
    "name": "Grammarly",
    "description": "全球领先的 AI 英语写作助手，实时检查语法、拼写、语气和原创性。",
    "description_en": "The world's most widely used AI English writing assistant, providing real-time grammar checking, spell correction, tone suggestions, originality detection, and style optimization.",
    "url": "https://www.grammarly.com",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "语法",
      "英语"
    ],
    "logo_url": "https://www.grammarly.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-xinghuo",
    "slug": "xinghuo",
    "name": "讯飞星火",
    "description": "科大讯飞出品的 AI 大模型，在语音识别和中文写作方面表现出色。",
    "description_en": "iFlytek's AI large model platform, with deep expertise in speech technology and Chinese natural language processing. iFlytek Spark integrates speech recognition, speech synthesis, and large model capabilities, offering unique advantages in",
    "url": "https://xinghuo.xfyun.cn",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "语音",
      "国产"
    ],
    "logo_url": "https://xinghuo.xfyun.cn/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-yiyan",
    "slug": "yiyan",
    "name": "文心一言",
    "description": "百度出品的大语言模型，支持写作、问答、翻译等多种中文场景。",
    "description_en": "Baidu's large language model product, supporting writing, conversation, translation, code generation, and various other tasks.",
    "url": "https://yiyan.baidu.com",
    "category_id": "fallback-category-writing",
    "tags": [
      "写作",
      "对话",
      "百度"
    ],
    "logo_url": "https://yiyan.baidu.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 写作",
    "category_name_en": "AI Writing",
    "category_slug": "writing"
  },
  {
    "id": "fallback-tool-monica",
    "slug": "monica",
    "name": "Monica",
    "description": "All-in-One AI 助手浏览器扩展，集成搜索、阅读、写作、翻译于一体。",
    "description_en": "An all-in-one AI assistant browser extension integrating search, reading, writing, and translation — one of the most widely used AI browser extensions globally.",
    "url": "https://monica.im",
    "category_id": "fallback-category-productivity",
    "tags": [
      "浏览器扩展",
      "搜索",
      "写作"
    ],
    "logo_url": "https://monica.im/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 效率",
    "category_name_en": "AI Productivity",
    "category_slug": "productivity"
  },
  {
    "id": "fallback-tool-metaso",
    "slug": "metaso",
    "name": "秘塔AI",
    "description": "中文 AI 搜索引擎，无广告直达答案，支持学术搜索和深度分析。",
    "description_en": "A Chinese AI search engine delivering ad-free direct answers instead of link lists. Meta AI Search combines the semantic understanding capabilities of large models with search technology, intelligently integrating and analyzing search resul",
    "url": "https://metaso.cn",
    "category_id": "fallback-category-productivity",
    "tags": [
      "搜索",
      "研究",
      "国产"
    ],
    "logo_url": "https://metaso.cn/favicon.ico",
    "pricing": "free",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 效率",
    "category_name_en": "AI Productivity",
    "category_slug": "productivity"
  },
  {
    "id": "fallback-tool-taskade",
    "slug": "taskade",
    "name": "Taskade",
    "description": "AI 驱动的团队协作和项目管理工具，内置 AI Agent 自动化工作流。",
    "description_en": "An AI-powered project management and team collaboration platform with built-in AI Agents that automatically generate tasks, workflows, and knowledge graphs.",
    "url": "https://www.taskade.com",
    "category_id": "fallback-category-productivity",
    "tags": [
      "项目管理",
      "协作",
      "AI Agent"
    ],
    "logo_url": "https://www.taskade.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 效率",
    "category_name_en": "AI Productivity",
    "category_slug": "productivity"
  },
  {
    "id": "fallback-tool-mem",
    "slug": "mem",
    "name": "Mem",
    "description": "AI 笔记应用，自动整理和关联你的知识，让笔记自己找到你。",
    "description_en": "An AI-native personal knowledge management and note-taking app built around the philosophy of \"let notes find you.\" Mem uses AI to automatically organize, connect, and surface note content — when you need information, AI proactively pushes",
    "url": "https://get.mem.ai",
    "category_id": "fallback-category-productivity",
    "tags": [
      "笔记",
      "知识管理",
      "AI"
    ],
    "logo_url": "https://get.mem.ai/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 效率",
    "category_name_en": "AI Productivity",
    "category_slug": "productivity"
  },
  {
    "id": "fallback-tool-github-copilot",
    "slug": "github-copilot",
    "name": "GitHub Copilot",
    "description": "GitHub 出品的 AI 编程助手，深度集成 VS Code 和 JetBrains，开发者标配。",
    "description_en": "An AI coding assistant launched through a collaboration between GitHub and OpenAI, deeply integrated into mainstream IDEs including VS Code, JetBrains, and Neovim, and also available via the GitHub.com web interface.",
    "url": "https://github.com/features/copilot",
    "category_id": "fallback-category-code",
    "tags": [
      "编程",
      "代码补全",
      "IDE"
    ],
    "logo_url": "https://github.com/favicon.ico",
    "pricing": "paid",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-replit",
    "slug": "replit",
    "name": "Replit",
    "description": "在线 IDE + AI 编程助手，浏览器中即可完成开发、部署、协作。",
    "description_en": "An online IDE platform infused with an AI coding assistant, enabling developers to complete the full cycle of coding, debugging, deployment, and collaboration directly in the browser.",
    "url": "https://replit.com",
    "category_id": "fallback-category-code",
    "tags": [
      "编程",
      "在线IDE",
      "部署"
    ],
    "logo_url": "https://replit.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-v0",
    "slug": "v0",
    "name": "v0 by Vercel",
    "description": "Vercel 出品的 AI 前端生成工具，用自然语言描述即可生成 React/Tailwind 页面。",
    "description_en": "Vercel's AI frontend UI generation tool — describe your interface needs in natural language to generate React, TailwindCSS, and Next.js page and component code.",
    "url": "https://v0.dev",
    "category_id": "fallback-category-code",
    "tags": [
      "前端",
      "UI生成",
      "React"
    ],
    "logo_url": "https://v0.dev/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-bolt",
    "slug": "bolt",
    "name": "Bolt.new",
    "description": "StackBlitz 出品的 AI 全栈应用生成器，在浏览器中即时创建和部署应用。",
    "description_en": "StackBlitz's AI full-stack application generator — instantly create and deploy complete web applications in the browser through natural language descriptions.",
    "url": "https://bolt.new",
    "category_id": "fallback-category-code",
    "tags": [
      "全栈",
      "在线开发",
      "部署"
    ],
    "logo_url": "https://bolt.new/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-windsurf",
    "slug": "windsurf",
    "name": "Windsurf",
    "description": "Codeium 出品的 AI IDE，基于 VS Code，内置强大的 AI 代码生成和重构能力。",
    "description_en": "Codeium's AI-native IDE, built on the VS Code kernel with powerful built-in AI code generation, understanding, and refactoring capabilities.",
    "url": "https://codeium.com/windsurf",
    "category_id": "fallback-category-code",
    "tags": [
      "编程",
      "IDE",
      "代码生成"
    ],
    "logo_url": "https://codeium.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 编程",
    "category_name_en": "AI Coding",
    "category_slug": "code"
  },
  {
    "id": "fallback-tool-suno",
    "slug": "suno",
    "name": "Suno",
    "description": "目前最流行的 AI 音乐生成工具，输入歌词和风格即可生成完整歌曲，质量惊艳。",
    "description_en": "Currently the world's most popular AI music generation tool — users simply input lyrics and a music style, and Suno generates a complete song with vocal performance and accompaniment.",
    "url": "https://suno.ai",
    "category_id": "fallback-category-music",
    "tags": [
      "音乐生成",
      "作词作曲",
      "AI歌手"
    ],
    "logo_url": "https://suno.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 音乐",
    "category_name_en": "AI Music",
    "category_slug": "music"
  },
  {
    "id": "fallback-tool-udio",
    "slug": "udio",
    "name": "Udio",
    "description": "由前 Google DeepMind 团队打造的 AI 音乐生成器，音质细腻，风格多样。",
    "description_en": "An AI music generation platform founded by former Google DeepMind researchers, renowned for outstanding audio quality, nuanced musicality, and diverse styles.",
    "url": "https://www.udio.com",
    "category_id": "fallback-category-music",
    "tags": [
      "音乐生成",
      "高品质"
    ],
    "logo_url": "https://www.udio.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 音乐",
    "category_name_en": "AI Music",
    "category_slug": "music"
  },
  {
    "id": "fallback-tool-aiva",
    "slug": "aiva",
    "name": "AIVA",
    "description": "AI 古典音乐和影视配乐生成工具，被专业作曲家和电影制作人使用。",
    "description_en": "An AI music generation tool focused on classical music and film/game scoring. AIVA (Artificial Intelligence Virtual Artist) has been officially recognized as a composer by SACEM (the French music copyright society), making it the first AI c",
    "url": "https://www.aiva.ai",
    "category_id": "fallback-category-music",
    "tags": [
      "音乐生成",
      "古典",
      "配乐"
    ],
    "logo_url": "https://www.aiva.ai/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 音乐",
    "category_name_en": "AI Music",
    "category_slug": "music"
  },
  {
    "id": "fallback-tool-mubert",
    "slug": "mubert",
    "name": "Mubert",
    "description": "AI 背景音乐生成平台，适合视频创作者、主播和商业场景使用。",
    "description_en": "An AI-powered royalty-free background music generation platform, providing high-quality music assets for content creators, streamers, and commercial users.",
    "url": "https://mubert.com",
    "category_id": "fallback-category-music",
    "tags": [
      "音乐生成",
      "背景音乐",
      "商用"
    ],
    "logo_url": "https://mubert.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 音乐",
    "category_name_en": "AI Music",
    "category_slug": "music"
  },
  {
    "id": "fallback-tool-soundraw",
    "slug": "soundraw",
    "name": "Soundraw",
    "description": "AI 免版税音乐生成器，可按情绪、风格、时长自定义，适合内容创作者。",
    "description_en": "An AI royalty-free music generator allowing users to customize background music by mood, style, tempo, and duration. Soundraw emphasizes creative flexibility and music customizability, enabling users to precisely adjust various dimensions o",
    "url": "https://soundraw.io",
    "category_id": "fallback-category-music",
    "tags": [
      "音乐生成",
      "免版税",
      "背景音乐"
    ],
    "logo_url": "https://soundraw.io/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 音乐",
    "category_name_en": "AI Music",
    "category_slug": "music"
  },
  {
    "id": "fallback-tool-beautiful-ai",
    "slug": "beautiful-ai",
    "name": "Beautiful.ai",
    "description": "AI 驱动的演示文稿工具，智能排版，自动美化，告别手动调整。",
    "description_en": "An AI-powered intelligent presentation creation tool built around the core philosophy of \"design automation.\" Beautiful.ai's standout feature is its smart layout engine — as users add content, AI automatically adjusts layout, spacing, and d",
    "url": "https://www.beautiful.ai",
    "category_id": "fallback-category-ppt",
    "tags": [
      "PPT",
      "演示",
      "智能排版"
    ],
    "logo_url": "https://www.beautiful.ai/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI PPT",
    "category_name_en": "AI PPT",
    "category_slug": "ppt"
  },
  {
    "id": "fallback-tool-tome",
    "slug": "tome",
    "name": "Tome",
    "description": "AI 演示和故事讲述工具，输入主题即可快速生成结构化的演示文稿。",
    "description_en": "An AI-powered presentation and storytelling tool known for \"creating presentations like chatting.\" Tome combines AI's creative generation capabilities with elegant storytelling templates, helping users create presentations with narrative po",
    "url": "https://tome.app",
    "category_id": "fallback-category-ppt",
    "tags": [
      "PPT",
      "演示",
      "故事化"
    ],
    "logo_url": "https://tome.app/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI PPT",
    "category_name_en": "AI PPT",
    "category_slug": "ppt"
  },
  {
    "id": "fallback-tool-slidesai",
    "slug": "slidesai",
    "name": "SlidesAI",
    "description": "Google Slides 的 AI 插件，自动将文本转换为精美的演示幻灯片。",
    "description_en": "A Google Slides AI plugin that automatically transforms text content into beautifully designed presentation slides. SlidesAI works without leaving Google Slides, with an extremely low learning curve — an efficiency tool for Google Workspace",
    "url": "https://www.slidesai.io",
    "category_id": "fallback-category-ppt",
    "tags": [
      "PPT",
      "GoogleSlides",
      "插件"
    ],
    "logo_url": "https://www.slidesai.io/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI PPT",
    "category_name_en": "AI PPT",
    "category_slug": "ppt"
  },
  {
    "id": "fallback-tool-decktopus",
    "slug": "decktopus",
    "name": "Decktopus",
    "description": "AI 演示文稿制作工具，内置表单、支付和数据分析功能，适合商务场景。",
    "description_en": "A one-stop AI presentation creation and sharing tool with built-in business features including forms, payments, and data analytics.",
    "url": "https://www.decktopus.com",
    "category_id": "fallback-category-ppt",
    "tags": [
      "PPT",
      "演示",
      "商务"
    ],
    "logo_url": "https://www.decktopus.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI PPT",
    "category_name_en": "AI PPT",
    "category_slug": "ppt"
  },
  {
    "id": "fallback-tool-prezi",
    "slug": "prezi",
    "name": "Prezi",
    "description": "老牌演示工具推出 AI 功能，支持动态缩放画布和 AI 辅助内容生成。",
    "description_en": "A veteran dynamic presentation tool renowned for its unique zoomable canvas and non-linear storytelling approach. Prezi has introduced AI-assisted features, combining its signature dynamic visual effects to deliver a presentation experience",
    "url": "https://prezi.com",
    "category_id": "fallback-category-ppt",
    "tags": [
      "PPT",
      "演示",
      "动态"
    ],
    "logo_url": "https://prezi.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI PPT",
    "category_name_en": "AI PPT",
    "category_slug": "ppt"
  },
  {
    "id": "fallback-tool-perplexity",
    "slug": "perplexity",
    "name": "Perplexity",
    "description": "AI 原生的搜索引擎，直接给出带引用来源的答案，被誉为 Google 杀手。",
    "description_en": "An AI-native next-generation search engine dubbed the \"Google killer.\" Perplexity combines the semantic understanding of large language models with real-time search to deliver structured answers with cited sources directly — rather than tra",
    "url": "https://www.perplexity.ai",
    "category_id": "fallback-category-search",
    "tags": [
      "搜索",
      "引用",
      "研究"
    ],
    "logo_url": "https://www.perplexity.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 搜索",
    "category_name_en": "AI Search",
    "category_slug": "search"
  },
  {
    "id": "fallback-tool-you",
    "slug": "you",
    "name": "You.com",
    "description": "注重隐私的 AI 搜索引擎，支持多种 AI 模型切换，不追踪用户。",
    "description_en": "A privacy-focused AI search engine that doesn't track user behavior or build personal data profiles. You.com also offers multi-model AI switching, allowing users to select the most suitable model for each task, combining search and AI capab",
    "url": "https://you.com",
    "category_id": "fallback-category-search",
    "tags": [
      "搜索",
      "隐私",
      "多模型"
    ],
    "logo_url": "https://you.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 搜索",
    "category_name_en": "AI Search",
    "category_slug": "search"
  },
  {
    "id": "fallback-tool-phind",
    "slug": "phind",
    "name": "Phind",
    "description": "面向开发者的 AI 搜索引擎，擅长技术问答和代码搜索。",
    "description_en": "An AI search engine designed for developers and technical professionals, excelling at technical Q&A, code search, and programming problem-solving.",
    "url": "https://www.phind.com",
    "category_id": "fallback-category-search",
    "tags": [
      "搜索",
      "编程",
      "技术"
    ],
    "logo_url": "https://www.phind.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 搜索",
    "category_name_en": "AI Search",
    "category_slug": "search"
  },
  {
    "id": "fallback-tool-devv",
    "slug": "devv",
    "name": "Devv",
    "description": "中文开发者 AI 搜索引擎，专注编程和技术领域的内容检索。",
    "description_en": "A Chinese developer AI search engine focused on programming and technical content retrieval and answers. Devv is locally optimized for Chinese developers' usage habits and tech ecosystem, with unique advantages in Chinese technical Q&A and",
    "url": "https://devv.ai",
    "category_id": "fallback-category-search",
    "tags": [
      "搜索",
      "编程",
      "国产"
    ],
    "logo_url": "https://devv.ai/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 搜索",
    "category_name_en": "AI Search",
    "category_slug": "search"
  },
  {
    "id": "fallback-tool-tiangong",
    "slug": "tiangong",
    "name": "天工AI",
    "description": "昆仑万维推出的 AI 搜索引擎，支持多模态搜索和深度分析。",
    "description_en": "Kunlun Tech's AI search engine, supporting multimodal search and deep analysis, and a significant player in China's AI search space.",
    "url": "https://search.tiangong.cn",
    "category_id": "fallback-category-search",
    "tags": [
      "搜索",
      "多模态",
      "国产"
    ],
    "logo_url": null,
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 搜索",
    "category_name_en": "AI Search",
    "category_slug": "search"
  },
  {
    "id": "fallback-tool-coze",
    "slug": "coze",
    "name": "Coze",
    "description": "字节跳动出品的 AI Bot 构建平台，支持插件、知识库和工作流编排。",
    "description_en": "ByteDance's AI Bot building platform, allowing users to create powerful AI agents through a visual interface and natural language.",
    "url": "https://www.coze.com",
    "category_id": "fallback-category-agent",
    "tags": [
      "Agent",
      "Bot构建",
      "字节"
    ],
    "logo_url": "https://www.coze.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI Agent",
    "category_name_en": "AI Agent",
    "category_slug": "agent"
  },
  {
    "id": "fallback-tool-dify",
    "slug": "dify",
    "name": "Dify",
    "description": "开源的 AI 应用开发平台，支持 RAG、Agent 和工作流可视化编排。",
    "description_en": "An open-source AI application development platform supporting visual orchestration of RAG (Retrieval-Augmented Generation), AI Agents, and complex workflows.",
    "url": "https://dify.ai",
    "category_id": "fallback-category-agent",
    "tags": [
      "Agent",
      "开源",
      "RAG"
    ],
    "logo_url": "https://dify.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI Agent",
    "category_name_en": "AI Agent",
    "category_slug": "agent"
  },
  {
    "id": "fallback-tool-kouzi",
    "slug": "kouzi",
    "name": "扣子",
    "description": "Coze 的中国版，国内用户可直接使用，集成豆包大模型。",
    "description_en": "The Chinese version of Coze, provided by ByteDance for domestic users, integrating the Doubao large model and domestic ecosystem services.",
    "url": "https://www.coze.cn",
    "category_id": "fallback-category-agent",
    "tags": [
      "Agent",
      "Bot构建",
      "国产"
    ],
    "logo_url": "https://www.coze.cn/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI Agent",
    "category_name_en": "AI Agent",
    "category_slug": "agent"
  },
  {
    "id": "fallback-tool-autogpt",
    "slug": "autogpt",
    "name": "AutoGPT",
    "description": "开源自主 AI Agent，能够自主规划和执行多步骤任务，AI Agent 先驱。",
    "description_en": "A pioneering open-source autonomous AI Agent project that can independently plan tasks, decompose goals, execute actions, and evaluate results based on user-defined objectives.",
    "url": "https://agpt.co",
    "category_id": "fallback-category-agent",
    "tags": [
      "Agent",
      "自动任务",
      "开源"
    ],
    "logo_url": "https://agpt.co/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI Agent",
    "category_name_en": "AI Agent",
    "category_slug": "agent"
  },
  {
    "id": "fallback-tool-agentgpt",
    "slug": "agentgpt",
    "name": "AgentGPT",
    "description": "在浏览器中创建和运行自主 AI Agent，无需编程即可配置任务目标。",
    "description_en": "A browser-based autonomous AI Agent platform that allows users to configure and run AI agents in a web interface without any programming.",
    "url": "https://agentgpt.reworkd.ai",
    "category_id": "fallback-category-agent",
    "tags": [
      "Agent",
      "浏览器",
      "免代码"
    ],
    "logo_url": null,
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI Agent",
    "category_name_en": "AI Agent",
    "category_slug": "agent"
  },
  {
    "id": "fallback-tool-deepl",
    "slug": "deepl",
    "name": "DeepL",
    "description": "全球公认翻译质量最好的 AI 翻译工具，支持 30+ 语言，商务级翻译。",
    "description_en": "Globally recognized as the highest-quality AI translation tool, known for business-grade translation accuracy and natural linguistic expression.",
    "url": "https://www.deepl.com",
    "category_id": "fallback-category-translate",
    "tags": [
      "翻译",
      "高精度",
      "商务"
    ],
    "logo_url": "https://www.deepl.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 翻译",
    "category_name_en": "AI Translate",
    "category_slug": "translate"
  },
  {
    "id": "fallback-tool-baidu-translate",
    "slug": "baidu-translate",
    "name": "百度翻译",
    "description": "百度出品的免费翻译工具，支持 200+ 语言，中文翻译效果优秀。",
    "description_en": "Baidu's free multilingual translation tool supporting over 200 languages — one of the most widely used online translation services among Chinese users.",
    "url": "https://fanyi.baidu.com",
    "category_id": "fallback-category-translate",
    "tags": [
      "翻译",
      "免费",
      "百度"
    ],
    "logo_url": "https://fanyi.baidu.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 翻译",
    "category_name_en": "AI Translate",
    "category_slug": "translate"
  },
  {
    "id": "fallback-tool-caiyun",
    "slug": "caiyun",
    "name": "彩云小译",
    "description": "AI 驱动的实时翻译工具，支持双语对照阅读，适合浏览外文网页。",
    "description_en": "An AI-powered real-time bilingual translation tool focused on Chinese-English side-by-side translation. Caiyun Xiaoyi's distinctive feature is providing real-time side-by-side display of original and translated text — when browsing foreign-",
    "url": "https://caiyunai.com",
    "category_id": "fallback-category-translate",
    "tags": [
      "翻译",
      "双语对照",
      "插件"
    ],
    "logo_url": null,
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 翻译",
    "category_name_en": "AI Translate",
    "category_slug": "translate"
  },
  {
    "id": "fallback-tool-reverso",
    "slug": "reverso",
    "name": "Reverso",
    "description": "AI 翻译和语言学习工具，提供上下文例句，帮助理解词汇用法。",
    "description_en": "An AI translation and language learning integrated tool, providing high-quality translation alongside rich contextual example sentences and usage explanations.",
    "url": "https://www.reverso.net",
    "category_id": "fallback-category-translate",
    "tags": [
      "翻译",
      "语言学习",
      "例句"
    ],
    "logo_url": "https://www.reverso.net/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 翻译",
    "category_name_en": "AI Translate",
    "category_slug": "translate"
  },
  {
    "id": "fallback-tool-volcengine-translate",
    "slug": "volcengine-translate",
    "name": "火山翻译",
    "description": "字节跳动旗下的 AI 翻译服务，支持文本、文档、图片、视频翻译。",
    "description_en": "ByteDance's AI translation service platform, supporting text, document, image, video, and other multimodal translation needs.",
    "url": "https://translate.volcengine.com",
    "category_id": "fallback-category-translate",
    "tags": [
      "翻译",
      "多模态",
      "字节"
    ],
    "logo_url": null,
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 翻译",
    "category_name_en": "AI Translate",
    "category_slug": "translate"
  },
  {
    "id": "fallback-tool-microsoft-copilot",
    "slug": "microsoft-copilot",
    "name": "Microsoft Copilot",
    "description": "微软出品的 AI 助手，深度集成 Windows、Edge 和 Microsoft 365 全家桶。",
    "description_en": "Microsoft's AI assistant, deeply integrated into Windows 11, Microsoft Edge browser, and the Microsoft 365 suite (Word, Excel, PowerPoint, Teams, etc.).",
    "url": "https://copilot.microsoft.com",
    "category_id": "fallback-category-office",
    "tags": [
      "办公",
      "微软",
      "集成"
    ],
    "logo_url": "https://copilot.microsoft.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 办公",
    "category_name_en": "AI Office",
    "category_slug": "office"
  },
  {
    "id": "fallback-tool-wps-ai",
    "slug": "wps-ai",
    "name": "WPS AI",
    "description": "金山办公推出的 AI 办公助手，集成在 WPS 中，支持文档、表格、PPT。",
    "description_en": "Kingsoft Office (WPS)'s AI office assistant, deeply integrated into the WPS Office suite (Writer, Spreadsheet, Presentation).",
    "url": "https://www.wps.ai",
    "category_id": "fallback-category-office",
    "tags": [
      "办公",
      "WPS",
      "国产"
    ],
    "logo_url": "https://www.wps.ai/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 办公",
    "category_name_en": "AI Office",
    "category_slug": "office"
  },
  {
    "id": "fallback-tool-feishu",
    "slug": "feishu",
    "name": "飞书智能伙伴",
    "description": "飞书内置的 AI 助手，支持会议纪要、文档总结、消息摘要等办公场景。",
    "description_en": "Lark's built-in AI assistant (formerly \"Lark Intelligent Partner\"), deeply integrated into Lark's instant messaging, documents, calendar, meetings, and other features.",
    "url": "https://www.feishu.cn",
    "category_id": "fallback-category-office",
    "tags": [
      "办公",
      "协作",
      "字节"
    ],
    "logo_url": "https://www.feishu.cn/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 办公",
    "category_name_en": "AI Office",
    "category_slug": "office"
  },
  {
    "id": "fallback-tool-dingtalk",
    "slug": "dingtalk",
    "name": "钉钉AI",
    "description": "钉钉内置的 AI 助理，支持智能问答、流程自动化、数据分析。",
    "description_en": "DingTalk's built-in AI assistant features, integrated into DingTalk's instant messaging, document, approval, and project management modules.",
    "url": "https://www.dingtalk.com",
    "category_id": "fallback-category-office",
    "tags": [
      "办公",
      "协作",
      "阿里"
    ],
    "logo_url": "https://www.dingtalk.com/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 办公",
    "category_name_en": "AI Office",
    "category_slug": "office"
  },
  {
    "id": "fallback-tool-canva",
    "slug": "canva",
    "name": "Canva",
    "description": "全球最流行的在线设计平台，AI 功能丰富，支持海报、Logo、社媒图片等。",
    "description_en": "The world's most popular online design platform with over 200 million users. Canva fuses professional design capabilities with AI technology, launching the Magic Studio AI feature suite that enables users with zero design experience to quic",
    "url": "https://www.canva.com",
    "category_id": "fallback-category-design",
    "tags": [
      "设计",
      "在线",
      "全能"
    ],
    "logo_url": "https://www.canva.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  },
  {
    "id": "fallback-tool-figma",
    "slug": "figma",
    "name": "Figma AI",
    "description": "设计师首选的 UI/UX 设计工具，AI 功能帮助快速生成设计稿和组件。",
    "description_en": "The global leader in UI/UX design, widely used by product designers and interface designers worldwide. Figma has launched an AI feature suite to help designers accelerate the entire process from ideation to prototype while maintaining desig",
    "url": "https://www.figma.com",
    "category_id": "fallback-category-design",
    "tags": [
      "UI设计",
      "协作",
      "专业"
    ],
    "logo_url": "https://www.figma.com/favicon.ico",
    "pricing": "freemium",
    "featured": true,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  },
  {
    "id": "fallback-tool-gaoding",
    "slug": "gaoding",
    "name": "稿定设计",
    "description": "中文在线设计平台，海量模板 + AI 功能，适合新媒体运营和电商设计。",
    "description_en": "A leading domestic online design platform in China with a vast library of Chinese-language templates and assets, particularly well-suited for new media operations and e-commerce design scenarios.",
    "url": "https://www.gaoding.com",
    "category_id": "fallback-category-design",
    "tags": [
      "设计",
      "模板",
      "新媒体"
    ],
    "logo_url": "https://www.gaoding.com/favicon.ico",
    "pricing": "freemium",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  },
  {
    "id": "fallback-tool-looka",
    "slug": "looka",
    "name": "Looka",
    "description": "AI Logo 和品牌形象设计工具，输入偏好即可生成全套品牌视觉方案。",
    "description_en": "An AI-powered logo and brand identity design platform that generates complete brand visual packages through a conversational interface after learning user preferences.",
    "url": "https://looka.com",
    "category_id": "fallback-category-design",
    "tags": [
      "Logo设计",
      "品牌",
      "AI设计"
    ],
    "logo_url": "https://looka.com/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  },
  {
    "id": "fallback-tool-js-design",
    "slug": "js-design",
    "name": "即时设计",
    "description": "国产在线 UI 设计协作工具，对标 Figma，内置 AI 设计助手。",
    "description_en": "A domestic online UI design collaboration tool, widely regarded as the Chinese alternative to Figma. Js Design aligns with Figma on core collaboration experience while adding AI design assistant features and optimizing for Chinese designers",
    "url": "https://js.design",
    "category_id": "fallback-category-design",
    "tags": [
      "UI设计",
      "协作",
      "国产"
    ],
    "logo_url": "https://js.design/favicon.ico",
    "pricing": "free",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  },
  {
    "id": "fallback-tool-logoai",
    "slug": "logoai",
    "name": "LogoAI",
    "description": "AI Logo 设计工具，自动生成专业 Logo，支持多种风格和格式导出。",
    "description_en": "A professional AI logo design tool that uses AI algorithms to automatically generate hundreds of logo options based on brand name, industry, and style preferences input by users.",
    "url": "https://www.logoai.com",
    "category_id": "fallback-category-design",
    "tags": [
      "Logo设计",
      "品牌",
      "AI设计"
    ],
    "logo_url": "https://www.logoai.com/favicon.ico",
    "pricing": "paid",
    "featured": false,
    "view_count": 0,
    "language": "zh",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z",
    "category_name": "AI 设计",
    "category_name_en": "AI Design",
    "category_slug": "design"
  }
]

export const fallbackToolDescriptions: Record<string, { description: string; description_en: string | null }> = {
  "chatgpt": {
    "description": "OpenAI 出品的最知名 AI 对话助手，基于 GPT 系列大模型构建，支持文本对话、代码生成、图像理解、数据分析等多种任务。ChatGPT 自 2022 年底发布以来，已成为全球用户量最大的 AI 产品之一，持续引领大模型技术发展。\n\n核心功能包括：自然语言对话、联网搜索（ChatGPT Search）、图像生成（集成 DALL-E）、代码解释器（数据分析与可视化）、文件上传分析、GPTs 自定义机器人、语音对话等。Plus 和 Pro 版本可使用更高级的模型和更长的上下文窗口。\n\n适用于日常问答、学习辅导、文案撰写、代码调试、数据分析、头脑风暴等场景，几乎覆盖工作和生活的方方面面。学生可用于作业辅导和知识学习，职场人士可用于报告撰写和数据整理。\n\n适合所有希望提升工作和学习效率的用户，从学生、教师到开发者、创业者、企业员工都能从中获益。免费版即可满足基本需求，付费版适合重度用户和专业场景。\n\nOpenAI 持续迭代的旗舰产品，模型能力行业领先，生态完善，插件和 GPTs 商店提供了丰富的扩展功能，是目前综合能力最强的 AI 助手之一。",
    "description_en": "OpenAI's flagship AI chat assistant, built on the GPT series of large language models. Supporting text conversations, code generation, image understanding, data analysis, and more, ChatGPT has become one of the most widely used AI products globally since its launch in late 2022, continuously leading the frontier of large model development.\n\nCore features include natural language conversation, web search (ChatGPT Search), image generation (integrated DALL-E), code interpreter (data analysis and visualization), file upload analysis, GPTs custom bots, voice conversation, and more. Plus and Pro tiers unlock access to more advanced models and longer context windows.\n\nSuitable for everyday Q&A, learning support, copywriting, code debugging, data analysis, brainstorming, and virtually every aspect of work and life. Students can use it for homework help and learning, while professionals can leverage it for report writing and data organization.\n\nIdeal for anyone looking to boost work and study productivity — from students and teachers to developers, entrepreneurs, and enterprise employees. The free tier covers basic needs, while paid plans suit heavy users and professional scenarios.\n\nOpenAI's continuously iterated flagship, with industry-leading model capabilities, a rich ecosystem of plugins and GPTs, making it one of the most comprehensively capable AI assistants available today."
  },
  "midjourney": {
    "description": "目前全球最受欢迎的 AI 图像生成工具之一，以其独特的艺术风格和极高的画质著称。Midjourney 运行在 Discord 平台上，用户通过文本提示词即可生成高质量的图像，涵盖写实、插画、概念艺术、产品设计等多种风格。\n\n核心功能包括：文本到图像生成、图像风格迁移、图像放大与增强、一致性角色生成（--cref 参数）、风格参考（--sref 参数）、图像混合与重绘、细节调整与迭代优化。V6 版本在提示词理解和图像真实感方面达到了新的高度。\n\n适用于概念艺术创作、产品原型设计、品牌视觉设计、社交媒体内容创作、游戏美术、建筑可视化、插画绘制等场景。设计师可用其快速产出创意方案，内容创作者可用其生成配图。\n\n适合设计师、艺术家、创意工作者、游戏开发者、建筑师、内容创作者、品牌营销人员等需要高质量视觉内容的用户。对艺术审美有一定要求的创作者尤能从中获益。\n\nMidjourney 的艺术风格独树一帜，画质和美感在同行业中处于领先地位。活跃的 Discord 社区促进了创意交流和灵感碰撞，是创意工作者不可或缺的视觉创作工具。",
    "description_en": "Currently the world's most popular AI image generation tool, renowned for its unique artistic style and exceptionally high image quality. Midjourney operates on the Discord platform, where users generate high-quality images through text prompts, covering styles from photorealism and illustration to concept art and product design.\n\nCore features include text-to-image generation, image style transfer, image upscaling and enhancement, consistent character generation (--cref parameter), style referencing (--sref parameter), image blending and repainting, and detail refinement with iterative optimization. Version 6 has reached new heights in prompt comprehension and image realism.\n\nSuitable for concept art creation, product prototype design, brand visual design, social media content creation, game art, architectural visualization, illustration, and more. Designers can rapidly produce creative concepts, while content creators can generate companion imagery.\n\nIdeal for designers, artists, creative professionals, game developers, architects, content creators, brand marketers, and anyone needing high-quality visual content. Creators with a certain level of artistic sensibility will benefit most.\n\nMidjourney's artistic style is uniquely distinctive, with image quality and aesthetics leading the industry. The active Discord community fosters creative exchange and inspiration, making it an indispensable visual creation tool for creative professionals."
  },
  "sora": {
    "description": "OpenAI 推出的文本生成视频模型，被认为是 AI 视频生成领域的里程碑产品。Sora 能够根据文本描述生成长达 60 秒的高质量视频，画面逼真度、物理世界理解和镜头语言运用均处于行业领先水平。\n\n核心功能包括：文本到视频生成（长达 60 秒）、图生视频、视频编辑与扩展、视频混合（Blend）、视频风格迁移、多种分辨率和画面比例输出。Sora 对物理世界的理解能力使其生成的视频运动轨迹和光影变化更加自然和真实。\n\n适用于创意短片制作、广告概念验证、社交媒体视频内容、产品演示动画、教育视频、故事板可视化等场景。导演和视频创作者可用其快速验证创意想法，降低前期制作成本。\n\n适合视频创作者、广告创意人员、影视导演、内容营销人员、教育工作者等。对视频质量和真实感有较高要求的专业创作者是 Sora 的核心用户群。\n\nSora 在视频生成质量和物理世界模拟方面领先行业，视频时长和一致性远超同类产品。OpenAI 的品牌和技术背书使其一经推出就获得了全球范围内的极高关注。",
    "description_en": "OpenAI's text-to-video generation model, considered a landmark product in the AI video generation space. Sora can generate up to 60 seconds of high-quality video from text descriptions, with image fidelity, physical world understanding, and cinematographic language all at industry-leading levels.\n\nCore features include text-to-video generation (up to 60 seconds), image-to-video, video editing and extension, video blending (Blend), video style transfer, and multiple resolution and aspect ratio outputs. Sora's understanding of the physical world makes the motion trajectories and lighting variations in its generated videos more natural and realistic.\n\nSuitable for creative short film production, advertising concept validation, social media video content, product demo animations, educational videos, storyboard visualization, and more. Directors and video creators can rapidly validate creative ideas, reducing pre-production costs.\n\nIdeal for video creators, advertising creatives, film directors, content marketers, educators, and more. Professional creators with high standards for video quality and realism form Sora's core user base.\n\nSora leads the industry in video generation quality and physical world simulation, with video duration and consistency far exceeding competing products. OpenAI's brand and technical backing generated immense global attention upon its release."
  },
  "notion-ai": {
    "description": "集成在全球知名笔记协作工具 Notion 中的 AI 写作助手，将 AI 能力无缝融入文档编辑工作流中。Notion AI 让用户在不离开 Notion 环境的情况下完成写作、编辑、总结、翻译等多种文字处理工作。\n\n核心功能包括：AI 写作辅助（续写、改写、扩展、缩短）、文本语气调整（专业/友好/自信等）、会议议程生成、文档摘要、行动项提取、翻译、拼写语法检查等。Notion AI 与 Notion 的数据库、页面等核心功能深度整合，可以在任何文档中即时调用。\n\n适用于会议记录整理、项目文档撰写、知识库建设、周报日报撰写、产品需求文档起草等办公和工作场景。Notion AI 的最大价值在于其对工作流的深度整合，用户无需在工具之间切换。\n\n适合使用 Notion 进行知识管理和项目协作的团队和个人。对于已经将 Notion 作为主力笔记和协作工具的用户，Notion AI 是效率倍增器。\n\n与 Notion 原生集成是其最大优势，用户在工作流程中无需切换工具即可获得 AI 辅助。对会议记录和文档整理的效率提升尤为显著，是 Notion 用户必备的 AI 加成。",
    "description_en": "An AI writing assistant integrated into the globally renowned note-taking and collaboration tool Notion, seamlessly embedding AI capabilities into the document editing workflow. Notion AI allows users to complete writing, editing, summarization, translation, and various other text processing tasks without leaving the Notion environment.\n\nCore features include AI writing assistance (continue writing, rewrite, expand, shorten), tone adjustment (professional, friendly, confident, etc.), meeting agenda generation, document summarization, action item extraction, translation, and spelling and grammar checking. Notion AI is deeply integrated with Notion's core features like databases and pages, accessible instantly within any document.\n\nSuitable for meeting notes organization, project documentation, knowledge base building, weekly and daily report writing, product requirement document drafting, and other office and work scenarios. Notion AI's greatest value is its deep workflow integration — users don't need to switch between tools.\n\nIdeal for teams and individuals using Notion for knowledge management and project collaboration. For users who have already adopted Notion as their primary note-taking and collaboration tool, Notion AI is a productivity multiplier.\n\nNative integration with Notion is its greatest advantage — users get AI assistance within their existing workflow without switching tools. The efficiency gains for meeting notes and document organization are particularly significant, making it an essential AI enhancement for Notion users."
  },
  "cursor": {
    "description": "基于 VS Code 深度优化的 AI 编程编辑器，是目前最受开发者欢迎的 AI 编程工具之一。Cursor 将 AI 深度融入代码编写的每一个环节，提供智能代码补全、多文件编辑、自然语言编程等能力。\n\n核心功能包括：Tab 智能代码补全（根据上下文预测和补全多行代码）、Cmd+K 内联编辑（用自然语言指示修改代码）、Composer 多文件同时编辑、AI 代码审查、上下文感知（理解项目结构和依赖关系）、AI 终端命令生成、模型选择（GPT/Claude 等）等。\n\n适用于日常编码开发、代码重构与优化、Bug 修复、新功能快速原型、代码库探索与学习、技术文档编写等开发场景。Cursor 在几乎所有编程任务中都能显著提升开发效率。\n\n适合全栈开发者、前端/后端工程师、学生、独立开发者、创业团队等。对于追求开发效率和代码质量的专业开发者来说，Cursor 是目前最强大的 AI 编程工具。\n\n与 VS Code 生态完美兼容（插件和设置直接迁移），AI 编程能力业界领先。Tab 智能补全的准确度和 Composer 的多文件编辑能力远超传统代码补全工具，是下一代开发者必备的 AI IDE。",
    "description_en": "An AI-powered code editor deeply optimized for VS Code, and one of the most popular AI coding tools among developers today. Cursor deeply integrates AI into every aspect of coding, offering intelligent code completion, multi-file editing, natural language programming, and more.\n\nCore features include Tab intelligent code completion (predicting and completing multi-line code based on context), Cmd+K inline editing (modify code with natural language instructions), Composer multi-file simultaneous editing, AI code review, context awareness (understanding project structure and dependencies), AI terminal command generation, and model selection (GPT, Claude, etc.).\n\nSuitable for daily coding and development, code refactoring and optimization, bug fixing, rapid prototyping of new features, codebase exploration and learning, technical documentation writing, and other development scenarios. Cursor significantly boosts development efficiency across virtually all programming tasks.\n\nIdeal for full-stack developers, frontend and backend engineers, students, indie developers, and startup teams. For professional developers pursuing development efficiency and code quality, Cursor is currently the most powerful AI coding tool.\n\nPerfect compatibility with the VS Code ecosystem (plugins and settings migrate directly), with industry-leading AI coding capabilities. The accuracy of Tab intelligent completion and Composer's multi-file editing ability far exceed traditional code completion tools, making it the essential AI IDE for the next generation of developers."
  },
  "gamma": {
    "description": "AI 驱动的演示文稿和文档创建工具，口号是\"像聊天一样创建演示文稿\"。Gamma 将 AI 能力与优雅的设计模板结合，让用户输入一个主题即可快速生成结构化的演示文稿、文档或网页。\n\n核心功能包括：AI 一键生成完整 PPT（输入主题或大纲即可）、智能排版与设计建议、多种专业模板库、实时协作编辑、嵌入应用和媒体内容（视频/表格/图表等）、导出 PPT/PDF、分析演示效果等。\n\n适用于商业汇报、项目提案、教学演示、产品发布、会议分享等需要快速制作高质量演示文稿的场景。特别适合需要频繁制作 PPT 但又不想花大量时间排版的职场人士。\n\n适合职场白领、创业者、教师、学生、咨询顾问等所有需要制作演示文稿的用户群体。对\"不想在排版上花时间\"的用户来说，Gamma 是完美的解决方案。\n\n快速生成和智能排版是其核心竞争力，能在几分钟内将想法转化为精美的演示文稿。设计感和易用性在同行业中领先，是目前最受欢迎的 AI PPT 工具之一。",
    "description_en": "An AI-powered presentation and document creation tool with the tagline \"create presentations like chatting.\" Gamma combines AI capabilities with elegant design templates, allowing users to input a topic and quickly generate structured presentations, documents, or web pages.\n\nCore features include one-click AI generation of complete PPTs (just input a topic or outline), smart layout and design suggestions, a library of professional templates, real-time collaborative editing, embedding of apps and media content (video, tables, charts, etc.), export to PPT/PDF, and presentation analytics.\n\nSuitable for business presentations, project proposals, teaching demonstrations, product launches, meeting sharing, and other scenarios requiring quick production of high-quality presentations. Particularly well-suited for professionals who frequently need to create PPTs but don't want to spend extensive time on layout and design.\n\nIdeal for office professionals, entrepreneurs, teachers, students, consultants, and anyone who needs to create presentations. For users who \"don't want to spend time on formatting,\" Gamma is the perfect solution.\n\nRapid generation and smart layout are its core competitive strengths, turning ideas into polished presentations within minutes. Design quality and ease of use lead the industry, making it one of the most popular AI PPT tools available."
  },
  "deepseek": {
    "description": "深度求索（DeepSeek）出品的国产大模型，以强大的推理能力和完全免费的定价策略在全球范围内引起广泛关注。DeepSeek 在数学推理、代码生成和逻辑分析方面表现突出，其开源模型在全球开发者社区中获得了极高评价。\n\n核心功能包括：深度推理（DeepSeek-R1 的思维链推理）、联网搜索、文件上传分析（支持图片、PDF、Word、Excel 等多种格式）、超长上下文（128K tokens）、代码生成与调试、数学问题求解等。DeepSeek 还开放了 API 接口供开发者使用。\n\n适用于数学推理、编程开发、学术研究、逻辑分析、复杂问题求解、内容创作等场景。其强大的推理能力使其在需要严密逻辑和深度思考的任务中表现尤为出色。\n\n适合开发者、研究人员、学生、数学爱好者，以及对 AI 推理能力有较高要求的专业用户。完全免费的定价使其成为预算有限但追求高质量 AI 服务的用户的首选。\n\n强大的推理能力（尤其是 R1 模型）和完全免费的定价是 DeepSeek 的核心优势。开源策略和技术透明度赢得了全球开发者社区的信任，是中国 AI 公司中技术实力最受国际认可的代表之一。",
    "description_en": "DeepSeek's domestically-produced large model, which has garnered worldwide attention for its powerful reasoning capabilities and completely free pricing. DeepSeek excels in mathematical reasoning, code generation, and logical analysis, with its open-source models receiving extremely high praise from the global developer community.\n\nCore features include deep reasoning (DeepSeek-R1's chain-of-thought reasoning), web search, file upload analysis (supporting images, PDF, Word, Excel, and more formats), ultra-long context (128K tokens), code generation and debugging, and mathematical problem solving. DeepSeek also provides API access for developers.\n\nSuitable for mathematical reasoning, programming and development, academic research, logical analysis, complex problem solving, content creation, and more. Its powerful reasoning capabilities make it particularly outstanding in tasks requiring rigorous logic and deep thinking.\n\nIdeal for developers, researchers, students, mathematics enthusiasts, and professional users with high demands for AI reasoning capabilities. The completely free pricing makes it the top choice for users on a budget who still seek high-quality AI services.\n\nPowerful reasoning capabilities (especially the R1 model) and completely free pricing are DeepSeek's core strengths. Its open-source strategy and technical transparency have earned the trust of the global developer community, making it one of the most internationally recognized representatives of Chinese AI companies' technical prowess."
  },
  "kling": {
    "description": "快手推出的 AI 视频生成工具，以惊人的视频质量和物理真实感在全球 AI 视频领域引起了广泛关注。可灵（Kling）支持文生视频和图生视频，画面质量、运动流畅度和镜头语言表达均达到世界一流水平。\n\n核心功能包括：文生视频（最长 2 分钟）、图生视频、视频延长（将短片段延长至完整作品）、运镜控制（推拉摇移等专业镜头运动）、首尾帧控制、AI 视频修复与增强。可灵在视频分辨率和帧率方面达到行业领先水平，支持高清乃至 1080p 输出。\n\n适用于短视频创作、广告素材制作、产品动画、创意视觉表达、社交媒体内容等场景。可灵在创意短剧和视觉特效方面展现出了惊人的潜力。\n\n适合短视频创作者、广告创意人、AI 艺术家、内容营销人员等。可灵在中国用户中尤其受欢迎，与快手短视频生态有良好的协同效应。\n\n视频质量和运动自然度达到国际一流水平，一键生成的高质量视频可直接用于社交平台发布。快手在视频技术领域的深厚积累为可灵提供了坚实的技术基础，是中国 AI 视频的代表作。",
    "description_en": "Kuaishou's AI video generation tool, which has garnered widespread global attention in the AI video space for its astonishing video quality and physical realism. Kling supports text-to-video and image-to-video generation, with image quality, motion fluidity, and cinematographic expression all reaching world-class levels.\n\nCore features include text-to-video generation (up to 2 minutes), image-to-video, video extension (extending short clips into complete works), camera movement control (professional lens movements like push, pull, pan, and tilt), start/end frame control, and AI video restoration and enhancement. Kling achieves industry-leading levels of video resolution and frame rate, supporting HD and even 1080p output.\n\nSuitable for short video creation, advertising asset production, product animations, creative visual expression, social media content, and more. Kling has demonstrated astonishing potential in creative short dramas and visual effects.\n\nIdeal for short video creators, advertising creatives, AI artists, and content marketers. Kling is particularly popular among Chinese users and has excellent synergy with the Kuaishou short video ecosystem.\n\nVideo quality and motion naturalness have reached top international standards, with one-click generation producing high-quality videos ready for social platform publishing. Kuaishou's deep accumulation in video technology provides a solid technical foundation, making Kling a representative work of Chinese AI video."
  },
  "claude": {
    "description": "Anthropic 开发的 AI 助手，以安全性、可靠性和长文本理解能力著称。Claude 支持高达 200K 的上下文窗口，可以一次性处理整本书籍或大量文档，在长文本摘要、深度分析和创意写作方面表现尤为出色。\n\n核心功能包括：超长文本理解和分析（200K 上下文）、代码生成与审查、多文档对比分析、创意写作与编辑、数据提取与结构化输出、Artifacts 可视化内容预览、Projects 项目协作。Claude Opus 是其最强模型，Sonnet 则在速度和能力之间取得了良好平衡。\n\n适用于学术研究、法律文档分析、技术文档编写、长篇内容创作、代码审查与重构、多语言翻译等需要深度理解和高质量输出的场景。特别适合需要处理大量文本的研究人员和内容创作者。\n\n适合学者、研究人员、律师、软件工程师、技术写作者、编辑等对内容质量和准确性要求较高的专业用户。对于注重 AI 安全性和响应质量的企业用户也是理想选择。\n\nAnthropic 以 Constitutional AI 训练方法确保模型行为符合人类价值观，安全性表现行业领先。200K 上下文窗口在处理超长文档时优势明显，是企业级文本处理的首选方案。",
    "description_en": "Anthropic's AI assistant, renowned for safety, reliability, and exceptional long-text comprehension. Claude supports a context window of up to 200K tokens, capable of processing entire books or large document collections in a single pass, excelling particularly at long-form summarization, deep analysis, and creative writing.\n\nCore features include ultra-long text understanding and analysis (200K context), code generation and review, multi-document comparison, creative writing and editing, data extraction and structured output, Artifacts for visual content preview, and Projects for team collaboration. Claude Opus is the most powerful model, while Sonnet strikes an excellent balance between speed and capability.\n\nSuitable for academic research, legal document analysis, technical documentation, long-form content creation, code review and refactoring, multilingual translation, and other scenarios requiring deep understanding and high-quality output. Particularly valuable for researchers and content creators dealing with large volumes of text.\n\nIdeal for scholars, researchers, lawyers, software engineers, technical writers, editors, and other professionals who demand high content quality and accuracy. Also an excellent choice for enterprises prioritizing AI safety and response quality.\n\nAnthropic's Constitutional AI training methodology ensures model behavior aligned with human values, with industry-leading safety performance. The 200K context window provides a decisive advantage when processing very long documents, making it the go-to solution for enterprise-grade text processing."
  },
  "gemini": {
    "description": "Google 推出的多模态 AI 模型家族，深度集成 Google 生态系统（Gmail、Docs、YouTube、Search 等），支持文本、图片、音频、视频、代码等多种输入形式。Gemini 系列包括 Ultra、Pro、Flash、Nano 等多个版本，覆盖从云端到设备端的各种场景。\n\n核心功能包括：多模态理解（图文音视）、超长上下文（Gemini 2.0 支持 200 万 tokens）、Google 应用集成（Gmail 总结、Docs 辅助写作）、Gemini Live 语音对话、Deep Research 深度研究、代码生成与调试、YouTube 视频内容分析。\n\n适用于日常问答、邮件处理、文档撰写、代码开发、视频内容分析、深度研究等场景。与 Google 生态的深度集成使其在办公场景中尤为高效，可直接在 Gmail、Docs 等应用内使用。\n\n适合 Google 生态重度用户、Android 手机用户、开发者（结合 Google AI Studio 和 Vertex AI）、研究人员、学生等。免费版功能较为丰富，Gemini Advanced 付费版解锁更强能力。\n\n背靠 Google 强大的技术实力和搜索能力，多模态理解和超长上下文是其差异化优势。与 Google 全家桶的深度集成大幅降低了使用门槛，是最具生态优势的 AI 助手之一。",
    "description_en": "Google's multimodal AI model family, deeply integrated with the Google ecosystem (Gmail, Docs, YouTube, Search, etc.), supporting text, images, audio, video, and code inputs. The Gemini series spans Ultra, Pro, Flash, and Nano editions, covering scenarios from cloud to on-device deployment.\n\nCore features include multimodal understanding (text, image, audio, video), ultra-long context (Gemini 2.0 supports 2 million tokens), Google app integration (Gmail summarization, Docs writing assistance), Gemini Live voice conversations, Deep Research for in-depth investigation, code generation and debugging, and YouTube video content analysis.\n\nSuitable for daily Q&A, email handling, document writing, code development, video content analysis, deep research, and more. The deep integration with Google's ecosystem makes it particularly efficient in office productivity scenarios, usable directly within Gmail, Docs, and other applications.\n\nIdeal for heavy Google ecosystem users, Android phone users, developers (via Google AI Studio and Vertex AI), researchers, and students. The free tier is feature-rich, while Gemini Advanced unlocks stronger capabilities.\n\nBacked by Google's formidable technical strength and search capabilities, multimodal understanding and ultra-long context are its key differentiators. Deep integration with the Google suite dramatically lowers the barrier to entry, making it one of the most ecosystem-advantaged AI assistants."
  },
  "tongyi": {
    "description": "阿里云推出的大型语言模型系列，支持对话、文档分析、代码生成等多种场景。通义千问（Tongyi Qianwen）在中文理解方面表现优异，特别针对中国文化、商业和语言习惯进行了深度优化，是国内企业用户的首选大模型之一。\n\n核心功能包括：多轮对话、长文档分析与问答（支持 1000 万 tokens 超长上下文）、代码生成与解释、图片理解、PPT 生成、通义听悟（音视频转文字与分析）、通义万相（AI 图像生成）等。通义千问系列已开源多个版本，开发者可自由部署。\n\n适用于企业知识管理、客服问答、文档处理、会议纪要整理、代码开发辅助、内容创作等场景。在国内企业服务场景中应用广泛，已深度集成到钉钉等阿里系产品中。\n\n适合国内企业用户、开发者、学生和普通用户。对于需要中文优化和国内云服务支持的用户是理想选择。企业用户可通过阿里云百炼平台进行定制和私有化部署。\n\n阿里云强大的云计算基础设施保障了服务的稳定性。中文理解和国内场景适配能力一流，开源策略有助于开发者社区生态建设，是企业级 AI 应用的可靠选择。",
    "description_en": "Alibaba Cloud's large language model series, supporting conversation, document analysis, code generation, and more. Tongyi Qianwen excels in Chinese language understanding, with deep optimization for Chinese culture, business practices, and linguistic conventions, making it a top choice for enterprise users in China.\n\nCore features include multi-turn dialogue, long document analysis and Q&A (supporting 10 million tokens of context), code generation and explanation, image understanding, PPT generation, Tongyi Tingwu (audio/video transcription and analysis), Tongyi Wanxiang (AI image generation), and more. Multiple versions of the Tongyi Qianwen series have been open-sourced for developers to deploy freely.\n\nSuitable for enterprise knowledge management, customer service Q&A, document processing, meeting minutes organization, code development assistance, content creation, and more. Widely deployed in Chinese enterprise service scenarios and deeply integrated into Alibaba ecosystem products like DingTalk.\n\nIdeal for enterprise users in China, developers, students, and general users. An excellent choice for those needing Chinese-optimized AI and domestic cloud service support. Enterprise users can customize and deploy privately via the Alibaba Cloud Bailian platform.\n\nAlibaba Cloud's powerful cloud computing infrastructure ensures service stability. First-class Chinese understanding and domestic scenario adaptation, combined with an open-source strategy that fosters developer community growth, make it a reliable choice for enterprise-grade AI applications."
  },
  "kimi": {
    "description": "月之暗面（Moonshot AI）出品的长文本 AI 助手，以其强大的超长上下文处理能力迅速走红。Kimi 支持高达 200 万字的上下文窗口，可以一次性处理和深度理解海量文档，在文档阅读、研究和分析领域独树一帜。\n\n核心功能包括：超长文本理解与分析（200 万字）、多文件同时上传与对比分析、联网搜索与信息整合、代码生成与调试、网页链接内容抓取与分析、图片文字识别（OCR）、专业报告生成等。Kimi 还提供浏览器扩展，方便随时调用。\n\n适用于学术论文研读、法律合同审查、技术文档分析、市场研究报告撰写、长篇小说阅读与总结等需要深度理解大量文本的场景。特别适合需要快速消化大量信息的知识工作者。\n\n适合研究生、学者、律师、金融分析师、咨询顾问、记者编辑等信息密集型职业的用户。对于经常需要阅读和分析长篇文档的专业人士来说，Kimi 是效率神器。\n\n200 万字的超长上下文窗口是其核心竞争力，在文档理解深度和广度上远超竞品。中文理解自然流畅，免费额度充足，是国内长文本 AI 场景的首选工具。",
    "description_en": "Moonshot AI's long-text AI assistant, which rapidly gained popularity for its powerful ultra-long context processing capabilities. Kimi supports a context window of up to 2 million Chinese characters, capable of processing and deeply understanding massive documents in a single pass, standing out uniquely in document reading, research, and analysis.\n\nCore features include ultra-long text understanding and analysis (2 million characters), simultaneous multi-file upload and comparative analysis, web search and information synthesis, code generation and debugging, webpage content extraction and analysis, image text recognition (OCR), and professional report generation. Kimi also offers a browser extension for convenient on-demand access.\n\nSuitable for academic paper reading, legal contract review, technical document analysis, market research report writing, novel reading and summarization, and other scenarios requiring deep understanding of large text volumes. Particularly valuable for knowledge workers who need to rapidly digest substantial information.\n\nIdeal for graduate students, scholars, lawyers, financial analysts, consultants, journalists, and editors — professionals in information-intensive roles. For anyone who frequently needs to read and analyze long documents, Kimi is a productivity game-changer.\n\nThe 2-million-character ultra-long context window is its core competitive advantage, surpassing competitors in both depth and breadth of document understanding. Natural and fluent Chinese comprehension paired with generous free quotas make it the go-to tool for long-text AI scenarios in China."
  },
  "doubao": {
    "description": "字节跳动出品的 AI 对话助手，支持网页、App、小程序、PC 客户端等多端使用。豆包基于字节自研的豆包大模型（ByteDance LLM），中文对话体验流畅自然，在国内 AI 助手市场中用户规模领先。\n\n核心功能包括：多轮对话、图片生成与理解、AI 搜索联网问答、文档分析（支持 PDF/Word/PPT 等格式）、网页链接内容提取、AI 绘画、AI 角色扮演、语音克隆等。豆包还支持创建个性化 AI 智能体，满足不同场景需求。\n\n适用于日常聊天、知识问答、内容创作、学习辅导、娱乐互动等广泛场景。豆包多端同步的特性使其在各种使用环境下都能保持良好体验，手机端体验尤其出色。\n\n适合国内普通用户、学生、内容创作者等。豆包的免费策略和低使用门槛使其成为国内最亲民的 AI 助手之一。对于寻求中文对话体验优秀且完全免费的用户是首选。\n\n字节跳动强大的产品能力和流量生态为豆包提供了广泛的用户基础。完全免费的定价策略降低了使用门槛，多端覆盖和中文体验优化使其在国内市场竞争力强劲。",
    "description_en": "ByteDance's AI chat assistant, available across web, mobile app, mini-program, and desktop client. Doubao is powered by ByteDance's self-developed Doubao large model (ByteDance LLM), delivering a smooth and natural Chinese conversation experience, with a leading user base in China's domestic AI assistant market.\n\nCore features include multi-turn dialogue, image generation and understanding, AI-powered web search, document analysis (supporting PDF, Word, PPT, and more formats), webpage content extraction, AI drawing, AI character roleplay, and voice cloning. Doubao also supports creating personalized AI agents to meet diverse scenario needs.\n\nSuitable for everyday chatting, knowledge Q&A, content creation, learning support, entertainment and interaction, and a wide range of other scenarios. Doubao's multi-device sync ensures a consistent experience across all usage environments, with a particularly excellent mobile experience.\n\nIdeal for general users in China, students, content creators, and more. Doubao's free pricing and low barrier to entry make it one of the most accessible AI assistants in China. The top choice for users seeking an excellent Chinese conversation experience at no cost.\n\nByteDance's strong product capabilities and traffic ecosystem provide Doubao with a broad user foundation. A completely free pricing model eliminates barriers to entry, and multi-device coverage with Chinese experience optimization gives it strong competitive momentum in the domestic market."
  },
  "poe": {
    "description": "Quora 出品的 AI 模型聚合平台，允许用户在一个界面中同时访问 Claude、GPT、Gemini、Llama 等多种主流 AI 模型。Poe 的核心价值在于让用户无需在多个 AI 服务之间切换，一站式体验不同模型的能力和风格。\n\n核心功能包括：多模型聚合访问、模型对比（同一问题查看不同模型的回答）、自定义 Bot 创建（可设定 prompt 和知识库）、社区共享的 Bot 广场、图片生成、文件分析、联网搜索等。Poe 还支持开发者通过 API 发布自己的 AI Bot。\n\n适用于模型能力对比测试、不同任务选择最优模型、社区 AI 应用探索、快速原型验证等场景。当你不确定哪个模型最适合当前任务时，Poe 的多模型对比功能极其有用。\n\n适合 AI 爱好者、开发者、产品经理等需要对比和体验不同 AI 模型的用户。对于想在一个平台上使用多种顶级 AI 模型但又不想分别付费的用户，Poe 提供了便利的统一定价。\n\n多模型聚合是 Poe 的独特卖点，用户可按需选择最适合的模型而无需分别注册和付费。社区 Bot 生态丰富了使用场景，是 AI 模型探索和对比的最佳入口。",
    "description_en": "Quora's AI model aggregation platform, allowing users to access multiple mainstream AI models — including Claude, GPT, Gemini, Llama, and more — from a single interface. Poe's core value lies in eliminating the need to switch between multiple AI services, offering a one-stop experience of different models' capabilities and styles.\n\nCore features include multi-model aggregated access, model comparison (viewing different models' responses to the same question), custom Bot creation (with customizable prompts and knowledge bases), a community-shared Bot marketplace, image generation, file analysis, and web search. Poe also supports developers in publishing their own AI Bots via API.\n\nSuitable for model capability comparison and testing, selecting the optimal model for different tasks, community AI application exploration, and rapid prototype validation. When you're unsure which model best fits your current task, Poe's multi-model comparison is exceptionally useful.\n\nIdeal for AI enthusiasts, developers, product managers, and anyone who wants to compare and experience different AI models. For users wanting access to multiple top-tier AI models on one platform without managing separate subscriptions, Poe offers convenient unified pricing.\n\nMulti-model aggregation is Poe's unique selling point — users can choose the best model for each task without registering and paying for each service separately. The community Bot ecosystem enriches the usage scenarios, making it the best entry point for AI model exploration and comparison."
  },
  "dall-e": {
    "description": "OpenAI 推出的 AI 图像生成模型，现已集成在 ChatGPT 和 Microsoft Designer 中。DALL-E 3 在文本理解方面有大幅提升，能够准确理解复杂的提示词并在图像中正确呈现文字和细节，是目前提示词遵循能力最强的图像生成模型之一。\n\n核心功能包括：文本到图像生成（支持极其详细的描述）、图像局部编辑与重绘、风格精准控制、文字渲染到图像中、与 ChatGPT 无缝集成（自然语言交互式创作）、多种尺寸和比例输出等。\n\n适用于社交媒体配图、营销素材制作、教育插图、创意原型、儿童绘本创作、产品概念图等场景。与 ChatGPT 的集成为不熟悉提示词工程的普通用户降低了创作门槛。\n\n适合市场营销人员、内容创作者、教师、家长、创业者、普通用户等。DALL-E 的最大优势在于与 ChatGPT 的无缝整合，用户只需用自然语言描述想法即可生成图像，无需学习复杂的提示词技巧。\n\n与 ChatGPT 的深度集成是 DALL-E 的最大差异化优势。提示词理解能力极强，特别擅长在图像中正确渲染文字，是目前门槛最低的 AI 图像生成工具之一。",
    "description_en": "OpenAI's AI image generation model, now integrated into ChatGPT and Microsoft Designer. DALL-E 3 has significantly improved text understanding, accurately interpreting complex prompts and correctly rendering text and details within images, making it one of the most prompt-faithful image generation models available.\n\nCore features include text-to-image generation (supporting extremely detailed descriptions), localized image editing and repainting, precise style control, text rendering within images, seamless ChatGPT integration (natural language interactive creation), and multiple size and aspect ratio outputs.\n\nSuitable for social media imagery, marketing material creation, educational illustrations, creative prototypes, children's book illustrations, product concept images, and more. Integration with ChatGPT lowers the creative barrier for general users unfamiliar with prompt engineering.\n\nIdeal for marketers, content creators, teachers, parents, entrepreneurs, and general users. DALL-E's greatest strength is its seamless integration with ChatGPT — users simply describe their ideas in natural language to generate images, with no need to learn complex prompting techniques.\n\nDeep integration with ChatGPT is DALL-E's key differentiator. Extremely strong prompt comprehension, particularly adept at correctly rendering text in images, makes it one of the most accessible AI image generation tools available."
  },
  "stable-diffusion": {
    "description": "Stability AI 推出的开源 AI 图像生成模型系列，支持本地部署和高度自定义。Stable Diffusion 拥有全球最大的开源图像生成社区，用户可基于基础模型进行微调（Fine-tuning）、LoRA 训练、ControlNet 精确控制等，灵活性和可控性远超闭源商业产品。\n\n核心功能包括：文本到图像生成、图像到图像转换（图生图）、局部重绘（Inpainting/Outpainting）、ControlNet 精确构图控制、LoRA 风格定制、模型微调、ComfyUI 可视化工作流编排、视频生成等。通过 Automatic1111 WebUI 或 ComfyUI 等开源界面操作。\n\n适用于专业艺术创作、游戏资产批量生成、建筑可视化、产品设计、学术研究、AI 艺术探索等需要高度自定义和精细控制的场景。对版权和隐私有严格要求的企业可以选择本地部署。\n\n适合 AI 艺术家、技术型设计师、AI 研究人员、游戏开发者、注重隐私的企业用户等。对技术要求较高，适合有技术背景且追求创作自由的用户。\n\n完全开源和本地化部署能力是其最大优势，不受商业服务限制。社区模型生态极其丰富（CivitAI 上有数万个微调模型），可控性和可定制性在业内遥遥领先。",
    "description_en": "Stability AI's open-source AI image generation model series, supporting local deployment and extensive customization. Stable Diffusion boasts the world's largest open-source image generation community, where users can fine-tune base models, train LoRA adapters, and apply ControlNet for precise control — offering flexibility and controllability far beyond closed-source commercial products.\n\nCore features include text-to-image generation, image-to-image transformation, inpainting and outpainting, ControlNet for precise composition control, LoRA style customization, model fine-tuning, ComfyUI visual workflow orchestration, and video generation. Operated through open-source interfaces like Automatic1111 WebUI or ComfyUI.\n\nSuitable for professional art creation, game asset batch generation, architectural visualization, product design, academic research, AI art exploration, and other scenarios requiring high customization and fine-grained control. Enterprises with strict copyright and privacy requirements can opt for local deployment.\n\nIdeal for AI artists, technically-oriented designers, AI researchers, game developers, and privacy-conscious enterprise users. Requires some technical skill, best suited for users with a technical background who value creative freedom.\n\nComplete open-source availability and local deployment capability are its greatest strengths, free from commercial service restrictions. The community model ecosystem is extraordinarily rich (tens of thousands of fine-tuned models on CivitAI), with controllability and customizability far ahead of the industry."
  },
  "leonardo": {
    "description": "面向游戏开发者和创意工作者的 AI 图像生成平台，在游戏资产生成、角色设计和场景概念图方面表现出色。Leonardo AI 提供了丰富的预训练模型和直观的操作界面，降低了 AI 图像创作的技术门槛。\n\n核心功能包括：文本到图像生成、图像到图像转换、AI Canvas 画布编辑、自定义模型训练（上传自己的素材训练专属风格）、实时图像生成、批量资产产出、透明背景生成、3D 纹理生成等。平台内置多种风格模型，覆盖游戏美术的常见需求。\n\n适用于游戏角色设计、场景概念图、道具图标生成、游戏宣传素材、独立游戏开发、创意原型验证等游戏和创意行业场景。特别适合需要批量产出游戏美术资产的小型开发团队。\n\n适合独立游戏开发者、游戏美术师、概念设计师、创意工作室等。对游戏行业从业者和需要快速产出高质量视觉素材的创意工作者最为适合。\n\n专注于游戏和创意行业的垂直定位使其在游戏资产生成领域具有独特优势。自定义模型训练功能允许团队建立自己的风格库，提高资产产出的一致性和效率。",
    "description_en": "An AI image generation platform designed for game developers and creative professionals, excelling in game asset generation, character design, and environment concept art. Leonardo AI offers a rich set of pre-trained models and an intuitive interface, lowering the technical barrier to AI image creation.\n\nCore features include text-to-image generation, image-to-image transformation, AI Canvas for in-app editing, custom model training (upload your own assets to train bespoke styles), real-time image generation, batch asset production, transparent background generation, and 3D texture generation. The platform includes multiple style models covering common game art needs.\n\nSuitable for game character design, environment concept art, prop and icon generation, game promotional materials, indie game development, creative prototype validation, and other gaming and creative industry scenarios. Particularly well-suited for small development teams needing to produce game art assets at scale.\n\nIdeal for indie game developers, game artists, concept designers, and creative studios. Best for gaming industry professionals and creatives who need to rapidly produce high-quality visual assets.\n\nIts specialized focus on the gaming and creative industries gives it unique advantages in game asset generation. The custom model training feature allows teams to build their own style library, improving asset output consistency and efficiency."
  },
  "yige": {
    "description": "百度基于文心大模型推出的 AI 艺术创作平台，专注于中文用户的图像生成需求。文心一格在理解中文提示词和中国文化元素方面具有天然优势，能够准确生成中国风、国潮、古风等具有文化特色的视觉内容。\n\n核心功能包括：文本到图像生成（中文提示词优先）、多种艺术风格选择（国风、二次元、写实、水彩等）、AI 图片编辑（智能抠图、图片修复、图片扩展）、高清放大、作品分享社区等。文心一格还提供 API 接口供企业用户批量调用。\n\n适用于中文社交媒体内容创作、中国风艺术创作、营销海报设计、电商产品图、教育配图、个人艺术创作等场景。对需要中国文化和中文语境下视觉表达的用户最为合适。\n\n适合国内设计师、新媒体运营、电商从业者、艺术爱好者、教育工作者等。对中文提示词更习惯、偏好中国风美学的用户是文心一格的核心受众。\n\n中文提示词理解和中国文化元素的准确表达是其核心竞争力。百度在中文 AI 领域的技术积累保证了文心一格在国内市场的独特价值，是创作中国风视觉内容的首选工具。",
    "description_en": "Baidu's AI art creation platform based on the Wenxin large model, focused on Chinese users' image generation needs. Yige has natural advantages in understanding Chinese prompts and Chinese cultural elements, accurately generating culturally distinctive visual content such as Chinese traditional style, guochao (national trend), and classical aesthetics.\n\nCore features include text-to-image generation (Chinese prompt optimized), multiple artistic style options (Chinese traditional, anime, photorealistic, watercolor, etc.), AI image editing (smart cutout, image restoration, image expansion), HD upscaling, and a work-sharing community. Yige also provides API access for enterprise batch usage.\n\nSuitable for Chinese social media content creation, Chinese-style art creation, marketing poster design, e-commerce product images, educational illustrations, personal art projects, and more. Most suitable for users needing visual expression within Chinese cultural and linguistic contexts.\n\nIdeal for domestic designers, new media operators, e-commerce professionals, art enthusiasts, and educators. Users who are more comfortable with Chinese prompts and prefer Chinese-style aesthetics form Yige's core audience.\n\nChinese prompt comprehension and accurate expression of Chinese cultural elements are its core competitive strengths. Baidu's technical accumulation in Chinese AI ensures Yige's unique value in the domestic market, making it the go-to tool for creating Chinese-style visual content."
  },
  "jimeng": {
    "description": "字节跳动旗下的 AI 图像与视频创作平台（原剪映 Dreamina），融合了图像生成、视频生成和图片编辑能力。即梦在中文创意内容生成方面表现优秀，与抖音、剪映等内容生态紧密相连。\n\n核心功能包括：文本到图像生成、文本到视频生成、图片智能编辑（扩图、消除、局部重绘）、AI 风格转换、数字人视频创作、高清画面放大等。即梦的特色在于将 AI 图像和 AI 视频能力整合在一个平台中。\n\n适用于短视频创作、社交媒体内容制作、产品宣传视频、创意海报设计、个人艺术创作等场景。特别适合需要同时产出静态图像和动态视频的内容创作者。\n\n适合短视频创作者、社交媒体运营、电商卖家、设计师、普通用户等。与字节跳动内容生态的整合使得即梦对于抖音和剪映用户尤为便利。\n\n图像与视频生成的一体化是即梦的差异化优势。背靠字节跳动的技术实力和内容生态，即梦在短视频创作场景中具有独特的协同效应。",
    "description_en": "ByteDance's AI image and video creation platform (formerly Jianying Dreamina), integrating image generation, video generation, and image editing capabilities. Jimeng performs excellently in Chinese creative content generation and is closely connected to the Douyin (TikTok China) and Jianying content ecosystem.\n\nCore features include text-to-image generation, text-to-video generation, smart image editing (outpainting, removal, localized repainting), AI style transfer, digital human video creation, and HD upscaling. Jimeng's distinctive feature is combining AI image and AI video capabilities in a single platform.\n\nSuitable for short video creation, social media content production, product promotional videos, creative poster design, personal art projects, and more. Particularly well-suited for content creators who need to produce both static images and dynamic videos.\n\nIdeal for short video creators, social media operators, e-commerce sellers, designers, and general users. Integration with ByteDance's content ecosystem makes Jimeng especially convenient for Douyin and Jianying users.\n\nThe unification of image and video generation is Jimeng's differentiating advantage. Backed by ByteDance's technical strength and content ecosystem, Jimeng has unique synergistic effects in short video creation scenarios."
  },
  "runway": {
    "description": "专业级 AI 视频生成和编辑平台，提供从文生视频、图生视频到视频编辑、视觉特效的完整工具链。Runway 是创意专业人士首选的 AI 视频工具之一，已被广泛用于电影、广告、MV 等商业制作中。\n\n核心功能包括：Gen-4 文生视频/图生视频（最新旗舰模型）、视频修复与扩展（Expand Video）、运动笔刷（Motion Brush）精确运动控制、视频风格化（Video to Video）、绿幕抠像、AI 训练自定义模型、多机位生成、Act-One 角色动画等。\n\n适用于电影和视频制作、广告创意、视觉特效、社交媒体内容、艺术装置、音乐视频等专业创作场景。Runway 的一站式工作流使其成为视频创作者从创意到成品的完整解决方案。\n\n适合专业视频创作者、电影制作人、广告公司、视觉特效艺术家、数字艺术家等。对创作质量和工具链完整性有高要求的专业人士最为适合。\n\nRunway 是 AI 视频领域的先驱和持续创新者，从 Gen-1 到 Gen-4 的模型迭代体现了强大的研发能力。完整的工具链和专业级的输出质量使其在专业创作领域建立了坚实地位。",
    "description_en": "A professional-grade AI video generation and editing platform, providing a complete toolchain from text-to-video and image-to-video generation to video editing and visual effects. Runway is one of the top AI video tools preferred by creative professionals and has been widely used in commercial productions including films, advertisements, and music videos.\n\nCore features include Gen-4 text-to-video and image-to-video generation (latest flagship model), video restoration and expansion (Expand Video), Motion Brush for precise motion control, video stylization (Video to Video), green screen keying, custom AI model training, multi-camera generation, and Act-One character animation.\n\nSuitable for film and video production, advertising creative work, visual effects, social media content, art installations, music videos, and other professional creative scenarios. Runway's all-in-one workflow makes it a complete solution for video creators from ideation to finished product.\n\nIdeal for professional video creators, filmmakers, advertising agencies, VFX artists, and digital artists. Best suited for professionals who demand high creation quality and a complete toolchain.\n\nRunway is a pioneer and continuous innovator in the AI video space, with model iterations from Gen-1 to Gen-4 demonstrating strong R&D capabilities. The complete toolchain and professional-grade output quality have established it firmly in the professional creative domain."
  },
  "pika": {
    "description": "快速 AI 视频生成工具，以操作简单和创意趣味性为特色。Pika 允许用户通过文本描述或上传图片快速生成创意短视频，无需专业视频制作经验，极大降低了视频创作的门槛。\n\n核心功能包括：文本到视频生成、图片到视频生成（让静态图片动起来）、视频风格转换、视频延长、唇形同步（Lip Sync）、Pikaffects 特效、视频画面扩展修改等。Pika 2.0 引入了场景成分控制，用户可以更精确地引导视频生成。\n\n适用于社交媒体短视频创作、创意表达、趣味视频制作、产品快速展示、个人娱乐等场景。特别适合需要快速产出有创意的短视频内容但缺乏专业视频制作技能的用户。\n\n适合社交媒体用户、内容创作者、营销人员、普通用户等。Pika 的低门槛和趣味性使其成为大众用户接触 AI 视频创作的最佳入门工具。\n\n操作极其简单、创意趣味性强是 Pika 的核心竞争力。快速生成和丰富的特效选项使其在短视频和社交内容创作场景中特别有吸引力，是个人用户和社交媒体创作者的理想选择。",
    "description_en": "A fast AI video generation tool characterized by simplicity and creative fun. Pika allows users to quickly generate creative short videos through text descriptions or image uploads, requiring no professional video production experience and dramatically lowering the barrier to video creation.\n\nCore features include text-to-video generation, image-to-video generation (bringing static images to life), video style transformation, video extension, lip sync, Pikaffects special effects, and video frame expansion and modification. Pika 2.0 introduced scene ingredient control, allowing users to guide video generation with greater precision.\n\nSuitable for social media short video creation, creative expression, fun video production, quick product showcases, personal entertainment, and more. Particularly well-suited for users who need to quickly produce creative short video content but lack professional video production skills.\n\nIdeal for social media users, content creators, marketers, and general users. Pika's low barrier to entry and fun factor make it the best entry-level tool for mass users to experience AI video creation.\n\nExtremely simple operation and strong creative fun are Pika's core competitive strengths. Fast generation and rich special effects options make it particularly attractive for short video and social content creation scenarios — an ideal choice for individual users and social media creators."
  },
  "heygen": {
    "description": "业界领先的 AI 数字人视频生成平台，专注于虚拟主播、AI 数字人和多语言视频制作。HeyGen 的核心技术在于高度逼真的数字人形象生成和精准的唇形同步，使得 AI 生成的视频几乎无法与真人录制的视频区分。\n\n核心功能包括：AI 数字人形象创建（拍照即可创建数字分身）、多语言视频翻译与配音（保留原声特征）、AI 脚本生成、模板化视频制作、团队协作、API 接口。唇形同步技术支持 40+ 种语言，数字人表情和手势自然流畅。\n\n适用于企业培训视频、多语言营销内容、产品演示、个性化销售视频、在线教育、内部沟通等商业场景。特别适合需要批量制作多语言视频内容的跨国企业和教育机构。\n\n适合企业培训部门、市场营销团队、在线教育平台、跨境电商卖家、内容创作者等。对需要规模化产出真人出镜视频但又不方便实际拍摄的用户，HeyGen 是最佳解决方案。\n\n数字人技术的行业标杆，唇形同步和表情自然度远超竞品。多语言配音保留原声特征的能力独一无二，是企业级 AI 视频制作的首选平台。",
    "description_en": "An industry-leading AI digital human video generation platform, focused on virtual hosts, AI avatars, and multilingual video production. HeyGen's core technology lies in highly realistic digital human generation and precise lip synchronization, making AI-generated videos nearly indistinguishable from real-person recordings.\n\nCore features include AI digital human creation (create a digital twin from a single photo), multilingual video translation and dubbing (preserving original voice characteristics), AI script generation, templated video production, team collaboration, and API access. Lip-sync technology supports 40+ languages, with natural and fluid digital human expressions and gestures.\n\nSuitable for corporate training videos, multilingual marketing content, product demonstrations, personalized sales videos, online education, internal communications, and other business scenarios. Particularly valuable for multinational companies and educational institutions needing to produce multilingual video content at scale.\n\nIdeal for corporate training departments, marketing teams, online education platforms, cross-border e-commerce sellers, and content creators. For users who need to produce talking-head videos at scale but find actual filming inconvenient, HeyGen is the optimal solution.\n\nHeyGen sets the industry benchmark for digital human technology, with lip-sync accuracy and expression naturalness far exceeding competitors. The ability to preserve original voice characteristics in multilingual dubbing is unique, making it the premier platform for enterprise-grade AI video production."
  },
  "jianying": {
    "description": "字节跳动旗下国民级视频编辑工具，集成了丰富的 AI 功能，是中国用户最常用的视频创作应用之一。剪映（海外版 CapCut）将专业级的视频编辑能力与 AI 技术融合，让普通用户也能轻松制作高质量视频。\n\n核心功能包括：AI 智能剪辑（自动识别精彩片段）、AI 调色（一键电影级调色）、AI 字幕（自动语音识别生成字幕）、AI 配音和变声、AI 数字人、AI 商品图生成、AI 消除（移除视频中不需要的元素）、海量模板和特效素材库等。\n\n适用于短视频创作（抖音/快手/TikTok）、Vlog 制作、产品宣传、教育培训、个人记录等日常视频制作场景。剪映与抖音的深度绑定使其成为短视频创作者的标配工具。\n\n适合短视频创作者、新媒体运营、内容创业者、学生、普通用户等。从手机端到电脑端的全覆盖使其适合不同使用习惯的用户群体。\n\n剪映的最大优势在于免费、易用和强大的 AI 功能整合。与抖音生态的深度绑定和海量的模板素材使其成为短视频创作领域不可替代的工具。",
    "description_en": "ByteDance's nationally popular video editing tool, integrating rich AI features and serving as one of the most used video creation applications among Chinese users. Jianying (known as CapCut internationally) fuses professional-grade video editing capabilities with AI technology, enabling ordinary users to easily create high-quality videos.\n\nCore features include AI smart editing (automatic highlight detection), AI color grading (one-click cinematic color), AI subtitles (automatic speech recognition for caption generation), AI dubbing and voice changing, AI digital humans, AI product image generation, AI removal (eliminating unwanted elements from video), and a vast library of templates and special effects assets.\n\nSuitable for short video creation (Douyin/Kuaishou/TikTok), vlog production, product promotion, education and training, personal documentation, and other daily video production scenarios. Jianying's deep integration with Douyin makes it the standard tool for short video creators.\n\nIdeal for short video creators, new media operators, content entrepreneurs, students, and general users. Full coverage from mobile to desktop suits users with different usage habits.\n\nJianying's greatest strengths lie in being free, easy to use, and having powerful AI feature integration. Deep integration with the Douyin ecosystem and massive template and asset libraries make it an irreplaceable tool in the short video creation space."
  },
  "jasper": {
    "description": "面向市场营销团队的 AI 内容生成平台，专注于营销文案、博客文章、社交媒体内容和广告文案的批量创作。Jasper 帮助营销团队规模化产出高质量内容，是企业内容营销的主流 AI 工具之一。\n\n核心功能包括：品牌声音定制（Brand Voice 确保内容风格一致）、多类型内容模板（博客/邮件/社交媒体/广告/产品描述等）、Jasper Chat 对话式创作、SEO 内容优化、图片生成、团队协作与审批工作流、多语言内容生成等。\n\n适用于企业内容营销、博客运营、社交媒体管理、广告文案撰写、产品描述批量生成等商业营销场景。特别适合需要规模化产出品牌内容但人力有限的增长团队。\n\n适合市场营销团队、内容创作者、SEO 专家、社交媒体经理、品牌经理等。对生产大量品牌内容的 B2B 和 B2C 企业尤其有价值。\n\n专注企业内容营销的垂直定位使其在营销 AI 工具中具有独特的专业性。品牌声音定制和团队协作功能符合企业级内容生产的需求，是规模化内容营销的得力助手。",
    "description_en": "An AI content generation platform designed for marketing teams, focused on the batch creation of marketing copy, blog posts, social media content, and advertising copy. Jasper helps marketing teams scale high-quality content production and is one of the mainstream AI tools for enterprise content marketing.\n\nCore features include brand voice customization (Brand Voice ensures consistent content style), multi-format content templates (blog, email, social media, advertising, product descriptions, etc.), Jasper Chat for conversational creation, SEO content optimization, image generation, team collaboration and approval workflows, and multilingual content generation.\n\nSuitable for enterprise content marketing, blog operations, social media management, advertising copywriting, batch product description generation, and other commercial marketing scenarios. Particularly valuable for growth teams needing to scale branded content production with limited personnel.\n\nIdeal for marketing teams, content creators, SEO specialists, social media managers, and brand managers. Especially valuable for B2B and B2C enterprises producing large volumes of brand content.\n\nIts vertical focus on enterprise content marketing gives it unique professional depth among marketing AI tools. Brand voice customization and team collaboration features meet enterprise-grade content production needs, making it a powerful assistant for scaled content marketing."
  },
  "copy-ai": {
    "description": "AI 驱动的营销文案和销售内容生成工具，提供丰富的模板和自动化工作流。Copy.ai 帮助销售和营销团队快速生成高质量的邮件、广告文案、社交媒体内容、产品描述等，大幅提高内容产出效率。\n\n核心功能包括：多类型文案模板（邮件/广告/LinkedIn/Sales Copy 等）、AI 工作流自动化（批量生成和优化）、品牌语调定制、多语言内容生成、销售话术生成、落地页文案优化、与主流营销工具集成等。\n\n适用于销售邮件撰写、社交媒体内容管理、广告文案创作、产品描述撰写、落地页优化等营销和销售场景。特别适合需要高频产出短文案的增长和销售团队。\n\n适合销售代表、市场营销人员、增长黑客、电商运营、内容创作者等。对需要大量个性化销售沟通的 B2B 销售团队尤其有价值。\n\n丰富的模板和自动化工作流使其在营销文案批量产出方面效率极高。操作界面直观友好，即使没有文案经验的用户也能快速上手。",
    "description_en": "An AI-powered marketing copy and sales content generation tool, offering rich templates and automated workflows. Copy.ai helps sales and marketing teams rapidly generate high-quality emails, advertising copy, social media content, product descriptions, and more, significantly improving content output efficiency.\n\nCore features include multi-format copy templates (email, ads, LinkedIn, sales copy, etc.), AI workflow automation (batch generation and optimization), brand tone customization, multilingual content generation, sales pitch generation, landing page copy optimization, and integration with mainstream marketing tools.\n\nSuitable for sales email writing, social media content management, advertising copy creation, product description writing, landing page optimization, and other marketing and sales scenarios. Particularly valuable for growth and sales teams needing high-frequency short-copy output.\n\nIdeal for sales representatives, marketers, growth hackers, e-commerce operators, and content creators. Especially valuable for B2B sales teams needing high volumes of personalized sales communications.\n\nRich templates and automated workflows make it extremely efficient for batch marketing copy production. The intuitive and friendly interface allows even users with no copywriting experience to get started quickly."
  },
  "grammarly": {
    "description": "全球用户量最大的 AI 英语写作助手，提供实时的语法检查、拼写纠正、语气建议、原创性检测和风格优化。Grammarly 不只是一个校对工具，更是帮助用户提升英语写作水平的智能导师，被全球数千万用户信赖。\n\n核心功能包括：实时语法和拼写检查、语气检测与调整（正式/友好/自信等）、清晰度优化（简化复杂句子）、词汇增强（同义词和精准用词建议）、原创性检测（查重）、Gen AI 写作辅助（续写、改写、头脑风暴）、多平台支持（浏览器/桌面/移动/Office 插件等）。\n\n适用于英文学术论文、商务邮件、工作报告、博客文章、社交媒体、求职信等所有英语写作场景。Grammarly 的实时检测使其成为英语非母语用户的必备工具。\n\n适合英语非母语的学习者和职场人士、需要用英语进行专业写作的学生和研究人员、需要确保品牌内容质量的营销和公关团队。\n\n全球最成熟的 AI 写作助手，英语语法和语气检测精准度行业最高。多平台无缝覆盖和实时检测特性使其成为提升英语写作质量不可或缺的工具。",
    "description_en": "The world's most widely used AI English writing assistant, providing real-time grammar checking, spell correction, tone suggestions, originality detection, and style optimization. Grammarly is more than just a proofreading tool — it's an intelligent coach helping users improve their English writing skills, trusted by tens of millions of users worldwide.\n\nCore features include real-time grammar and spell checking, tone detection and adjustment (formal, friendly, confident, etc.), clarity optimization (simplifying complex sentences), vocabulary enhancement (synonyms and precise word suggestions), originality detection (plagiarism checking), Gen AI writing assistance (continue writing, rewrite, brainstorm), and multi-platform support (browser, desktop, mobile, Office plugins, etc.).\n\nSuitable for English academic papers, business emails, work reports, blog posts, social media, cover letters, and all other English writing scenarios. Grammarly's real-time detection makes it an essential tool for non-native English speakers.\n\nIdeal for English learners and professionals who are non-native speakers, students and researchers needing to write professionally in English, and marketing and PR teams needing to ensure brand content quality.\n\nThe world's most mature AI writing assistant, with the highest accuracy in the industry for English grammar and tone detection. Seamless multi-platform coverage and real-time detection make it an indispensable tool for improving English writing quality."
  },
  "xinghuo": {
    "description": "科大讯飞推出的 AI 大模型平台，在语音技术和中文自然语言处理方面积累深厚。讯飞星火集语音识别、语音合成和大模型能力于一体，在音视频处理、口语评测和中文写作场景中具有独特优势。\n\n核心功能包括：多轮对话、文档分析与问答、代码生成、AI 绘画、语音输入与输出、PPT 生成、数学和逻辑推理、联网搜索等。讯飞星火的语音能力尤为突出，支持高精度的语音识别和自然的语音合成。\n\n适用于中文内容创作、会议纪要转写、教育培训、配音制作、知识问答、编程辅助等场景。在教育领域的应用尤其广泛，教师和培训师可利用其进行课程内容制作和教学辅助。\n\n适合国内用户、教育工作者、内容创作者、开发者等。对中文语音交互和语音转文字有较高需求的用户尤其适合使用讯飞星火。\n\n背靠科大讯飞二十余年的语音技术积累，语音识别和合成能力行业领先。中文教育和内容创作场景中的表现优秀，是国内 AI 市场中具有差异化优势的产品。",
    "description_en": "iFlytek's AI large model platform, with deep expertise in speech technology and Chinese natural language processing. iFlytek Spark integrates speech recognition, speech synthesis, and large model capabilities, offering unique advantages in audio-video processing, spoken language assessment, and Chinese writing scenarios.\n\nCore features include multi-turn dialogue, document analysis and Q&A, code generation, AI drawing, voice input and output, PPT generation, mathematical and logical reasoning, and web search. iFlytek Spark's voice capabilities are particularly outstanding, supporting high-precision speech recognition and natural speech synthesis.\n\nSuitable for Chinese content creation, meeting transcription, educational training, dubbing production, knowledge Q&A, programming assistance, and more. Particularly widely applied in education, where teachers and trainers can use it for course content creation and teaching assistance.\n\nIdeal for domestic users, educators, content creators, and developers. Particularly suitable for users with high demands for Chinese voice interaction and speech-to-text conversion.\n\nBacked by iFlytek's twenty-plus years of speech technology expertise, its speech recognition and synthesis capabilities are industry-leading. Excellent performance in Chinese education and content creation scenarios makes it a product with differentiated advantages in the domestic AI market."
  },
  "yiyan": {
    "description": "百度推出的大型语言模型产品，支持写作、对话、翻译、代码生成等多种任务。文心一言基于百度的文心大模型（ERNIE），在中文语境理解和知识问答方面表现优秀，是百度 AI 战略的核心产品之一。\n\n核心功能包括：多轮对话、文本创作（文章/诗歌/故事/报告等）、AI 绘画（文心一格能力集成）、文档分析、代码生成、翻译、知识问答、百度搜索集成等。文心一言还提供 App、网页和 API 多种访问方式。\n\n适用于中文内容创作、学习辅助、知识获取、编程开发、文档处理等日常场景。在中文文学创作和文化相关内容方面具有独特优势。\n\n适合国内用户、学生、文字工作者、开发者等。对于偏好百度生态和中国文化特色内容的用户是理想选择。\n\n百度在中文搜索和自然语言处理领域的长期积累是文心一言的坚实基础。百度生态的广泛覆盖（搜索、地图、文库等）为文心一言提供了丰富的应用场景。",
    "description_en": "Baidu's large language model product, supporting writing, conversation, translation, code generation, and various other tasks. ERNIE Bot is based on Baidu's Wenxin large model (ERNIE), performing excellently in Chinese contextual understanding and knowledge Q&A, serving as one of the core products of Baidu's AI strategy.\n\nCore features include multi-turn dialogue, text creation (articles, poetry, stories, reports, etc.), AI drawing (integrated Wenxin Yige capabilities), document analysis, code generation, translation, knowledge Q&A, and Baidu Search integration. ERNIE Bot is available via app, web, and API.\n\nSuitable for Chinese content creation, learning assistance, knowledge acquisition, programming development, document processing, and other daily scenarios. Has unique advantages in Chinese literary creation and culturally related content.\n\nIdeal for domestic users, students, writers, and developers. An excellent choice for users who prefer the Baidu ecosystem and content with Chinese cultural characteristics.\n\nBaidu's long-term expertise in Chinese search and natural language processing provides a solid foundation for ERNIE Bot. Baidu's broad ecosystem coverage (Search, Maps, Wenku, etc.) provides rich application scenarios for the assistant."
  },
  "monica": {
    "description": "All-in-One AI 助手浏览器扩展，集搜索、阅读、写作、翻译于一体，是全球用户量最大的 AI 浏览器插件之一。Monica 作为浏览器扩展运行，可以在任何网页上调用 AI 能力，无需切换应用。\n\n核心功能包括：侧边栏 AI 对话（在任意网页上与 AI 聊天）、选中文字解释/翻译/总结/改写、YouTube 视频摘要、PDF 和网页内容分析、AI 写作辅助（邮件回复、评论生成等）、图片生成、多模型支持等。\n\n适用于日常网页浏览时的信息查找、外文网页阅读翻译、邮件撰写回复、社交媒体内容创作、在线学习与研究等场景。在阅读外文资料和长文章时尤为高效。\n\n适合所有经常使用浏览器的用户，尤其适合需要频繁阅读外文内容的用户、需要 AI 辅助日常办公的职场人士、研究者和学生。\n\n浏览器的无处不在覆盖使其成为使用最为便捷的 AI 工具之一。集成多种功能于一个扩展中，减少了用户在工具之间切换的摩擦成本，是最高效的日常 AI 伴侣。",
    "description_en": "An all-in-one AI assistant browser extension integrating search, reading, writing, and translation — one of the most widely used AI browser extensions globally. Monica operates as a browser extension, allowing users to invoke AI capabilities on any webpage without switching applications.\n\nCore features include sidebar AI chat (talk to AI on any webpage), selected text explanation, translation, summarization, and rewriting, YouTube video summarization, PDF and webpage content analysis, AI writing assistance (email replies, comment generation, etc.), image generation, and multi-model support.\n\nSuitable for information lookup during daily web browsing, reading and translating foreign-language webpages, email composition and replies, social media content creation, online learning and research, and more. Particularly efficient when reading foreign-language materials and long articles.\n\nIdeal for all frequent browser users, especially those who regularly need to read foreign-language content, professionals needing AI assistance for daily office tasks, researchers, and students.\n\nUbiquitous browser coverage makes it one of the most conveniently accessible AI tools. Integrating multiple functions into a single extension reduces the friction of switching between tools, making it the most efficient daily AI companion."
  },
  "metaso": {
    "description": "中文 AI 搜索引擎，提供无广告的直接答案而非链接列表。秘塔 AI 搜索将大模型的语义理解能力与搜索技术结合，对搜索结果进行智能整合和分析，以结构化的方式呈现信息。\n\n核心功能包括：AI 语义搜索（直接给出答案和总结）、学术搜索（专注学术文献和论文）、深度研究模式（生成详细的分析报告）、信息溯源（每个答案都有引用来源）、播客生成（将搜索结果转为音频播客）、多语言搜索等。\n\n适用于学术研究、市场调研、知识获取、技术问题排查、新闻报道核实等需要准确和全面信息的场景。在学术和专业研究领域，秘塔的学术搜索模式尤其有价值。\n\n适合研究人员、学生、记者、产品经理、工程师等需要高效获取高质量信息的用户。对于受够了传统搜索引擎广告和 SEO 内容污染的用户，秘塔是一股清流。\n\n无广告的纯净搜索体验和结构化的答案呈现是秘塔的核心优势。学术搜索和深度研究模式为专业用户提供了超越传统搜索的价值，是中文 AI 搜索引擎的标杆产品。",
    "description_en": "A Chinese AI search engine delivering ad-free direct answers instead of link lists. Meta AI Search combines the semantic understanding capabilities of large models with search technology, intelligently integrating and analyzing search results to present information in a structured manner.\n\nCore features include AI semantic search (direct answers with summaries), academic search (focused on scholarly literature and papers), deep research mode (generating detailed analysis reports), source attribution (every answer has cited references), podcast generation (converting search results to audio podcasts), and multilingual search.\n\nSuitable for academic research, market research, knowledge acquisition, technical troubleshooting, news verification, and other scenarios requiring accurate and comprehensive information. In academic and professional research, Meta's academic search mode is particularly valuable.\n\nIdeal for researchers, students, journalists, product managers, engineers, and anyone needing efficient access to high-quality information. For users tired of traditional search engine ads and SEO content pollution, Meta is a breath of fresh air.\n\nAn ad-free pure search experience and structured answer presentation are Meta's core advantages. Academic search and deep research modes provide professional users with value beyond traditional search, making it a benchmark product for Chinese AI search engines."
  },
  "taskade": {
    "description": "AI 驱动的项目管理和团队协作平台，内置 AI Agent 自动生成任务、工作流和知识图谱。Taskade 将 AI 能力融入项目管理的每个环节，帮助团队减少重复性工作，专注于创造性思考。\n\n核心功能包括：AI 项目生成（输入目标自动拆解为任务和子任务）、AI Agent 自动化工作流、思维导图与知识图谱可视化、实时协作编辑、视频通话集成、多视图切换（列表/看板/日历/思维导图）、模板库和自动化规则等。\n\n适用于团队项目管理、个人任务规划、头脑风暴、知识管理、会议议程规划等个人和团队协作场景。特别适合远程和分布式团队使用。\n\n适合创业团队、项目经理、产品经理、敏捷开发团队、自由职业者等。对需要一体化协作平台加 AI 自动化的团队是理想选择。\n\nAI Agent 自动生成和拆解任务是 Taskade 的差异化优势。将项目管理、知识管理和 AI 能力融合在一个平台中，减少了团队在多个工具之间切换的成本。",
    "description_en": "An AI-powered project management and team collaboration platform with built-in AI Agents that automatically generate tasks, workflows, and knowledge graphs. Taskade integrates AI capabilities into every aspect of project management, helping teams reduce repetitive work and focus on creative thinking.\n\nCore features include AI project generation (input a goal and automatically break it down into tasks and subtasks), AI Agent automated workflows, mind maps and knowledge graph visualization, real-time collaborative editing, video call integration, multi-view switching (list, board, calendar, mind map), and a template library with automation rules.\n\nSuitable for team project management, personal task planning, brainstorming, knowledge management, meeting agenda planning, and other individual and team collaboration scenarios. Particularly well-suited for remote and distributed teams.\n\nIdeal for startup teams, project managers, product managers, agile development teams, and freelancers. An excellent choice for teams needing an all-in-one collaboration platform with AI automation.\n\nAI Agent auto-generation and task decomposition is Taskade's differentiating advantage. Unifying project management, knowledge management, and AI capabilities in a single platform reduces the cost of switching between multiple tools for teams."
  },
  "mem": {
    "description": "AI 原生的个人知识管理和笔记应用，核心理念是\"让笔记来找你\"。Mem 利用 AI 自动整理、关联和呈现笔记内容，用户在需要时无需搜索，AI 会自动推送相关笔记和关联信息。\n\n核心功能包括：AI 自动标签与分类（无需手动整理）、智能关联（自动发现笔记之间的关系）、AI 搜索（自然语言语义搜索）、AI 写作辅助、集成日历和会议信息、Mem X（根据当前工作上下文自动推送相关笔记）、实时协作等。\n\n适用于个人知识管理、会议记录、项目笔记、学习笔记、创意记录等需要有效管理和检索信息的场景。特别适合信息量大、笔记多的知识工作者。\n\n适合知识工作者、研究人员、产品经理、创业者、学生等需要管理大量碎片化信息的用户。对希望减少信息整理时间、让 AI 自动完成知识管理的用户来说，Mem 是革新产品。\n\nAI 自动整理和智能推送是其革命性功能，改变了传统笔记应用中\"用户管理笔记\"的模式。记笔记时无需关心分类和标签，AI 会在你需要时找到你需要的信息。",
    "description_en": "An AI-native personal knowledge management and note-taking app built around the philosophy of \"let notes find you.\" Mem uses AI to automatically organize, connect, and surface note content — when you need information, AI proactively pushes relevant notes and connections without requiring you to search.\n\nCore features include AI auto-tagging and categorization (no manual organization needed), smart connections (automatically discovering relationships between notes), AI search (natural language semantic search), AI writing assistance, calendar and meeting information integration, Mem X (contextually pushes relevant notes based on current work), and real-time collaboration.\n\nSuitable for personal knowledge management, meeting notes, project notes, learning notes, creative records, and other scenarios requiring effective information management and retrieval. Particularly well-suited for knowledge workers with large volumes of fragmented information.\n\nIdeal for knowledge workers, researchers, product managers, entrepreneurs, students, and anyone managing large amounts of fragmented information. For users wanting to reduce time spent on information organization and let AI handle knowledge management automatically, Mem is revolutionary.\n\nAI-powered auto-organization and smart surfacing are its revolutionary features, changing the traditional \"user manages notes\" paradigm. You no longer need to worry about categories and tags when taking notes — AI finds the information you need when you need it."
  },
  "github-copilot": {
    "description": "GitHub 与 OpenAI 合作推出的 AI 编程助手，深度集成在 VS Code、JetBrains、Neovim 等主流 IDE 中，并且通过 GitHub.com 网页端提供服务。GitHub Copilot 是全球开发者使用最广泛的 AI 编程工具。\n\n核心功能包括：实时代码补全（行级和块级建议）、Copilot Chat（对话式编程辅助）、代码解释、Bug 修复建议、测试生成、代码审查（Copilot Code Review）、多语言支持（几乎所有主流编程语言）、Workspace 级上下文感知等。\n\n适用于日常编码、代码审查、测试编写、文档生成、学习新技术栈、快速原型开发等开发场景。Copilot 作为开发者\"副驾驶\"，在编程的每个环节都能提供即时辅助。\n\n适合所有编写代码的开发者，从初学者到资深工程师。GitHub 的广泛生态覆盖使其成为最容易获取和部署的 AI 编程工具。\n\nGitHub + OpenAI 的强强联合，代码补全质量经过数百亿行代码的训练。与 GitHub 生态的深度整合（Pull Request、Issues、Actions 等）使其不仅仅是补全工具，而是完整的 AI 开发平台。",
    "description_en": "An AI coding assistant launched through a collaboration between GitHub and OpenAI, deeply integrated into mainstream IDEs including VS Code, JetBrains, and Neovim, and also available via the GitHub.com web interface. GitHub Copilot is the most widely used AI coding tool among developers worldwide.\n\nCore features include real-time code completion (line-level and block-level suggestions), Copilot Chat (conversational programming assistance), code explanation, bug fix suggestions, test generation, code review (Copilot Code Review), multi-language support (virtually all mainstream programming languages), and workspace-level context awareness.\n\nSuitable for daily coding, code review, test writing, documentation generation, learning new tech stacks, rapid prototyping, and other development scenarios. As a developer's \"copilot,\" it provides instant assistance at every stage of programming.\n\nIdeal for all developers who write code, from beginners to senior engineers. GitHub's broad ecosystem coverage makes it the most accessible and deployable AI coding tool.\n\nThe powerful combination of GitHub and OpenAI, with code completion quality trained on hundreds of billions of lines of code. Deep integration with the GitHub ecosystem (Pull Requests, Issues, Actions, etc.) makes it more than just a completion tool — it's a complete AI development platform."
  },
  "replit": {
    "description": "在线 IDE（集成开发环境）平台，融合了 AI 编程助手，让开发者可以在浏览器中完成编码、调试、部署和协作的全流程。Replit 极大地降低了编程入门和开发环境搭建的门槛。\n\n核心功能包括：AI 代码生成与补全（Replit AI）、一键部署和托管（自动 HTTPS + 域名）、实时协作编程（类似 Google Docs 的多人实时编辑）、100+ 语言和框架模板、Replit Agent（用自然语言描述即可生成完整应用）、社区项目分享和 Remix 等。\n\n适用于快速原型开发、编程学习和教学、Hackathon 项目、创业 MVP 构建、远程协作编程、面试准备等场景。特别适合无需配置本地开发环境即可开始编程的快速启动场景。\n\n适合编程初学者、学生、教师、独立开发者、创业团队、Hackathon 参与者等。对不想花时间配置开发环境的用户来说，Replit 是最快的起步方式。\n\n零配置的在线开发环境是 Replit 的核心优势。AI + 在线 IDE + 一键部署的完整链路，让从想法到上线的时间缩短到分钟级。编程教育和快速原型开发场景中最受欢迎的工具之一。",
    "description_en": "An online IDE platform infused with an AI coding assistant, enabling developers to complete the full cycle of coding, debugging, deployment, and collaboration directly in the browser. Replit dramatically lowers the barrier to programming entry and development environment setup.\n\nCore features include AI code generation and completion (Replit AI), one-click deployment and hosting (automatic HTTPS + domain), real-time collaborative coding (Google Docs-style multi-person simultaneous editing), 100+ language and framework templates, Replit Agent (describe your idea in natural language to generate a complete application), and community project sharing and Remixing.\n\nSuitable for rapid prototyping, programming learning and teaching, hackathon projects, startup MVP building, remote collaborative coding, interview preparation, and more. Particularly ideal for quick-start scenarios where setting up a local development environment is undesirable.\n\nIdeal for programming beginners, students, teachers, indie developers, startup teams, and hackathon participants. For users who don't want to spend time configuring development environments, Replit offers the fastest way to get started.\n\nZero-configuration online development environment is Replit's core advantage. The complete chain of AI + online IDE + one-click deployment shortens the time from idea to live application to minutes. One of the most popular tools for programming education and rapid prototyping scenarios."
  },
  "v0": {
    "description": "Vercel 出品的 AI 前端界面生成工具，用自然语言描述即可生成 React/TailwindCSS/Next.js 的页面和组件代码。v0 将设计师和前端开发者的想法快速转化为可运行的代码，是目前最受欢迎的 AI UI 生成工具。\n\n核心功能包括：自然语言生成 UI（描述界面需求自动生成 React 代码）、图片转代码（上传设计稿或截图生成代码）、组件迭代修改（持续对话优化 UI）、代码复制和分享、与 shadcn/ui 组件库深度集成、支持 Next.js 和 Vercel 部署等。\n\n适用于前端页面快速原型、UI 组件生成、设计稿到代码的转化、落地页快速搭建、A/B 测试页面生成、后台管理界面搭建等前端开发场景。\n\n适合前端开发者、全栈工程师、设计师、创业团队、产品经理等。对于需要快速产出高质量前端界面但又不想手写大量样板代码的用户来说，v0 是效率神器。\n\n输出代码质量高（可直接用于生产环境），与 shadcn/ui 和 Vercel 生态无缝集成。自然语言到生产代码的迭代工作流比传统 AI 编程工具更贴合前端开发的实际需求。",
    "description_en": "Vercel's AI frontend UI generation tool — describe your interface needs in natural language to generate React, TailwindCSS, and Next.js page and component code. v0 transforms designers' and frontend developers' ideas into runnable code at high speed, making it one of the most popular AI UI generation tools available.\n\nCore features include natural language UI generation (describe interface requirements to auto-generate React code), image-to-code conversion (upload design mockups or screenshots to generate code), iterative component refinement (continuous dialogue to optimize UI), code copying and sharing, deep integration with shadcn/ui component library, and support for Next.js and Vercel deployment.\n\nSuitable for rapid frontend page prototyping, UI component generation, design-to-code conversion, quick landing page creation, A/B test page generation, admin dashboard creation, and other frontend development scenarios.\n\nIdeal for frontend developers, full-stack engineers, designers, startup teams, and product managers. For users who need to rapidly produce high-quality frontend interfaces but don't want to write large amounts of boilerplate code, v0 is a productivity game-changer.\n\nOutput code quality is high (directly usable in production), with seamless integration into the shadcn/ui and Vercel ecosystem. The natural-language-to-production-code iterative workflow fits frontend development's actual needs better than traditional AI coding tools."
  },
  "bolt": {
    "description": "StackBlitz 出品的 AI 全栈应用生成器，在浏览器中通过自然语言描述即时创建和部署完整的 Web 应用。Bolt.new 让\"用一句话创建一个应用\"成为现实，是目前最强大的 AI 全栈开发工具之一。\n\n核心功能包括：自然语言描述生成完整 Web 应用（前后端一体化）、浏览器内即时运行和预览、一键部署到生产环境、支持 Node.js/React/Next.js/Vite 等主流技术栈、代码实时编辑和迭代、项目分享和协作等。\n\n适用于创业 MVP 快速验证、Hackathon 项目快速构建、内部工具快速开发、编程教学演示、原型演示等场景。特别适合需要\"从想法到可用的应用\"的极速开发场景。\n\n适合创业者、产品经理、独立开发者、全栈工程师、教师和学生等。对于有想法但缺乏开发资源或希望极速验证产品概念的创业者来说，Bolt.new 是革命性工具。\n\n从自然语言描述到可运行应用再到一键部署的完整闭环是 Bolt.new 的最大优势。浏览器内即时运行和预览消除了传统开发中环境配置的摩擦，是目前最快的\"想法到产品\"实现路径。",
    "description_en": "StackBlitz's AI full-stack application generator — instantly create and deploy complete web applications in the browser through natural language descriptions. Bolt.new makes \"create an app with a single sentence\" a reality and is one of the most powerful AI full-stack development tools available.\n\nCore features include natural language generation of complete web applications (full-stack integrated), instant browser-based running and preview, one-click deployment to production, support for mainstream tech stacks (Node.js, React, Next.js, Vite, etc.), real-time code editing and iteration, and project sharing and collaboration.\n\nSuitable for rapid startup MVP validation, hackathon project construction, internal tool development, programming teaching demonstrations, prototype presentations, and more. Particularly ideal for extreme-speed development scenarios requiring \"idea to usable application.\"\n\nIdeal for entrepreneurs, product managers, indie developers, full-stack engineers, teachers, and students. For entrepreneurs with ideas but lacking development resources or wanting to validate product concepts at maximum speed, Bolt.new is revolutionary.\n\nThe complete closed loop from natural language description to runnable application to one-click deployment is Bolt.new's greatest strength. Instant browser-based running and preview eliminates the friction of environment configuration found in traditional development — the fastest \"idea to product\" path currently available."
  },
  "windsurf": {
    "description": "Codeium 推出的 AI 原生 IDE，基于 VS Code 内核，内置了强大的 AI 代码生成、理解和重构能力。Windsurf 定位为\"面向 AI 时代的代码编辑器\"，将 AI 流（AI Flow）深度融入开发工作流。\n\n核心功能包括：AI Flow（智能体自动执行多步骤编程任务）、Cascade 上下文感知（理解整个项目而非仅当前文件）、Supercomplete 智能补全、自然语言代码编辑、多文件重构、AI 代码审查与解释、终端命令智能建议等。\n\n适用于日常编码开发、大规模代码重构、新功能开发、代码库迁移、技术债务清理等专业开发场景。在需要理解大型代码库后做出修改的复杂任务中表现尤为出色。\n\n适合专业软件工程师、全栈开发者、技术负责人等需要处理复杂代码库的开发者。对于追求开发效率和 AI 深层次理解项目能力的专业开发者是理想选择。\n\nAI Flow 智能体模式和 Cascade 项目级上下文感知是 Windsurf 的差异化优势，在理解大型项目结构后执行复杂任务的能力超越了简单的代码补全。免费策略使其在开发者社区中快速获得了广泛采用。",
    "description_en": "Codeium's AI-native IDE, built on the VS Code kernel with powerful built-in AI code generation, understanding, and refactoring capabilities. Windsurf is positioned as a \"code editor for the AI era,\" deeply embedding AI Flow into the development workflow.\n\nCore features include AI Flow (intelligent agents autonomously executing multi-step programming tasks), Cascade context awareness (understanding the entire project rather than just the current file), Supercomplete intelligent completion, natural language code editing, multi-file refactoring, AI code review and explanation, and intelligent terminal command suggestions.\n\nSuitable for daily coding and development, large-scale code refactoring, new feature development, codebase migration, technical debt cleanup, and other professional development scenarios. Particularly outstanding in complex tasks requiring understanding a large codebase before making modifications.\n\nIdeal for professional software engineers, full-stack developers, tech leads, and other developers working with complex codebases. An excellent choice for professional developers pursuing development efficiency and deep AI understanding of project structure.\n\nThe AI Flow agent mode and Cascade project-level context awareness are Windsurf's differentiating advantages, with the ability to execute complex tasks after understanding large project structures going beyond simple code completion. Its free pricing strategy has driven rapid widespread adoption in the developer community."
  },
  "suno": {
    "description": "目前全球最流行的 AI 音乐生成工具，用户只需输入歌词和音乐风格，Suno 即可生成包含人声演唱和伴奏的完整歌曲。Suno 的音乐质量和创作能力惊为天人，被广泛认为是 AI 音乐创作领域的革命性产品。\n\n核心功能包括：文本到音乐生成（输入歌词或描述自动谱曲和演唱）、多种音乐风格覆盖（流行/摇滚/古典/电子/嘻哈等）、人声与伴奏独立控制、歌曲结构编辑（主歌/副歌/桥段等）、音频质量升级、歌曲扩展和拼接等。Suno V4 版本在音质和人声自然度上有大幅提升。\n\n适用于音乐创作爱好者的歌曲创作、内容创作者的背景音乐和主题曲制作、音乐灵感探索、个人娱乐、教育和教学中对音乐创作的演示等场景。\n\n适合音乐爱好者、内容创作者、独立音乐人、音乐教师、创意工作者等。对想创作属于自己的歌曲但缺乏专业音乐制作技能的用户来说，Suno 是最佳选择。\n\nSuno 在 AI 音乐生成领域的领先地位无人能及，生成的歌曲在旋律性、人声自然度和音乐结构完整性方面达到了令人惊叹的水平。让\"每个人都能创作音乐\"成为现实。",
    "description_en": "Currently the world's most popular AI music generation tool — users simply input lyrics and a music style, and Suno generates a complete song with vocal performance and accompaniment. Suno's music quality and creative capabilities are astonishing, widely regarded as a revolutionary product in the AI music creation space.\n\nCore features include text-to-music generation (input lyrics or descriptions to auto-compose and sing), coverage of diverse music styles (pop, rock, classical, electronic, hip-hop, etc.), independent vocal and accompaniment control, song structure editing (verse, chorus, bridge, etc.), audio quality upgrades, and song extension and splicing. Suno V4 has significantly improved sound quality and vocal naturalness.\n\nSuitable for music creation by hobbyists, background music and theme song production for content creators, musical inspiration exploration, personal entertainment, and music creation demonstrations in education and teaching.\n\nIdeal for music enthusiasts, content creators, indie musicians, music teachers, and creative professionals. For users who want to create their own songs but lack professional music production skills, Suno is the best choice.\n\nSuno's leadership in the AI music generation space is unmatched, with generated songs reaching astonishing levels in melody, vocal naturalness, and musical structure completeness. It has made \"everyone can create music\" a reality."
  },
  "udio": {
    "description": "由前 Google DeepMind 研究人员创立的 AI 音乐生成平台，以卓越的音质、细腻的音乐性和多样的风格著称。Udio 和 Suno 并称为 AI 音乐生成领域的两大标杆产品。\n\n核心功能包括：文本到音乐生成、音乐风格精确控制、音频延长与编辑、人声与伴奏微调、Remix 和变体生成、多语言歌曲支持、高质量音频输出等。Udio 在音频保真度和音乐细节表现上尤为出色。\n\n适用于高品质音乐创作、商业背景音乐制作、个人音乐项目、创意音轨生成、音乐灵感开发等场景。对音质和音乐表现力有更高要求的创作者更偏好 Udio。\n\n适合音乐人、音频制作人、视频创作者、内容创作者等。对音频质量和音乐表现力有严格要求的创作者是 Udio 的核心用户群。\n\n音质和音乐细腻度是 Udio 的核心竞争优势。前 DeepMind 团队的音频 AI 背景为其带来了深厚的技术积累，在音频保真度和音乐表达力方面处于行业顶尖水平。",
    "description_en": "An AI music generation platform founded by former Google DeepMind researchers, renowned for outstanding audio quality, nuanced musicality, and diverse styles. Udio and Suno are jointly recognized as the two benchmark products in the AI music generation space.\n\nCore features include text-to-music generation, precise music style control, audio extension and editing, fine-tuning of vocals and accompaniment, remix and variant generation, multilingual song support, and high-quality audio output. Udio particularly excels in audio fidelity and musical detail.\n\nSuitable for high-quality music creation, commercial background music production, personal music projects, creative sound track generation, musical inspiration development, and more. Creators with higher standards for sound quality and musical expressiveness tend to prefer Udio.\n\nIdeal for musicians, audio producers, video creators, and content creators. Creators with strict requirements for audio quality and musical expressiveness form Udio's core user base.\n\nSound quality and musical nuance are Udio's core competitive advantages. The founding team's background in audio AI from DeepMind brings deep technical expertise, placing Udio at the industry's top level in audio fidelity and musical expressiveness."
  },
  "aiva": {
    "description": "专注于古典音乐和影视配乐创作的 AI 音乐生成工具。AIVA（Artificial Intelligence Virtual Artist）被 SACEM（法国音乐版权协会）正式认可为作曲者，是全球首个被音乐版权组织承认的 AI 作曲家。\n\n核心功能包括：AI 古典音乐创作、影视/游戏配乐生成、多风格支持（古典/电影/电子/流行/爵士等）、MIDI 编辑和导出、乐谱生成、版权管理、与数字音频工作站（DAW）集成等。Pro 版用户拥有生成音乐的全部版权。\n\n适用于影视配乐、游戏背景音乐、广告配乐、舞台音乐、古典音乐创作等专业音乐制作场景。被专业电影制作人和游戏开发者用于实际项目中。\n\n适合电影配乐师、游戏音频设计师、广告音乐制作人、古典音乐爱好者、独立电影制作人等。对需要高质量原创配乐但预算有限的创作团队尤其有价值。\n\n专业的古典音乐和影视配乐定位使其在 AI 音乐工具中独树一帜。SACEM 的正式认可是对其创作能力的重要背书，是专业音乐制作场景中最受认可的 AI 工具。",
    "description_en": "An AI music generation tool focused on classical music and film/game scoring. AIVA (Artificial Intelligence Virtual Artist) has been officially recognized as a composer by SACEM (the French music copyright society), making it the first AI composer acknowledged by a music copyright organization globally.\n\nCore features include AI classical music composition, film and game scoring generation, multi-style support (classical, cinematic, electronic, pop, jazz, etc.), MIDI editing and export, sheet music generation, copyright management, and integration with digital audio workstations (DAW). Pro users own full copyright to generated music.\n\nSuitable for film scoring, game background music, advertising soundtracks, stage music, classical music composition, and other professional music production scenarios. Used in actual projects by professional filmmakers and game developers.\n\nIdeal for film composers, game audio designers, advertising music producers, classical music enthusiasts, and indie filmmakers. Particularly valuable for creative teams needing high-quality original scores but working with limited budgets.\n\nIts specialized focus on classical music and film/game scoring makes it unique among AI music tools. SACEM's official recognition serves as important validation of its creative capabilities, making it the most recognized AI tool in professional music production scenarios."
  },
  "mubert": {
    "description": "AI 驱动的免版税背景音乐生成平台，为内容创作者、主播和商业用户提供高质量的音乐素材。Mubert 的特色在于其实时生成能力和对商业使用场景的深度优化。\n\n核心功能包括：AI 实时音乐生成、按情绪/风格/时长自定义音乐、免版税商用许可、Mubert Render（为视频自动匹配背景音乐）、API 接口（集成到应用和服务中）、多类型频道（Lo-fi/电子/氛围/放克等）、移动 App 支持等。\n\n适用于视频制作背景音乐、直播背景音乐、商业空间背景音乐（商店/餐厅/健身房）、App 和游戏内置音乐、播客配乐、冥想和放松等商业和个人场景。\n\n适合视频创作者、直播主播、商业空间运营者、App 开发者、健身教练等需要背景音乐但无法支付高昂版权费的用户。\n\n实时生成和免版税商用许可是 Mubert 的核心优势。丰富的音乐频道和商业场景优化使其成为内容创作者和商业用户首选的 AI 背景音乐方案。",
    "description_en": "An AI-powered royalty-free background music generation platform, providing high-quality music assets for content creators, streamers, and commercial users. Mubert's distinctive features are its real-time generation capabilities and deep optimization for commercial usage scenarios.\n\nCore features include AI real-time music generation, customizable music by mood, style, and duration, royalty-free commercial licensing, Mubert Render (automatically matching background music to videos), API access (integration into apps and services), multi-genre channels (Lo-fi, electronic, ambient, funk, etc.), and mobile app support.\n\nSuitable for video production background music, live streaming background music, commercial space background music (stores, restaurants, gyms), in-app and in-game music, podcast soundtracks, meditation and relaxation, and other commercial and personal scenarios.\n\nIdeal for video creators, live streamers, commercial space operators, app developers, fitness instructors, and anyone needing background music without the high cost of copyright fees.\n\nReal-time generation and royalty-free commercial licensing are Mubert's core advantages. Rich music channels and commercial scenario optimization make it the preferred AI background music solution for content creators and commercial users."
  },
  "soundraw": {
    "description": "AI 免版税音乐生成器，允许用户按情绪、风格、节奏和时长自定义生成背景音乐。Soundraw 强调创作的灵活性和音乐的可定制性，用户可以精细调整音乐的各个维度。\n\n核心功能包括：AI 音乐生成（指定情绪/风格/时长/节奏）、音乐片段的灵活编辑（调整不同段落的乐器配置和强度）、无限免版税下载（Pro 版）、播放列表按情绪分类、与视频编辑工具的配合使用、API 接口等。\n\n适用于视频配乐、社交媒体内容、播客片头和片尾、广告音乐、企业宣传片配乐、个人项目等需要灵活可调背景音乐的场景。\n\n适合视频创作者、播客制作人、社交媒体内容创作者、广告制作人、独立电影制作人等。对需要按精确时长匹配视频节奏的创作者尤为有用。\n\n音乐定制的灵活性和精确度是 Soundraw 的差异化优势。按需调整音乐段落和强度的功能满足了视频创作者对配乐精确匹配的需求。",
    "description_en": "An AI royalty-free music generator allowing users to customize background music by mood, style, tempo, and duration. Soundraw emphasizes creative flexibility and music customizability, enabling users to precisely adjust various dimensions of the music.\n\nCore features include AI music generation (specifying mood, style, duration, and tempo), flexible editing of music segments (adjusting instrumentation and intensity across sections), unlimited royalty-free downloads (Pro plan), mood-based playlist categorization, compatibility with video editing tools, and API access.\n\nSuitable for video soundtracks, social media content, podcast intros and outros, advertising music, corporate video soundtracks, personal projects, and other scenarios requiring flexibly adjustable background music.\n\nIdeal for video creators, podcast producers, social media content creators, advertising producers, and indie filmmakers. Particularly useful for creators needing to precisely match music duration to video pacing.\n\nMusic customization flexibility and precision are Soundraw's differentiating advantages. The ability to adjust music sections and intensity on demand meets video creators' needs for precise soundtrack matching."
  },
  "beautiful-ai": {
    "description": "AI 驱动的智能演示文稿制作工具，以\"设计自动化\"为核心理念。Beautiful.ai 最大的特色是其智能排版引擎，用户在添加内容时，AI 会实时自动调整布局、间距和设计细节，确保每一页幻灯片都保持专业和美观。\n\n核心功能包括：AI 智能排版（动态自适应布局）、60+ 智能幻灯片模板、品牌套件（自定义品牌色/Logo/字体）、团队协作和共享库、数据可视化（智能图表）、导出 PPT/PDF、演示者视图等。\n\n适用于商业汇报、销售演示、项目提案、投资人路演、教学课件、公司简介等需要专业美观演示文稿的场景。特别适合\"想要好看的 PPT 但不懂设计\"的用户。\n\n适合职场白领、创业者、销售经理、咨询顾问、教师等所有需要制作专业演示文稿的人。对设计能力有限但要求输出专业品质的用户尤其有价值。\n\n智能排版引擎是 Beautiful.ai 的核心竞争力，用户在添加内容的同时 AI 自动完成设计。大幅降低了制作专业演示文稿的设计门槛和时间成本。",
    "description_en": "An AI-powered intelligent presentation creation tool built around the core philosophy of \"design automation.\" Beautiful.ai's standout feature is its smart layout engine — as users add content, AI automatically adjusts layout, spacing, and design details in real-time, ensuring every slide maintains a professional and polished appearance.\n\nCore features include AI smart layout (dynamic adaptive layout), 60+ smart slide templates, brand kit (custom brand colors, logo, fonts), team collaboration and shared libraries, data visualization (smart charts), export to PPT/PDF, and presenter view.\n\nSuitable for business presentations, sales demos, project proposals, investor pitch decks, teaching materials, company profiles, and other scenarios requiring professional and visually appealing presentations. Particularly well-suited for users who \"want good-looking slides but don't know design.\"\n\nIdeal for office professionals, entrepreneurs, sales managers, consultants, teachers, and anyone who needs to create professional presentations. Especially valuable for users with limited design skills who still need professional-quality output.\n\nThe smart layout engine is Beautiful.ai's core competitive strength — AI completes the design automatically as users add content. It dramatically reduces the design skill threshold and time cost of creating professional presentations."
  },
  "tome": {
    "description": "AI 驱动的演示和故事讲述工具，以\"像聊天一样创建演示文稿\"著称。Tome 将 AI 的创意生成能力与优雅的故事化模板结合，帮助用户创建具有叙事力量和视觉冲击力的演示内容。\n\n核心功能包括：AI 一键生成完整演示文稿（输入主题即可）、故事化叙事结构、智能配图和排版、嵌入交互元素（Figma/YouTube/Airtable 等）、实时协作、分析演示效果（谁看了、看了多久）、移动端创建和演示等。\n\n适用于产品发布会、投资人路演、项目汇报、销售演示、团队分享、教学课件、个人故事讲述等场景。Tome 特别适合需要\"讲故事\"而不只是\"列要点\"的演示场景。\n\n适合创业者、产品经理、销售总监、教师、演讲者、内容创作者等。对追求演示内容的故事性和视觉表现力的用户尤为适合。\n\n故事化的演示方式和 AI 驱动的快速创建是其核心差异化优势。Tome 将演示文稿从\"列表要点\"升级为\"视觉叙事\"，更符合现代观众的审美和信息接收习惯。",
    "description_en": "An AI-powered presentation and storytelling tool known for \"creating presentations like chatting.\" Tome combines AI's creative generation capabilities with elegant storytelling templates, helping users create presentations with narrative power and visual impact.\n\nCore features include one-click AI generation of complete presentations (just input a topic), story-driven narrative structure, smart image matching and layout, embedding interactive elements (Figma, YouTube, Airtable, etc.), real-time collaboration, presentation analytics (who viewed, for how long), and mobile creation and presentation.\n\nSuitable for product launches, investor pitch decks, project reports, sales presentations, team sharing, teaching materials, personal storytelling, and more. Tome is particularly well-suited for presentation scenarios that need \"storytelling\" rather than just \"bullet points.\"\n\nIdeal for entrepreneurs, product managers, sales directors, teachers, speakers, and content creators. Especially suited for users pursuing storytelling quality and visual expressiveness in their presentations.\n\nStory-driven presentation style and AI-powered rapid creation are its core differentiating advantages. Tome upgrades presentations from \"bullet point lists\" to \"visual narratives,\" better aligning with modern audiences' aesthetic and information consumption habits."
  },
  "slidesai": {
    "description": "Google Slides 的 AI 插件，自动将文本内容转化为设计精美的演示幻灯片。SlidesAI 无需离开 Google Slides 即可使用，学习和使用成本极低，是 Google Workspace 用户制作 PPT 的效率利器。\n\n核心功能包括：文本自动转幻灯片（粘贴大纲或段落自动生成页面）、智能配图和建议布局、多种设计风格和配色方案、多语言支持、与 Google Slides 和 Google Workspace 原生集成、支持教育版和企业版等。\n\n适用于教学课件制作、学生作业演示、会议报告、商业提案、项目汇报等日常演示场景。特别适合已经在使用 Google Slides 的教育工作者和企业用户。\n\n适合教师、学生、Google Workspace 企业用户、需要快速将文字资料转化为 PPT 的职场人士。对 Google 生态用户来说，SlidesAI 是最便捷的 AI PPT 方案。\n\n与 Google Slides 的原生集成是其最大优势，用户无需学习新工具即可获得 AI 加持。教育场景中的普及度很高，是 Google 生态用户制作 PPT 的首选 AI 插件。",
    "description_en": "A Google Slides AI plugin that automatically transforms text content into beautifully designed presentation slides. SlidesAI works without leaving Google Slides, with an extremely low learning curve — an efficiency tool for Google Workspace users creating presentations.\n\nCore features include automatic text-to-slide conversion (paste outlines or paragraphs to auto-generate slides), smart image matching and layout suggestions, multiple design styles and color schemes, multilingual support, native integration with Google Slides and Google Workspace, and support for Education and Enterprise editions.\n\nSuitable for teaching material creation, student assignment presentations, meeting reports, business proposals, project reporting, and other daily presentation scenarios. Particularly well-suited for educators and enterprise users already using Google Slides.\n\nIdeal for teachers, students, Google Workspace enterprise users, and professionals needing to quickly convert text materials into presentations. For Google ecosystem users, SlidesAI is the most convenient AI PPT solution.\n\nNative integration with Google Slides is its greatest advantage — users gain AI capabilities without learning a new tool. Widely adopted in educational settings, it's the preferred AI plugin for Google ecosystem users creating presentations."
  },
  "decktopus": {
    "description": "一站式 AI 演示文稿制作和分享工具，内置表单、支付和数据分析等商务功能。Decktopus 不仅仅是一个 PPT 工具，更是面向商务场景的完整演示解决方案，帮助用户创建能直接产生商业价值的演示内容。\n\n核心功能包括：AI 快速生成演示文稿、内置表单和调查问卷（在演示中收集用户信息）、支付功能集成（在演示中直接销售产品或服务）、演示分析（追踪访问者行为）、自定义域名发布演示、品牌定制、模板库等。\n\n适用于销售提案、产品演示、客户提案、在线课程展示、活动邀请、商务报告等需要演示 + 互动的商务场景。特别适合需要在演示中直接转化客户的销售和商务团队。\n\n适合销售团队、商务拓展、创业者、教育机构、活动策划者等。对需要将演示内容作为获客和转化工具的商务用户是理想选择。\n\n商务闭环功能（表单+支付+分析）是 Decktopus 的独特优势，将演示文稿从信息展示升级为商业转化工具。一键分享和分析追踪功能使其成为商务团队的完整演示解决方案。",
    "description_en": "A one-stop AI presentation creation and sharing tool with built-in business features including forms, payments, and data analytics. Decktopus is more than just a PPT tool — it's a complete presentation solution for business scenarios, helping users create presentations that directly generate commercial value.\n\nCore features include AI rapid presentation generation, built-in forms and surveys (collect user information within presentations), payment integration (sell products or services directly within presentations), presentation analytics (track visitor behavior), custom domain publishing for presentations, brand customization, and a template library.\n\nSuitable for sales proposals, product demos, client proposals, online course showcases, event invitations, business reports, and other business scenarios requiring presentations plus interaction. Particularly valuable for sales and business teams needing to convert clients directly within presentations.\n\nIdeal for sales teams, business development, entrepreneurs, educational institutions, and event planners. An excellent choice for business users who need to use presentations as customer acquisition and conversion tools.\n\nBusiness closed-loop functionality (forms + payments + analytics) is Decktopus's unique advantage, upgrading presentations from information displays to business conversion tools. One-click sharing and analytics tracking make it a complete presentation solution for business teams."
  },
  "prezi": {
    "description": "老牌动态演示工具，以独特的缩放画布和非线性叙事方式闻名。Prezi 已推出 AI 辅助功能，结合其标志性的动态视觉效果，为用户提供与传统幻灯片截然不同的演示体验。\n\n核心功能包括：AI 辅助内容生成和设计建议、动态缩放画布（Prezi 的标志性功能）、非线性叙事结构、视频内嵌和交互元素、实时协作、视频演示录制和分享、模板库等。\n\n适用于创意演示、品牌故事讲述、教学互动、会议主题演讲、产品发布等需要视觉冲击力和互动性的演示场景。Prezi 特别适合需要跳出\"一页一页翻\"的传统演示框架的用户。\n\n适合创意人士、演讲者、教师、品牌营销人员、企业培训师等。对追求演示视觉效果和创新叙事方式的用户来说，Prezi 是区别于传统 PPT 的独特选择。\n\n动态缩放和非线性叙事是 Prezi 不可替代的优势。AI 功能的加入使其在获取创意优势的同时提升了内容创建效率，是最具视觉冲击力的演示工具。",
    "description_en": "A veteran dynamic presentation tool renowned for its unique zoomable canvas and non-linear storytelling approach. Prezi has introduced AI-assisted features, combining its signature dynamic visual effects to deliver a presentation experience distinctly different from traditional slides.\n\nCore features include AI-assisted content generation and design suggestions, dynamic zoomable canvas (Prezi's signature feature), non-linear narrative structure, video embedding and interactive elements, real-time collaboration, video presentation recording and sharing, and a template library.\n\nSuitable for creative presentations, brand storytelling, interactive teaching, conference keynotes, product launches, and other presentation scenarios requiring visual impact and interactivity. Prezi is especially well-suited for users who want to break free from the traditional \"page-by-page\" presentation framework.\n\nIdeal for creatives, speakers, teachers, brand marketers, and corporate trainers. For users pursuing visual impact and innovative narrative approaches in their presentations, Prezi is a unique alternative to traditional PPT tools.\n\nDynamic zooming and non-linear storytelling are Prezi's irreplaceable advantages. The addition of AI features improves content creation efficiency while retaining its creative edge, making it the most visually impactful presentation tool available."
  },
  "perplexity": {
    "description": "AI 原生的新一代搜索引擎，被誉为\"Google 杀手\"。Perplexity 将大语言模型的语义理解与实时搜索结合，直接为用户提供带引用来源的结构化答案，而非传统的链接列表，彻底改变了人们获取信息的方式。\n\n核心功能包括：AI 语义搜索（直接生成答案并标注引用来源）、Pro Search 深度搜索（多步骤推理和综合分析）、Collections 知识库整理、Focus 搜索范围限定（学术/视频/社交/写作等）、文件上传分析、多语言支持、Perplexity Pages（AI 生成可分享的文章页面）等。\n\n适用于学术研究、市场调研、事实核实、技术问题排查、新闻事件了解、产品对比评测等需要准确且全面信息的场景。在日常信息获取中可替代大部分传统搜索引擎的使用。\n\n适合研究者、学生、记者、产品经理、工程师、投资者等所有需要获取高质量信息的用户。对于厌倦了传统搜索引擎广告和 SEO 低质量内容的用户，Perplexity 是革命性的替代方案。\n\n带引用的结构化答案是其核心竞争力，信息可信度和可追溯性远超传统 AI 聊天。正在重塑搜索行业的用户习惯，是 AI 时代搜索引擎的定义者。",
    "description_en": "An AI-native next-generation search engine dubbed the \"Google killer.\" Perplexity combines the semantic understanding of large language models with real-time search to deliver structured answers with cited sources directly — rather than traditional link lists — fundamentally changing how people access information.\n\nCore features include AI semantic search (generating answers with cited references), Pro Search for deep search (multi-step reasoning and comprehensive analysis), Collections for knowledge organization, Focus for scoped search (academic, video, social, writing, etc.), file upload analysis, multilingual support, and Perplexity Pages (AI-generated shareable article pages).\n\nSuitable for academic research, market research, fact-checking, technical troubleshooting, news understanding, product comparison, and other scenarios requiring accurate and comprehensive information. Can replace most traditional search engine usage in daily information gathering.\n\nIdeal for researchers, students, journalists, product managers, engineers, investors, and anyone needing high-quality information. For users tired of traditional search engine ads and low-quality SEO content, Perplexity is a revolutionary alternative.\n\nCited, structured answers are its core competitive strength, with information credibility and traceability far exceeding traditional AI chat. It is reshaping user habits in the search industry and defining the search engine of the AI era."
  },
  "you": {
    "description": "注重用户隐私的 AI 搜索引擎，不追踪用户行为，不建立个人数据档案。You.com 同时提供多种 AI 模型的切换选择，用户可根据任务选择最适合的模型，结合搜索和 AI 的能力完成信息获取和内容创作。\n\n核心功能包括：AI 语义搜索（直接答案 + 引用）、多模型选择（GPT-4o/Claude/Gemini 等自由切换）、隐私保护（不追踪不记录）、YouAgent 自主搜索智能体、YouWrite AI 写作、代码搜索、图片和视频搜索等。\n\n适用于重视隐私的用户日常搜索、开发者技术搜索、内容创作者写作辅助、学术研究等场景。对在享受 AI 便利的同时关注隐私保护的用户来说，You.com 是理想选择。\n\n适合隐私意识强的用户、开发者、研究人员、注重数据安全的专业人士等。在欧洲和隐私法规严格地区的用户中尤其受欢迎。\n\n隐私保护和多模型灵活选择是 You.com 的差异化优势。在 AI 搜索工具中独树一帜的隐私策略，使其成为隐私优先用户的首选搜索引擎。",
    "description_en": "A privacy-focused AI search engine that doesn't track user behavior or build personal data profiles. You.com also offers multi-model AI switching, allowing users to select the most suitable model for each task, combining search and AI capabilities for information retrieval and content creation.\n\nCore features include AI semantic search (direct answers with citations), multi-model selection (freely switch between GPT-4o, Claude, Gemini, etc.), privacy protection (no tracking, no recording), YouAgent autonomous search agent, YouWrite AI writing, code search, and image and video search.\n\nSuitable for privacy-conscious users' daily searches, developer technical searches, content creator writing assistance, academic research, and more. An ideal choice for users who value privacy while enjoying AI convenience.\n\nIdeal for privacy-conscious users, developers, researchers, and professionals who value data security. Particularly popular among users in Europe and regions with strict privacy regulations.\n\nPrivacy protection and flexible multi-model selection are You.com's differentiating advantages. Its distinctive privacy policy among AI search tools makes it the preferred search engine for privacy-first users."
  },
  "phind": {
    "description": "面向开发者和技术人员的 AI 搜索引擎，擅长技术问答、代码搜索和编程问题解答。Phind 针对编程和技术领域的搜索需求进行了深度优化，回答质量在技术社区中备受认可。\n\n核心功能包括：技术问题 AI 搜索（带代码示例和引用）、多步骤推理搜索、代码生成和调试、与主流 AI 模型切换（Phind 自研模型 + Claude/GPT 等）、技术文档智能检索、编程语言全覆盖等。\n\n适用于编程问题排查、技术方案调研、代码示例搜索、框架和库的用法查询、Bug 修复方案搜索、技术学习等开发者日常场景。\n\n适合软件开发者、DevOps 工程师、数据科学家、技术写作者、计算机专业学生等技术人群。是所有从事编程和技术工作的用户的得力搜索工具。\n\n专注技术领域的深度优化使其在编程和技术搜索质量上超越通用 AI 搜索。开发者社区的口碑和认可造就了 Phind 在技术搜索领域的标杆地位。",
    "description_en": "An AI search engine designed for developers and technical professionals, excelling at technical Q&A, code search, and programming problem-solving. Phind is deeply optimized for programming and technical search needs, with answer quality highly regarded in the tech community.\n\nCore features include technical AI search (with code examples and citations), multi-step reasoning search, code generation and debugging, switching between mainstream AI models (Phind's own model plus Claude, GPT, etc.), intelligent technical documentation retrieval, and full programming language coverage.\n\nSuitable for programming problem troubleshooting, technical solution research, code example searches, framework and library usage queries, bug fix solution searches, technical learning, and other daily developer scenarios.\n\nIdeal for software developers, DevOps engineers, data scientists, technical writers, computer science students, and other technical professionals. A powerful search tool for anyone engaged in programming and technical work.\n\nDeep optimization for the technical domain makes its programming and technical search quality surpass general AI search tools. Developer community reputation and recognition have established Phind's benchmark status in the technical search space."
  },
  "devv": {
    "description": "中文开发者 AI 搜索引擎，专注于编程和技术领域的内容检索与解答。Devv 针对中文开发者的使用习惯和技术生态进行了本地化优化，在中文技术问答和国内技术栈搜索方面具有独特优势。\n\n核心功能包括：AI 语义搜索（带代码和中文技术文档引用）、GitHub 模式（搜索开源项目和代码）、多模型支持、中文技术博客和社区内容检索、代码生成和解释、技术问答等。\n\n适用于中文开发者日常技术问题排查、国内技术栈方案选型、中文技术文档检索、编程学习、开源项目搜索等中国传统开发者场景。\n\n适合中文开发者和技术爱好者。对于更习惯使用中文进行技术搜索和阅读、需要检索国内技术社区内容的开发者尤为便利。\n\n专注中文开发者生态是 Devv 的核心差异化优势。对国内技术栈（如 Vue/小程序/Java Spring 等）和中文技术文档的检索效果优于通用 AI 搜索。",
    "description_en": "A Chinese developer AI search engine focused on programming and technical content retrieval and answers. Devv is locally optimized for Chinese developers' usage habits and tech ecosystem, with unique advantages in Chinese technical Q&A and domestic tech stack searches.\n\nCore features include AI semantic search (with code and Chinese technical documentation citations), GitHub mode (searching open-source projects and code), multi-model support, Chinese tech blog and community content retrieval, code generation and explanation, and technical Q&A.\n\nSuitable for Chinese developers' daily technical troubleshooting, domestic tech stack selection, Chinese technical documentation retrieval, programming learning, open-source project searching, and other traditional Chinese developer scenarios.\n\nIdeal for Chinese-speaking developers and tech enthusiasts. Particularly convenient for users more comfortable conducting technical searches in Chinese and needing to search domestic tech community content.\n\nFocus on the Chinese developer ecosystem is Devv's core differentiating advantage. Its retrieval effectiveness for domestic tech stacks (such as Vue, Mini Programs, Java Spring, etc.) and Chinese technical documentation surpasses general AI search tools."
  },
  "tiangong": {
    "description": "昆仑万维推出的 AI 搜索引擎，支持多模态搜索和深度分析，是国内 AI 搜索领域的重要玩家。天工 AI 搜索将大模型的语义理解和推理能力全面应用于搜索场景，不仅能找到信息，还能对信息进行分析和整合。\n\n核心功能包括：AI 语义搜索（直接答案+引用）、多模态搜索（支持图片搜索和识别）、深度研究模式（生成全面的分析报告）、脑图和信息图谱可视化、学术搜索、多语言翻译搜索等。\n\n适用于日常信息查询、学术研究、市场分析、新闻事件深度了解、图片搜索等场景。尤其适合需要进行信息深度分析和综合的中国用户。\n\n适合国内用户、学生、研究人员、媒体工作者、商业分析师等。对希望通过 AI 直接获取分析结论而不仅仅是信息链接的用户来说，天工 AI 是理想选择。\n\n多模态搜索和深度分析能力是天工 AI 的核心优势。国内搜索市场中的独立 AI 搜索方案，为用户提供了百度搜索之外的创新选择。",
    "description_en": "Kunlun Tech's AI search engine, supporting multimodal search and deep analysis, and a significant player in China's AI search space. Tiangong AI Search comprehensively applies large model semantic understanding and reasoning capabilities to search scenarios — not only finding information but also analyzing and synthesizing it.\n\nCore features include AI semantic search (direct answers with citations), multimodal search (supporting image search and recognition), deep research mode (generating comprehensive analysis reports), mind map and information graph visualization, academic search, and multilingual translation search.\n\nSuitable for daily information queries, academic research, market analysis, in-depth news understanding, image searching, and more. Particularly well-suited for Chinese users needing deep information analysis and synthesis.\n\nIdeal for domestic users, students, researchers, media professionals, and business analysts. An excellent choice for users wanting AI to directly deliver analytical conclusions rather than just information links.\n\nMultimodal search and deep analysis capabilities are Tiangong AI's core strengths. As an independent AI search solution in the domestic search market, it provides users with an innovative alternative to Baidu search."
  },
  "coze": {
    "description": "字节跳动出品的 AI Bot 构建平台，允许用户通过可视化界面和自然语言创建功能强大的 AI 智能体。Coze 集成了插件系统、知识库管理、工作流编排和对话设计能力，让不具备编程技能的用户也能创建复杂的 AI 应用。\n\n核心功能包括：可视化 Bot 构建器（拖拽式对话流程设计）、丰富的官方和社区插件（搜索/图像/数据分析等）、知识库管理（上传文档让 Bot 学习专业知识）、工作流编排（多步骤自动化任务）、多平台发布（飞书/Discord/Telegram/Web 等）、变量和记忆管理等。\n\n适用于企业客服机器人构建、内部知识库问答系统、社区智能助手、自动化工作流、教育培训问答系统等 AI 应用场景。特别适合需要快速构建和部署 AI Bot 的非技术团队。\n\n适合产品经理、运营人员、企业 IT、教育工作者、社区管理员、创业者等。对想构建 AI 应用但缺乏编程能力的用户来说，Coze 是门槛最低的平台。\n\n字节跳动的产品能力和生态支持为其提供了坚实后盾。低门槛但功能强大的设计使得\"人人皆可创建 AI Bot\"成为现实，是 AI 应用民主化的重要推动者。",
    "description_en": "ByteDance's AI Bot building platform, allowing users to create powerful AI agents through a visual interface and natural language. Coze integrates a plugin system, knowledge base management, workflow orchestration, and conversation design capabilities, enabling users without programming skills to build complex AI applications.\n\nCore features include a visual Bot builder (drag-and-drop conversation flow design), rich official and community plugins (search, image, data analysis, etc.), knowledge base management (upload documents for Bots to learn domain expertise), workflow orchestration (multi-step automated tasks), multi-platform publishing (Lark, Discord, Telegram, Web, etc.), and variable and memory management.\n\nSuitable for enterprise customer service bot construction, internal knowledge base Q&A systems, community smart assistants, automated workflows, educational training Q&A systems, and other AI application scenarios. Particularly valuable for non-technical teams needing to rapidly build and deploy AI Bots.\n\nIdeal for product managers, operations personnel, enterprise IT, educators, community administrators, and entrepreneurs. For users wanting to build AI applications but lacking programming skills, Coze is the lowest-barrier platform.\n\nByteDance's product capabilities and ecosystem support provide a solid foundation. Low-threshold yet powerful design makes \"everyone can create AI Bots\" a reality, making it an important driver of AI application democratization."
  },
  "dify": {
    "description": "开源的 AI 应用开发平台，支持 RAG（检索增强生成）、AI Agent 和复杂工作流的可视化编排。Dify 是目前最受欢迎的开源 LLM 应用开发平台之一，帮助开发者和企业快速构建和部署基于大模型的 AI 应用。\n\n核心功能包括：可视化工作流编排器（拖拽式设计 AI 流程）、RAG 引擎（知识库检索增强生成）、AI Agent 构建（带工具调用和执行能力）、模型管理（支持 100+ 模型提供商）、应用监控与分析、API 发布与管理、多团队协作等。支持私有化部署。\n\n适用于企业知识库问答、智能客服、AI 内容生成平台、自动化工作流、AI 辅助决策等企业级 AI 应用场景。特别适合需要私有化部署和数据安全的企业客户。\n\n适合 AI 开发者、企业技术团队、SaaS 创业者、数据工程师等。对需要构建复杂 AI 应用且重视数据安全和开源可控性的团队是理想选择。\n\n开源可控和私有化部署是 Dify 的核心竞争力。可视化编排大幅降低了 LLM 应用开发的技术门槛，丰富的模型支持和活跃的开源社区使其成为企业 AI 应用开发的首选平台。",
    "description_en": "An open-source AI application development platform supporting visual orchestration of RAG (Retrieval-Augmented Generation), AI Agents, and complex workflows. Dify is one of the most popular open-source LLM application development platforms, helping developers and enterprises rapidly build and deploy large model-based AI applications.\n\nCore features include a visual workflow orchestrator (drag-and-drop AI process design), RAG engine (knowledge base retrieval-augmented generation), AI Agent construction (with tool calling and execution capabilities), model management (supporting 100+ model providers), application monitoring and analytics, API publishing and management, and multi-team collaboration. Supports private deployment.\n\nSuitable for enterprise knowledge base Q&A, intelligent customer service, AI content generation platforms, automated workflows, AI-assisted decision-making, and other enterprise-grade AI application scenarios. Particularly well-suited for enterprises requiring private deployment and data security.\n\nIdeal for AI developers, enterprise tech teams, SaaS entrepreneurs, and data engineers. An excellent choice for teams needing to build complex AI applications while valuing open-source control and data security.\n\nOpen-source control and private deployment are Dify's core competitive strengths. Visual orchestration significantly reduces the technical barrier to LLM application development, while rich model support and an active open-source community make it the premier platform for enterprise AI application development."
  },
  "kouzi": {
    "description": "Coze 的中国版本，由字节跳动面向国内用户提供，集成豆包大模型和国内生态服务。扣子让国内用户无需翻墙即可使用强大的 AI Bot 构建能力，并与飞书、抖音等国内平台深度集成。\n\n核心功能包括：可视化 Bot 构建器（与 Coze 一致的核心体验）、豆包大模型集成、国内平台发布（飞书/抖音/微信等）、丰富的国内服务和 API 插件、知识库管理、工作流编排等。扣子针对国内用户的使用习惯和合规要求进行了本地化适配。\n\n适用于国内企业客服机器人、飞书群智能助手、抖音企业号自动回复、个人 AI 助手构建等面向国内用户的 AI 应用场景。\n\n适合国内企业、运营人员、开发者、飞书和抖音生态用户等。对需要使用国内 AI 服务和平台构建 Bot 的用户来说，扣子是最便捷的选择。\n\n面向国内用户的本地化适配和字节跳动国内生态的深度集成是扣子的核心优势。与 Coze 共享技术架构但更贴合国内使用场景和合规要求。",
    "description_en": "The Chinese version of Coze, provided by ByteDance for domestic users, integrating the Doubao large model and domestic ecosystem services. Kouzi enables users in China to access powerful AI Bot building capabilities without needing a VPN, with deep integration into domestic platforms like Lark and Douyin.\n\nCore features include a visual Bot builder (core experience consistent with Coze), Doubao large model integration, domestic platform publishing (Lark, Douyin, WeChat, etc.), rich domestic service and API plugins, knowledge base management, and workflow orchestration. Kouzi is locally adapted for Chinese users' habits and compliance requirements.\n\nSuitable for domestic enterprise customer service bots, Lark group smart assistants, Douyin enterprise account auto-replies, personal AI assistant construction, and other AI application scenarios targeting Chinese users.\n\nIdeal for domestic enterprises, operations personnel, developers, and Lark and Douyin ecosystem users. For users needing to build Bots using domestic AI services and platforms, Kouzi is the most convenient choice.\n\nLocalization for Chinese users and deep integration with ByteDance's domestic ecosystem are Kouzi's core advantages. It shares Coze's technical architecture while being better adapted to domestic usage scenarios and compliance requirements."
  },
  "autogpt": {
    "description": "开源自主 AI Agent 的先驱项目，能够根据用户输入的目标自主规划任务、拆解步骤、执行操作并评估结果。AutoGPT 是 AI Agent 概念的标志性项目，引发了全球范围内的自主 AI Agent 开发热潮。\n\n核心功能包括：自主目标任务拆解和执行、联网搜索和信息收集、文件读写和数据处理、代码执行、记忆和上下文管理、多工具调用和集成、插件扩展等。AutoGPT 的核心理念是让 AI 成为能够自主完成复杂任务的智能体，而不仅仅是对话助手。\n\n适用于自动化研究、数据收集与分析、批量任务自动化、创意探索等需要 AI 自主完成多步骤任务的实验性场景。目前更适合 AI 开发者和研究人员进行探索和实验。\n\n适合 AI 开发者、研究人员、技术爱好者、自动化工程师等。对想要探索 AI Agent 前沿能力的开发者和研究者来说是重要的学习和实验平台。\n\nAI Agent 领域的开创者，其自主任务执行的理念影响了整个行业的发展方向。虽然在实际应用中仍面临可靠性挑战，但 AutoGPT 的概念验证价值和技术影响力不可忽视。",
    "description_en": "A pioneering open-source autonomous AI Agent project that can independently plan tasks, decompose goals, execute actions, and evaluate results based on user-defined objectives. AutoGPT is the iconic project that introduced the AI Agent concept, sparking a global wave of autonomous AI Agent development.\n\nCore features include autonomous goal task decomposition and execution, web search and information gathering, file reading/writing and data processing, code execution, memory and context management, multi-tool invocation and integration, and plugin extensions. AutoGPT's core philosophy is enabling AI to become an agent capable of autonomously completing complex tasks, not just a conversational assistant.\n\nSuitable for automated research, data collection and analysis, batch task automation, creative exploration, and other experimental scenarios requiring AI to autonomously complete multi-step tasks. Currently more suited for AI developers and researchers conducting exploration and experimentation.\n\nIdeal for AI developers, researchers, tech enthusiasts, and automation engineers. An important learning and experimentation platform for developers and researchers wanting to explore the cutting edge of AI Agent capabilities.\n\nThe pioneer of the AI Agent field, its autonomous task execution philosophy has influenced the entire industry's development direction. While still facing reliability challenges in practical applications, AutoGPT's proof-of-concept value and technical influence are undeniable."
  },
  "agentgpt": {
    "description": "基于浏览器的自主 AI Agent 平台，用户无需编程即可在网页中配置和运行 AI 智能体。AgentGPT 将 AutoGPT 的概念实现为直观的 Web 界面，大幅降低了使用自主 AI Agent 的门槛。\n\n核心功能包括：浏览器内配置 AI Agent（为 Agent 设定名称和目标即可启动）、自主任务执行（Agent 自动规划和执行任务步骤）、实时任务进度可视化、多语言支持、Agent 分享功能、内置多种工具和集成等。\n\n适用于实验性自主任务执行、AI Agent 概念学习和教学、快速原型验证等场景。特别适合想体验 AI Agent 但不想处理代码和环境的用户。\n\n适合 AI 学习者、教育工作者、产品经理、技术爱好者等。对想快速体验和理解 AI Agent 概念的入门用户来说是理想的选择。\n\n操作极其简单（浏览器内即可运行）是其最大优势。将复杂的 AI Agent 概念包装为直观的 Web 体验，是了解和学习 AI Agent 的最佳入门工具。",
    "description_en": "A browser-based autonomous AI Agent platform that allows users to configure and run AI agents in a web interface without any programming. AgentGPT implements the AutoGPT concept as an intuitive web interface, dramatically lowering the barrier to using autonomous AI Agents.\n\nCore features include browser-based AI Agent configuration (set a name and goal for the Agent to start), autonomous task execution (Agent automatically plans and executes task steps), real-time task progress visualization, multilingual support, Agent sharing functionality, and built-in tools and integrations.\n\nSuitable for experimental autonomous task execution, AI Agent concept learning and teaching, rapid prototype validation, and more. Particularly well-suited for users wanting to experience AI Agents without dealing with code and environments.\n\nIdeal for AI learners, educators, product managers, and tech enthusiasts. An excellent choice for entry-level users wanting to quickly experience and understand AI Agent concepts.\n\nExtremely simple operation (runs entirely in the browser) is its greatest strength. Packaging the complex AI Agent concept into an intuitive web experience makes it the best entry-level tool for understanding and learning AI Agents."
  },
  "deepl": {
    "description": "全球公认翻译质量最高的 AI 翻译工具，以商务级翻译精度和自然的语言表达著称。DeepL 的神经网络翻译模型在众多独立评测中持续领先于 Google 翻译和微软翻译，尤其是在欧洲语言之间的互译中表现卓越。\n\n核心功能包括：高质量文本翻译（支持 33 种语言）、文档翻译（保持原格式上传 PDF/Word/PPT 直接翻译）、DeepL Write（AI 写作润色和语气调整）、术语表（自定义术语翻译规则）、翻译记忆、CAT 工具集成、API 接口等。\n\n适用于商务文档翻译、学术论文润色、网站多语言本地化、邮件翻译、法律和技术文档翻译等对翻译质量有较高要求的场景。在专业翻译和商务领域被广泛采用。\n\n适合翻译专业人员、跨国企业员工、研究人员、本地化团队、国际商务人士等。对翻译质量有严格要求的用户来说，DeepL 是不可替代的工具。\n\n翻译质量和语言自然度业界领先，是专业翻译和商务场景的首选。德文技术背景带来的语言处理深度使其在复杂句式和专业术语翻译方面优势明显。",
    "description_en": "Globally recognized as the highest-quality AI translation tool, known for business-grade translation accuracy and natural linguistic expression. DeepL's neural network translation model has consistently led Google Translate and Microsoft Translator in numerous independent evaluations, particularly excelling in translations between European languages.\n\nCore features include high-quality text translation (supporting 33 languages), document translation (preserving original formatting — upload PDF, Word, PPT for direct translation), DeepL Write (AI writing refinement and tone adjustment), glossary (custom term translation rules), translation memory, CAT tool integration, and API access.\n\nSuitable for business document translation, academic paper polishing, website multilingual localization, email translation, legal and technical document translation, and other scenarios requiring high translation quality. Widely adopted in professional translation and business settings.\n\nIdeal for translation professionals, multinational corporation employees, researchers, localization teams, and international business professionals. For users with strict translation quality requirements, DeepL is irreplaceable.\n\nTranslation quality and linguistic naturalness lead the industry, making it the top choice for professional translation and business scenarios. The depth of language processing from its German technical background provides clear advantages in complex sentence structures and specialized terminology translation."
  },
  "baidu-translate": {
    "description": "百度出品的免费多语言翻译工具，支持超过 200 种语言，是中国用户使用最广泛的在线翻译服务之一。百度翻译在中文与各语言之间的互译效果方面表现优秀，尤其是在亚洲语言的翻译上具有优势。\n\n核心功能包括：文本翻译（200+ 语言）、文档翻译（PDF/Word/PPT 等格式）、图片翻译（拍照翻译和图片文字识别）、语音翻译、网页翻译、视频字幕翻译、词典和例句查询、专业术语库等。百度翻译还提供翻译 API 供开发者集成。\n\n适用于日常翻译查询、文档翻译、网页浏览翻译、外语学习、出国旅行、跨境电商等广泛场景。对中国用户的日常翻译需求覆盖非常全面。\n\n适合国内学生、职场人士、旅游爱好者、跨境电商从业者、外语学习者等。对中文用户来说，百度翻译是功能最全面且完全免费的翻译工具之一。\n\n200+ 语言覆盖和完全免费是百度翻译的最大优势。中文翻译效果的本地化优化和丰富的附加功能（拍照/语音/视频翻译）使其在中国翻译市场中占据重要地位。",
    "description_en": "Baidu's free multilingual translation tool supporting over 200 languages — one of the most widely used online translation services among Chinese users. Baidu Translate performs excellently in translations between Chinese and other languages, with particular strengths in Asian language translation.\n\nCore features include text translation (200+ languages), document translation (PDF, Word, PPT, and other formats), image translation (camera translation and image text recognition), voice translation, webpage translation, video subtitle translation, dictionary and example sentence lookup, and a specialized terminology database. Baidu Translate also provides a translation API for developer integration.\n\nSuitable for daily translation lookups, document translation, webpage reading translation, foreign language learning, overseas travel, cross-border e-commerce, and a wide range of other scenarios. Coverage of Chinese users' daily translation needs is very comprehensive.\n\nIdeal for domestic students, professionals, travel enthusiasts, cross-border e-commerce practitioners, and language learners. For Chinese users, Baidu Translate is one of the most feature-complete and completely free translation tools.\n\n200+ language coverage and being completely free are Baidu Translate's greatest strengths. Localized optimization for Chinese translation effectiveness and rich additional features (camera, voice, video translation) give it an important position in China's translation market."
  },
  "caiyun": {
    "description": "AI 驱动的实时双语翻译工具，专注于中英双语对照翻译。彩云小译的特色在于提供原文和译文的实时对照显示，用户在浏览外文网页或阅读外文文档时可以同时看到原文和翻译，大幅提升阅读效率和理解准确性。\n\n核心功能包括：网页双语对照翻译（浏览器插件）、文档翻译、视频字幕翻译、实时语音翻译、翻译结果一键复制和分享、多领域翻译风格选择（科技/文学/商务等）等。\n\n适用于外文网页浏览、技术文档阅读、学术论文研读、跨境电商商品信息查阅、外语学习辅助等需要对照阅读的场景。特别适合需要经常阅读外文技术文档和论文的程序员和研究人员。\n\n适合开发者、研究人员、留学生、学术工作者、跨境电商从业者等。对需要高效阅读和理解英文内容的中国用户来说，彩云小译是日常必备工具。\n\n双语对照翻译的独特模式是其核心竞争力，用户可以在不丢失原文信息的情况下理解外语内容。对技术人群和学术人群的翻译优化使其在这些垂直场景中表现优于通用翻译工具。",
    "description_en": "An AI-powered real-time bilingual translation tool focused on Chinese-English side-by-side translation. Caiyun Xiaoyi's distinctive feature is providing real-time side-by-side display of original and translated text — when browsing foreign-language webpages or reading foreign-language documents, users can see both the original and translation simultaneously, dramatically improving reading efficiency and comprehension accuracy.\n\nCore features include bilingual side-by-side webpage translation (browser extension), document translation, video subtitle translation, real-time voice translation, one-click copy and share of translation results, and multi-domain translation style selection (tech, literary, business, etc.).\n\nSuitable for foreign-language webpage browsing, technical document reading, academic paper study, cross-border e-commerce product information viewing, foreign language learning assistance, and other scenarios requiring side-by-side reading. Particularly well-suited for programmers and researchers who frequently need to read foreign-language technical documentation and papers.\n\nIdeal for developers, researchers, international students, academics, and cross-border e-commerce professionals. For Chinese users who need to efficiently read and understand English content, Caiyun Xiaoyi is an essential daily tool.\n\nThe unique bilingual side-by-side translation mode is its core competitive strength — users can understand foreign-language content without losing original text information. Optimization for technical and academic audiences makes it outperform general translation tools in these vertical scenarios."
  },
  "reverso": {
    "description": "AI 翻译与语言学习一体化工具，在提供高质量翻译的同时展示丰富的上下文例句和用法说明。Reverso 的特色在于其庞大的双语例句库，帮助用户不仅理解翻译结果，更深入掌握词汇和表达的实际用法。\n\n核心功能包括：AI 翻译（支持 25+ 种语言）、上下文字典（看真实例句中的词汇用法）、语法检查（英语和法语）、词汇记忆与闪卡系统、同义词查询、动词变位查询、发音和语音识别、移动 App 离线翻译等。\n\n适用于语言学习、学术写作、商务邮件撰写、外语阅读辅助、翻译参考等场景。在语言学习领域，Reverso 的例句和语境分析功能尤为珍贵。\n\n适合语言学习者、教师、翻译工作者、留学生、跨国商务人士等。对不仅需要翻译结果，更希望深入理解语言用法的用户来说，Reverso 是最佳选择。\n\n翻译与语言学习的深度结合是 Reverso 的核心优势。丰富的双语例句数据库为用户提供了超越简单翻译的语言学习价值，是翻译工具与学习工具的理想融合。",
    "description_en": "An AI translation and language learning integrated tool, providing high-quality translation alongside rich contextual example sentences and usage explanations. Reverso's distinctive feature is its massive bilingual example sentence database, helping users not only understand translation results but also deeply grasp the actual usage of vocabulary and expressions.\n\nCore features include AI translation (supporting 25+ languages), contextual dictionary (viewing vocabulary usage in real example sentences), grammar checking (English and French), vocabulary memorization with flashcard system, synonym lookup, verb conjugation lookup, pronunciation and speech recognition, and mobile app offline translation.\n\nSuitable for language learning, academic writing, business email composition, foreign-language reading assistance, translation reference, and more. In the language learning domain, Reverso's example sentence and contextual analysis features are particularly valuable.\n\nIdeal for language learners, teachers, translators, international students, and multinational business professionals. For users who want not just translation results but deeper understanding of language usage, Reverso is the best choice.\n\nThe deep integration of translation and language learning is Reverso's core advantage. The rich bilingual example sentence database provides users with language learning value beyond simple translation, making it an ideal fusion of translation tool and learning tool."
  },
  "volcengine-translate": {
    "description": "字节跳动旗下的 AI 翻译服务平台，支持文本、文档、图片、视频等多种模态的翻译需求。火山翻译基于字节跳动的自研翻译模型，在智能翻译和多模态翻译场景中具有较强的竞争力。\n\n核心功能包括：文本翻译（支持 100+ 语言）、文档翻译（保持格式）、图片翻译（OCR + 翻译）、视频翻译（字幕生成和多语言配音）、实时语音翻译、术语定制与管理、翻译质量评估、API 接口（企业级调用）等。\n\n适用于企业文档翻译、视频内容本地化、跨境电商产品翻译、App 和小程序多语言支持、实时会议翻译等企业级和个人翻译场景。\n\n适合企业本地化团队、跨境电商、内容出海、视频创作者、App 开发者等。对需要多模态翻译能力（尤其是视频翻译）的企业用户是理想选择。\n\n多模态翻译的全面覆盖（文本/图片/视频/语音）是火山翻译的差异化优势。字节跳动的技术实力和全球化业务经验为其翻译模型提供了丰富的训练数据和应用场景。",
    "description_en": "ByteDance's AI translation service platform, supporting text, document, image, video, and other multimodal translation needs. Volcengine Translate is based on ByteDance's self-developed translation models, with strong competitiveness in intelligent and multimodal translation scenarios.\n\nCore features include text translation (supporting 100+ languages), document translation (preserving formatting), image translation (OCR + translation), video translation (subtitle generation and multilingual dubbing), real-time voice translation, terminology customization and management, translation quality assessment, and API access (enterprise-grade usage).\n\nSuitable for enterprise document translation, video content localization, cross-border e-commerce product translation, app and mini-program multilingual support, real-time meeting translation, and other enterprise and personal translation scenarios.\n\nIdeal for enterprise localization teams, cross-border e-commerce, content going global, video creators, and app developers. An excellent choice for enterprise users needing multimodal translation capabilities, especially video translation.\n\nComprehensive multimodal translation coverage (text, image, video, voice) is Volcengine Translate's differentiating advantage. ByteDance's technical strength and global business experience provide rich training data and application scenarios for its translation models."
  },
  "microsoft-copilot": {
    "description": "微软出品的 AI 助手，深度集成在 Windows 11、Microsoft Edge 浏览器和 Microsoft 365（Word、Excel、PowerPoint、Teams 等）全家桶中。Microsoft Copilot 将大模型 AI 能力渗透到数十亿用户日常使用的办公软件中，是目前用户覆盖面最广的 AI 办公助手。\n\n核心功能包括：Office 应用内 AI 辅助（Word 写作/Excel 数据分析/PPT 设计/Outlook 邮件管理）、Windows 系统级 AI 搜索和设置、Edge 浏览器侧边栏 AI 对话、Teams 会议智能纪要、商务聊天（跨应用信息整合）、图像生成（Designer 集成）、Copilot Studio 自定义智能体等。\n\n适用于企业办公自动化、文档撰写与编辑、数据分析和可视化、邮件管理、会议记录和总结、知识管理和信息检索等企业和个人办公场景。\n\n适合 Microsoft 365 企业用户、Windows 用户、职场人士、学生等。对于已经在使用微软办公生态的企业和个人来说是性价比最高的 AI 办公方案。\n\n覆盖全球数十亿用户的微软生态是 Copilot 的最大优势。在 Office 文档处理和商务协作场景中的深度集成无可匹敌，是企业级 AI 办公的标杆产品。",
    "description_en": "Microsoft's AI assistant, deeply integrated into Windows 11, Microsoft Edge browser, and the Microsoft 365 suite (Word, Excel, PowerPoint, Teams, etc.). Microsoft Copilot embeds large model AI capabilities into the office software used daily by billions of users, making it the most broadly covered AI office assistant by user reach.\n\nCore features include in-app AI assistance across Office (Word writing, Excel data analysis, PPT design, Outlook email management), Windows system-level AI search and settings, Edge browser sidebar AI chat, Teams intelligent meeting recaps, business chat (cross-application information integration), image generation (Designer integration), and Copilot Studio for custom agent creation.\n\nSuitable for enterprise office automation, document writing and editing, data analysis and visualization, email management, meeting recording and summarization, knowledge management and information retrieval, and other enterprise and personal office scenarios.\n\nIdeal for Microsoft 365 enterprise users, Windows users, professionals, and students. For enterprises and individuals already using the Microsoft office ecosystem, it's the most cost-effective AI office solution.\n\nCoverage of Microsoft's ecosystem reaching billions of users globally is Copilot's greatest advantage. Its deep integration in Office document processing and business collaboration scenarios is unmatched, making it the benchmark product for enterprise-grade AI office tools."
  },
  "wps-ai": {
    "description": "金山办公（WPS）推出的 AI 办公助手，深度集成在 WPS Office 套件（Writer、Spreadsheet、Presentation）中。WPS AI 针对中国用户的办公习惯和文档处理需求进行了本地化优化，是国内办公软件 AI 化的先锋。\n\n核心功能包括：文档 AI 写作（生成、改写、续写、总结、翻译）、表格 AI 数据分析（自然语言生成公式、数据洞察）、PPT AI 设计（一键生成演示文稿、智能排版）、PDF AI 处理（文档问答、内容提取）、AI 模板和素材生成等。\n\n适用于国内企业和个人的日常办公文档处理、报告撰写、数据报表制作、演示文稿制作、合同文档审阅等中国办公场景。\n\n适合国内企业员工、公务员、教师、学生、个人用户等。对于习惯使用 WPS 的国内用户来说，WPS AI 是提升办公效率的无缝升级方案。\n\n深耕中国办公市场三十余年的 WPS 拥有庞大的国内用户基础。WPS AI 的本地化优势（中文文档处理、中国报表习惯、政务公文格式等）使其在中国 AI 办公市场中占据独特地位。",
    "description_en": "Kingsoft Office (WPS)'s AI office assistant, deeply integrated into the WPS Office suite (Writer, Spreadsheet, Presentation). WPS AI is locally optimized for Chinese users' office habits and document processing needs, serving as a pioneer in AI-powered domestic office software.\n\nCore features include document AI writing (generation, rewriting, continuation, summarization, translation), spreadsheet AI data analysis (natural language formula generation, data insights), PPT AI design (one-click presentation generation, smart layout), PDF AI processing (document Q&A, content extraction), and AI templates and asset generation.\n\nSuitable for domestic enterprise and individual daily office document processing, report writing, data reporting, presentation creation, contract document review, and other Chinese office scenarios.\n\nIdeal for domestic enterprise employees, civil servants, teachers, students, and individual users. For domestic users accustomed to WPS, WPS AI is a seamless upgrade for boosting office productivity.\n\nWPS's thirty-plus years of deep cultivation in the Chinese office market provides a massive domestic user base. WPS AI's localization advantages (Chinese document processing, Chinese reporting conventions, official document formatting, etc.) give it a unique position in China's AI office market."
  },
  "feishu": {
    "description": "飞书内置的 AI 助手（原名\"飞书智能伙伴\"），深度集成在飞书的即时通讯、文档、日历、会议等功能中。飞书智能伙伴将 AI 能力融入团队协作的每个环节，是国内企业协作平台中 AI 集成最深入的产品之一。\n\n核心功能包括：智能会议纪要（自动转录、总结、提取待办事项）、文档 AI 辅助（写作/总结/翻译/脑图生成）、消息摘要（长串聊天一键总结）、多维表格 AI 分析、飞书机器人 AI 问答、搜索辅助、多语言实时翻译等。\n\n适用于企业团队协作、会议管理、知识管理、项目跟踪、内部信息检索、文档协作等企业团队日常办公场景。\n\n适合使用飞书的企业和团队，尤其是字节跳动生态下的合作伙伴。对追求高效协作和 AI 化办公的中国企业来说，飞书智能伙伴是团队效率的倍增器。\n\n与飞书协作平台的深度集成是其最大优势，AI 能力并非独立功能而是融入团队日常工作流中。会议纪要和消息摘要功能在企业用户中口碑尤其好。",
    "description_en": "Lark's built-in AI assistant (formerly \"Lark Intelligent Partner\"), deeply integrated into Lark's instant messaging, documents, calendar, meetings, and other features. Lark Intelligent Partner embeds AI capabilities into every aspect of team collaboration, making it one of the most deeply AI-integrated products among domestic enterprise collaboration platforms.\n\nCore features include intelligent meeting recaps (automatic transcription, summarization, action item extraction), document AI assistance (writing, summarization, translation, mind map generation), message summarization (one-click summarization of long chat threads), multi-dimensional spreadsheet AI analysis, Lark bot AI Q&A, search assistance, and multilingual real-time translation.\n\nSuitable for enterprise team collaboration, meeting management, knowledge management, project tracking, internal information retrieval, document collaboration, and other daily enterprise team office scenarios.\n\nIdeal for enterprises and teams using Lark, especially partners within the ByteDance ecosystem. For Chinese enterprises pursuing efficient collaboration and AI-powered office work, Lark Intelligent Partner is a team productivity multiplier.\n\nDeep integration with the Lark collaboration platform is its greatest advantage — AI capabilities are not standalone features but woven into the team's daily workflow. Meeting recap and message summarization features are particularly well-received among enterprise users."
  },
  "dingtalk": {
    "description": "钉钉内置的 AI 助理功能，集成在钉钉的即时通讯、文档、审批和项目管理模块中。钉钉 AI 将大模型能力融入企业管理和协作场景，是国内企业用户量最大的协作平台 AI 助手之一。\n\n核心功能包括：AI 问答（企业内部知识问答）、智能审批和建议、文档 AI 写作与总结、会议 AI 纪要、宜搭低代码 AI 辅助、数据分析与洞察、消息摘要和搜索等。钉钉 AI 还支持企业自定义知识库和 AI 工作流。\n\n适用于企业日常管理、审批流程、内部沟通与协作、文档处理、数据分析等中国企业管理和办公场景。\n\n适合使用钉钉的中国企业、政府机构、学校等组织。对中国中小企业和大型组织中需要 AI 辅助管理和办公的用户群体覆盖广泛。\n\n中国最大的企业协作平台的用户基础是钉钉 AI 的最大优势。阿里云的技术支持和企业服务经验保障了其在中国企业市场的竞争力。",
    "description_en": "DingTalk's built-in AI assistant features, integrated into DingTalk's instant messaging, document, approval, and project management modules. DingTalk AI embeds large model capabilities into enterprise management and collaboration scenarios, serving as one of the AI assistants on the enterprise collaboration platform with the largest user base in China.\n\nCore features include AI Q&A (enterprise internal knowledge Q&A), intelligent approval and suggestions, document AI writing and summarization, AI meeting recaps, Yida low-code AI assistance, data analysis and insights, and message summarization and search. DingTalk AI also supports enterprise-customized knowledge bases and AI workflows.\n\nSuitable for enterprise daily management, approval workflows, internal communication and collaboration, document processing, data analysis, and other Chinese enterprise management and office scenarios.\n\nIdeal for Chinese enterprises, government agencies, schools, and other organizations using DingTalk. Broadly covers Chinese SMEs and large organizations needing AI-assisted management and office work.\n\nThe user base of China's largest enterprise collaboration platform is DingTalk AI's greatest advantage. Alibaba Cloud's technical support and enterprise service experience ensure its competitiveness in the Chinese enterprise market."
  },
  "canva": {
    "description": "全球最流行的在线设计平台，用户量超过 2 亿。Canva 将专业设计能力与 AI 技术融合，推出了 Magic Studio 等 AI 功能套件，让没有任何设计经验的用户也能快速创作出高质量的海报、社交媒体图片、演示文稿、视频等内容。\n\n核心功能包括：Magic Design（AI 自动生成设计）、Magic Write（AI 文案生成）、Magic Edit（AI 图像编辑和修图）、背景移除、智能抠图、品牌工具箱、海量模板和素材库（数百万模板）、视频编辑、实时协作、打印服务等。\n\n适用于社交媒体内容创作、营销海报设计、品牌视觉管理、演示文稿制作、视频编辑、印刷品设计等个人和商业设计场景。覆盖几乎所有的日常设计需求。\n\n适合社交媒体运营、市场营销人员、小企业主、教师、学生、内容创作者等。对\"没有设计能力但需要产出设计作品\"的用户来说，Canva 是最佳方案。\n\n易用性和模板丰富度无人能及，AI 功能的持续加入使其越来越强大。2 亿用户的选择和活跃的社区生态使其成为大众设计工具的代名词。",
    "description_en": "The world's most popular online design platform with over 200 million users. Canva fuses professional design capabilities with AI technology, launching the Magic Studio AI feature suite that enables users with zero design experience to quickly create high-quality posters, social media images, presentations, videos, and more.\n\nCore features include Magic Design (AI auto-generates designs), Magic Write (AI copy generation), Magic Edit (AI image editing and retouching), background removal, smart cutout, brand kit, a vast library of templates and assets (millions of templates), video editing, real-time collaboration, and print services.\n\nSuitable for social media content creation, marketing poster design, brand visual management, presentation creation, video editing, print design, and other personal and commercial design scenarios. Covers virtually all daily design needs.\n\nIdeal for social media operators, marketers, small business owners, teachers, students, and content creators. For users who \"have no design skills but need to produce design work,\" Canva is the best solution.\n\nEase of use and template richness are unmatched, with continuously added AI features making it increasingly powerful. The choice of 200 million users and an active community ecosystem have made it synonymous with mass-market design tools."
  },
  "figma": {
    "description": "全球 UI/UX 设计行业的领导者，被产品设计师和界面设计师广泛使用。Figma 推出了 AI 功能套件，帮助设计师加速从创意到原型的全过程，同时保持设计的一致性和专业质量。\n\n核心功能包括：AI 自动布局和组件生成、AI 设计系统辅助、图层智能命名和整理、AI 原型交互建议、设计稿自动生成规范和标注、AI 搜索（在大型设计文件中快速定位元素）、实时协作（Google Docs 式的多人同步编辑）、插件生态等。\n\n适用于 App 和网页 UI/UX 设计、交互原型制作、设计系统建设、产品团队协作、用户体验测试等专业设计场景。是互联网产品设计团队的事实标准工具。\n\n适合 UI/UX 设计师、产品经理、前端工程师、设计团队等。对专业设计团队来说，Figma 是无可替代的协作设计平台。\n\n基于浏览器的实时协作设计体验是 Figma 的颠覆性创新。AI 功能的加入让设计效率进一步提升，在专业设计工具市场中保持绝对领先地位。",
    "description_en": "The global leader in UI/UX design, widely used by product designers and interface designers worldwide. Figma has launched an AI feature suite to help designers accelerate the entire process from ideation to prototype while maintaining design consistency and professional quality.\n\nCore features include AI auto-layout and component generation, AI design system assistance, intelligent layer naming and organization, AI prototype interaction suggestions, automatic design spec and annotation generation, AI search (quickly locating elements in large design files), real-time collaboration (Google Docs-style multi-person simultaneous editing), and a plugin ecosystem.\n\nSuitable for app and web UI/UX design, interactive prototyping, design system construction, product team collaboration, user experience testing, and other professional design scenarios. It is the de facto standard tool for internet product design teams.\n\nIdeal for UI/UX designers, product managers, frontend engineers, and design teams. For professional design teams, Figma is the irreplaceable collaborative design platform.\n\nBrowser-based real-time collaborative design experience is Figma's disruptive innovation. The addition of AI features further improves design efficiency, maintaining its absolute leadership in the professional design tool market."
  },
  "gaoding": {
    "description": "国内领先的在线设计平台，拥有海量中文模板和素材，特别适合新媒体运营和电商设计场景。稿定设计将 AI 技术融入设计流程，让国内用户用简单操作即可产出专业的设计作品。\n\n核心功能包括：AI 智能设计（输入内容自动生成设计稿）、海量中文模板（新媒体/电商/印刷等场景全覆蓋）、AI 抠图与修图、AI 文案生成、智能品牌工具箱、视频模板和编辑、团队协作管理、商用授权等。\n\n适用于新媒体运营配图、电商详情页和主图制作、营销海报设计、小红书/公众号封面、印刷物料等国内主流商业设计场景。\n\n适合新媒体运营、电商从业者、市场营销人员、小微企业和个体经营者等。在中国商业设计场景中，稿定设计是国内用户的首选在线设计工具之一。\n\n中文模板的丰富度和本土化设计风格的准确把握是稿定设计的核心竞争力。新媒体和电商场景的深度优化使其在中国商业设计市场中占据重要地位。",
    "description_en": "A leading domestic online design platform in China with a vast library of Chinese-language templates and assets, particularly well-suited for new media operations and e-commerce design scenarios. Gaoding Design integrates AI technology into the design process, enabling domestic users to produce professional design work with simple operations.\n\nCore features include AI smart design (input content to auto-generate designs), a massive library of Chinese templates (covering new media, e-commerce, print, and other scenarios), AI cutout and image editing, AI copy generation, smart brand toolkit, video templates and editing, team collaboration management, and commercial licensing.\n\nSuitable for new media operation graphics, e-commerce detail pages and main images, marketing poster design, Xiaohongshu/WeChat Official Account covers, print materials, and other mainstream domestic commercial design scenarios.\n\nIdeal for new media operators, e-commerce professionals, marketers, small and micro businesses, and solo entrepreneurs. In Chinese commercial design scenarios, Gaoding Design is one of the top choices for domestic users among online design tools.\n\nThe richness of Chinese templates and accurate grasp of localized design styles are Gaoding Design's core competitive strengths. Deep optimization for new media and e-commerce scenarios gives it an important position in China's commercial design market."
  },
  "looka": {
    "description": "AI 驱动的 Logo 和品牌形象设计平台，通过问答式交互了解用户的偏好后，AI 自动生成全套品牌视觉方案。Looka 让创业者和中小企业能够在几分钟内获得专业级别的 Logo 和品牌形象设计。\n\n核心功能包括：AI Logo 生成（回答设计偏好后自动生成数百个方案）、品牌套件设计（名片/信纸/社交媒体素材等一体化生成）、Logo 色彩和字体微调、多格式高质量导出（SVG/PNG/PDF 等）、品牌风格指南生成、商用版权保护等。\n\n适用于创业公司的品牌形象从零到一的设计、产品 Logo 设计、个人品牌视觉设计、活动品牌设计等场景。特别适合预算有限但需要专业品牌形象的早期创业团队。\n\n适合创业者、中小企业主、自由职业者、活动策划者、非营利组织等。对需要快速获得专业品牌设计但无法承担设计公司费用的用户来说，Looka 是最佳选择。\n\nAI 自动生成全套品牌方案是其核心价值，不仅仅是孤立的设计 Logo，而是提供完整的品牌视觉系统。低成本和快速出图的优势使其成为创业者的首选品牌设计工具。",
    "description_en": "An AI-powered logo and brand identity design platform that generates complete brand visual packages through a conversational interface after learning user preferences. Looka enables entrepreneurs and SMEs to obtain professional-grade logos and brand identity designs within minutes.\n\nCore features include AI logo generation (answer design preference questions to auto-generate hundreds of options), brand kit design (integrated business cards, letterheads, social media assets, etc.), logo color and font fine-tuning, high-quality multi-format export (SVG, PNG, PDF, etc.), brand style guide generation, and commercial copyright protection.\n\nSuitable for startup brand identity design from scratch, product logo design, personal brand visual design, event brand design, and more. Particularly valuable for early-stage startups needing professional brand identity on a limited budget.\n\nIdeal for entrepreneurs, SME owners, freelancers, event planners, and non-profit organizations. For users needing professional brand design quickly but unable to afford design agency fees, Looka is the best choice.\n\nAI auto-generation of complete brand packages is its core value — not just isolated logo designs but complete brand visual systems. Low cost and fast turnaround make it the preferred brand design tool for entrepreneurs."
  },
  "js-design": {
    "description": "国产在线 UI 设计协作工具，被广泛视为 Figma 的国内替代方案。即时设计在核心协作体验上与 Figma 对齐，同时增加了 AI 设计助手功能，并针对中国设计师的使用习惯和网络环境进行了优化。\n\n核心功能包括：AI 设计助手（智能生成设计稿和组件）、实时多人协作、设计系统管理、交互原型制作、设计标注与交付、丰富的国内设计资源库和插件、私有化部署服务（企业版）、Figma 文件导入等。\n\n适用于国内团队的 UI/UX 设计、产品原型制作、设计系统建设、设计到开发的交接等场景。特别适合需要稳定可靠、符合国内法规的协作设计工具的中国团队。\n\n适合国内 UI/UX 设计师、产品团队、互联网企业、设计外包团队等。对需要国产化替代方案或国内服务器支持的设计团队是理想选择。\n\n国产化的安全合规和国内网络访问稳定性是其核心差异化优势。AI 设计助手的加入使其在国内设计工具市场中保持了创新的领先性。",
    "description_en": "A domestic online UI design collaboration tool, widely regarded as the Chinese alternative to Figma. Js Design aligns with Figma on core collaboration experience while adding AI design assistant features and optimizing for Chinese designers' usage habits and network environment.\n\nCore features include AI design assistant (intelligently generating designs and components), real-time multi-person collaboration, design system management, interactive prototyping, design annotation and handoff, a rich library of domestic design resources and plugins, private deployment services (enterprise edition), and Figma file import.\n\nSuitable for domestic team UI/UX design, product prototyping, design system construction, design-to-development handoff, and more. Particularly well-suited for Chinese teams needing a stable, reliable collaboration design tool compliant with domestic regulations.\n\nIdeal for domestic UI/UX designers, product teams, internet companies, and design outsourcing teams. An excellent choice for design teams needing a domestic alternative or domestic server support.\n\nDomestic security compliance and stable domestic network access are its core differentiating advantages. The addition of the AI design assistant keeps it at the forefront of innovation in the domestic design tool market."
  },
  "logoai": {
    "description": "专业的 AI Logo 设计工具，通过 AI 算法根据用户输入的品牌名称、行业和风格偏好自动生成数百个 Logo 方案。LogoAI 专注于 Logo 这一细分设计领域，提供从设计到品牌资产包导出的完整服务。\n\n核心功能包括：AI 批量生成 Logo 方案、多种设计风格选择（极简/复古/科技/手绘等）、Logo 在线编辑器（颜色/字体/布局微调）、品牌 VI 全套设计（名片/信纸/社交媒体等 50+ 品牌素材）、高质量矢量文件导出、品牌风格指南等。\n\n适用于新公司 Logo 设计、产品品牌标识设计、App 和网站图标设计、个人品牌视觉设计、活动 Logo 设计等需要专业 Logo 的场景。\n\n适合创业者、中小企业主、自由职业者、设计师（作为灵感参考）、非设计背景人士等。对需要高质量 Logo 和完整品牌素材包的用户来说，LogoAI 是一站式方案。\n\n专注于 Logo 设计的 AI 生成效果在细分领域内表现优秀。不仅仅是生成 Logo 图片，还提供完善的品牌素材包，是 Logo 设计领域最专业的 AI 工具之一。",
    "description_en": "A professional AI logo design tool that uses AI algorithms to automatically generate hundreds of logo options based on brand name, industry, and style preferences input by users. LogoAI focuses exclusively on the logo design niche, providing complete service from design to brand asset package export.\n\nCore features include AI batch logo option generation, multiple design style options (minimalist, retro, tech, hand-drawn, etc.), online logo editor (color, font, layout fine-tuning), complete brand VI design (50+ brand assets including business cards, letterheads, social media, etc.), high-quality vector file export, and brand style guide.\n\nSuitable for new company logo design, product brand identity design, app and website icon design, personal brand visual design, event logo design, and other scenarios requiring professional logos.\n\nIdeal for entrepreneurs, SME owners, freelancers, designers (as inspiration reference), and non-designers. For users needing high-quality logos and complete brand asset packages, LogoAI is a one-stop solution.\n\nAI generation focused exclusively on logo design performs excellently within this niche. Going beyond just generating logo images, it provides comprehensive brand asset packages, making it one of the most professional AI tools in the logo design space."
  }
}
