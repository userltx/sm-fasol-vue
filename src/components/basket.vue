<template>
  <div class="openBasket" v-if='cartItems && cartItems.length > 0'>
    <div class="mainBasketCont">
    <div class="topBasket">
      <span class='basketText'>КОРЗИНА</span>
      <span @click='closeBasket' class='basketText close'>✕</span>
    </div>
    <div class="shortInfo">
        <div class="siLeft" v-if='cartItems'>
            <span>{{cartItems.length}} товара ~{{weightAll}} кг</span>
        </div>
        <div class="siRight">
            <span @click='deleteAll'>Удалить все</span>
        </div>
    </div>
    <div class='mainInfo'>
      <div class="cardInfo" v-for='item in cartItems' :key='item.title'>
        <div class="imageTextCont">
        <img :src="item.image" alt="itemCartPhoto">
        <div class="textCont">
          <div class="textContMain">
            <p>{{item.title}}</p>
            <span class='textContUnit'>{{item.quantity}} {{item.unit}}</span>
          </div>
          <div class="amountCont">
            <span @click='changeMath(item, -1)' class='math'>–</span>
            <span v-if='item.amount'>{{item.amount}} шт</span>
            <span v-else>1 шт</span>
            <span @click='changeMath(item, 1)' class='math'>+</span>
          </div>
        </div>
        </div>
        <div class="priceCont" v-if='item.discountPrice'>
          <span class='price' v-if='item.amount > 1'>1 шт - {{item.discountPrice}}₽</span>
          <span class='discount' v-if='item.amount'>{{item.discountPrice * item.amount}}₽</span>
          <span class='discount' v-else>{{item.discountPrice}}₽</span>
        </div>
        <div class="priceCont" v-else>
          <span class='price' v-if='item.amount > 1'>1 шт - {{item.price}}₽</span>
          <span class='discount' v-if='item.amount'>{{item.price * item.amount}}₽</span>
          <span class='discount' v-else>{{item.price}}₽</span>
        </div>
      </div>
      
    </div>
    <div class="finalPrice">
      <span>{{priceAll}}₽</span>
      <button v-if='!getUser' @click='toOrder' disabled>Авторизуйтесь</button>
      <button v-else @click='toOrder'>К оформлению</button>
    </div>
    </div>
  </div>
  <div class="openBasket" v-else>
    <div class="emptyWarn">
      <img src="@/assets/images/emptyCart.png" alt="emptyShopCart">
      <p>В корзине пусто</p>
      <span>Выберите что-нибудь из наших продуктов, чтобы оформить заказ</span>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, reactive, ref } from 'vue';
import { useStore } from 'vuex'
import { useRouter } from 'vue-router';

export default {
  setup(props, {emit}) {
    const store = useStore();
    const router = useRouter()
    const cartItems = computed(() => {
      if (store.state.cart && store.state.cart.length > 0) {
        if (store.state.cart[0].image) {
          return store.state.cart
        }
        else {
          return []
        }
      }
      else {
        return []
      }
    })
    const weightAll = computed(() => {
      const weightOne = ref(null)
      if (cartItems.value.length > 0) {
        cartItems.value.forEach(item => {
          if (item.amount) {
            weightOne.value += item.weight * item.amount
          }
          else {
            weightOne.value += item.weight * 1
          }
          
        })
        return Math.round(weightOne.value * 10) / 10
      }

    })
    const priceAll = computed(() => {
      const priceOne = ref(null)
      if (cartItems.value.length > 0) {
        cartItems.value.forEach(item => {
          if (item.discountPrice > 0 && item.amount) {
            priceOne.value += item.discountPrice * item.amount
          }
          else if (item.discountPrice > 0 && !item.amount) {
            priceOne.value += item.discountPrice * 1
          }
          else if (item.discountPrice == 0 && item.amount) {
            priceOne.value += item.price * item.amount
          }
          else if (item.discountPrice == 0 && !item.amount) {
            priceOne.value += item.price * 1
          }
          
        })
        return Math.round(priceOne.value * 10) / 10
      }

    })
    const changeMath = (item, num) => {
      store.dispatch('addToCart', {
        item: item,
        num: num
      })
    }
    const toOrder = () => {
      store.dispatch('toOrder', {
        price: priceAll.value,
        deliveryMethod: 'takeYourself',
        weight: weightAll.value,
        items: cartItems.value,
        router: router
      })
    }
    const getCartData = () => {
      store.dispatch('getBasket')
    }
    onMounted(getCartData)
    const deleteAll = () => {
      store.state.cart = null;
      window.localStorage.setItem('cart', JSON.stringify([]))
    }
    const closeBasket = () => {
      emit('closeBasket', true)
    }
    const getUser = computed(() => {
      if (store.state.user) {
        return true
      }
      else false
    })
    return {
      getUser,
      priceAll,
      cartItems,
      deleteAll,
      changeMath,
      weightAll,
      toOrder,
      closeBasket
    }
  }
  

}
</script>

<style scoped>
button {
  margin-right: 20px;
  padding: 15px 30px;
  font-size: 18px;
}
.mainBasketCont {
  position: relative;
  height: calc(100% - 30px);
}
.mainInfo {
  max-height: calc(100vh - 210px);
  overflow-y: auto;
  padding: 0px 15px 0px 15px;
}
::-webkit-scrollbar {
  width: 7px;
  margin-right: 5px;
}
::-webkit-scrollbar-thumb {
    background: var(--purple);
    border-radius: 5px;
}
.finalPrice {
  position: absolute;
  bottom: 0;
  margin-top: 30px;
  border: 1px solid var(--secondary);
  padding: 20px 0px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  font-size: 24px;
}
.finalPrice span:first-child {
  margin-left: 20px;
}
.emptyWarn {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  height: 100%;
}
.emptyWarn img {
  max-width: 90px;
}
.emptyWarn p {
  margin: 20px 0px;
  font-weight: 700;
  font-size: 20px;
}
.emptyWarn span {
  text-align: center;
  line-height: 1.5;
  max-width: 300px;
}
.close, .math {
  cursor: pointer;
  user-select: none;
}
.topBasket {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 15px 0px 15px;
}
.basketText {
  font-weight: 700;
  font-size: 20px;
}
.siRight {
  cursor: pointer;
  text-decoration: underline;
  
}
.openBasket {
  width: 480px;
  height: 100vh;
  background: white;
}
.imageTextCont {
  display: flex;
}
.textContUnit {
  color: var(--secondary);
  font-weight: 300;
  font-size: 14px;
}
.textCont {
  display: flex;
  margin-left: 12px;
  flex-direction: column;
  justify-content: space-between;
}
.amountCont {
  font-size: 18px;
  font-weight: 700;
}
.amountCont span {
  margin-right: 5px;
  border: 1px solid var(--secondary);
  border-radius: 15px;
  padding: 0px 8px;
}
.shortInfo {
  display: flex;
  margin-top: 15px;
  justify-content: space-between;
  margin-bottom: 30px;
  padding: 0px 15px 0px 15px;
}
.cardInfo {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 10px;
  
}
.discount {
  font-size: 24px;
}
.cardInfo img {
  max-width: 85px;
}
.priceCont {
  display:flex;
  flex-direction: column;
  align-items: flex-end;
}
.price {
  text-decoration: none;
}
</style>