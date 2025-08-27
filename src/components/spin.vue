<template>
  <div class="discounts" v-if='filteredArray'>
    <div class="wrapper">
        <div class="discounts_top">
            <div class="discounts_collection" ref='scrollElem'>
            <div class="discount_collection" v-for="sell in filteredArray" :key="sell.name">
                <OneItem :item='sell'/>
            </div>
        </div>
        <button @click='scrollRight' :disabled='isScrolling' v-if='scrollPosition != 2 && filteredArray.length > 4' class='scroll' :class="{noScroll: noScroll == true}">
            <img src="@/assets/svg/arrowRight.svg" alt="btn_Scroll">
        </button>
        <button @click='scrollLeft' :disabled='isScrolling' v-if='scrollPosition != 0 && filteredArray.length > 4' class='scroll scrollReverse'>
            <img src="@/assets/svg/arrowLeft.svg" alt="btn_Scroll">
        </button>
        </div>
    </div>
  </div>
</template>

<script>
import OneItem from '@/components/oneItem.vue'
import { onUpdated, ref } from 'vue'
export default {
    props: ['filteredArray'],
    components: {
        OneItem
    },
    setup() {
        const scrollElem = ref(null)
        const scrollPosition = ref(0)
        const isScrolling = ref(false)
        const scrollTick = 350
        const noScroll = ref(false)
        const scrollRight = () => {
            isScrolling.value = true;
            scrollPosition.value = 1;
            scrollElem.value.scrollLeft += scrollTick;
        if(scrollElem.value.scrollLeft >= 
            scrollElem.value.scrollWidth 
            - scrollElem.value.clientWidth 
            - scrollTick) 
        {
            scrollPosition.value = 2
        }
        setTimeout(() => {
            isScrolling.value = false
        }, 350)
        }
        const scrollLeft = () => {
            isScrolling.value = true;
            scrollPosition.value = 1;
            scrollElem.value.scrollLeft -= scrollTick;
        if( scrollElem.value.scrollLeft <= scrollTick) {
            scrollPosition.value = 0
        }
        setTimeout(() => {
            isScrolling.value = false
        }, 350)}
        const checkWidth = () => {
            if (scrollElem.value) {
                if (scrollElem.value.scrollWidth == 1280) {
                    noScroll.value = true
                }
                else {
                    noScroll.value = false
                }
            }
        }
        onUpdated(checkWidth)
    return {
        scrollRight,
        scrollLeft,
        scrollElem, 
        scrollPosition,
        isScrolling,
        checkWidth,
        noScroll
    }
    }

}
</script>

<style scoped>
.noScroll {
    display: none;
}
.discounts_top {
    position: relative;
}
.scroll {
    position: absolute;
    right: 30px;
    top: 45%;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    border: none;
    background: var(--green);
    backdrop-filter: blur(10px);
}
.scroll img {
    height: 40px;
    width: 40px;
    transform: translateX(-7px) translateY(-3px);
}
.scrollReverse {
    left: 30px;
    right: none;
}
.scrollReverse img {
    transform: translateX(-8px) translateY(-3px);
}
.discounts_collection {
    display: flex;
    justify-content: space-between;
    overflow-x: hidden;
    overflow-y: hidden;
    scroll-behavior: smooth;
}
.discount_collection:first-child {
    margin-left: 10px;
}
.discount_collection:last-child {
    margin-right: 10px;
}
.discount_collection {
    margin-right: 40px;
}
</style>