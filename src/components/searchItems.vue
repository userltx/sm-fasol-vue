<template>
<div class="searchItems" v-if='filteredArray'>
    <div class="searchItem" v-for='item in filteredArray.slice(0,4)' :key=item.id>
        <SearchOneProduct @customHide='handleHide' :item="item"/>
    </div>
    <button v-if='filteredArray.length > 0' @click='pushSearch'>Показать все</button>
    <p class='wrongName' v-else>Нет таких товаров!</p>
</div>
 
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import SearchOneProduct from './searchOneProduct.vue'
import { useRouter } from 'vue-router'
export default {
    props: ['search'],
    components: {
        SearchOneProduct
    },
    setup(props, {emit}) {
        const store = useStore()
        const router = useRouter()
        const handleHide = (e) => {
            emit('customHide', true)
        }
        const pushSearch = () => {
            router.push({name: "search", params: {term:props.search.toLowerCase().trim()}})
            handleHide();
        }
        const filteredArray = computed(() => {
            if (store.state.sells && props.search) {
                return store.state.sells.filter(sell => sell.title.toLowerCase().includes(props.search.toLowerCase().trim()))
            } 
        })
    return {
        pushSearch,
        filteredArray,
        handleHide
    }
    }
    
}
</script>

<style scoped>
.searchItems {
    display: flex;
    flex-direction: column;
}
.wrongName {
    margin-top: 12px;
    margin-bottom: 12px;
    text-align: center;
    font-weight: bold;
}
.searchItems button {
    margin: 0px 15px 15px 15px;
}
</style>