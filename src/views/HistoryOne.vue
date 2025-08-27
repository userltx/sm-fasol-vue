<template>
    <HistoryOne :item="filteredArray"/>
</template>

<script>
import HistoryOne from '@/components/historyOne.vue'
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['id'],
    components: {
        HistoryOne
    },
    setup(props) {
        const store = useStore();
        const getData = () => {
            if (!store.state.orders) {
                store.dispatch('getCollection', {
                coll: 'cart',
                set: 'setCartFirebase'
            })
        }
        }
        const filteredArray = computed(() => {
            if (store.state.orders) {
                return store.state.orders.filter(item => item.id === props.id)
            }
        })
        onMounted(getData)
        return {
            filteredArray
        }
    }

}
</script>

<style>

</style>