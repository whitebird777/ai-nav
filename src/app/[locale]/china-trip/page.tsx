// China Trip 落地页 — 面向外国游客的中国旅行攻略服务（英文为主，中文同步）
// 订单与付款走 Fiverr；本站只做介绍与免费清单/样稿下载，不代订、不收款。

import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import Container from '@/components/Container'
import { routing } from '@/i18n/routing'

const FIVERR_URL =
  'https://www.fiverr.com/jackchenchen777/plan-your-china-trip-with-trains-payments-and-bookings-explained-in-english'
const SAMPLE_PDF = '/shanghai-3-day-sample-plan.pdf'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn
      ? 'China Trip, Explained in English — Trains, Payments & Bookings'
      : '中国旅行攻略（英文讲解）— 火车、支付与预约',
    description: isEn
      ? 'Planning a visa-free trip to China? Get a day-by-day English handbook: 12306 trains, Alipay & WeChat with a foreign card, attraction reservations, hotels that accept foreign guests. Planning and explanation only — you book, I tell you exactly how and when.'
      : '给外国游客的中国旅行攻略服务：12306 火车票、支付宝/微信绑外卡、景点预约、涉外酒店，逐日英文手册。只规划讲解，不代订。',
    alternates: {
      canonical: `https://nav4i.com/${locale}/china-trip`,
      languages: {
        en: 'https://nav4i.com/en/china-trip',
        zh: 'https://nav4i.com/zh/china-trip',
      },
    },
    openGraph: {
      title: 'China Trip, Explained in English',
      description:
        'Trains, payments and bookings explained step by step, in plain English. From $20 on Fiverr.',
      type: 'website',
      images: [{ url: '/og-china-trip.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-china-trip.png'] },
  }
}

