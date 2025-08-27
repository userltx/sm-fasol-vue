<template>
<section class="history content">
    <div class="wrapper">
    <div class="top-history">
      <h1>История заказов</h1>
      <div class="top-history-filter">
          <button @click='isFiltered = null' :class='{active:isFiltered == null}'>Все</button>
          <button @click='isFiltered = false' :class='{active:isFiltered == false}'>Активные</button>
          <button @click='isFiltered = true' :class='{active:isFiltered == true}'>Завершенные</button>
        </div>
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
    props: ['sort'],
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
        if (store.state.orders && store.state.user) {
            let newArray = store.state.orders.filter(item => item.uid == store.state.user.uid)
            if (isFiltered.value == true) {
            return newArray.filter(item => item.status == 'complete' || item.status == 'cancel').sort((a, b) => b.createdAt - a.createdAt) 
            }
            else if (isFiltered.value == false) {
              return newArray.filter(item => item.status == 'pending' || item.status == 'collected').sort((a, b) => b.createdAt - a.createdAt) 
            }
            return store.state.orders.filter(item => item.uid == store.state.user.uid).sort((a, b) => b.createdAt - a.createdAt)  
            }
        else {
            return []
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

<style scoped>
.top-history {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.top-history-filter button {
    min-width: 120px;
    border-radius: 0px;
    padding: 12px 0px;
    font-size: 14px;
    font-weight: 500;
}
.top-history-filter button:first-child {
    border-radius: 8px 0px 0px 8px;
}
.top-history-filter button:last-child {
    border-radius: 0px 8px 8px 0px;
}
.active {
    background: var(--purple);
    color: var(--green)
}
.top-history {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.top-history-filter button {
    min-width: 120px;
    border-radius: 0px;
    padding: 12px 0px;
    font-size: 14px;
    font-weight: 500;
}
.top-history-filter button:first-child {
    border-radius: 8px 0px 0px 8px;
}
.top-history-filter button:last-child {
    border-radius: 0px 8px 8px 0px;
}
</style>