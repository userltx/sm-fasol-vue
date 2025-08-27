<template>
  <section class="historyStatus content">
    <div class="wrapper">
    <div class="top-history">
      <h1>Ваши заказы</h1>
      </div>
  <History :filteredArray="filteredArray"/>
  </div>
</section>
</template>

<script>
import History from '@/components/history.vue'
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['set'],
    components: {
        History
    },
    setup(props) {
      const isFiltered = ref(null);
      const store = useStore()
      const getData = () => {
      if (!store.state.orders) {
          store.dispatch('getCollection', {
          coll: 'orders',
          set: 'setOrders'
        })
      }
    }
    const filteredArray = computed(() => {
        if (store.state.orders && props.set) {
            return store.state.orders.filter(item => item.status == props.set)    
        }
    })
        onMounted(getData)
        return {
          filteredArray,
          isFiltered
        }
    }
}
</script>

<style>

</style>