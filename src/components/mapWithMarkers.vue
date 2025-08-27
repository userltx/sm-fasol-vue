<template>
    <div class="mapCont" v-if="urlRoute">
      <img class="mapYandex" :src=urlRoute alt="mapRouteUrl">
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
const props = defineProps(['coordinates', 'status']);
const error = ref('')
const urlRoute = ref('')

onMounted(() => {
  buildYandexStaticMapUrl('15a256bf-fe85-41e7-b7f8-5798464051a6', props.coordinates)
})
const buildYandexStaticMapUrl = (apiKey, coordinates) => {
  let url;
  if (coordinates == null && !props.status) {
    url = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=50.225187,53.295175,round&spn=0.03,0.03&size=650,350&style=elements:geometry|stylers.hue:714993~elements:label.icon|stylers.hue:714993~elements:label.text.fill|stylers.color:714993&apikey=${apiKey}`
  }
  else if(coordinates && props.status) {
    url = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=${coordinates[1]},${coordinates[0]},home&spn=0.03,0.03&size=650,350&style=elements:geometry|stylers.hue:714993~elements:label.icon|stylers.hue:714993~elements:label.text.fill|stylers.color:714993&apikey=${apiKey}`
  }
  else {
    url = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=50.225187,53.295175,round~${coordinates[1]},${coordinates[0]},home&size=650,350&style=elements:geometry|stylers.hue:714993~elements:label.icon|stylers.hue:714993~elements:label.text.fill|stylers.color:714993&apikey=${apiKey}`
  }
  urlRoute.value = url
}
</script>

<style>
  .mapCont {
    width: 100%;
    margin-bottom: 40px;
  }
  .mapYandex {
    border-radius: 20px;
    display: flex;
    justify-content: center;
    margin: 0 auto;
  }
</style>