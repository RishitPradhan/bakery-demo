import { Product, Review } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-midnight-velvet',
    name: 'Midnight Velvet',
    description: 'A luxurious triple-layered chocolate ganache cake decorated with edible gold leaf and fresh deep red berries, set against a soft cream-colored linen backdrop. The lighting is warm and directional, highlighting the rich texture of the velvet frosting.',
    price: 650,
    rating: 5,
    reviewsCount: 48,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAokb4worXQ3sy9dMYdlnqVGILB_C-NQkQM03-5rx1X3PE4gva50RoXflf0XPnXbyw13CxQIAn8LRdjtcvhpZwFjtlapUY1PEfqGHlBW5ACPgHl8U1z2VjxEbRJ-fMwfHCGlufcrHQGY_gwl-VSjK4WIJeXbzC2yqDhZAGYQ2MosF5ZyjX42MeuTBmf6NeowgnmsPf-kOGxP1NXTwVvneV9VlRuY1fdsAue4oixJIw4vXzeeAE64Q8DPVr3_MOd3F5Umyg_9bnenJE',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAokb4worXQ3sy9dMYdlnqVGILB_C-NQkQM03-5rx1X3PE4gva50RoXflf0XPnXbyw13CxQIAn8LRdjtcvhpZwFjtlapUY1PEfqGHlBW5ACPgHl8U1z2VjxEbRJ-fMwfHCGlufcrHQGY_gwl-VSjK4WIJeXbzC2yqDhZAGYQ2MosF5ZyjX42MeuTBmf6NeowgnmsPf-kOGxP1NXTwVvneV9VlRuY1fdsAue4oixJIw4vXzeeAE64Q8DPVr3_MOd3F5Umyg_9bnenJE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpakntHL9f9rK8UG42T7x6aPop3FI2PAhI2LWLBcaSlKPRdxffHdzZnnzem1Bmlkm04pgXEsqxCJ_P2vISUBy1vdPgXaD_-OtAd0LfqyWxr8d_9h17FVNuiliJGO-Gsb5UV1FUO45SEfuvW8EfBnO6IteyDGZOfqhpRRkcTXryhQm_9THg2V60-lTdD4pl_dfs5LqPQebOTsZSLEZ2guNOkUbvJ-I1c6f8xezmwl5QivBQ7rHaBOEe6_Ud8xoVERemXUsYGnrG5Dc',
    ],
    category: 'Classic Cakes',
    occasion: 'Birthday',
    flavor: 'Valrhona Chocolate',
    isBestSeller: true
  },
  {
    id: 'prod-blush-chantilly',
    name: 'Blush Chantilly',
    description: 'A delicate strawberry chantilly cake with light pink frosting and hand-placed organic strawberries on top. The cake sits on a vintage ceramic plate in a bright, sunlit kitchen setting, embodying soft, natural elegance.',
    price: 580,
    rating: 4,
    reviewsCount: 32,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWIFB2VR4JNM7zGcIFrNMyTl674XPPX2DuYX75x9X99-W5x9EWaQHSMxDaJdNBf-rcAaXDxN0NPA9jbhQOMlPsKQt7XHeT349wOj-iNRLRzcq2S8fxmcCkenSrd0GbpnNPu9O1v19D71InBYA9S5jZwCa7BhBqoBvLA2qC1GByNNEKHIlxto1eLu0stHiw7h9eaxLIZHNljZ37HS4sA1dxgdFTlEtX2cQhsnpgeA1BImWyWgkuXBIEqSVA0IFYTOatCxG9lXGhewo',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWIFB2VR4JNM7zGcIFrNMyTl674XPPX2DuYX75x9X99-W5x9EWaQHSMxDaJdNBf-rcAaXDxN0NPA9jbhQOMlPsKQt7XHeT349wOj-iNRLRzcq2S8fxmcCkenSrd0GbpnNPu9O1v19D71InBYA9S5jZwCa7BhBqoBvLA2qC1GByNNEKHIlxto1eLu0stHiw7h9eaxLIZHNljZ37HS4sA1dxgdFTlEtX2cQhsnpgeA1BImWyWgkuXBIEqSVA0IFYTOatCxG9lXGhewo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj-d3TDyapvOI-H__wDMcOtTDDuesgYpoUXa6HcZnQ_RwFQS5j_RkRPTH_i5_mvPgRCnYDMHFtfMSOBjlSmi9HF3xza4byeWpuA4svU7ZeSV9X3qahZdkItpmxEMQN7O7YvQ3HYyjYwwwcibW1vtTYdSZqPrzQhPCTimabIzvN2UHXAlzRWwVHAa5tuTiShDLzC4TakIXsg0j5Z2mKi1GcjSTPe6F48PmOCEL9ZBT5ZphV2GY0gA4bv-erhRimEdvXMP7uagZkPU'
    ],
    category: 'Celebration',
    occasion: 'Anniversary',
    flavor: 'Wild Strawberry'
  },
  {
    id: 'prod-golden-toffee',
    name: 'Golden Toffee',
    description: 'A gourmet salted caramel cake topped with roasted pecans and a generous drizzle of golden caramel sauce, shot in a high-end studio setting with deep shadows and sparkling highlights.',
    price: 720,
    rating: 5,
    reviewsCount: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRh9_-WfYGkYhJvOesXHIkRcb_iIdKlQ7i0oA2VMMBSi-W_KCgHyKysbYcR6CP_5PMxHToZyHgUDdd-GoEaCbSvvIeimU2DQy40YgjRVmEkaRiGHdttWuOe8LwAB_Gr05yCQogjFN6kkRHcuNsKKmcW6qCLGDNyzj8j1yTi_2hyT-j5tDcWCkD2nzAlVxfZOvfrZFSg6wi6bzthjB0xU8ugpTqn_tXCa3JL1Pu5FtPUk9UckJL1whSpdavljYK_GZ-04gVfwESr4',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRh9_-WfYGkYhJvOesXHIkRcb_iIdKlQ7i0oA2VMMBSi-W_KCgHyKysbYcR6CP_5PMxHToZyHgUDdd-GoEaCbSvvIeimU2DQy40YgjRVmEkaRiGHdttWuOe8LwAB_Gr05yCQogjFN6kkRHcuNsKKmcW6qCLGDNyzj8j1yTi_2hyT-j5tDcWCkD2nzAlVxfZOvfrZFSg6wi6bzthjB0xU8ugpTqn_tXCa3JL1Pu5FtPUk9UckJL1whSpdavljYK_GZ-04gVfwESr4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxlfuTZvpAEyqt-1VQgfxgZdmrdBq3Qalo4ji6LmuUJqnrY-UAReuT0POc7RsFdQyFWOF6OzwUiWbW4Izk4AREDuvpsuP1Vj-2pNAkgAnYtwQ_QFLjuAeA2JkGc44DpzxGVxT3De_MjLIPlhHn0pM1hqcbVE1sVc2DWrQgypGu9Ex9QO_NKoiCfRwklbg49-C65QPcExvRSUoauEGfFKTIDeo-GfcaY355JzZXc6ssX_9tIuZH5W4vJz8m1ztX6E20iNrVv5IkBmY'
    ],
    category: 'Classic Cakes',
    occasion: 'Thank You',
    flavor: 'Salted Caramel',
    isNew: true
  },
  {
    id: 'prod-vanilla-bean',
    name: 'Vanilla Bean',
    description: 'A minimalist vanilla bean cake with pristine white buttercream frosting, decorated simply with a single sprig of lavender. It embodies clean aesthetics and sophisticated, high-end simplicity.',
    price: 490,
    rating: 4.5,
    reviewsCount: 104,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxMdBDbQJ8vuPNk9Y3HLxdjI20unZRn8jQJbsH3sCaLrt66Z-EhyYkKFVI6sHYOHnWwArcqs4Z4bgjbD7ZvL7w7ttnXpAedbdGHHrIp7eLpk_T92NbFwxN0IVt8J_wvNgoKUvooV9rRWXGV50Hmdlsria9YZB9TBsnLdrfn4KVIV_0G15pAQ6wqH4jkCXB6e1H4hJck8ivfoQ87PQp4C_h8nun3GDjWr8IZ4vbC7ZNMnd5H-M4GgTH9UtQYdatVrJ77zVEE-EAx6w',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxMdBDbQJ8vuPNk9Y3HLxdjI20unZRn8jQJbsH3sCaLrt66Z-EhyYkKFVI6sHYOHnWwArcqs4Z4bgjbD7ZvL7w7ttnXpAedbdGHHrIp7eLpk_T92NbFwxN0IVt8J_wvNgoKUvooV9rRWXGV50Hmdlsria9YZB9TBsnLdrfn4KVIV_0G15pAQ6wqH4jkCXB6e1H4hJck8ivfoQ87PQp4C_h8nun3GDjWr8IZ4vbC7ZNMnd5H-M4GgTH9UtQYdatVrJ77zVEE-EAx6w'
    ],
    category: 'Cupcakes',
    occasion: 'General',
    flavor: 'Madagascar Vanilla'
  },
  {
    id: 'prod-red-velvet-dream',
    name: 'Luxury Red Velvet',
    description: 'Our signature Velvet smooth cocoa layers, masterfully balanced with cream cheese frosting. Adorned with cherries and a touch of rose gold cutlery representation, it represents direct confectionery art.',
    price: 450,
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ5eV32T6wh9KmndIRGraucRuUOVoBOyoG0muje3nvAYNtyz9jBgU_Jfzu315Pt1RuD-kFPv_UIgDkEsliIMVusK_tWnofUUGvQgQYZ8ZVq4KcrPpnesNquv8cU2RljXZpNwnanxtzPnDU_OI0xt41O-AmxlVevmNv8Zb-rGODpsBuyWtO-vbJMxEt94wOcrtAHLRQ7ViOsMxH-SvELD9WjANAJrmoaiP0lMJNB_pvqQ7_fQIBznoKeL1uVzbBDmPYMXYcyz76EbU',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ5eV32T6wh9KmndIRGraucRuUOVoBOyoG0muje3nvAYNtyz9jBgU_Jfzu315Pt1RuD-kFPv_UIgDkEsliIMVusK_tWnofUUGvQgQYZ8ZVq4KcrPpnesNquv8cU2RljXZpNwnanxtzPnDU_OI0xt41O-AmxlVevmNv8Zb-rGODpsBuyWtO-vbJMxEt94wOcrtAHLRQ7ViOsMxH-SvELD9WjANAJrmoaiP0lMJNB_pvqQ7_fQIBznoKeL1uVzbBDmPYMXYcyz76EbU',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDLlkejZQfInQMIFuJYEhFlAcCqwmpaZWZ4RVG7mYVXIM9mX7YRN01sdo3KUR7mHa5K-EgRwW9fm3phx9dX9TGuRnvnEAnPIs_eqJtXXbRTTnuV2Jsed8FH262bR60nLHwD_mcQRJStsFeTeA9NeF00kykDnMagoJzhK_DNNFW9vyTSdJKAJwvGIb_vggUtm4B2afMJ0mioI3pS3Th58fmb0aKJ2N3S44wxdwONjoYzGBZkUq5yNzuTmkFWnmfqBYKa_PPjfybjtpY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjPMOgjdwv8f2GX-xHVVVksObbDF6sGa6a8IrRhiEUDzJDYd1kaU4TeqjoxSQrhMmM2qfocpSu_mUTGYQ1A_YY6mk25-K-mGQbFyxpoEuutCR_g3wraD42KNOo1K-5aAo_TlhR64ewDg9JA6bGbRHpN74U2AaSnhQqE_pl8FDcQYhU-ZqYgmyiWVCifqQ_l3OYO6yzea9cEupt-ezrm62_hGNK5ipeFRBiNMKR9MSkqTGzHfrMKF8x6XagqgwIHnKIMhjcxPreB6w',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDWUuTkv3I41FQSs8Mb8rsHT7xzTHloFwg9VK6Ty2zy_NZwuGZchflaDpTnWO5Jo8lqaeTH7mbwbHOhBM-xPsaL2hp0CCfFIy0TUwtsfeP9HPoBNeovyk1pURFXAoF6ULYRrIt7BjUpdrY6gzZpN9NpFdapcQ3uThulsMoSUhGGuJTdhAMMzi8ufWAj0QBXn9SrA-IOF6uVn_7fs5x584_SmSwuDJP5Islk40nno18eF-BJVyYdNnOHMhWHsjeKbpcUYlj7g3NkMyg'
    ],
    category: 'Classic Cakes',
    occasion: 'Wedding',
    flavor: 'Valrhona Chocolate',
    isBestSeller: true
  },
  {
    id: 'prod-midnight-truffle',
    name: 'Midnight Truffle',
    description: 'A decadent dark chocolate ganache cake covered with fresh raspberries and gold leaf, radiating a luxurious and artisanal mood.',
    price: 520,
    rating: 4.9,
    reviewsCount: 89,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpakntHL9f9rK8UG42T7x6aPop3FI2PAhI2LWLBcaSlKPRdxffHdzZnnzem1Bmlkm04pgXEsqxCJ_P2vISUBy1vdPgXaD_-OtAd0LfqyWxr8d_9h17FVNuiliJGO-Gsb5UV1FUO45SEfuvW8EfBnO6IteyDGZOfqhpRRkcTXryhQm_9THg2V60-lTdD4pl_dfs5LqPQebOTsZSLEZ2guNOkUbvJ-I1c6f8xezmwl5QivBQ7rHaBOEe6_Ud8xoVERemXUsYGnrG5Dc',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpakntHL9f9rK8UG42T7x6aPop3FI2PAhI2LWLBcaSlKPRdxffHdzZnnzem1Bmlkm04pgXEsqxCJ_P2vISUBy1vdPgXaD_-OtAd0LfqyWxr8d_9h17FVNuiliJGO-Gsb5UV1FUO45SEfuvW8EfBnO6IteyDGZOfqhpRRkcTXryhQm_9THg2V60-lTdD4pl_dfs5LqPQebOTsZSLEZ2guNOkUbvJ-I1c6f8xezmwl5QivBQ7rHaBOEe6_Ud8xoVERemXUsYGnrG5Dc'
    ],
    category: 'Pastries',
    occasion: 'General',
    flavor: 'Valrhona Chocolate',
    isNew: true
  },
  {
    id: 'prod-berry-bliss',
    name: 'Berry Bliss Sponge',
    description: 'A delicate pastel pink strawberry cream sponge cake decorated with fresh organic strawberries and light whipped cream peaks.',
    price: 480,
    rating: 4.7,
    reviewsCount: 68,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj-d3TDyapvOI-H__wDMcOtTDDuesgYpoUXa6HcZnQ_RwFQS5j_RkRPTH_i5_mvPgRCnYDMHFtfMSOBjlSmi9HF3xza4byeWpuA4svU7ZeSV9X3qahZdkItpmxEMQN7O7YvQ3HYyjYwwwcibW1vtTYdSZqPrzQhPCTimabIzvN2UHXAlzRWwVHAa5tuTiShDLzC4TakIXsg0j5Z2mKi1GcjSTPe6F48PmOCEL9ZBT5ZphV2GY0gA4bv-erhRimEdvXMP7uagZkPU',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj-d3TDyapvOI-H__wDMcOtTDDuesgYpoUXa6HcZnQ_RwFQS5j_RkRPTH_i5_mvPgRCnYDMHFtfMSOBjlSmi9HF3xza4byeWpuA4svU7ZeSV9X3qahZdkItpmxEMQN7O7YvQ3HYyjYwwwcibW1vtTYdSZqPrzQhPCTimabIzvN2UHXAlzRWwVHAa5tuTiShDLzC4TakIXsg0j5Z2mKi1GcjSTPe6F48PmOCEL9ZBT5ZphV2GY0gA4bv-erhRimEdvXMP7uagZkPU'
    ],
    category: 'Celebration',
    occasion: 'Anniversary',
    flavor: 'Wild Strawberry'
  },
  {
    id: 'prod-citrus-sunshine',
    name: 'Citrus Sunshine',
    description: 'An artisanal lemon zest poppyseed cake with a vibrant yellow citrus glaze drizzled elegantly down its sides. High sensory craving.',
    price: 390,
    rating: 4.6,
    reviewsCount: 52,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtnQb7heNNG944Rh03wMKIKoSK6489wbn_bdqbi3oVSL1Xhcf1P0anVhtM-WMb6x9Jgljuvmb2UsrIYcIfgGf2DeL1EvCa2kdoeHnIA8kBW6DqIkIscJ82I0LHjYrEVutRmRteSpLxZb2EjebI3_eBY0dzocjMzaV5_WF16vBb1kFUvmNHUPIj80trpy0_3MwNowtfhAqmmL0zn5PS8pAa4h51491xfWsvN_LyEil2JFVFt-7tZBZ44wBsBIeSIFzHm-lHPhbylOE',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtnQb7heNNG944Rh03wMKIKoSK6489wbn_bdqbi3oVSL1Xhcf1P0anVhtM-WMb6x9Jgljuvmb2UsrIYcIfgGf2DeL1EvCa2kdoeHnIA8kBW6DqIkIscJ82I0LHjYrEVutRmRteSpLxZb2EjebI3_eBY0dzocjMzaV5_WF16vBb1kFUvmNHUPIj80trpy0_3MwNowtfhAqmmL0zn5PS8pAa4h51491xfWsvN_LyEil2JFVFt-7tZBZ44wBsBIeSIFzHm-lHPhbylOE'
    ],
    category: 'Pastries',
    occasion: 'General',
    flavor: 'Lemon Poppyseed'
  },
  {
    id: 'prod-salted-caramel-cup',
    name: 'Salted Caramel Cup',
    description: 'Sophisticated sea salt caramel cupcakes topped with a rich bronze swirl of frosting and a delicate chocolate shard.',
    price: 45,
    rating: 4.9,
    reviewsCount: 74,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxlfuTZvpAEyqt-1VQgfxgZdmrdBq3Qalo4ji6LmuUJqnrY-UAReuT0POc7RsFdQyFWOF6OzwUiWbW4Izk4AREDuvpsuP1Vj-2pNAkgAnYtwQ_QFLjuAeA2JkGc44DpzxGVxT3De_MjLIPlhHn0pM1hqcbVE1sVc2DWrQgypGu9Ex9QO_NKoiCfRwklbg49-C65QPcExvRSUoauEGfFKTIDeo-GfcaY355JzZXc6ssX_9tIuZH5W4vJz8m1ztX6E20iNrVv5IkBmY',
    thumbnails: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxlfuTZvpAEyqt-1VQgfxgZdmrdBq3Qalo4ji6LmuUJqnrY-UAReuT0POc7RsFdQyFWOF6OzwUiWbW4Izk4AREDuvpsuP1Vj-2pNAkgAnYtwQ_QFLjuAeA2JkGc44DpzxGVxT3De_MjLIPlhHn0pM1hqcbVE1sVc2DWrQgypGu9Ex9QO_NKoiCfRwklbg49-C65QPcExvRSUoauEGfFKTIDeo-GfcaY355JzZXc6ssX_9tIuZH5W4vJz8m1ztX6E20iNrVv5IkBmY'
    ],
    category: 'Cupcakes',
    occasion: 'General',
    flavor: 'Salted Caramel'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Sarah Mitchell',
    rating: 5,
    text: "The cake for my daughter's wedding was more than just a dessert; it was a work of art. Absolutely stunning and tasted even better than it looked!",
    date: '2026-06-07',
    initials: 'SM'
  },
  {
    id: 'rev-2',
    author: 'James Wilson',
    rating: 5,
    text: "Fastest delivery I've ever had for a fresh cake. It arrived perfectly chilled and looking flawless. The chocolate truffle is to die for.",
    date: '2026-06-03',
    initials: 'JW'
  },
  {
    id: 'rev-3',
    author: 'Elena Rodriguez',
    rating: 5,
    text: "We order from CherryOnTop for every office birthday now. Their cupcakes are consistently light, airy, and flavorful.",
    date: '2026-05-28',
    initials: 'ER'
  },
  {
    id: 'rev-4',
    author: 'Eleanor Ashbee',
    rating: 5,
    text: "Absolutely stunning! The texture was so light and the cream cheese frosting wasn't overly sweet, just perfect. It was the centerpiece of our dinner party.",
    date: '2026-06-05',
    initials: 'EA'
  }
];

