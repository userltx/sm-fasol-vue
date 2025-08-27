<template>
<main class="content">
  <AboutUs/>
  <Category :categories="categories"/>
  <News :sells='sells'/>
  <Scroll/>
  <Discounts :sells='sells'/>
  <Contact />
</main>
</template>

<script>
import AboutUs from '@/components/aboutUs.vue'
import Category from '@/components/itemsCategory.vue'
import News from '@/components/news.vue'
import Scroll from '@/components/scroll.vue'
import Discounts from '@/components/discounts.vue'
import Contact from '@/components/contact.vue'
import { useStore } from 'vuex'
import { computed, onMounted, ref } from 'vue'
export default {
  components: {
    AboutUs,
    Category,
    News,
    Scroll,
    Discounts,
    Contact
  },
  setup() {
    const store = useStore();
    const getData = async() => {
        if (store.state.categories == null) {
          await store.dispatch('getCollection', {
            coll: 'categories', 
            set: 'setCategories'
        })
        }
        if (store.state.sells == null) {
          await store.dispatch('getCollection', {
          coll: 'sells',
          set: 'setSells'
        })
        }
    }
    onMounted(getData);
    const categories = computed(() => store.state.categories);
    const sells = computed(() => store.state.sells);
    return {
      categories,
      sells
    }
  }

}
</script>

<style>
.category, .newsSells {
  padding-top: 50px;
}
.scroll-cont {
  margin-top: 80px;
  margin-bottom: 80px;
}
.discountSells {
  margin-bottom: 50px;
}
</style>