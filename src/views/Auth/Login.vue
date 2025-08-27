<template>
<section class='login content'>
  <div class="wrapper">
    <form class="left-side" @submit.prevent="handleLogin">
    <h1 class='title'>Авторизация</h1>
    <p class='subtitle'>Пожалуйста, введите ваши данные!</p>
    <p class='error' v-if='error'>{{error}}</p>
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
      <button v-if='!isActive'>Войти</button> 
      <button v-else disabled>Загрузка</button> 
    </div>
    <div class="info">
      <p>
        Ещё нет аккаунта?
      </p>
      <p>
        <router-link :to='{name: "register"}'>
        <span>Зарегистрируйся сейчас!</span>
        </router-link>
      </p>
    </div>
    </form>
  </div>
</section>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
export default {
    setup() {
        const error = ref(null)
        const login = ref('');
        const password = ref('');
        const isVisible = ref(false);
        const isActive = ref(false)

        const router = useRouter();
        const store = useStore();

         const changeVisible = () => {
          isVisible.value = !isVisible.value
        }
        const handleLogin = async() => {
          isActive.value = true
          try {
            await store.dispatch('loginFunc', {
            email: login.value,
            password: password.value
          })
          router.push('/')
          error.value = null;
          isActive.value = false
        }
        catch(err) {
          isActive.value = false;
          console.log(err.message)
          error.value = 'Ошибка авторизации!';
        }}
        return {
            isVisible,
            changeVisible,
            isActive,
            error,
            login,
            password,
            handleLogin
        }
    }

}
</script>

<style scoped>
.unvisible {
  display: none;
}
button:disabled {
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
button img {
    margin-left: 10px;
    width: 13px;
}
.login .subtitle {
  margin-bottom: 40px;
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