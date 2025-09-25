<template>
  <div class="f-room" :class=" { 'show' : isOpen }">
    <div class="f-room-con">
      <div class="f-room-tit">房间号码</div>
      <div class="f-room-info">
        <input type="number" placeholder="请输入" />
      </div>
      <div class="f-room-btn">
        <button class="btn-li btn-no" @click='close'>取消</button>
        <button class="btn-li btn-yes" @click='close'>确定</button>
      </div>
    </div>
  </div>

</template>

<script setup>
import { ref } from 'vue';

// 打开关闭弹窗
const isOpen = ref(false);
 
const open = () => {
  isOpen.value = true;
};
 
const close = () => {
  isOpen.value = false;
};
 
defineExpose({ open, close });
</script>

<style scoped>
.f-room {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  opacity: 0;
  outline: 0;
  transform: scale(1.185);
  backface-visibility: hidden;
  perspective: 2000px;
  background: rgba(0, 0, 0, 0.85);
  transition: all 0.3s ease-in-out 0s;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}
.f-room-con {
  width: 80%;
  margin: 0 auto;
  border-radius: 2rem;
  padding: 8% 5%;
  background: #fff;
}

.f-room-tit {
  font-size: 3rem;
  text-align: center;
  color: #000;
  font-weight: 500;
}

.f-room-info {
  width: 84%;
  margin: 15% auto 0;
  border-bottom: 1px solid #666;
}

.f-room-info input {
  width: 100%;
  margin: 0 auto;
  display: block;
  font-size: 3rem;
  line-height: 6rem;
  height: 6rem;
  text-align: center;
  border: none;
  outline: none;
  font-weight: bold;
}
.f-room-info input::placeholder{
  font-size: 2.4rem;
  color: #aaa;
  font-weight: normal;
}

.f-room-btn {
  margin-top: 20%;
  padding: 0 3%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.f-room-btn .btn-li {
  width: 48%;
  border-radius: 100rem;
  font-size: 2.2rem;
  line-height: 7rem;
  text-align: center;
  border: none;
  font-weight: 500;
}

.f-room-btn .btn-li.btn-no {
  color: #888;
  background: #f5f5f5;
}
.f-room-btn .btn-li.btn-yes {
  color: #fff;
  background: #e62129;
}

.f-room.show {
  opacity: 1;
  transition-duration: 0.3s;
  transform: scale(1);
  overflow-x: hidden;
  overflow-y: auto;
  pointer-events: auto;
}
</style>