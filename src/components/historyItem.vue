<template>
    <div @click='toOrderItem' class="item">
        <div class="top-item">
            <span>{{item.data.length}} товара · {{item.weight}} кг</span>
            <span v-if="!item.conditionsDetails">{{item.price}} ₽</span>
            <span v-else>{{item.price + item.conditionsDetails.collect + item.conditionsDetails.delivery}} ₽</span>
        </div>
        <div class="main-item">
            <div class="main-item-left">
                <span class="itemData">{{convertedData}}</span>
                <div class="deliveryInfo" v-if="item.deliveryMethod !== 'takeYourself'">
                    <span v-if="item.delivery.selectedTime > 0">Доставка в {{ item.delivery.selectedTime }}:00</span>
                    <span v-if="item.delivery.selectedTime == 0">Доставка в ближайшее время</span>
                </div>
                <span class="itemId">{{item.id}}</span>
            </div>
            <div class="main-item-right">
                <span v-if='item.status == "pending"' style="color: orange">В сборе</span>
                <span v-if='item.status == "complete"' style="color: blue">Выполнено</span>
                <span v-if='item.status == "cancel"' style="color: #ff4040">Отмена</span>
                <span v-if='item.status == "collected" && (item.deliveryMethod == "takeYourself" || item.delivery?.method == "takeYourself")' style="color: green">Собран</span>
                <span v-if='item.status == "collected" && (item.deliveryMethod == "delivery" || item.delivery?.method == "delivery")' style="color: green">Собран и передан в доставку</span>
            </div>
        </div>
        <div class="bottom-item">
            <div class="bottom-item-left">
                <div class="bottom-item-image" v-for='one in item.data' :key='one.title'>
                <img :src="one.image" alt="historyImage">
                </div>
            </div>
            <div class="btns">
                <span v-if='error' class='error'>{{error}}</span>
                <button v-if='item.status == "pending"' style='background-color: #ff4040' @click.stop='changeStatus("cancel")'>Отменить заказ</button>
                <button @click.stop='toOrder' v-if='$store.state.role == "user"'>Повторить заказ</button>
                <button v-if='$store.state.role == "worker" && item.status == "pending"' @click.stop='changeStatus("collected")'>Подтвердить сборку</button>
                <button v-if='$store.state.role == "worker" && item.status == "collected"' @click.stop='changeStatus("complete")'>Подтвердить передачу</button>
            </div>
        </div>
    </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
export default {
    props: ['item'],
    setup(props) {
        const store = useStore();
        const router = useRouter()
        const error = ref('')
        const toOrder = () => {
            let actualPrice = 0;
            store.dispatch('getCollection', {
                coll: 'sells',
                set: 'setSells'
            })
            props.item.data.forEach(item => {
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
                })
            })
            store.dispatch('toOrder', {
                price: actualPrice,
                deliveryMethod: 'takeYourself',
                weight: props.item.weight,
                items: props.item.data,
                router: router
            })
        }
        const changeStatus = async(status) => {
            try {
                await store.dispatch('updateDb', {
                    coll: 'orders',
                    id: props.item.id,
                    data: {
                        status: status
                    }
                })
            error.value = ''
            }
            catch(err) {
                error.value = "Проблема с отменой заказа. Попробуйте позже!"
                console.log(err.message)

            }
        }
        const convertedData = computed(() => {
            if (props.item.createdAt.seconds && props.item.createdAt.nanoseconds) {
                const milliseconds = 
                    props.item.createdAt.seconds * 1000 + 
                    props.item.createdAt.nanoseconds / 1000000;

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
        const toOrderItem = () => {
            router.push({name: 'historyOne', params: {id: props.item.id}})
        }
        return {
            changeStatus,
            toOrder,
            toOrderItem,
            error,
            convertedData
        }
    }

}
</script>

<style scoped>
.error {
    margin-right: 15px;
    font-weight: 700;
    font-size: 16px;
}
.btns button {
    margin-right: 15px;
}
.btns button:last-child {
    margin-right: 0;
}
.main-item-right {
    font-weight: 700;
    opacity: .7;
}
.bottom-item button {
    color: white;
    background: var(--orange);
    font-weight: 700;
    font-size: 18px;
}
.bottom-item-left {
    display: flex;
}
.bottom-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 20px;
}

.bottom-item-image {
    margin-right: 20px;
}
.bottom-item-image:last-child {
    margin-right: 0px;
}
.bottom-item-image img {
    max-width: 80px;
}
.main-item {
    margin-top: 10px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--secondary);
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.main-item-left {
    display: flex;
    flex-direction: column;
    line-height: 1.5;
    font-size: 18px;
}
.deliveryInfo span {
    font-weight: 700;
}
.main-item-left .itemData {
    font-weight: 700;
}
.main-item-left .itemId {
    opacity: .6;
}
.top-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
}
.top-item span:first-child {
    opacity: .7;
}
.top-item span:last-child {
    font-weight: 700;
    font-size: 18px;
}
</style>