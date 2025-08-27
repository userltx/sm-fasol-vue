<template>
  <footer class="footer-cont">
    <div class="wrapper">
        <div class="contactInfo">
            <h2>Основная информация</h2>
            <p class='info'>
            магазин: <strong>"Фасоль"</strong><br>
            телефон: <strong>8-800-700-10-77</strong><br>
            главный адрес: <strong>г. Москва, муниципальный округ Отрадное, ул. БЕСТУЖЕВЫХ, д. 1А</strong>
            </p>
            <p class='right'>© METRO Cash and Carry Russia, 2024.</p>
        </div>
        <div class="socialNet">

        </div>
    </div>
  </footer>
</template>

<script>
export default {

}
</script>

<style scoped>
footer {
    margin-top: 50px;
    height: calc(100% - 10px);
    background-color: var(--green)
}

h2 {
    padding-top: 25px;
    padding-bottom: 15px;
}
.info {
    line-height: 2;
    margin-bottom: 15px;
}
.right {
    padding-bottom: 15px;
}
</style>