<template>
  <section class="content order" v-if='$store.state.order'>
    <div class="wrapper">
        <h2>Оформление заказа</h2>
        <form @submit.prevent="makeOrder" class="mainMakeOrder">
            <div class="leftOrderSide">
                <p class='orderTitle'>Информация</p>
                <div class="input-cont">
                    <input type="text" v-model='nameOrder' placeholder='Имя' required>
                    <img src="@/assets/svg/face_input.svg" alt="faceInput">
                </div>
                <div class="input-cont">
                    <input type="text" v-model='mailOrder' placeholder='Почта' required>
                    <img src="@/assets/svg/email_input.svg" alt="emailInput">
                </div>
                <div class="input-cont">
                    <input type="tel" v-model='phoneOrder' placeholder='Телефон' required>
                    <img src="@/assets/svg/phone.svg" alt="phoneInput">
                </div>
                
                <textarea style="min-width: 150px;" placeholder="Комментарий" v-model='commentOrder'></textarea>
                <div class="checkbox-cont">
                    <div class="checkbox-one">
                        <input type="radio" name='pay' value='debit' v-model='payMethod'>
                        <span>Наличными</span>
                    </div>
                    <div class="checkbox-one">
                        <input type="radio" name='pay' value='card' v-model='payMethod'>
                        <span>Карточкой</span>
                    </div>
                </div>
                <div class="checkbox-cont">
                    <div class="checkbox-one">
                        <input type="radio" name='deliveryType' value='takeYourself' v-model='deliveryMethod'>
                        <span>Самовывоз</span>
                    </div>
                    <div class="checkbox-one">
                        <input type="radio" name='deliveryType' value='delivery' v-model='deliveryMethod'>
                        <span>Доставка</span>
                    </div>
                </div>
                <div style="margin-top: 15px;" v-if="deliveryMethod == 'delivery'" class="delivery-cont">
                    <div class="input-cont">
                        <input @input="getStreet" @blur="handleBlur" v-model="street" type="text" placeholder='Улица' required>
                        <img src="@/assets/svg/street.svg" alt="streetInput">
                        <SearchDeliveryData @getStreet="handleGetStreet" :searchArray="streetArray"/>
                    </div>
                    <div class="input-cont input-alot" style="display:flex">
                        <div class="input-cont">
                            <input @input="checkOnlyNumbersForHome" v-model="home" type="text" placeholder='Дом' maxlength="3" required>
                            <img src="@/assets/svg/home.svg" alt="homeInput">
                        </div>
                        <div class="input-cont">
                            <input type="text" @input="checkOnlyLetters" v-model="letter" placeholder='Литера' maxlength="1">
                            <img src="@/assets/svg/letter.svg" alt="letterInput">
                        </div>
                        <div class="input-cont">
                            <input @input="checkOnlyNumbersForFlat" v-model="flat" type="text" placeholder='Квартира' maxlength="3" required>
                            <img src="@/assets/svg/flat.svg" alt="flatInput">
                        </div>
                        
                    </div>
                    <select name="time" v-model="selectedTime" id="time-select">
                        <option v-if="isWorkTime" value="0">Самое ближайшее время</option>
                        <option v-for="hour in timeArray" :value=hour>{{ hour }}:00</option>
                    </select>
                    <p class="error" v-if="!isWorkTime">Вы заказываете в нерабочее время, доставка доступна со следующего дня!</p>
                </div>
            </div>
            <div class="rightOrderSide" v-if='$store.state.order.items'>
                <p class='orderTitle'>Цена</p>
                <div class="oneLine">
                    <span>{{$store.state.order.items.length}} товара ~{{$store.state.order.weight}} кг</span>
                    <span>{{$store.state.order.price}} ₽</span>
                </div>
                <div class="oneLine">
                    <span>Сборка</span>
                    <span>85 ₽</span>
                </div>
                <div v-if="deliveryMethod == 'delivery'" class="oneLine">
                    <span>Доставка</span>
                    <span>199 ₽</span>
                </div>
                <div class="oneLine all">
                    <span>Итого</span>
                    <span v-if="deliveryMethod == 'delivery'">{{$store.state.order.price + 85 + 199}} ₽</span>
                    <span v-else>{{$store.state.order.price + 85}} ₽</span>
                    
                </div>
                <button @click='makeOrder' v-if='!isComplete'>Заказать</button>
                <button disabled @click='makeOrder' v-if='isComplete'>Недоступно</button>
                <span class='warn'>Оплата происходит при получении.</span>
                <span class='error' v-if='error'>{{error}}</span>
            </div>
        </form>
    </div>
  </section>
  <section v-else class="content order">
    <div class="wrapper">
        <h2>Оформление заказа</h2>
        <p>Загрузка...</p>
    </div>
  </section>
