// China Trip SEO 指南页 — 回答外国游客最常搜的三个具体问题，引流到落地页与 Fiverr
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import Container from '@/components/Container'
import { routing } from '@/i18n/routing'

const FIVERR_URL =
  'https://www.fiverr.com/jackchenchen777/plan-your-china-trip-with-trains-payments-and-bookings-explained-in-english'

const guides = {
  '12306-foreign-passport': {
    en: {
      title: 'How to Buy China Train Tickets on 12306 with a Foreign Passport',
      desc: 'Passport verification, the 15-day booking window, choosing the right station, and boarding with no paper ticket — the exact order of steps for foreign visitors.',
      h1: 'China train tickets on 12306, with a foreign passport',
      intro:
        'China’s trains are fast, cheap and punctual. The only hard part is the booking system, which was built around Chinese ID cards. Do these steps in order and it becomes routine.',
      steps: [
        ['Verify your passport first', 'Install the 12306 app (it has an English version), register, and complete passport identity verification before your trip. Verification can take time, so do not leave it until tickets go on sale.'],
        ['Know the booking window', 'Tickets usually go on sale 15 days before departure, at a set time of day that varies by station. Popular routes on weekends and holidays sell out within hours, sometimes minutes.'],
        ['Pick the right station', 'Big cities have several stations — Beijing, Shanghai and Guangzhou each have four or more. The fastest train from the wrong side of the city can cost you an hour in traffic. Check which station your hotel is actually near.'],
        ['Book in your own account', 'Pay with your own card inside 12306 or a platform you trust. Never hand your card details to a stranger who offers to book for you.'],
        ['Board with your passport', 'There is no paper ticket. At the station, use the manual/staffed gate with your passport, and arrive 45–60 minutes early for your first ride while you learn the layout.'],
      ],
      outro:
        'Want your exact trains, stations and booking times worked out for your dates? That is what my Day-by-Day Plan does.',
    },
    zh: {
      title: '外国护照怎么在12306买中国火车票',
      desc: '护照核验、15天预售期、选对车站、无纸质票进站——外国游客买中国火车票的正确步骤顺序。',
      h1: '用外国护照在12306买火车票',
      intro: '中国火车又快又便宜又准点，难的只有订票系统——它是围绕中国身份证建的。按顺序做这几步，就顺了。',
      steps: [
        ['先核验护照', '装12306 App（有英文版），注册并在出发前完成护照实名核验。核验需要时间，别等开售了才做。'],
        ['知道预售期', '车票通常提前15天开售，开售时刻各站不同。周末和节假日的热门线路几小时甚至几分钟就售罄。'],
        ['选对车站', '大城市有好几个站——北京、上海、广州都四个以上。最快的车如果在城市另一头，路上能多花一小时。先看酒店离哪个站近。'],
        ['在自己账号里订', '在12306或可信平台用自己的卡付款。千万别把银行卡信息给声称帮你代订的陌生人。'],
        ['用护照进站', '没有纸质票。到站走人工通道刷护照，第一次坐提前45–60分钟到，熟悉布局。'],
      ],
      outro: '想把你的具体车次、车站和订票时间按日期算好？那正是我的逐日计划做的事。',
    },
  },
  'alipay-foreign-card': {
    en: {
      title: 'How to Use Alipay & WeChat Pay in China with a Foreign Bank Card',
      desc: 'Link a foreign Visa or Mastercard to Alipay and WeChat before you land, pass identity verification, and pay for metro, Didi, food and hotels like a local.',
      h1: 'Alipay & WeChat Pay with your foreign bank card',
      intro:
        'China runs on QR-code payments. Cash still exists, but many places cannot make change. The good news: foreign cards work in both Alipay and WeChat Pay if you set them up correctly — before you fly.',
      steps: [
        ['Install both apps at home', 'Alipay first, WeChat second. Some shops, mini-apps and reservation systems only take one of them, so carry both.'],
        ['Register with your home number', 'Use your real mobile number and complete identity verification with your passport photo page. Skipping verification is the most common reason payments fail later.'],
        ['Add your foreign card', 'Visa and Mastercard are widely supported. Tell your bank you are travelling to China so fraud filters do not block the first payment.'],
        ['Test small, then trust it', 'Your first payments may trigger a bank check. Start with a small purchase, then use it for metro QR codes, Didi rides and restaurants.'],
        ['Keep a backup', 'Carry some RMB cash and a second card. A few places — small vendors, some ticket windows — still prefer cash, and networks occasionally hiccup.'],
      ],
      outro:
        'Want a walkthrough matched to your phone, bank and route, plus what to do when a payment is declined mid-trip? I include that in every plan.',
    },
    zh: {
      title: '外国银行卡怎么绑支付宝和微信支付在中国付款',
      desc: '落地前把境外Visa/Mastercard绑进支付宝和微信、完成实名核验，像本地人一样付地铁、滴滴、吃饭和酒店。',
      h1: '用外国银行卡绑支付宝和微信支付',
      intro: '中国靠二维码付款运转。现金还有，但很多地方找不开。好消息是：境外卡在支付宝和微信都能用，前提是出发前设置正确。',
      steps: [
        ['在家装好两个App', '先支付宝，后微信。有些店、小程序和预约系统只收其中一个，两个都带上。'],
        ['用本国手机号注册', '用真实手机号，拿护照资料页完成实名核验。跳过核验是之后付款失败的最常见原因。'],
        ['绑境外银行卡', 'Visa和Mastercard普遍支持。提前告诉银行你要去中国，免得风控拦下第一笔付款。'],
        ['先小额测试', '头几笔可能触发银行核查。先买个小东西，再拿它付地铁码、滴滴和餐厅。'],
        ['留个备份', '带些人民币现金和第二张卡。少数地方仍偏好现金，网络偶尔也会抽风。'],
      ],
      outro: '想要按你的手机、银行和路线定制的设置手把手，加上付款被拒时怎么办？每个计划里都包含。',
    },
  },
  'attraction-reservations': {
    en: {
      title: 'How to Reserve Museums & Attractions in China as a Foreign Visitor',
      desc: 'Why major sights need advance booking in Chinese mini-apps, when windows open, and how passport-based reservations work — so you do not miss the Forbidden City.',
      h1: 'Reserving museums and attractions in China',
      intro:
        'The Forbidden City, major museums and famous sights no longer sell walk-up tickets the way they used to. Most run on advance, passport-based reservations inside Chinese mini-apps. Miss the window and there is no queue to join.',
      steps: [
        ['List your must-sees early', 'For each city, note which sights need reservations. The big national museums and headline attractions almost always do; parks and neighbourhoods usually do not.'],
        ['Learn each booking window', 'Windows differ — some open 7 days ahead, some 3, some release in batches during the day. The window, not your travel date, decides when you must act.'],
        ['Book with the passport you will carry', 'Reservations are tied to a passport number. The name and number must match the document you bring, or the gate will turn you away.'],
        ['Expect Chinese-only mini-apps', 'Many booking flows live inside WeChat or Alipay mini-apps with limited English. Screenshots and step-by-step guidance help more than machine translation at the payment step.'],
        ['Have a plan B for each day', 'If a headline sight sells out, a good second choice nearby saves the day. Build the backup into the plan before you travel, not at the gate.'],
      ],
      outro:
        'My plans include a reservation calendar for your exact dates: what to book, in which app, and the day each window opens.',
    },
    zh: {
      title: '外国游客怎么预约中国博物馆和景点',
      desc: '为什么热门景点要在中文小程序提前预约、窗口何时开、护照预约怎么运作——别错过故宫。',
      h1: '在中国预约博物馆和景点',
      intro: '故宫、大博物馆和名胜早已不是现场买票了，多数要在中文小程序里提前用护照预约。错过窗口，连排队的机会都没有。',
      steps: [
        ['早点列必去清单', '每个城市标出哪些景点要预约。国家级博物馆和头牌景点几乎都要；公园和街区通常不用。'],
        ['摸清每个窗口', '窗口各不相同——有的提前7天，有的3天，有的分时段放票。决定你何时行动的是窗口，不是出行日期。'],
        ['用随身带的那本护照订', '预约绑定护照号。姓名和号码必须和你带去的证件一致，否则门口进不去。'],
        ['做好中文小程序的准备', '很多预约流程在微信或支付宝小程序里，英文有限。付款那一步，截图加逐步指导比机翻管用。'],
        ['每天备个B计划', '头牌景点售罄时，附近的好备选能救一天。出发前就把备选写进计划，别到门口再想。'],
      ],
      outro: '我的计划包含按你日期定制的预约日历：订什么、在哪个App、每个窗口哪天开。',
    },
  },
} as const

