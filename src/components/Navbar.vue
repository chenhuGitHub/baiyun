<template>
  <div class="navbar">
    <div class="navbar-item" @click="goBack">
      <span class="navbar-item-icon iconfont icon-zhiyuanfanhui7"></span>
      <span class="navbar-item-text">返回</span>
    </div>
    <div class="navbar-item" @click="goToIndex">
      <span class="navbar-item-icon iconfont icon-shouye"></span>
      <span class="navbar-item-text">首页</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

// 返回上一级页面
function goBack() {
  router.back();
}

// 跳转至首页
function goToIndex() {
  router.push('/');
}


</script>

<style scoped>
.navbar{
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.navbar-item{
  display: flex;
  align-items: center;
}
.navbar-item-icon{
  display: block;
  font-size: 2.2rem;
  color: #fff;
  line-height: 1;
}
.navbar-item-text{
  display: block;
  font-size: 2rem;
  color: #fff;
  line-height: 1;
  font-weight: 500;
}
.navbar-item-icon.icon-shouye{
  font-size: 2.4rem;
  margin-right: .2rem;
}
</style>