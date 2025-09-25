<template>
  <Teleport to="body">
    <div :class="['ewm-cover', isOpen ? 'show' : '']">
      <div class="ewm-body">
        <div class="ewm-con">
          <img src="@/assets/img/ewm.png" />
          <span>扫码登录</span>
        </div>
        <div class="ewm-close">
          <span class="iconfont icon-guanbi" @click="close"></span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue';

import { useRouter } from 'vue-router';
const router = useRouter();

// 打开关闭弹窗
const isOpen = ref(false);
 
const open = () => {
  isOpen.value = true;
};
 
const close = () => {
  isOpen.value = false;
  // 跳转至商品购买页面
  router.push('../views/delivery');
};
 
defineExpose({ open, close });
</script>
 
<style scoped>
.ewm-cover {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100000;
  opacity: 0;
  outline: 0;
  transform: scale(1.185);
  backface-visibility: hidden;
  perspective: 1000px;
  background: rgba(0, 0, 0, 0.85);
  transition: all 0.3s ease-in-out 0s;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ewm-body {
  width: 100%;
  margin: 0 auto;
}

.ewm-con {
  width: 70%;
  margin: 0 auto;
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
  padding: 10% 5%;
}

.ewm-con img {
  display: block;
  margin: 0 auto 7%;
  width: 76%;
}

.ewm-con span {
  display: block;
  font-size: 40px;
  line-height: 40px;
  text-align: center;
  color: #333;
}

.ewm-close {
  width: 100%;
  margin: 5% auto 0;
  display: flex;
  justify-content: center;
}

.ewm-close span {
  display: block;
  font-size: 70px;
  color: #fff;
}

.ewm-cover.show {
  opacity: 1;
  transition-duration: 0.3s;
  transform: scale(1);
  overflow-x: hidden;
  overflow-y: auto;
  pointer-events: auto;
}
</style>