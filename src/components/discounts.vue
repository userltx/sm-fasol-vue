<template>
  <section class="discountSells">
    <div class="wrapper">
        <h1>Акции</h1>
        <div class="discountItems">
        <div class="discountItem">
            <Spin :filteredArray="filteredArray"/>
        </div>
        </div>
    </div>
  </section>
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

    const filteredArray = computed(() => {
      if (props.sells) {
        return props.sells.filter(sell => {
        return sell.discountPrice
      })}
    })
    return {
      filteredArray
    }
  }

}
</script>

<style scoped>
</style>