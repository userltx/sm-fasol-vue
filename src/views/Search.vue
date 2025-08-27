<template>
    <section class="content searchFull">
        <div class="wrapper">
            <h2>По запросу «{{term}}» было найдено</h2>
            <SearchFull :sells='filteredByTerm'/>
        </div>
    </section>
</template>

<script>
import SearchFull from '@/components/searchFull.vue'
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
export default {
    props: ['term'],
    components: {
        SearchFull
    },
    setup(props) {
        const store = useStore();
        const filteredByTerm = computed(() => {
            if (store.state.sells) {
                return store.state.sells.filter(sell => sell.title.toLowerCase().includes(props.term.toLowerCase().trim()))
            }
        })
        const getData = async() => {
        await store.dispatch('getCollection', {
          coll: 'sells',
          set: 'setSells'
        })
        }
        onMounted(getData);
        return {
            filteredByTerm
        }
    }
}
</script>

<style scoped>
h2 {
    margin-bottom: 15px;
}

</style>