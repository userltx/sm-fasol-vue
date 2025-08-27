<template>
<router-link :to='{name: "product", params: {id:item.id}}'>
<div class="item-cont">
  <div class="item">
    <div class="photo">
      <img :src="item.image" alt="sellPhoto">
    </div>
    <div class="item_name">
      <h2>{{item.title}}</h2>
    </div>
    <div class="item_price discount" v-if='item.discountPrice'>
      <p>{{item.discountPrice}}₽<span class='unit'>/{{item.unit}}</span></p>
      <span class='oldPrice price'>{{item.price}}₽/{{item.unit}}</span>
    </div>
    <div class="item_price discount" v-else>
      <p>{{item.price}}₽<span class='unit'>/{{item.unit}}</span></p>
    </div>
  </div>
  </div>
</router-link>
</template>

<script>
export default {
  props: ['item']
}
</script>

<style scoped>
.item-cont {
  cursor: pointer;
  max-width: 265px;
  padding: 30px 10px 20px 10px;
  border: solid 1px var(--secondary);
  transition: .4s;
  margin-bottom: 20px;
}
.item-cont:hover {
  box-shadow: 0px 4px 9px var(--purple);
}
.item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.item_name h2 {
  font-size: 20px;
  line-height: 1.38;
  color: var(--primary);
  margin-bottom: 12px;
  height: 84px;
  text-align: center;
}
.photo {
  position: relative;
  width: 240px;
  height: 240px;
  overflow: hidden
}
.photo img {
  max-width: 100%;
}
.item_price {
  font-size: 28px;
  font-weight: 500;
}
.unit {
  font-weight: 300;
  color: var(--green);
}
.discount p  {
  margin-right: 16px;
}
.discount {
  display: flex;
}
.oldPrice {
  font-size: 16px;
}
.item_price p {
  color: var(--green);
}


</style>