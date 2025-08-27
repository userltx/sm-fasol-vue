<template>
  <div class="newsSells">
    <div class="wrapper">
        <h1>Новинки</h1>
        <div class="newItems">
        <div class="newItem">
            <Spin :filteredArray="filteredArray"/>
        </div>
        </div>
    </div>
  </div>
</template>

<script>
import OneItem from '@/components/oneItem.vue'
import Spin from '@/components/spin.vue'
import { computed } from 'vue'
export default {
  props: ['sells'],
  components: {
    OneItem,
    Spin
  },
  setup(props) {
    const dateStr = '2024-11-09 20:25:00';
    const date = new Date(dateStr);
    const timestamp = date.getTime() / 1000;


    const filteredArray = computed(() => {
      if (props.sells) {
        return props.sells.filter(sell => {
        return sell.createdAt.seconds > timestamp
      })
      }
      
    })
    return {
      filteredArray
    }
  }

}
</script>

<style scoped>
</style>