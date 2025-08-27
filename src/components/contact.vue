<template>
  <section class="contact">
    <div class="wrapper">
        <h1>Контактная форма</h1>
        <div class="form-cont">
            <form @submit.prevent="sendRequest">
                <div class="input-cont">
                    <img src="@/assets/svg/face_input.svg" alt="faceInput">
                    <input type="text" placeholder="Ваше имя" v-model='nameQ' required>
                </div>
                <div class="input-cont">
                    <img src="@/assets/svg/email_input.svg" alt="emailInput">
                    <input type="text" placeholder="Ваша почта" v-model='mailQ' required>
                </div>
                <textarea placeholder="Ваше сообщение" v-model='messageQ' required></textarea>
                <p class='error'>{{error}}</p>
                <button>Отправить!</button>            
            </form>
        </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useStore } from 'vuex'

export default {
    setup() {
        const nameQ = ref('')
        const mailQ = ref('')
        const messageQ = ref('')

        const error = ref(null);

        const store = useStore();

        const contactReq = ref(null);
        
        const sendRequest = async() => {
            contactReq.value = {
                name: nameQ.value,
                mail: mailQ.value,
                message: messageQ.value  
        }
        try {
            await store.dispatch('addDb', {
            coll: 'contacts',
            doc: contactReq.value
        })
        nameQ.value = ''
        mailQ.value = ''
        messageQ.value = ''
        }
        catch(err) {
            error.value = 'У вас ошибка при отправке запроса!'
            console.log(err)
        }
        
        }
        return {
            sendRequest,
            error,
            nameQ,
            mailQ,
            messageQ
        }
    }

}
</script>

<style scoped>
.form-cont {
    display: flex;
    justify-content: center;
    align-items: center;
}
.input-cont {
    position: relative;
}
.form-cont textarea {
    max-height: 100px;
    min-height: 60px;
    padding-left: 20px;
}
.form-cont input, .form-cont textarea {
    border: 1px solid var(--green);
    max-width: 450px;
    width: 450px;
    margin-bottom: 30px;
}
.input-cont img {
    position: absolute;
    top: 7px;
    left: 10px;
}
button {
    width: 100%;
    margin: 0 auto;
}
</style>