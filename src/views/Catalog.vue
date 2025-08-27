<template>
  <CatalogComp :sells="sellsArray" :sellsCats='sellsArray'/>
</template>

<script>
import {computed, onMounted} from 'vue';
import CatalogComp from '@/components/catalog.vue'
import { useStore } from 'vuex';
export default {
    components: {
        CatalogComp
    },
    setup() {
        const store = useStore();
        const sellsArray = computed(() => store.state.sells)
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