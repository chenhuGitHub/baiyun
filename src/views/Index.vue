<template>
  <div class="main">
    <div class="default-bg" :style="{ height : screenHeight + 'px', width :  screenWidth + 'px'}">
      <img src="@/assets/img/index.jpg" />
    </div>
    <div class="default-btn">
      <div @click="modalRef.open" class="default-btn-li">开始购物</div>
      <!-- <div @click="goToGoods" class="default-btn-li">开始购物</div> -->
    </div>

    <!-- 二维码 弹窗 -->
    <Ewm ref="modalRef"></Ewm>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Ewm from '../components/Ewm.vue';

import { useRouter } from 'vue-router';
const router = useRouter();

// 跳转至选择配送方式页面
function goToGoods() {
  router.push('/delivery');
}

// 二维码弹窗
const modalRef = ref(null);

// 获取屏幕宽和高
const screenWidth = ref(0);
const screenHeight = ref(0);
 
function updateScreenSize() {
  screenWidth.value = window.innerWidth;
  screenHeight.value = window.innerHeight;
}
 
onMounted(() => {
  updateScreenSize();
  window.addEventListener('resize', updateScreenSize);
});
 
onUnmounted(() => {
  window.removeEventListener('resize', updateScreenSize);
});
</script>

<style scoped>
.default-bg img {
  display: block;
  width: 100%;
  height: 100%;
}

.default-btn {
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 2;
  padding: 10% 16%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.default-btn-li {
  display: block;
  width: 70%;
  border-radius: 100rem;
  line-height: 7.5rem;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: 500;
}

.default-btn-li:nth-child(1) {
  background: #e62129;
  color: #fff;
}

.default-btn-li:nth-child(2) {
  background: #fff;
  color: #333;
}
</style>