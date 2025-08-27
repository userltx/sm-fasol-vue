<template>
  <ProductOne :productProp="filteredProduct"/>
</template>

<script>
import ProductOne from '@/components/productOne.vue'
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['id'],
    components: {
        ProductOne
    },
    setup(props) {
        const store = useStore();
        const getData = () => {
            if (!store.state.sells) {
                store.dispatch('getCollection', {
                coll: 'sells',
                set: 'setSells'
            })
            }
        }
        onMounted(getData);
        const filteredProduct = computed(() => {
            if (store.state.sells && store.state.sells.length > 0) {
                return store.state.sells.filter(sell => sell.id == props.id)
            }
            return []
        })
        return {
            filteredProduct
        }
    }

}
</script>

<style>

</style>