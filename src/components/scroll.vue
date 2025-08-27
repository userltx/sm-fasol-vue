<template>
  <div class="scroll-cont">
    <div class="scroll-item">
        <img src="@/assets/images/logo.png" alt="scrollLogo">
        <h1>ГАРАНТИЯ КАЧЕСТВА 100%</h1>
    </div>
    <div class="scroll-item">
        <img src="@/assets/images/logo.png" alt="scrollLogo">
        <h1>ГАРАНТИЯ КАЧЕСТВА 100%</h1>
    </div>
    <div class="scroll-item">
        <img src="@/assets/images/logo.png" alt="scrollLogo">
        <h1>ГАРАНТИЯ КАЧЕСТВА 100%</h1>
    </div>
    <div class="scroll-item">
        <img src="@/assets/images/logo.png" alt="scrollLogo">
        <h1>ГАРАНТИЯ КАЧЕСТВА 100%</h1>
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style scoped>
.scroll-cont {
    display: flex;
    white-space: nowrap;
    background: var(--background);
    overflow: hidden;
}
.scroll-item {
    display: flex;
    padding: 15px 0px;
    align-items: center;
    padding-right: 70px;
    animation: 5s slide infinite linear;
    background: var(--background);
}
.scroll-cont img {
    width: 200px;
    margin-right: 40px;
}
.scroll-cont h1 {
    margin: auto 0;
    color: white;
}
@keyframes slide {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-100%);
    }
}
</style>