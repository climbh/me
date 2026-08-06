export interface PhotoEntry {
  id: string
  date: string
  location: string
  caption: string
  alt: string
  image: string
  width: number
  height: number
  restricted?: boolean
}

// 本地照片放在 public/photos/ 中，image 使用 /photos/文件名 即可。
export const photos: PhotoEntry[] = [
  {
    id: 'window-light',
    date: '2026-07-28',
    location: '杭州',
    caption: '下午五点，光在墙上多停了一会儿。',
    alt: '窗边柔和的午后光线',
    image: '/photos/window-light.webp',
    width: 1400,
    height: 2100,
  },
  {
    id: 'mountain-air',
    date: '2026-07-19',
    location: '临安',
    caption: '雨停以后，远处的山又长了出来。',
    alt: '云雾中的山野风景',
    image: '/photos/mountain-air.webp',
    width: 1400,
    height: 933,
  },
  {
    id: 'green-corner',
    date: '2026-07-12',
    location: '家',
    caption: '新叶，和一整个安静的早晨。',
    alt: '阳光下舒展的绿色叶片',
    image: '/photos/green-corner.webp',
    width: 1400,
    height: 2099,
  },
  {
    id: 'blue-hour',
    date: '2026-06-30',
    location: '舟山',
    caption: '天完全暗下来之前，海是蓝色的。',
    alt: '暮色中的蓝色海面',
    image: '/photos/blue-hour.webp',
    width: 1400,
    height: 933,
  },
  {
    id: 'on-the-road',
    date: '2026-06-16',
    location: '路上',
    caption: '没有目的地的一天，也值得留一张。',
    alt: '阳光下通向远方的公路',
    image: '/photos/on-the-road.webp',
    width: 1400,
    height: 2100,
  },
  {
    id: 'summer-path',
    date: '2026-06-03',
    location: '西湖边',
    caption: '树影很密，夏天刚刚开始。',
    alt: '树木环绕的夏日小路',
    image: '/photos/summer-path.webp',
    width: 1400,
    height: 966,
  },
]
