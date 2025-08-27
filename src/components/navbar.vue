<template>
<header @click.self='hideSearch' class="navbar">
  <div class="wrapper">
    <div class="flex-cont" @click.self='hideSearch'>
    <div class="logo-cont" @click='hideSearch'>
        <router-link to="/">
        <img src="@/assets/images/logo.png" alt="logo">
        </router-link>
        <router-link to="/catalog">
        <div class="catalog-cont">
            <img src="@/assets/svg/catalog.svg" alt="catalog">
            <p>Каталог</p>
        </div>
        </router-link>
    </div>
    <div class="search-cont">
        <img src="@/assets/svg/search.svg" alt="searchIcon">
        <input :class='{searchBorder: $store.state.isSearching}' @click='showSearch' type="text" placeholder="Искать товары" v-model='searchQ'>
        <div class="searchFullCont">
            <SearchItems @customHide='handleHide' :search="searchQ"/>
        </div>
    </div>
    <div class="icons-cont" @click='hideSearch'>
        <img @click='$router.push("/admin")' v-if='(checkingRole == "admin")' src="@/assets/svg/admin_panel.svg" alt="adminPanel">
        <img @click='$router.push("/orderswork")' v-if='(checkingRole == "worker")' src="@/assets/svg/orderWork.svg" alt="orderWork">
        <img @click='$router.push("/history")' v-if='(checkingRole == "user")' src="@/assets/svg/history.svg" alt="historyNav">
        <img @click='showBasket' v-if='(checkingRole == "user" || checkingRole == false)' src="@/assets/svg/shop_basket.svg" alt="basketShop">
        <router-link v-if='!$store.state.user'  to='/auth/login'>
            <img src="@/assets/svg/acc.svg" alt="userAcc">
        </router-link>
        <img @click='logout' v-else src="@/assets/svg/logout.svg" alt="userLogout">
    </div>
  </div>
    <Basket @closeBasket='showBasket' :class='{activeBasket: isBasket}'/>
  </div>
  <div @click='hideOverlay' class="overlay" :class='{activeOverlaySearch: $store.state.isSearching, activeOverlayBasket: $store.state.isBasket}'></div>
  </header>
</template>

<script>
import { watch, ref, computed } from 'vue';
import SearchItems from './searchItems.vue';
import Basket from './basket.vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
export default {
    props: ['nsearch'],
    components: {
        SearchItems,
        Basket
    },
    setup(props, {emit}) {
        const searchQ = ref('');
        const store = useStore();
        const router = useRouter()
        const isBasket = ref(false)
        const error = ref(null)
        const hideOverlay = (e) => {
            if (store.state.isSearching == true) {
                store.commit('setIsSearching', false)
                document.body.classList.remove('no-scroll')
                searchQ.value = ''
            }
            else if (e.target.classList == 'overlay activeOverlayBasket') {
                store.commit('setIsBasket', false)
                document.body.classList.remove('no-scroll')
                isBasket.value = false
            }
        }
        const handleHide = (e) => {
            store.commit('setIsSearching', false)
            document.body.classList.remove('no-scroll')
            searchQ.value = ''
        }
        const logout = async() => {
            try {
                router.push('/')
                await store.dispatch('logout')
            }
            catch(err) {
                error.value = err.message
                console.log(err.message)
            }
        }
        const checkingRole = computed(() => {
            if (store.state.user && store.state.users) {
                const currentUser = store.state.users.find(user => user.uid === store.state.user.uid);
                if (currentUser) {
                    if (currentUser.role === 'admin') {
                        store.commit('setRole', 'admin')
                        return 'admin'
                        
                    }
                    else if (currentUser.role === 'worker') {
                        store.commit('setRole', 'worker')
                        return 'worker'
                    }
                    else {
                        store.commit('setRole', 'user')
                        return 'user'
                    }
                }
                store.commit('setRole', 'user')
                return 'user'
            }
            else {
                return false
            }
        })
        const showBasket = () => {
            isBasket.value = !isBasket.value
            document.body.classList.toggle('no-scroll');
            store.commit('setIsBasket', !store.state.isBasket);
        }
        watch(searchQ, (newValue) => {
        if (newValue) { 
            store.commit('setIsSearching', true);
            document.body.classList.add('no-scroll');
        } else { 
            store.commit('setIsSearching', false);
            document.body.classList.remove('no-scroll');
        }
        });
        return {
            logout,
            showBasket,
            handleHide,
            searchQ,
            isBasket,
            hideOverlay,
            checkingRole
        }
    }
}
</script>

<style>
.openBasket {
    position: absolute;
    right: -85%;
    top: 0px;
    opacity: 1;
    transition: .5s;
    z-index: 9999;
}
.activeBasket {
    right: 0%;
    opacity: 1;
}
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); 
  display: none;
}
.activeOverlaySearch {
    display: block;
    z-index: 99;
}
.activeOverlayBasket {
    display: block;
    z-index: 999;
}
.no-scroll {
  overflow: hidden;
}
.navbar {
    background: white;
    position:fixed;
    width: 100%;
    margin: 0 auto;
    padding: 15px 0px 13px 0px;
    top: 0;
    z-index: 99;
}
    .flex-cont {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .logo-cont {
        display: flex;
        align-items: center;
    }
    .catalog-cont {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: var(--green);
        padding: 3px 15px;
        border-radius: 12px;
        cursor: pointer;
        user-select: none;
    }
    .catalog-cont p {
        color: var(--purple);
        font-weight: 500;
    }
    .logo-cont img {
        max-height: 48px; 
        margin-right: 30px;
        cursor: pointer;
        user-select: none;
    }
    .catalog-cont img {
        margin-right: 0;
    }
    .search-cont {
        position: relative;
        z-index: 999;
    } 
    .searchBorder {
        border-radius: 12px 12px 0px 0px;
    }
    .search-cont img {
        user-select: none;
    }
    .search-cont input {
        position: static;
        width: 500px;
        height: 51px;
    }
    .searchFullCont {
        width: 500px;
        position: absolute;
        background: white;
        border-radius: 0px 0px 12px 12px;
    }
    .search-cont img{
        position: absolute;
        top: 13px;
        left: 10px;
    }
    .icons-cont img, .catalog-cont img {
        cursor: pointer;
        width: 45px;
        transition: .2s
    }
    .icons-cont {
        max-height: 51px;
    }
    .icons-cont img {
        margin-right: 20px;
        background: var(--green);
        padding: 3px 15px;
        border-radius: 12px;
    }
    .icons-cont img:hover, .catalog-cont img:hover {
        opacity: .8;
    }
    .icons-cont img:last-child {
        margin-right: 0px;
    }
</style>