import { createApp } from 'vue'
import VueGoogleMaps from '@fawmi/vue-google-maps'
import App from './App.vue'
import router from './router'
import store from './store'

import './assets/main.css'
import { onAuthStateChanged } from 'firebase/auth'
import { projectAuth } from './firebase/config'

let app

onAuthStateChanged(projectAuth, () => {
    if (!app) {
        app = createApp(App).use(store).use(router).use(VueGoogleMaps, {
            load: {
                key: '',
                language: 'ru'
            }
        }).mount('#app')
    }
})
