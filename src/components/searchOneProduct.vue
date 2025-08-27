<template>
  <div class="searchOneItem" @click.self='handleHide'>
    <div class="leftSide" @click='handleHide'>
    <img :src="item.image" alt="searchItemImage">
    <div class="itemText">
        <p>{{item.title}}</p>
        <div class="itemPrice" v-if='item.discountPrice'>
            <span class='discount'>{{item.discountPrice}}₽</span>
            <span class='price'>{{item.price}}₽</span>
        </div>
        <div class="itemPrice" v-else>
            <span class="discount">{{item.price}}₽</span>
        </div>
    </div>
    </div>
    <div class="rightSide" v-if='!inBasket.length'>
      <span @click='addToCart(1)'>+</span>
    </div>
    <div class="rightSide inBasket" v-else>
      <span @click='addToCart(-1)'>–</span>
      <span v-if='inBasket[0].amount'>{{inBasket[0].amount}} шт</span>
      <span v-else>1 шт</span>
      <span @click='addToCart(1)'>+</span>
    </div>

  </div>
</template>

<script>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

export default {
    props: ['item'],
    setup(props, {emit}) {
      const router = useRouter()
      const store = useStore();
    const handleHide = () => {
      router.push({name: "product", params: {id:props.item.id}})
      emit('customHide', true)
    }
    const addToCart = (num) => {
      store.dispatch('addToCart', {
        item: props.item,
        num: num
      })
    }
    const inBasket = computed(() => {
      if (store.state.cart) {
        return store.state.cart.filter(item => item.title == props.item.title)
      }
      else {
        return []
      }
    })
    
    return {
      handleHide,
      addToCart,
      inBasket
    }

  }

}
</script>

<style scoped>
.itemText p {
  width: 200px;
}
.searchOneItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.rightSide {
  margin-right: 20px;
  font-weight: 700;
  font-size: 24px;
}
.rightSide span {
  background: var(--green);
  border-radius: 50%;
  padding: 0px 9px;
  height: 30px;
  color: var(--purple)
}
.inBasket span {
  margin-right: 5px;
  border-radius: 15px;
  user-select: none;
}
.inBasket span:last-child {
  margin-right: 0px;
}
.leftSide {
    padding: 0px 8px;
    display: flex;
    height: 56px;
    cursor: pointer;
    margin: 12px 10px 12px 10px;
}
.searchOneItem img {
    position: initial;
    width: 56px;
    height: 56px;
    margin-right: 16px;
}
.discount {
    margin-right: 8px; 
}
.price {
    text-decoration: line-through;
    color: var(--secondary);
    text-decoration: line-through var(--orange);
}
</style>