const content = {
  en: {
    kicker: 'China travel planning · in plain English',
    h1a: 'China is easy to visit.',
    h1b: 'Its apps are the hard part.',
    sub: 'Visa-free entry got you in. Now: 12306 train tickets with a foreign passport, Alipay & WeChat with your home bank card, attraction reservations that sell out, hotels that actually accept foreign guests. I turn all of that into a day-by-day handbook you can just follow.',
    ctaMain: 'Get my China plan on Fiverr — from $20',
    ctaGhost: 'Free checklist first',
    note: 'Planning & explanation only. I don’t book or pay for you — I tell you exactly what to book, where, and when, so nothing sells out on you.',
    painTitle: 'The four things that trip up first-timers',
    painLead:
      'Not the language. The systems. Each one is simple once someone shows you the order of steps.',
    pains: [
      {
        icon: '🚄',
        title: 'Trains (12306)',
        body: 'Passport verification, when tickets actually go on sale, which station in a city with four of them, and how boarding works with no paper ticket.',
      },
      {
        icon: '💳',
        title: 'Paying like a local',
        body: 'Linking a foreign Visa/Mastercard to Alipay and WeChat before you land, metro QR codes, Didi rides, and where cash still helps.',
      },
      {
        icon: '🎟️',
        title: 'Reservations',
        body: 'Major museums and sights need advance booking in Chinese mini-apps, often with passport numbers. Miss the window, miss the sight.',
      },
      {
        icon: '🏨',
        title: 'Hotels & arrival',
        body: 'Not every hotel can register foreign guests. Plus SIM/eSIM, maps that work, and getting from the airport without a taxi negotiation.',
      },
    ],
    checkTitle: 'Free: before-you-land checklist',
    checkLead:
      'Do these at home, in this order. Most China-trip stress disappears before takeoff.',
    checklist: [
      ['Install Alipay', ', register with your home phone number, add your foreign bank card, and complete identity verification with your passport photo page.'],
      ['Install WeChat', ' and add the same card — some places and mini-apps only take WeChat Pay.'],
      ['Verify your passport in the 12306 app', ' (English version available) so train tickets are one tap when sales open, usually 15 days ahead.'],
      ['Book a hotel that accepts foreign guests', ' — filter for it on Trip.com; keep the Chinese name and address saved offline for taxi drivers.'],
      ['Reserve the big sights', ' for your dates as soon as their booking windows open; bring the same passport you booked with.'],
      ['Sort connectivity', ': an eSIM or roaming plan that works on arrival, offline maps downloaded, and your hotel address in Chinese characters.'],
      ['Carry your passport', ' — it’s your train ticket, museum ticket, and hotel check-in in one.'],
    ],
    checkNote:
      'Want this turned into a route for your exact dates and cities? That’s the paid part below.',
    orderTitle: 'What you can order',
    orderLead:
      'Fixed prices on Fiverr, paid through Fiverr — no wire transfers, no surprises.',
    plans: [
      {
        name: 'Starter Check',
        price: '$20',
        items: [
          'Review of your existing itinerary',
          'Train, payment & reservation pitfalls flagged',
          'What to book, and by when',
          '2-day delivery',
        ],
        cta: 'Order Starter Check',
      },
      {
        name: 'Day-by-Day Plan',
        price: '$50',
        items: [
          'Custom day-by-day route for your trip',
          'Trains, station choices & booking times',
          'Alipay / WeChat setup walkthrough',
          'Attraction reservation calendar',
          '3-day delivery',
        ],
        cta: 'Order Day-by-Day Plan',
      },
      {
        name: 'Complete China Guide',
        price: '$100',
        items: [
          'Everything in Day-by-Day, for longer / multi-city trips',
          'Full English handbook (PDF)',
          'Chat support while you travel',
          '5-day delivery',
        ],
        cta: 'Order Complete Guide',
      },
    ],
    sampleTitle: 'See what a plan looks like',
    sampleLead:
      'A free sample: 3 days in Shanghai — arrival, payments, metro, reservations and a day trip, written the way your handbook will be.',
    sampleCta: 'Download the Shanghai 3-day sample (PDF)',
    faqTitle: 'Questions',
    faqs: [
      {
        q: 'Do you book trains, hotels or tickets for me?',
        a: 'No — and be careful with anyone who asks for your card details. I plan and explain: exact trains, exact booking windows, exact steps in each app. You book and pay in your own accounts, so every ticket is in your name and under your control.',
      },
      {
        q: 'I’m travelling visa-free. Is that enough?',
        a: 'Entry is only step one. Trains, museums and hotels still run on passport-based systems inside China. The plan covers those, plus what to set up before you fly.',
      },
      {
        q: 'How do we communicate?',
        a: 'In English, through Fiverr chat. Tell me your dates, cities, budget and interests; I ask follow-ups if anything is unclear before I build your handbook.',
      },
      {
        q: 'What if my plans change?',
        a: 'Message me on Fiverr. Small date or city swaps are usually easy to re-check; the Complete Guide includes chat support during your trip.',
      },
      {
        q: 'Who are you?',
        a: 'I’m Jack Chen, based in China. I explain the local systems — 12306, Alipay, WeChat, reservation mini-apps — in plain English, the way I’d brief a friend landing here for the first time.',
      },
    ],
    ctaTitle: 'Land in China knowing exactly what to tap.',
    ctaBody:
      'Send me your dates and cities on Fiverr. I’ll build the handbook; you just follow it.',
    ctaBtn: 'Start on Fiverr — from $20',
    footer:
      'China travel planning & explanation service by Jack Chen · Orders and payment via Fiverr only. Prices, opening hours and booking rules change — your handbook is checked against your travel dates; always confirm in the official app before paying.',
  },
  zh: {
    kicker: '中国旅行攻略 · 英文讲解',
    h1a: '来中国不难，',
    h1b: '难的是那些 App。',
    sub: '免签能入境，但接下来：用外国护照在 12306 买火车票、支付宝/微信绑境外银行卡、抢手的景点预约、能接待外国客人的酒店。我把这些整理成逐日英文手册，照着走就行。',
    ctaMain: '去 Fiverr 下单 — $20 起',
    ctaGhost: '先看免费清单',
    note: '只做规划讲解，不代订、不代付——我告诉你订什么、在哪订、什么时候订，免得票被抢光。',
    painTitle: '第一次来中国最容易卡住的四件事',
    painLead: '不是语言问题，是系统问题。有人把步骤顺序讲清，就都不难。',
    pains: [
      {
        icon: '🚄',
        title: '火车（12306）',
        body: '护照核验、票到底什么时候开售、一座城市四个火车站该去哪个、没有纸质票怎么进站上车。',
      },
      {
        icon: '💳',
        title: '像本地人一样付款',
        body: '落地前把境外 Visa/Mastercard 绑进支付宝和微信、地铁乘车码、滴滴打车、哪些地方现金还管用。',
      },
      {
        icon: '🎟️',
        title: '景点预约',
        body: '大博物馆和热门景点要在中文小程序里提前预约，还常要填护照号。错过窗口，就进不去。',
      },
      {
        icon: '🏨',
        title: '酒店与抵达',
        body: '不是每家酒店都能登记外国客人。还有 SIM/eSIM、能用的地图、怎么从机场进城不用跟出租车砍价。',
      },
    ],
    checkTitle: '免费：落地前清单',
    checkLead: '在家按这个顺序做完，中国之行的大部分焦虑在起飞前就没了。',
    checklist: [
      ['装支付宝', '，用本国手机号注册、绑境外银行卡、用护照资料页完成实名核验。'],
      ['装微信', '并绑同一张卡——有些地方和小程序只收微信支付。'],
      ['在 12306 App 里核验护照', '（有英文版），开售时（通常提前 15 天）一键买票。'],
      ['订能接待外国客人的酒店', '——在 Trip.com 上筛选；把酒店中文名和地址离线存好给司机看。'],
      ['预约热门景点', '，窗口一开就订你日期的票；带上预约时用的那本护照。'],
      ['搞定网络', '：落地就能用的 eSIM 或漫游、离线地图、中文酒店地址。'],
      ['随身带护照', '——它同时是你的火车票、博物馆票和酒店入住凭证。'],
    ],
    checkNote: '想把这份清单变成按你的日期和城市定制的路线？那是下面付费的部分。',
    orderTitle: '可以下单的服务',
    orderLead: 'Fiverr 上固定价格、通过 Fiverr 付款——不用电汇，没有意外加价。',
    plans: [
      {
        name: 'Starter Check 入门检查',
        price: '$20',
        items: ['检查你已有的行程', '标出火车/支付/预约的坑', '告诉你订什么、最晚何时订', '2 天交付'],
        cta: '下单入门检查',
      },
      {
        name: 'Day-by-Day Plan 逐日计划',
        price: '$50',
        items: [
          '按你的行程定制逐日路线',
          '火车、车站选择与订票时间',
          '支付宝/微信设置手把手',
          '景点预约日历',
          '3 天交付',
        ],
        cta: '下单逐日计划',
      },
      {
        name: 'Complete China Guide 完整指南',
        price: '$100',
        items: ['逐日计划的全部内容，适合长途/多城市', '完整英文手册（PDF）', '旅行途中聊天支持', '5 天交付'],
        cta: '下单完整指南',
      },
    ],
    sampleTitle: '看看计划长什么样',
    sampleLead: '免费样稿：上海 3 天——抵达、支付、地铁、预约和一日游，就是你手册的写法。',
    sampleCta: '下载上海 3 天样稿（PDF）',
    faqTitle: '常见问题',
    faqs: [
      {
        q: '你帮我订火车、酒店或门票吗？',
        a: '不代订——谁跟你要银行卡信息都要小心。我负责规划讲解：具体哪班车、具体订票窗口、每个 App 的具体步骤。你在自己账号里订和付，票都在你名下、由你掌控。',
      },
      {
        q: '我免签来中国，这样就够了吗？',
        a: '入境只是第一步。火车、博物馆、酒店在中国境内都跑在护照系统上，计划会覆盖这些，以及起飞前要设置好什么。',
      },
      {
        q: '怎么沟通？',
        a: '用英文，通过 Fiverr 聊天。告诉我你的日期、城市、预算和兴趣；有不清楚的我会先追问，再做手册。',
      },
      {
        q: '计划变了怎么办？',
        a: '在 Fiverr 上给我发消息。小的日期/城市调整通常容易重新核对；完整指南包含旅行途中的聊天支持。',
      },
      {
        q: '你是谁？',
        a: '我是 Jack Chen，base 在中国。我用通俗英文讲解本地系统——12306、支付宝、微信、预约小程序——就像给第一次落地的朋友做简报。',
      },
    ],
    ctaTitle: '落地中国时，清楚知道该点哪里。',
    ctaBody: '在 Fiverr 上把日期和城市发给我，我来做手册，你照着走。',
    ctaBtn: '去 Fiverr 开始 — $20 起',
    footer:
      'Jack Chen 的中国旅行规划讲解服务 · 下单与付款只走 Fiverr。价格、开放时间和预约规则会变——手册会按你的旅行日期核对；付款前请以官方 App 为准。',
  },
} as const

