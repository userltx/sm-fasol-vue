<template>
    <section class="historyOne content" v-if='item'>
        <div class="wrapper">
            <h1>Ваш заказ</h1>
            <MapWithMarkers v-if="(item[0]?.deliveryMethod == 'delivery' || item[0].delivery?.method == 'delivery') && item[0].status == 'collected'" :coordinates="item[0].delivery.coordinates" />
            <MapWithMarkers v-if="(item[0]?.deliveryMethod == 'delivery' || item[0].delivery?.method == 'delivery') && item[0].status == 'pending'" :coordinates=null />
            <MapWithMarkers v-if="(item[0]?.deliveryMethod == 'delivery' || item[0].delivery?.method == 'delivery') && (item[0].status == 'complete' || item[0].status == 'cancel')" :coordinates="item[0].delivery.coordinates" :status="item[0].status"/>
            <div class="main-historyOne" v-if='item[0]'>
            <div class="top-historyOne-left">
            <div class="top-historyOne">
                <span >{{convertedData}}</span>
                <div class="top-historyOne-status">
                    <span v-if='item[0].status == "pending"' style="color: orange">В сборе</span>
                    <span v-if='item[0].status == "complete"' style="color: blue">Выполнено</span>
                    <span v-if='item[0].status == "cancel"' style="color: red">Отмена</span>
                    <span v-if='item[0].status == "collected" && (item[0].deliveryMethod == "takeYourself" || item[0].delivery?.method == "takeYourself")' style="color: green">Собран</span>
                    <span v-if='item[0].status == "collected" && (item[0].deliveryMethod == "delivery" || item[0].delivery?.method == "delivery")' style="color: green">Собран и передан в доставку</span>
                </div>
            </div> 
            <div class="bottom-historyOne-conts">
                <div class="bottom-historyOne-cont" 
                @click='$router.push({name: "product", params: {id:item.id}})' 
                v-for='item in item[0].data' 
                :key='item.title'>
                    <div class="bottom-left">
                        <img :src="item.image" alt="itemHistoryOneImage">
                        <div class="bottom-text">
                            <p>{{item.title}}</p>
                            <span>{{item.weight}} кг</span>
                        </div>
                    </div>
                    <div class="bottom-info">
                        <span v-if='item.amount'>{{item.amount}} шт</span>
                        <span v-else>1 шт</span>
                        <span v-if='!item.discountPrice'>{{item.price}}₽</span>
                        <span v-else>{{item.discountPrice}} ₽</span>
                    </div>
                </div>
            </div>
            
            </div>
            <div class="top-historyOne-right">
                <div class="right-top">
                    <h3>Детали заказа</h3>
                    <span>{{item[0].id}}</span>
                </div>
                <div class="right-main">
                    <div class="right-main-item">
                        <span>Имя</span>
                        <span>{{item[0].name}}</span>
                    </div>
                    <div class="right-main-item">
                        <span>Почта</span>
                        <span>{{item[0].mail}}</span>
                    </div>
                    <div class="right-main-item">
                        <span>Телефон</span>
                        <span>{{item[0].phone}}</span>
                    </div>
                    <div class="right-main-item">
                        <span>Адрес</span>
                        <span>{{item[0].delivery.street + ", " + item[0].delivery.home + item[0].delivery?.letter + ", "  + item[0].delivery.flat}}</span>
                    </div>
                    <div class="right-main-item" v-if='!item[0].comment == ""'>
                        <span>Комментарий</span>
                        <span>{{item[0].comment}}</span>
                    </div>
                </div>
                <div class="right-bot">
                    <div class="right-bot-item">
                        <span>Продукты</span>
                        <span>{{item[0].price}} ₽</span>
                    </div>
                    <div class="right-bot-item">
                        <span>Сборка</span>
                        <span>{{item[0].conditionsDetails.collect}} ₽</span>
                    </div>
                    <div v-if="item[0].conditionsDetails.delivery" class="right-bot-item">
                        <span>Доставка</span>
                        <span>{{item[0].conditionsDetails.delivery}} ₽</span>
                    </div>
                    <div class="right-bot-item finalPrice">
                        <span>Итого</span>
                        <span>{{item[0].price + item[0].conditionsDetails.collect + item[0].conditionsDetails.delivery}} ₽</span>
                    </div>
                    <div class="right-bot-item">
                        <span>Оплата</span>
                        <span v-if='item[0].payMethod == "debit"'>Наличными</span>
                        <span v-else>Картой</span>
                    </div>
                    <div v-if="item[0].delivery" class="right-bot-item">
                        <span>Вид получения</span>
                        <span v-if='item[0].delivery.method == "delivery"'>Доставка</span>
                        <span v-else>Самовывоз</span>
                    </div>
                    <button @click='toOrder' v-if='$store.state.role == "user"'>Повторить</button>
                    <button v-if='item[0].status == "pending"' @click='cancelOrder' style='background-color: #ff4040; color: white; margin-bottom: 15px;'>Отменить</button>
                    <span class='error'>{{error}}</span>
                </div>
            </div>
            </div>
        </div>
    </section>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import MapWithMarkers from '@/components/mapWithMarkers.vue'
