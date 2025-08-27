<template>
  <section class="catalog content">
    <div class="wrapper">
        <div class="main-catalog">
            <div class="filter-side">
                <h1>Каталог товаров</h1>
                <h2>Категории</h2>
                <div class="categoryCont">
                    <div class="categoryItem">
                        <router-link :to='{name: "catalog"}'>
                            <span>Все товары</span>
                        </router-link>
                    </div>
                    <div class="categoryItem"  v-for='cat in uniqueCatalogies' :key='cat'>
                        <router-link :to='{name: "catalogCat", params: {cat:cat.eng}}'>
                            <span>{{cat.ru}}</span>
                        </router-link>
                    </div>
                </div>
                <h2 class='companyTitle'>Бренд</h2>
                <div class="companyName" v-for='sell in uniqueCompanies' :key='sell.company'>
                    <div class="input-cont">
                        <input type="checkbox" :id='sell' :value='sell' v-model='brandFilterArray'>
                    </div>
                    <p>{{sell}}</p>
                </div>
                <h2 class='priceTitle'>Цена</h2>
                <div class="priceCont">
                    <div class="priceInput">
                        <input type="number" v-model='minValue'>
                        <span>От</span>
                    </div>
                    <div class='symbol'>-</div>
                    <div class="priceInput">
                        <input type="number" v-model='maxValue'>
                        <span>До</span>
                    </div>
                </div>
                <div class="discountCont">
                    <h2>Цена со скидкой</h2>
                    <div class="discountInput">
                        <input type="checkbox" id='discount' v-model='isDiscounted'>
                        <label for="discount" class='switch'></label>
                    </div>
                </div>
            </div>
            <div class="sell-side">
                <div class="sortingBtns">
                    <p @click='sortBy("price")' :class='{active: isSorted=="price"}'>по цене</p>
                    <p @click='sortBy("title")' :class='{active: isSorted=="title"}'>по названию</p>
                </div>
                <div class="sell-flex">
                    <div class="items" v-for='sell in filteredArray' :key='sell.id'>
                        <OneItem :item='sell'/>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </section>
</template>

<script>
import OneItem from '@/components/oneItem.vue'
import { computed, onUpdated, ref, watch } from 'vue';
export default {
    props: ['sells', 'sellsCats'],
    components: {
        OneItem
    },
    setup(props) {
        const brandFilterArray = ref([])
        const minValue = ref(Infinity)
        const pricedArray = ref([])
        const isDiscounted = ref(false);

        const isSorted = ref('price')
 
        const hasCompleteMin = ref(false)
        const hasCompleteMax = ref(false)

        const maxValue = ref(0)

        const uniqueCompanies = computed(() => {
            if (props.sells) {
                const companies = props.sells.map((sell) => sell.company)
                return [...new Set(companies)];
            }
        })
        const uniqueCatalogies = computed(() => {
            if (props.sellsCats) {
                const seen = new Set();
                return props.sellsCats
                    .flatMap(item => item.categories)
                    .filter(cat => {
                        const key = `${cat.ru}-${cat.eng}`;
                        if(!seen.has(key)) {
                            seen.add(key);
                            return true
                        }
                        return false
                    })
                }
    })
    const sortBy = (prop) => {
        isSorted.value = prop;
    }
    const min = () => {
        if (props.sells && props.sells.length > 0 && hasCompleteMin.value == false) {
            props.sells.forEach(sell => {
                const effectivePrice = sell.discountPrice > 0 ? sell.discountPrice : sell.price;
                if (effectivePrice < minValue.value) {
                    minValue.value = effectivePrice;
                    hasCompleteMin.value = true
                }
            })
        }
    }
    const max = () => {
        if (props.sells && props.sells.length > 0 && hasCompleteMax.value == false) {
                props.sells.forEach(sell => {
                const effectivePrice = sell.discountPrice > 0 ? sell.discountPrice : sell.price;
                if (effectivePrice > maxValue.value) {
                    maxValue.value = effectivePrice;
                    hasCompleteMax.value = true
                }
            })
        }
    }
    
    const filteredArray = computed(() => {
        if (props.sells) {
            if (maxValue.value <= minValue.value && minValue.value != Infinity) {
                maxValue.value = minValue.value + 1;
            }
            if (!minValue.value || minValue.value < 0) {
                minValue.value = 1;
            }
            pricedArray.value = props.sells.filter(sell => {
                if (sell.discountPrice == 0) {
                    return sell.price >= minValue.value && sell.price <= maxValue.value
                }
                else {
                    return sell.discountPrice >= minValue.value && sell.discountPrice <= maxValue.value
                }
            })
            if (brandFilterArray.value.length > 0) {
                pricedArray.value = pricedArray.value.filter(sell => {
                    return brandFilterArray.value.includes(sell.company)
            })
            }

            if (isSorted.value != null) {
                if (isSorted.value == 'price') {
                    pricedArray.value.sort((post1, post2) => {
                        return post1['price'] - post2['price'] 
                    })
                }
                else {
                    pricedArray.value.sort((post1, post2) => {
                        return post1['title']?.localeCompare(post2['title'])
                    })
                }
            }

            if (isDiscounted.value) {
                pricedArray.value = pricedArray.value.filter(sell => sell.discountPrice > 0);
            }

            return pricedArray.value
            
        }
    })
    watch(() => props.sells, () => {
    if (props.sells && props.sells.length > 0) {
        let localMin = Infinity;
        let localMax = -Infinity;
        props.sells.forEach(sell => {
            const effectivePrice = sell.discountPrice > 0 ? sell.discountPrice : sell.price;
            if (effectivePrice < localMin) {
                localMin = effectivePrice;
            }
            if (effectivePrice > localMax) {
                localMax = effectivePrice;
            }
        });
        minValue.value = localMin;
        maxValue.value = localMax;
    }
    }, { immediate: true });

    onUpdated(min)
    onUpdated(max)
    return {
        uniqueCompanies,
        minValue,
        maxValue,
        filteredArray,
        brandFilterArray,
        isDiscounted,
        sortBy,
        isSorted,
        uniqueCatalogies,
        // test
    }
    }

}
</script>

