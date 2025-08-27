<template>
  <Navbar />
  <router-view/>
  <Footer/>
  <div class="wrapper">
    <div class="noteWindow" v-if='getNowTimeOrder'>
    <p class='pending' 
    :class='{doubleNote: getCollectedOrder}' 
    @click='pushToOrder(getNowTimeOrder[0].id, getNowTimeOrder.length)' 
    v-if='getNowTimeOrder.length == 1'>
      <img src="@/assets/svg/order.svg" alt="orderPackage">
      Ваш заказ в процессе сборки!
    </p>
    <p class='pending' 
    :class='{doubleNote: getCollectedOrder}' 
    @click='pushToOrder(getNowTimeOrder, getNowTimeOrder.length)' 
    v-else-if='getNowTimeOrder.length > 1'>
      <img src="@/assets/svg/order.svg" alt="orderPackage">
      Ваши заказы в процессе сборки!
    </p>
    <p class='collected' 
    @click='pushToOrder(getCollectedOrder[0].id, getCollectedOrder.length)' 
    v-if='getCollectedOrder.length == 1'>
      <img src="@/assets/svg/order_get.svg" alt="orderPackage">
      Ваш заказ собран, можно забирать!
    </p>
    <p class='collected' 
    @click='pushToOrder(getCollectedOrder, getCollectedOrder)' 
    v-else-if='getCollectedOrder.length > 1'>
      <img src="@/assets/svg/order_get.svg" alt="orderPackage">
      Ваши заказы собраны, можно забирать!
    </p>
    <p class='collected' 
    @click='pushToOrder(getCollectedDeliveryOrder[0].id, getCollectedDeliveryOrder.length)' 
    v-else-if='getCollectedDeliveryOrder.length == 1'>
      <img src="@/assets/svg/order_get.svg" alt="orderPackage">
      Ваш заказ собран, ожидайте курьера!
    </p>
    <p class='collected' 
    @click='pushToOrder(getCollectedDeliveryOrder, getCollectedDeliveryOrder)' 
    v-else-if='getCollectedDeliveryOrder.length > 1'>
      <img src="@/assets/svg/order_get.svg" alt="orderPackage">
      Ваши заказы собраны, ожидайте курьера!
    </p>
  </div>
  </div>
</template>
<script>

import Navbar from '@/components/navbar.vue'
import Footer from '@/components/footer.vue'
import { useStore } from 'vuex'
import { computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
export default {
  components: {
    Navbar,
    Footer
  },
  setup() {
    const store = useStore();
    const router = useRouter()
    const getData = () => {
      if (!store.state.cart) {
        store.dispatch('getCollection', {
        coll: 'cart',
        set: 'setCart'
      })
      }
      if (!store.state.sells) {
        store.dispatch('getCollection', {
        coll: 'sells',
        set: 'setSells'
      })
      }
      if (!store.state.orders) {
        store.dispatch('getCollection', {
        coll: 'orders',
        set: 'setOrders'
      })
      }
      if (!store.state.users) {
        store.dispatch('getCollection', {
          coll: 'users',
          set: 'setUsers'
      })
      }
    }
    const pushToOrder = (item, length) => {
      if (length == 1) {
        router.push({name: 'historyOne', params: {id: item}})
      }
      else {
        router.push({name: 'orders', params: {set: item[0].status}})
      }
      
    }
    const getNowTimeOrder = computed(() => {
      if (store.state.orders && store.state.user) {
        return store.state.orders.filter(order => order.status == 'pending' && store.state.user.uid == order.uid)
      }
    })
    const getCollectedOrder = computed(() => {
      if (store.state.orders && store.state.user) {
        return store.state.orders.filter(order => order.status == 'collected' && store.state.user.uid == order.uid && order.delivery.method == 'takeYourself')
      }
    })
    const getCollectedDeliveryOrder = computed(() => {
      if (store.state.orders && store.state.user) {
        return store.state.orders.filter(order => order.status == 'collected' && store.state.user.uid == order.uid && order.delivery.method == 'delivery')
      }
    })
    watch(
      store.state.users,
      (newUsers) => {
        if (newUsers) {
          let role = newUsers.find(user => user.uid === store.state.user.uid)?.role;
          store.commit('setRole', role);
        }
      },
      { immediate: true } 
    );
    onMounted(getData);
    return {
      getNowTimeOrder,
      getCollectedDeliveryOrder,
      getCollectedOrder,
      pushToOrder
    }
  }
}
</script>

<style>
.doubleNote {
  margin-right: 15px;
}
.noteWindow {
  position: fixed;
  bottom: 25px;
  display: flex;
  justify-content: center;
  user-select: none;
  z-index: 9;
  width: 1280px;
  margin: 0 auto;
}
.pending {
  background-color: var(--orange);
}
.noteWindow p {
  position: relative;
  padding: 20px 25px 20px 40px;
  border-radius: 12px;
  color: white;
  width: 350px;
  text-align: center;
  border: 1px solid white;
  cursor: pointer;
  transition: .25s;
}
.noteWindow p:hover {
  background: white;
  color: black;
  border: 1px solid black
}
.noteWindow p:hover img {
  filter: invert(0%) sepia(100%) saturate(7500%) hue-rotate(235deg) brightness(82%) contrast(115%)
}
.collected {
  background-color: var(--green);
  
}
.noteWindow img {
  position: absolute;
  top: 19px;
  left: 10px;
}
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.content {
  flex: 1;
  padding-top: 129px;
  z-index: 9;
}
</style>