</template>

<script>
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import SearchDeliveryData from '@/components/searchDeliveryData.vue';
import { onMounted, watch, computed, ref } from 'vue';
export default {
    setup() {
        const store = useStore();
        const payMethod = ref('');
        const deliveryMethod = ref(store.state.order.deliveryMethod);
        const nameOrder = ref(store.state.user.displayName);
        const mailOrder = ref(store.state.user.email);
        const commentOrder = ref('');
        const isComplete = ref(false);
        const router = useRouter();
        const error = ref('');
        const phoneOrder = ref("");
        const isWorkTime = ref(false)
        const flat = ref("");
        const street = ref('');
        const streetArray = ref([]);
        const home = ref('')
        const coordinates = ref([]);
        const selectedTime = ref('0')
        const letter = ref('')
        

        const currentTime = ref('')
        onMounted(() => {
            store.dispatch('getCollection', {
                coll: 'users',
                set: 'setUsers'
            })
            store.dispatch('getRole')
            setTimeout(() => {
                phoneOrder.value = store.state.number ? store.state.number : ''
                flat.value = store.state.address ? store.state.address.flat : ''
                street.value = store.state.address ? store.state.address.street : ''
                home.value = store.state.address ? store.state.address.home : ''
                letter.value = store.state.address ? store.state.address.letter : ''
            }, 100)
            currentTime.value = new Date()
            if (currentTime.value.getHours() <= 21 && currentTime.value.getHours() >= 8) {
                isWorkTime.value = true;
            }
            else {
                isWorkTime.value = false
            }
            const futureTime = new Date(currentTime.value.getFullYear(), currentTime.value.getMonth(), currentTime.value.getDate(), currentTime.value.getHours() + 1, 0, 0, 0)
            setTimeout(() => {
                currentTime.value = new Date();
            }, futureTime - currentTime.value)
        })


        
        watch(
            () => currentTime.value,
            (time) => {
            if (time.getHours() <= 21 && time.getHours() >= 8) {
                isWorkTime.value = true
            }
            else {
                isWorkTime.value = false;
                selectedTime.value = 9
            }
            setTimeout(() => {
                    currentTime.value = new Date()
                }, 3600 * 1000)
        }
        )
        const timeArray = computed(() => {
            let arr = []
            if (isWorkTime.value = true && typeof(currentTime.value) !== 'string') {
                for(let i = currentTime.value.getUTCHours() + 6; i <= 22; i++) {
                    arr.push(i)
                }
            }
            else {
                for(let i = 10; i <= 22; i++) {
                    arr.push(i)
                }
            }
            
            return arr
        })
        const handleBlur = () => {
            setTimeout(() => {
                streetArray.value = []
            }, 150)
        }

        const handleGetStreet = (e) => {
            street.value = e
            streetArray.value = []
        }

        const checkOnlyNumbersForHome = () => {
            if (!/^\d+$/.test(home.value)) {
				home.value = home.value.replace(/[^\d]/g, '');
			}
        }
        const checkOnlyNumbersForFlat = () => {
            if (!/^\d+$/.test(flat.value)) {
				flat.value = flat.value.replace(/[^\d]/g, '');
			}
        }
        const checkOnlyLetters = () => {
            letter.value = letter.value.replace(/[^А-Яа-яЁё]/g, '').toUpperCase();
        }


        const getStreet = async () => {
            if (!street.value) {
                streetArray.value = [];
                return;
            }
            const url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address";
            const token = "35e0f2cab5c7be71faa61c4a71713b46a90e62e2";
            let query = "самара " + street.value;
            streetArray.value = [];
            const options = {
                method: "POST",
                mode: "cors",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Token " + token
                },
                body: JSON.stringify({ query: query, count: 3 })
            };
            await fetch(url, options)
                .then(response => response.json())
                .then(result => {
                    error.value = ''
                result.suggestions.forEach(res => {
                    if (!streetArray.value.includes(res.data.street_with_type) && res.data.street_with_type !== null) {
                        streetArray.value.push(res.data.street_with_type);
                    }
                });
            })
                .catch(error => error.value = error);
        };

        const checkRealAddress = async() => {
            const url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address";
            const token = "35e0f2cab5c7be71faa61c4a71713b46a90e62e2";
            let query = "самара " + street.value + " д" + home.value + letter.value + " кв " + flat.value;
            console.log(query)
            try {
                const response = await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    },
                    body: JSON.stringify({ query, count: 1 })
                });
                const result = await response.json();
                if (!result.suggestions?.length) return false;
                if (result.suggestions[0].data.postal_code !== null && result.suggestions[0].data.street_with_type == street.value && result.suggestions[0].data.house == home.value + letter.value) {
                    coordinates.value.push(result.suggestions[0].data.geo_lat);
                    coordinates.value.push(result.suggestions[0].data.geo_lon);
                    return true;
                }
                else {
                    return false
                }
            }
            catch(err) {
                error.value = err.message;
                return false
            }
        }

        const makeOrder = async () => {
            isComplete.value = true;
            console.log(await checkRealAddress())
            if (await checkRealAddress() !== true) {
                error.value = "Введите корректный адрес";
                isComplete.value = false;
                return;
            }
            else {
                error.value = ""
            }
            try {
                if (nameOrder.value && mailOrder.value && phoneOrder.value && payMethod.value) {
                    const dateOrder = new Date();
                    let deliveryDetails
                    let conditionsDetails
                    if (deliveryMethod.value == 'delivery') {
                        deliveryDetails = {
                            method: deliveryMethod.value,
                            street: street.value,
                            home: home.value,
                            letter: letter.value,
                            flat: flat.value,
                            selectedTime: selectedTime.value,
                            coordinates: coordinates.value
                        }
                        conditionsDetails = {
                            collect: 85,
                            delivery: 199
                        }
                    }
                    else {
                        deliveryDetails = {
                            method: deliveryMethod.value,
                        }
                        conditionsDetails = {
                            collect: 85,
                            delivery: 0
                        }
                    }
                    await store.dispatch('addDb', {
                        coll: 'orders',
                        doc: {
                            name: nameOrder.value,
                            uid: store.state.user.uid,
                            phone: phoneOrder.value,
                            mail: mailOrder.value,
                            weight: store.state.order.weight,
                            price: store.state.order.price,
                            conditionsDetails: conditionsDetails,
                            data: store.state.order.items,
                            payMethod: payMethod.value,
                            delivery: deliveryDetails,
                            comment: commentOrder.value,
                            createdAt: dateOrder,
                            status: 'pending'
                        }
                    });
                    let editId = store.state.users.filter((user) => user.uid == store.state.user.uid)
                    await store.dispatch('updateDb', {
                        coll: 'users',
                        id: editId[0].id,
                        data: {
                            user: editId[0].uid,
                            role: editId[0].role,
                            street: street.value,
                            home: home.value, 
                            letter: letter.value,
                            flat: flat.value,
                            number: phoneOrder.value
                        },
                    })
                    error.value = "";
                    router.push('/');
                }
                else {
                    error.value = "Вы не всё заполнили!";
                }
            }
            catch (err) {
                error.value = 'Ошибка при оформлении заказа!';
                console.log(err.message);
            }
            isComplete.value = false;
        };
        return {
            error,
            payMethod,
            street,
            nameOrder,
            isComplete,
            makeOrder,
            home,
            flat,
            timeArray,
            currentTime,
            mailOrder,
            commentOrder,
            handleGetStreet,
            streetArray,
            phoneOrder,
            getStreet,
            checkOnlyNumbersForHome,
            checkOnlyNumbersForFlat,
            handleBlur,
            checkOnlyLetters,
            deliveryMethod,
            selectedTime,
            isWorkTime,
            letter
        };
    },
    components: { SearchDeliveryData }
}
</script>

