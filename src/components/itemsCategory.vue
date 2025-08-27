<template>
  <section class="category">
    <div class="wrapper">
        <h1>Наши товары</h1>
        <div class="categories" v-if='categories'>
            
            <div @click='prop(item)' class="category_item" v-for='item in categories' :key="item.id">
                <div class="item_image">
                    <img :src="item.image" alt="categoryPhoto">
                </div>
                <h3 class='item_name'>{{item.name}}</h3>
            </div>
        </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
export default {
    props: ['categories'],
    setup() {
        const propItem = ref(null)
        const router = useRouter();
        const prop = (item) => {
            if (!item.forProp) {
                router.push('/catalog')
            }
            else {
                propItem.value = item.forProp.join('$')
                router.push({ name: 'catalogCat', params: { cat: propItem.value } })
            }
        }
        return {
            propItem,
            prop
        }
    }
}
</script>

<style scoped>
h1 {
    margin-bottom: 50px;
}
.categories {
    display: flex;
    justify-content: space-around;
}
.category_item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    width: 134px;
}
.item_name {
    text-align: center;
}
.item_image {
    overflow: hidden;
    position: relative;
    width: 72px;
    height: 72px;
    background: black;
    border-radius: 15px;
}
.item_image img {
    transform: translateX(-10px);
    max-width: 120%;
}
</style>