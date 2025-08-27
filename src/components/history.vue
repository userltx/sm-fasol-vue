<template>  
    <div class="history-info">
        <div class="history-items" v-for='item in filteredArray' :key='item.id'>
            <HistoryItem :item="item"/>
        </div>
    </div>
</template>

<script>
import HistoryItem from '@/components/historyItem.vue'
export default {
    props: ['filteredArray'],
    components: {
        HistoryItem
    },
    setup() {
    }

}
</script>

<style scoped>
.active {
    background: var(--purple);
    color: var(--green)
}
.history-info {
    margin-top: 20px;
}
.history-items {
    padding: 15px 20px;
    margin-bottom: 40px;
    transition: .15s;
    border-radius: 20px;
}
.history-items:hover {
    cursor: pointer;
    box-shadow: 0px 0px 30px var(--purple);
}
.history-items:last-child {
    margin-bottom: 0px;
}



</style>