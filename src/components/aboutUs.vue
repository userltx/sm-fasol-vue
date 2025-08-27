<template>
<section class="aboutUs">
  <div class="wrapper">
    <div class="about-flex">
    <div class="about-text">
        <h1>О нас</h1>
        <p>«Фасоль» – это сеть продуктовых магазинов формата «у дома». Магазины современного формата, расположенные в шаговой доступности от дома, являются франчайзинговым проектом компании Метро Кэш энд Керри, которая на данный момент объединяет под единым брендом более 1500 магазинов независимых предпринимателей по всей России. Мы ценим наших покупателей, поэтому экономим не только ваши деньги, но и время. Удобство расположения товарных категорий позволит вам экономить время для главного. Все быстро, просто, а главное рядом с домом!</p>
    </div>
    <div class="about-photo">
        <img src="@/assets/images/aboutPhoto.jpg" alt="abPhoto">
    </div>
    </div>
  </div>
  </section>
</template>

<script>
export default {

}
</script>

<style>
.about-flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.about-photo {
    height:400px;
    overflow: hidden;
    border-radius: 30px;
    position: relative;
}
.about-photo img {
    max-width: 100%;
    transform: scale(1.2);
}
.about-text p {
    margin-right: 70px; 
    width: 500px;
    line-height: 1.5;
    text-align: justify;
}
.about-text h1 {
    font-size: 32px;
    margin-bottom: 30px;
}
</style>