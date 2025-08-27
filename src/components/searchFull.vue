<template>
    <div class="searchSells">
        <div class="searchSell" v-for='sell in sells' :key="sell.id">
        <OneItem :item='sell' />
    </div>
    </div>
</template>

<script>
import OneItem from '@/components/oneItem.vue'
export default {
    props: ['sells'],
    components: {
        OneItem
    }
}
</script>

<style scoped>
.searchSells {
    display: grid;
    grid-template-columns: repeat(4, 1fr); 
    gap: 40px;
}

</style>