export const INSTAGRAM_PHOTOS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD0A-rqTFuLhbQ1HSSfSNc3YUTuPMGO9-KdAf93XKoqaBt3u4G9MbF3i2VVFOWUZOwSzExRwt-PTj2oYTyAaCjoGo0A2xMgpH0zt3UNqeOGTGtIhCQsxhUSWNS23Zpe9-xBS7p1H2vy3WkORDOhKQB9Y2Vq6aZVJQpoBvVwQv8rBZqKYjX-hlwXjnXXhFhHiUgbkgQd5bFEBA7HNo62wqZNiOSNhqLKWqrMKjjPi5wnjItqSm3Ay97rydcmrgHUlJDIlwM6U0Zq9ks',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBcC9kbylXYHW7CdFwqojYFNmrCRjbzswvc82CDZzaWl6-Tfmig3ZMj1t5dNgi75qsNMPhTi7rdQAAhUZ6jQoPQN9BlRst_I-VnWsvP9r0s0Gf9AAg-LHOSjLUrqkOXUlJYUkyZuWmfp-30r7CXgW6X1ZPXR8I2g-VmcAi8gq4wJQ-bZg6DAnimfDbGl0637FG7XhHmfeUeDRiMEpn9FgBLQawHvyNOF9UGGF7AXeRALXt9LV34B2pv1Ommi84BBgTwxE_72nrxovI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD35WryKVEOFCRWGGXsL-MxAvUt9Y4P5yfvSqOVO0r3xuLUSLyuu9Msu2BxO6epEQxtfnjRxyElYGDbycE8nbBu2Q8TPbvAwoedGJC4DjJqHjWN7RpjX_Adk9-84gbjuiRLA7YaQzqkcAGrb1t0Pixna8sHrvuyPDQPyxhJ12my0v7Hn1CLn1vW82l4LV3kOQ2qCN7DMGp5SF5t0EebAYnXgFaXLgYO_dBY1OcW6sgoazf_zcelZD8Q30XM98lupNQEo_CzZp0ShZg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBiSLSAxEqbamDuO4UCi70eu86Z4D0qKFN8ZLkTtI4eYymbs_ZmkFn50ylS4EYdeoxLy_4CAZjqXXP3-bhFr9JiIvAtFbfCpoii22K6NoPtSW7J0hkqopdzhUfLMt0S1BBrgoTcJD3w8gJRy16_h04DwiIwCo2RcsPf9Bb58A_yS1srzGuVjX6Z2gXJ5FyzigIuouFgsRp1ROKZ0i7dJnjoA9fPNtTj4vOzekt6b6tTQmhAeVyRp9HfQOjKiJgl8lTOR88ZWpJu2Ns',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDJqDgz9_ByDjk3Tc2zHkZwkggLWcO5AIel1Y04jyaNQSw1PVy2lKkgvNcZyFq86BUqnAdjeeeFhvZCZF1vE2fCPyO2bYf82Y0kdXwPvkFjqmv8U1dqsyBx8_muCrvBd0ncCYAabZJ610BEVjGvD_5VW45yaH0NfFYPxbb94trBb-SZaAafZw3NQdekmdhHFSeUif_f-OUvet-AHMlyh-2PPIEHiUGwya17YwkIwWZWfIm2J4IUkQX6FIuZF07VvO8WBfPh9JzqDFM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDXB64slyPnOyHMUqbJ5NH-VuNx_AVhtxM3HuECXjHugsVMn2avDf5je_0IHvGSbD4jy1IQStNjFB0mL8IXFL44rfEpEalexKfZXMr7qmzgq3BDNUyMgwLND3gWRuElkBQlN8Tzq9qX7dwP72-_9o2Xw2SYD_AouFkB19UOKBjd05yNSpDdhbm7SJXmylvhvfXCmyToVp66uwWtS2mjsPpNCuN78yXf-9A4gKC93PjL1TNK9WOzpE_JxiRoefZKyr0fWz94yGWLKo0'
];