<style scoped>
.input-alot .input-cont{
    margin-right: 20px;
}
.input-alot .input-cont:last-child {
    margin-right: 0px;
}
.warn {
    margin-top: 10px;
    font-size: 14px;
}
.input-cont {
    position: relative;
}
.input-cont img {
    position: absolute;
    top: 8px;
    left: 9px;
}
.checkbox-cont {
    display: flex;
    align-items: center;
    justify-content: space-around;
}
.checkbox-one {
    display: flex;
    align-items: center;
}

.orderTitle {
    font-weight: 700;
    font-size: 20px;
    margin-bottom: 20px;
}
.order {
    padding-top: 82px;
}
.mainMakeOrder {
    margin-top: 40px;
    display: flex;
    justify-content: center;
    align-items: flex-start;
}
.leftOrderSide {
    width: 400px;
    margin-right: 40px;
}
.leftOrderSide input {
    margin-bottom: 15px;
}
.checkbox-one input {
    width: 20px;
    margin-bottom: 0;
}
.leftOrderSide textarea {
    max-height: 100px;
    min-height: 60px;
    max-width: 100%;
    padding-left: 20px;
    margin-bottom: 15px;
}
.rightOrderSide {
    display: flex;
    flex-direction: column;
    width: 300px; 
}
.oneLine {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
}
.all {
    font-weight: 700;
}
#time-select {
    border: 1px solid var(--green);
    background: white;
    padding: 10px 15px;
    border-radius: 10px; 
}

/* #time-select option {
    background: white; 
} */
</style>