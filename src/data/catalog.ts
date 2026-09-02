import type { Product } from '@/types'

export const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'ware', label: '器皿' },
  { id: 'textile', label: '织物' },
  { id: 'incense', label: '香物' },
] as const

export const PRODUCTS: Product[] = [
  {
    id: 'bowl',
    name: '手工陶碗',
    price: 89,
    category: 'ware',
    thumb: 'bowl',
    tint: '#eee7dc',
    skus: [
      { id: 'raw', label: '原色' },
      { id: 'ash', label: '灰釉' },
    ],
    desc: '手拉坯成型，外壁保留一圈拉坯痕迹。适合盛汤或作为日常饭碗。',
  },
  {
    id: 'cup',
    name: '粗陶茶杯',
    price: 128,
    category: 'ware',
    thumb: 'cup',
    tint: '#e8dfd2',
    skus: [
      { id: 'single', label: '单只' },
      { id: 'pair', label: '一对' },
    ],
    desc: '口沿微敛，容量约 150ml。胎土偏粗，握着有温度。',
  },
  {
    id: 'plate',
    name: '石釉浅盘',
    price: 156,
    category: 'ware',
    thumb: 'plate',
    tint: '#efe8dc',
    skus: [
      { id: 's', label: '小盘' },
      { id: 'm', label: '中盘' },
    ],
    desc: '釉面带细开片，用来装点心或作为茶席垫器。',
  },
  {
    id: 'bag',
    name: '亚麻布袋',
    price: 168,
    category: 'textile',
    thumb: 'bag',
    tint: '#e7e0d4',
    skus: [
      { id: 'nat', label: '本色' },
      { id: 'ink', label: '墨色' },
    ],
    desc: '未经漂白的亚麻，肩带可调节。适合装书或一日所需。',
  },
  {
    id: 'shirt',
    name: '棉质衬衫',
    price: 218,
    category: 'textile',
    thumb: 'shirt',
    tint: '#efe8dc',
    skus: [
      { id: 'm', label: 'M' },
      { id: 'l', label: 'L' },
    ],
    desc: '40 支精梳棉，领型偏软。水洗后会更贴身。',
  },
  {
    id: 'blanket',
    name: '羊毛盖毯',
    price: 328,
    category: 'textile',
    thumb: 'blanket',
    tint: '#e4ddd0',
    skus: [
      { id: 'oat', label: '燕麦' },
      { id: 'clay', label: '陶土' },
    ],
    desc: '薄毯，搭在沙发或午睡时盖腿。不掉毛，可轻柔机洗。',
  },
  {
    id: 'burner',
    name: '黄铜香炉',
    price: 240,
    category: 'incense',
    thumb: 'burner',
    tint: '#e4ddd0',
    skus: [{ id: 'plain', label: '素面' }],
    desc: '小巧三足炉，表面做旧处理。可燃盘香或短线香。',
  },
  {
    id: 'stick',
    name: '线香一匣',
    price: 48,
    category: 'incense',
    thumb: 'stick',
    tint: '#ece4d6',
    skus: [
      { id: 'cedar', label: '雪松' },
      { id: 'agar', label: '沉香' },
    ],
    desc: '每匣四十支，燃时约二十五分钟。气味干净，不抢鼻。',
  },
]

export function getProduct(id: string) {
  return PRODUCTS.find((item) => item.id === id)
}
