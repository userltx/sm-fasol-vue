<template>
  <section class='login content'>
  <div class="wrapper">
    <form class="left-side" @submit.prevent="handleSignup">
    <h1 class='title'>Регистрация</h1>
    <p class='subtitle'>Пожалуйста, введите ваши данные!</p>
    <p class='error' v-if='error'>{{error}}</p>
    <div class="InputCont">
      <input placeholder='Имя' type='text' v-model='displayName' required/>
      <img src="@/assets/svg/face.svg" alt="face" class='icon_input'>
    </div>
    <div class="InputCont">
      <input placeholder='Логин' type='email' v-model='login' required />
      <img src="@/assets/svg/mail.svg" alt="mail" class='icon_input'>
    </div>
    <div class="InputCont" style='margin-bottom: 45px;'>
      <input placeholder='Пароль' :type="isVisible ? 'text' :'password'" v-model='password' required />
      <img src="@/assets/svg/password.svg" alt="pass" class="icon_input">
      <img @click='changeVisible' :class='{unvisible: !isVisible}' src="@/assets/svg/visibility.svg" alt="visible" class='icon_visible'>
      <img @click='changeVisible' :class='{unvisible: isVisible}' src="@/assets/svg/visibility_off.svg" alt="unvisible" class='icon_visible'>
    </div>
    <div class="button">
      <button v-if='!isActive'>Зарегистрироваться</button> 
      <button v-else disabled>Загрузка</button>  
    </div>
    <div class="info">
      <p>
        Уже есть аккаунт?
      </p>
      <p>
        <router-link :to='{name: "login"}'>
        <span>Войди сейчас!</span>
        </router-link>
      </p>
    </div>
    </form>
  </div>
</section>
</template>

<script>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
export default {
    setup() {
        const login = ref('');
        const password = ref('');
        const displayName = ref('');
        const isVisible = ref(false);
        const isActive = ref(false)

        const store = useStore();
        const router = useRouter();

        const error = ref(null)
        const changeVisible = () => {
          isVisible.value = !isVisible.value
        }
        const handleSignup = async() => {
        try {
            isActive.value = true
            await store.dispatch('signup', {
            email: login.value, 
            password: password.value,
            displayName: displayName.value,
            role: 'user'
            })
        router.push('/')
        isActive.value = false
        }
        catch(err) {
            isActive.value = false;
            error.value = err.message
        }}

        return {
          changeVisible,
            isVisible,
            isActive,
            error,
            handleSignup,
            login,
            password,
            displayName
        }
    }

}
</script>

<style scoped>
.unvisible {
  display: none;
}
.class:disabled {
    opacity: .4
}
.title {
  margin-bottom: 10px;
}
button {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}
.login .subtitle {
  margin-bottom: 40px;
} 
.login {
  overflow-y: hidden;
  padding: 18vh 0 12vh 0;
  display: flex;
  align-items: center;
}
.info {
    display: flex;
    justify-content: space-between;
    padding-top: 34px;
}
.info span {
    cursor: pointer;
    color: var(--orange)
}
.InputCont {
    position: relative;
    margin-bottom: 26px;
    width: 100%;
}
.InputCont img {
  position: absolute;
  top: 8px;
}
.InputCont .icon_visible {
  right: 10px;
}
.InputCont .icon_input {
  left: 10px;
}
input::placeholder {
    color: gray;
}
.left-side {
    display: flex;
    flex-direction: column;
    max-width: 458px;
    margin: 0 auto;
}
</style>