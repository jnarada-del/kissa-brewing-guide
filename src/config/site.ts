export const SITE = {
  title: '喫茶比率帖',
  subtitle: 'おうち喫茶のための珈琲・日本茶 抽出比率ガイド',
  description:
    'ハンドドリップ珈琲、日本茶・抹茶の黄金比や湯温、抽出時間の違いを丁寧に比較・解説する、自宅喫茶のための抽出レシピガイド。',
  url: 'https://brewkissa.com',
  lang: 'ja',
  locale: 'ja_JP',
  author: '喫茶比率帖 編集部',
  email: 'jnarada@gmail.com',
  // お問い合わせフォーム（Web3Forms）。access_key はクライアントサイドで使う公開キー。
  formAction: 'https://api.web3forms.com/submit',
  formAccessKey: '1bbdd118-a5b6-43a8-8458-dffbd3a15513',
  formThanksPath: '/contact/thanks/',
} as const;

// Google AdSense — 実際の ID を入れるまで広告枠は一切レンダリングされない。
// client を 'ca-pub-XXXXXXXXXXXXXXXX' 形式で入れ、各 position の data-ad-slot を
// 設定すると、AdSlot とローダースクリプトが自動で有効になる。
export const ADSENSE: {
  client: string;
  slots: Record<'in-article' | 'after-recipe', string>;
} = {
  client: 'ca-pub-3309024406467177',
  slots: {
    'in-article': '',
    'after-recipe': '',
  },
};

export type CategorySlug =
  | 'hand-drip'
  | 'japanese-tea'
  | 'recipe-comparison'
  | 'equipment-guide';

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
  accent: 'roast' | 'matcha' | 'espresso';
}

export const CATEGORIES: Record<CategorySlug, CategoryMeta> = {
  'hand-drip': {
    slug: 'hand-drip',
    label: 'ハンドドリップ',
    description: '珈琲豆の挽き目・湯温・湯量比率による味わいの変化と基本レシピ。',
    accent: 'roast',
  },
  'japanese-tea': {
    slug: 'japanese-tea',
    label: '日本茶・抹茶',
    description: '煎茶・玉露・抹茶・ほうじ茶の旨味と渋みを引き出す適温と茶葉量。',
    accent: 'matcha',
  },
  'recipe-comparison': {
    slug: 'recipe-comparison',
    label: '抽出レシピ比較',
    description: '比率や抽出器具ごとの味の輪郭を数値とテイスティングで比較。',
    accent: 'roast',
  },
  'equipment-guide': {
    slug: 'equipment-guide',
    label: '器具ガイド',
    description: 'ドリッパー、急須、茶筅、スケールなど日常使いしやすい道具の選び方。',
    accent: 'espresso',
  },
};

export const NAV_ITEMS = [
  { label: 'ハンドドリップ', href: '/category/hand-drip' },
  { label: '日本茶・抹茶', href: '/category/japanese-tea' },
  { label: '抽出レシピ比較', href: '/category/recipe-comparison' },
  { label: '器具ガイド', href: '/category/equipment-guide' },
  { label: 'お問い合わせ', href: '/contact' },
] as const;

export const FOOTER_LINKS = [
  { label: '運営者情報', href: '/about' },
  { label: 'お問い合わせ', href: '/contact' },
  { label: 'プライバシーポリシー・免責事項', href: '/privacy-policy' },
  { label: '利用規約', href: '/terms' },
  { label: 'RSS', href: '/rss.xml' },
] as const;