<style scoped>
.categoryCont {
    max-height: 400px;
    overflow-y: scroll;
}
.categoryItem span{
    padding-left: 15px;
    cursor: pointer;
    user-select: none;
}
.categoryItem span:hover {
    color: var(--green)
}
::-webkit-scrollbar {
    width: 7px;
}
::-webkit-scrollbar-thumb {
    background: var(--purple);
    border-radius: 5px;
}
.categoryItem {
    padding: 8px 0px;
}
.sortingBtns {
    display: flex;
}
.sortingBtns p {
    margin-right: 20px;
    cursor: pointer;
}
.sortingBtns .active {
    font-weight: 700;
}
.sortingBtns p:last-child {
    margin-right: 0;
}
.discountCont {
    margin-top: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between
}
.switch {
    position: relative;
    display: block;
    background-color: var(--green);
    width: 50px;
    height: 32px;
    border-radius: 200px;
    cursor:pointer;
    transition: .4s;
}
.switch::before {
    position: absolute;
    content: '';
    background-color: var(--purple);
    width: 28px;
    height: 28px;
    border-radius: 100%;
    margin: 2px;
    transition: .4s;
}
.discountInput input:checked + .switch {
    background-color: var(--purple);
}
.discountInput input:checked + .switch::before {
    transform: translateX(18px);
    background-color: var(--green);   
}
.discountInput input {
    display: none;
}
.priceCont {
    display: flex;
    margin-bottom: 10px;
}
.symbol {
    margin: 0px 5px;
    transform: translateY(8px);
}
.priceInput {
    position: relative;
    align-items: center;
}
.priceInput span {
    position: absolute;
    top: 9px;
    left: 10px;
    opacity: .7;
}
.companyTitle, .priceTitle {
    margin-top: 20px;
    margin-bottom: 10px;
}
.companyName {
    display: flex;
    align-items: center;
    position: relative;
    margin-bottom: 10px;
}
.input-cont {
    position: absolute;
    top: 4px;
}
.companyName p {
    margin-left: 20px;
}
.catalog {
    padding-top: 129px;
    margin-bottom: 100px;
}
.filter-side {
    margin-right: 40px;
    min-width: 200px;
}
.main-catalog {
    display: flex;
}
.sell-side {
    width: 100%;
}
.sell-flex {
    width: 100%;
    margin: 0 auto;
    display: grid;
    gap: 20px 30px;
    grid-template-columns: repeat(3, 1fr);
}
</style>