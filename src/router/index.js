import { createRouter, createWebHistory } from 'vue-router'
import Index from '../views/Index.vue'
import Delivery from '../views/Delivery.vue'
import Goods from '../views/Goods.vue'
import AddressSelect from '@/views/user/address/AddressSelect.vue'
import AddressEdit from '@/views/user/address/AddressEdit.vue'
import AddressList from '@/views/user/address/AddressList.vue'

const routes = [
  {
    path: '/',
    component: Index
  },
  {
    path: '/views/Delivery',
    name: 'delivery',
    component: Delivery
  },
  {
    path: '/views/Goods',
    name: 'goods',
    component: Goods
  },
  {
    path: '/views/user/address/AddressSelect',
    name: 'addressSelect',
    component: AddressSelect
  }
  ,
  {
    path: '/views/user/address/AddressEdit',
    name: 'addressEdit',
    component: AddressEdit
  }
  ,
  {
    path: '/views/user/address/AddressList',
    name: 'addressList',
    component: AddressList
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
