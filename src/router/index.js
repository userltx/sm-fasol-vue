import { createRouter, createWebHistory } from 'vue-router'
import MainView from '../views/Main.vue'
import CatalogView from '../views/Catalog.vue'
import CatalogCatView from '../views/CatalogCat.vue'
import Product from '../views/Product.vue'
import Search from '../views/Search.vue'
import Login from '../views/Auth/Login.vue'
import Register from '../views/Auth/Register.vue'
import MakeOrder from '../views/MakeOrder.vue'
import History from '../views/History.vue'
import HistoryOne from '../views/HistoryOne.vue'
import Orders from '../views/StatusHistory.vue'
import Admin from '../views/AdminPanel.vue'
import AllOrders from '../views/AllOrders.vue'
import NotFound from '../views/NotFound.vue'
import { projectAuth } from '@/firebase/config'
import store from '@/store'
const requireAuthAndRole = (roles) => (to, from, next) => {
  let user = projectAuth.currentUser; 

  if (!user) {
    next({ name: 'main' }); 
    return;
  }

  if (roles.includes(store.state.role)) {
    next();
  } else {
    next({ name: 'main' }); 
  }
};

const requireAntiAuth = (to, from, next) => {
  let user = projectAuth.currentUser; 

  if (!user) {
    next(); 
  } else {
    next({ name: 'main' });
  }
};

const routes = [
  {
    path: '/',
    name: 'main',
    component: MainView
  },
  {
    path: '/catalog/',
    name: 'catalog',
    component: CatalogView
  },
  {
    path: '/catalog/:cat',
    name: 'catalogCat',
    component: CatalogCatView,
    props: true
  },
  {
    path: '/product/:id',
    name: 'product',
    component: Product,
    props: true
  },
  {
    path: '/search/:term',
    name: 'search',
    component: Search,
    props: true
  },
  {
    path: '/auth/login',
    name: 'login',
    component: Login,
    beforeEnter: requireAntiAuth
  },
  {
    path: '/auth/register',
    name: 'register',
    component: Register,
    beforeEnter: requireAntiAuth
  },
  {
    path: '/makeorder',
    name: 'makeOrder',
    component: MakeOrder,
    beforeEnter: requireAuthAndRole('user')
  },
  {
    path: '/history',
    name: 'history',
    component: History,
    beforeEnter: requireAuthAndRole('user')
  },
  {
    path: '/orders/:set',
    name: 'orders',
    component: Orders,
    props: true,
    beforeEnter: requireAuthAndRole('user')
  },
  {
    path: '/history/:id',
    name: 'historyOne',
    component: HistoryOne,
    props: true,
    beforeEnter: requireAuthAndRole(['user', 'worker'])
  },
  {
    path: '/admin/',
    name: 'admin',
    component: Admin,
    beforeEnter: requireAuthAndRole('admin')
  },
  {
    path: '/orderswork/',
    name: 'ordersAdmin',
    component: AllOrders,
    beforeEnter: requireAuthAndRole('worker')
  },
  {
    path: '/:catchAll(.*)',
    name: 'notFound',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
