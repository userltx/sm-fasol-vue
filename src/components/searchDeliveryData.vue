<template>
    <div class="searchFields" v-if="props.searchArray.length > 0">
        <p @click="handleGetStreet(search)" v-for="search in props.searchArray">{{ search }}</p>
    </div>
</template>
<script setup>
const props = defineProps(['searchArray'])
const emit = defineEmits(['getStreet'])

const handleGetStreet = (e) => {
    emit('getStreet', e)
}
</script>
<style scoped>
    .searchFields {
        position: absolute;
        top: 39px;
        z-index: 99;
        width: calc(94% + 3px);
    }
    .searchFields p:first-child {
        border-radius: 10px 10px 0px 0px;
    }
    .searchFields p {
        cursor: pointer;
        width: 100%;
        background-color: white;
        padding: 15px 10px;
        border: 1px solid var(--green);
    }
    .searchFields p:last-child {
        border-radius: 0px 0px 10px 10px;
    }
</style>