import { useStore } from 'vuex'
export default {
    components: {
        MapWithMarkers
    },
    props: ['item'],
    setup(props) {
        const store = useStore()
        const router = useRouter()
        const error = ref('');
        
        const toOrder = () => {
            let actualPrice = 0;
            store.dispatch('getCollection', {
                coll: 'sells',
                set: 'setSells'
            })
            props.item[0].data.forEach(item => {
                store.state.sells.forEach(sell => {
                    if (sell.id == item.id) {
                        let amount = 0
                        if (!item.amount) {
                            amount = 1
                        }
                        else {
                            amount = item.amount
                        }
                        if (sell.discountPrice > 0) {
                            actualPrice += (sell.discountPrice * amount);
                        }
                        else {
                            actualPrice += (sell.price * amount);
                        }
                    }
                    console.log(actualPrice, sell.title)
                })
            })
            store.dispatch('toOrder', {
                price: actualPrice,
                deliveryMethod: 'takeYourself',
                weight: props.item[0].weight,
                items: props.item[0].data,
                router: router
            })
        }
        const cancelOrder = async() => {
            try {
                await store.dispatch('updateDb', {
                coll: 'orders',
                id: props.item[0].id,
                data: {
                    status: 'cancel'
                }
            })
            
            error.value = ''
            }
            catch(err) {
                error.value = "Проблема с отменой заказа. Попробуйте позже!"
            }
            
        }
        const convertedData = computed(() => {
                if (props.item[0].createdAt.seconds && props.item[0].createdAt.nanoseconds) {
                const milliseconds = 
                    props.item[0].createdAt.seconds * 1000 + 
                    props.item[0].createdAt.nanoseconds / 1000000;

                const formatter = new Intl.DateTimeFormat('ru-RU', {
                    day: 'numeric',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'Europe/Samara'
                });

                const formattedDate = formatter.format(new Date(milliseconds)).replace(' в', ','); 

                return formattedDate
            }  
        })
        return {
            toOrder,
            cancelOrder,
            error,
            convertedData
        }
    }

}
</script>

<style scoped>
.error {
    font-weight: 700;
}
button {
    margin-top: 20px;
    width: 100%;
    padding: 15px 0px;
    font-size: 18px;
    font-weight: 700;
}
.right-bot-item {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    
}
.right-bot-item span {
    color: gray
}
.finalPrice {
    font-weight: 700;
    font-size: 20px;
}
.finalPrice span {
    color: black;
}
.right-top {
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.right-top span:last-child {
    color: gray;
}
.right-main-item {
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid var(--secondary);
}
.right-main-item span:first-child {
    margin-top: 10px;
    font-size: 14px;
    color: gray;
    margin-bottom: 5px;
}
.right-main-item span:last-child {
    margin-bottom: 10px;
}
.main-historyOne {
    display: flex;
}
.bottom-left {
    display: flex;
}
.top-historyOne-left {
    flex: 2;
}
.top-historyOne-right {
    flex: 1;
    margin-left: 40px;
}
img {
    max-width: 110px;
    margin-right: 30px;
}
.top-historyOne-status {
    font-weight: 700;
}
.top-historyOne {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 30px;
}
.bottom-historyOne-conts {
    display: flex;
    flex-direction: column;
}
.bottom-historyOne-cont {
    padding: 15px 25px;
    border-radius: 12px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
    transition: .15s
}
.bottom-historyOne-cont:hover {
    background-color: var(--secondary);
    cursor: pointer;
}
.bottom-text {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.bottom-text p {
    margin-top: 10px;
    font-weight: 700;
    font-size: 18px;
}
.bottom-text span {
    margin-bottom: 10px;
}
.bottom-info span:first-child {
    flex: 1 1;
    margin-right: 100px;
}
.bottom-info span:last-child {
    width: 100px;
    text-align: right;
}
.bottom-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.bottom-text span, .bottom-info span:first-child {
    font-size: 14px;
    color: gray
}

</style>