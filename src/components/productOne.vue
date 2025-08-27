<template>
  <section class="product content">
    <div class="wrapper">
        <div class="flex-product" v-if='productProp[0]'>
            <img :src="productProp[0].image" alt="productOneImg">
            <div class="text-product">
                <h2>{{productProp[0].title}} 
                    {{productProp[0].company}} 
                    {{productProp[0].quantity}}{{productProp[0].unit}}
                </h2>
                <div class="price-product" v-if='productProp[0].discountPrice'>
                    <span class="discount">{{productProp[0].discountPrice}}₽</span>
                    <span class="price">{{productProp[0].price}}₽</span>
                </div>
                <div class="price-product" v-else>
                    <span class="discount">{{productProp[0].price}}₽</span>
                </div>
                <div class="data-product">
                    <h3>Пищевая ценность</h3>
                    <div class="data-flex">
                        <div class="oneData kkal">
                            <span>Ккал</span>
                            <span class='number'>{{productProp[0].kkal}}</span>
                        </div>
                        <div class="oneData protein">
                            <span>Белки</span>
                            <span class='number'>{{productProp[0].protein}}</span>
                        </div>
                        <div class="oneData fats">
                            <span>Жиры</span>
                            <span class='number'>{{productProp[0].fats}}</span>
                        </div>
                        <div class="oneData carbohydrates">
                            <span>Углеводы</span>
                            <span class='number'>{{productProp[0].carbohydrates}}</span>
                        </div>
                    </div>
                </div>
                <div class="desc-product">
                    <div class="desc-titles">
                        <p class="desc-title" @click='isDesc = false' :class='{active: !isDesc}'>Характеристики</p>
                        <p class="desc-title" @click='isDesc = true' :class='{active: isDesc}'>Условия хранения</p>
                    </div>
                    <div class="desc-descriptions">
                        <div class="desc-desc" v-if='!isDesc'>
                            <div class="desc-one">
                                <span class='title'>Компания</span>
                                <span class='border'></span>
                                <span>{{productProp[0].company}}</span>
                            </div>
                            <div class="desc-one">
                                <span class='title'>Единица измерения</span>
                                <span class='border'></span>
                                <span>{{productProp[0].unit}}</span>
                            </div>
                            <div class="desc-one">
                                <span class='title'>Количество</span>
                                <span class='border'></span>
                                <span>{{productProp[0].quantity}}</span>
                            </div>
                        </div>
                        <div class="desc-desc" v-if='isDesc'>
                            <div class="desc-one">
                                <span class='title'>Мин. температура хранения, &deg;C</span>
                                <span class='border'></span>
                                <span>{{productProp[0].storageConditions.min_temperature}}</span>
                            </div>
                            <div class="desc-one">
                                <span class='title'>Макс. температура хранения, &deg;C</span>
                                <span class='border'></span>
                                <span>{{productProp[0].storageConditions.max_temperature}}</span>
                            </div>
                            <div class="desc-one">
                                <span class='title'>Срок годности, дней</span>
                                <span class='border'></span>
                                <span>{{productProp[0].storageConditions.life_days}}</span>
                            </div>
                        </div>
                    </div>
                    <div class="productBtns">
                        <button @click="changeMath(productProp[0], 1)">
                            <img src="@/assets/svg/shop_basket.svg" alt="addSellBasket">
                            <p>Добавить в корзину</p>
                        </button>
                        <button v-if='inBasket.length' class='deleteCart' @click="changeMath(productProp[0], -1)">
                            <img src="@/assets/svg/deleteCart.svg" alt="addSellBasket">
                        <p>Убрать из корзины</p>
                    </button>
                    </div>
                </div>
            </div>
        </div>
        <div class='loading' v-else>Загрузка данных...</div>
    </div>
  </section>
</template>

<script>
import { computed, ref } from 'vue'
import { useStore } from 'vuex';
export default {
    props: ['productProp'],
    setup(props) {
        const isDesc = ref(false);
        const store = useStore();
        const changeMath = (item, num) => {
        store.dispatch('addToCart', {
            item: item,
            num: num
        })
        }
        const inBasket = computed(() => {
            if (store.state.cart) {
                return store.state.cart.filter(item => item.title == props.productProp[0].title)
            }
        })
        return {
            isDesc,
            changeMath,
            inBasket
        }
    }

}
</script>

<style scoped>
.productBtns {
    display: flex;
    justify-content: space-between;
}
.desc-product button {
    width: 205px;
}
.deleteCart {
    background: var(--warning);
}
.deleteCart p {
    color: white;
}
.desc-descriptions {
    margin-bottom: 32px;
}
button {
    position: relative;
    padding: 15px 10px 15px 40px;
}
button p {
    font-size: 16px;
    color: var(--purple)
}
button img {
    position: absolute;
    top: 0px;
    left: 8px;
    max-width: 24px;
}
.border {
    flex-grow: 1;
    transform: translateY(-5px);
    border-bottom: 1px dashed var(--secondary);
    margin-right: 10px;
}
.desc-one .title {
    margin-right: 10px;
}
.desc-one {
    display: flex;
    justify-content: space-around;
    margin-bottom: 10px;
}
.desc-titles {
    border-bottom: 1px solid var(--secondary);
    display: flex;
    justify-content: space-around;
    margin-bottom: 10px;
}
.desc-title {
    cursor: pointer;
    padding-bottom: 10px;
    width: 100%;
    text-align: center;
    
}
.active {
    border-bottom: 1px solid var(--green);
    font-weight: 700;
}
.data-flex {
    display: flex;
    justify-content: space-around;
}
.data-product {
    margin-bottom: 32px;
}
.data-product h3 {
    margin-bottom: 10px;
    font-weight: 300;
}
.oneData .number {
    font-weight: 700;
}
.oneData {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    padding: 16px 0px;
    border-right: 1px solid var(--secondary);
}
.oneData:last-child {
    border-right: 0px;
}
.discount {
    font-size: 32px;
    margin-right: 20px;
}
.price {
    transform: translateY(2px);
    font-size: 18px;
}
.flex-product {
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.text-product {
    width: 50%;
}
.text-product h2 {
    margin-bottom: 32px;
    font-size: 36px;
}
.price-product {
    display: flex;
    border-radius: 10px;
    border: var(--secondary) 1px solid;
    padding: 16px 0px 16px 16px;
    margin-bottom: 32px;
}
.flex-product img {
    width: 372px;
    height: 100%;
    margin: 0 auto;
}

</style>