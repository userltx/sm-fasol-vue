<template>
  <section class='login content'>
  <div class="wrapper">
    <form class="left-side" @submit.prevent="handleSignup">
    <h1 class='title'>Регистрация работников</h1>
    <p class='subtitle'>Пожалуйста, введите данные!</p>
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
      <input placeholder='Пароль' type='password' v-model='password' required />
      <img src="@/assets/svg/password.svg" alt="pass" class="icon_input">
    </div>
    <div class="button">
      <button v-if='!isActive'>Зарегистрировать</button> 
      <button v-else disabled>Загрузка</button>  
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

        const isActive = ref(false)

        const store = useStore();
        const router = useRouter();

        const error = ref(null)

        const handleSignup = async() => {
        try {
            isActive.value = true
            await store.dispatch('signup', {
            email: login.value, 
            password: password.value,
            displayName: displayName.value,
            role: 'worker'
            })
        router.push('/')
        isActive.value = false
        }
        catch(err) {
            isActive.value = false;
            error.value = err.message
        }}

        return {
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
    left: 10px;
    top: 8px;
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