type GuideSlug = keyof typeof guides

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    Object.keys(guides).map((guide) => ({ locale, guide })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; guide: string }>
}): Promise<Metadata> {
  const { locale, guide } = await params
  const g = guides[guide as GuideSlug]
  if (!g) return {}
  const t = locale === 'en' ? g.en : g.zh
  return {
    title: t.title,
    description: t.desc,
    alternates: {
      canonical: `https://nav4i.com/${locale}/china-trip/${guide}`,
      languages: {
        en: `https://nav4i.com/en/china-trip/${guide}`,
        zh: `https://nav4i.com/zh/china-trip/${guide}`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.desc,
      type: 'article',
      images: [{ url: '/og-china-trip.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-china-trip.png'] },
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string; guide: string }>
}) {
  const { locale, guide } = await params
  setRequestLocale(locale)
  const g = guides[guide as GuideSlug]
  if (!g) notFound()
  const t = locale === 'en' ? g.en : g.zh
  const isEn = locale === 'en'

  return (
    <div className="py-10 sm:py-16">
      <Container>
        <article className="mx-auto max-w-3xl">
          <p className="text-sm font-bold tracking-[0.14em] text-red-700 uppercase dark:text-red-400">
            {isEn ? 'Free China trip guide' : '免费中国旅行指南'}
          </p>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold text-zinc-900 sm:text-4xl dark:text-zinc-100">
            {t.h1}
          </h1>
          <p className="mt-5 text-lg text-zinc-600 dark:text-zinc-300">{t.intro}</p>
          <ol className="mt-8 space-y-6">
            {t.steps.map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-800 font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {title}
                  </h2>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-300">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-3xl bg-teal-800 px-6 py-8 text-center text-white dark:bg-teal-900">
            <p className="mx-auto max-w-xl text-teal-50">{t.outro}</p>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-white px-7 py-3 font-bold text-teal-800 transition hover:bg-teal-50"
            >
              {isEn ? 'Get my China plan — from $20' : '去 Fiverr 下单 — $20 起'}
            </a>
            <p className="mt-4 text-sm text-teal-100">
              <a href={`/${locale}/china-trip`} className="underline">
                {isEn ? 'See the free checklist and all plans' : '看免费清单和全部套餐'}
              </a>
            </p>
          </div>
        </article>
      </Container>
    </div>
  )
}
