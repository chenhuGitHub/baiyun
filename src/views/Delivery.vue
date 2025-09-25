<template>
  <div class="main">
    <div class="delivery-content" :style="{ height : screenHeight + 'px', width :  screenWidth + 'px'}">
      <div class="delivery-con">
        <div class="delivery-nav">
          <div class="delivery-nav-item" :class="{ 'is-checked': selectedOption===1 }" @click="selectOption(1)">
            <span>配送</span>
            <img src="../../public/img/change_icon1.png" alt="">
          </div>
          <div class="delivery-nav-item" :class="{ 'is-checked': selectedOption===2 }" @click="selectOption(2)">
            <span>邮寄</span>
            <img src="../../public/img/change_icon2.png" alt="">
          </div>
        </div>
        <div class="delivery-btn">
          <div @click="goToGoods" class="delivery-btn-li delivery-btn-yes">确定</div>
          <div @click="goToIndex" class="delivery-btn-li delivery-btn-back">返回首页</div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Ewm from '../components/Ewm.vue';

import { useRouter } from 'vue-router';
const router = useRouter();

// 跳转至商品购买页面
function goToGoods() {
  router.push('/views/goods');
}
// 跳转至开始页面
function goToIndex() {
  router.push('/');
}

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

// 选择配送方式
const selectedOption = ref(null); // 默认没有选中
function selectOption(option) {
  selectedOption.value = option;
}

</script>

<style scoped>
.delivery-content{
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}
.delivery-con{
  width: 100%;
  padding: 0 15%;
}
.delivery-nav{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.delivery-nav-item{
  width: 48%;
  border: 1px solid #888;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-radius: 1rem;
  padding: 5.5rem 0 4.5rem 0;
}
.delivery-nav-item span{
  width: 100%;
  display: block;
  text-align: center;
  font-size: 2.5rem;
  line-height: 1;
  color: #000;
  margin-bottom: 1rem;
}
.delivery-nav-item img{
  width: 48%;
  display: block;
  margin: 0 auto;
}
.delivery-nav-item.is-checked{
  border: 2px solid #e62129;
}
.delivery-nav-item.is-checked span{
  color: #e62129;
}

.delivery-btn {
  margin-top: 40%;
  width: 100%;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.delivery-btn-li {
  display: block;
  width: 100%;
  border-radius: 100rem;
  line-height: 6.5rem;
  text-align: center;
  font-size: 2.2rem;
  margin-bottom: 1rem;
  font-weight: 500;
}

.delivery-btn-yes {
  background: #e62129;
  color: #fff;
}

.delivery-btn-back {
  background: #f5f5f5;
  color: #333;
}
</style>