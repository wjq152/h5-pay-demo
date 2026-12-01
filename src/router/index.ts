import { createRouter, createWebHashHistory } from 'vue-router'
import { STORE_NAME } from '@/config/store'
import TabLayout from '@/layouts/TabLayout.vue'
import HomeView from '@/views/HomeView.vue'
import CartView from '@/views/CartView.vue'
import MeView from '@/views/MeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: TabLayout,
      children: [
        { path: '', name: 'home', component: HomeView, meta: { title: STORE_NAME } },
        { path: 'cart', name: 'cart', component: CartView, meta: { title: '购物车' } },
        { path: 'me', name: 'me', component: MeView, meta: { title: '我的' } },
      ],
    },
    {
      path: '/product/:id',
      name: 'product',
      component: () => import('@/views/ProductView.vue'),
      meta: { title: '商品详情' },
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('@/views/CheckoutView.vue'),
      meta: { title: '确认订单' },
    },
    {
      path: '/address',
      name: 'address',
      component: () => import('@/views/AddressView.vue'),
      meta: { title: '收货地址' },
    },
    {
      path: '/pay/:orderId',
      name: 'pay',
      component: () => import('@/views/PayView.vue'),
      meta: { title: '收银台' },
    },
    {
      path: '/order/:id',
      name: 'order',
      component: () => import('@/views/OrderView.vue'),
      meta: { title: '订单详情' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : STORE_NAME
  document.title = title === STORE_NAME ? STORE_NAME : `${title} · ${STORE_NAME}`
})

export default router
