<template>
  <CatalogComp :sells="sellsArray" :sellsCats='$store.state.sells'/>
</template>

<script>
import {computed, onMounted} from 'vue';
import CatalogComp from '@/components/catalog.vue'
import { useStore } from 'vuex';
export default {
    props: ['cat'],
    components: {
        CatalogComp
    },
    setup(props) {
        const store = useStore();
        const sellsArray = computed(() => {
          if (store.state.sells) {
            return store.state.sells.filter(sell => sell.categories.some(cat => props.cat.includes(cat.eng)))
          } 
        }
        )
        const getData = async() => {
            if (!store.state.sells) {
                await store.dispatch('getCollection', {
                coll: 'sells',
                set: 'setSells'
            })
            }
        }
    onMounted(getData);

    return {
      sellsArray
    }
    }

}
</script>

<style>
</style>