export default async function ChinaTripPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = locale === 'en' ? content.en : content.zh
  const guideSlugs = [
    '12306-foreign-passport',
    'alipay-foreign-card',
    'attraction-reservations',
    null,
  ] as const
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <div className="py-10 pb-24 sm:py-16 sm:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container>
        {/* Hero */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.14em] text-red-700 uppercase dark:text-red-400">
            {t.kicker}
          </p>
          <h1 className="mt-4 text-4xl leading-tight font-extrabold text-zinc-900 sm:text-5xl dark:text-zinc-100">
            {t.h1a}
            <br />
            {t.h1b}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
            {t.sub}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-red-700 px-7 py-3.5 text-base font-bold text-white transition hover:bg-red-800"
            >
              {t.ctaMain}
            </a>
            <a
              href="#checklist"
              className="rounded-full border-2 border-teal-800 px-7 py-3 text-base font-bold text-teal-800 transition hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-teal-950"
            >
              {t.ctaGhost}
            </a>
          </div>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{t.note}</p>
        </header>

        {/* Pain points */}
        <section className="mx-auto mt-16 max-w-5xl">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {t.painTitle}
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">{t.painLead}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.pains.map((p, i) => (
              <div
                key={p.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {p.icon} {p.title}
                </h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-300">{p.body}</p>
                {guideSlugs[i] && (
                  <a
                    href={`/${locale}/china-trip/${guideSlugs[i]}`}
                    className="mt-3 inline-block font-semibold text-teal-800 underline dark:text-teal-300"
                  >
                    {locale === 'en' ? 'Free step-by-step guide →' : '免费逐步指南 →'}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Checklist */}
        <section id="checklist" className="mx-auto mt-16 max-w-3xl scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {t.checkTitle}
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">{t.checkLead}</p>
          <ol className="mt-6 list-decimal space-y-3 pl-6 text-base text-zinc-700 dark:text-zinc-200">
            {t.checklist.map(([bold, rest]) => (
              <li key={bold}>
                <strong className="text-zinc-900 dark:text-zinc-100">{bold}</strong>
                {rest}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{t.checkNote}</p>
        </section>

        {/* Pricing */}
        <section className="mx-auto mt-16 max-w-5xl">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {t.orderTitle}
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">{t.orderLead}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.plans.map((plan) => (
              <div
                key={plan.name}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {plan.name}
                </h3>
                <p className="mt-2 text-4xl font-extrabold text-teal-800 dark:text-teal-300">
                  {plan.price}
                </p>
                <ul className="mt-4 flex-1 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-300">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 rounded-full bg-red-700 px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-red-800"
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Sample */}
        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {t.sampleTitle}
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">{t.sampleLead}</p>
          <a
            href={SAMPLE_PDF}
            download
            className="mt-5 inline-block rounded-full border-2 border-teal-800 px-6 py-2.5 font-bold text-teal-800 transition hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-teal-950"
          >
            {t.sampleCta}
          </a>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {t.faqTitle}
          </h2>
          <div className="mt-6 space-y-3">
            {t.faqs.map((f) => (
              <details
                key={f.q}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <summary className="cursor-pointer font-semibold text-zinc-900 dark:text-zinc-100">
                  {f.q}
                </summary>
                <p className="mt-2 text-zinc-600 dark:text-zinc-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-3xl bg-teal-800 px-6 py-10 text-center text-white dark:bg-teal-900">
            <h2 className="text-2xl font-bold sm:text-3xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-teal-50">{t.ctaBody}</p>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-bold text-teal-800 transition hover:bg-teal-50"
            >
              {t.ctaBtn}
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-zinc-500 dark:text-zinc-400">
            {t.footer}
          </p>
        </section>
      </Container>
      {/* 手机端吸底 CTA：价格和下单按钮常驻首屏底部 */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden dark:border-zinc-800 dark:bg-zinc-900/95">
        <a
          href={FIVERR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-full bg-red-700 px-6 py-3 text-center font-bold text-white"
        >
          {t.ctaMain}
        </a>
      </div>
    </div>
  )
}
