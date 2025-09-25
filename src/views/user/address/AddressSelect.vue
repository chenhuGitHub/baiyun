<template>
  <div class="main">
    <div class="addr-header">选择收货地址</div>

    <div class="addr-modify">
      <div class="addr-modify-li">
        <div class="addr-modify-radio">
          <input type="radio" id="addr1" name="group" value="1" />
          <span class="radio-icon"></span>
        </div>
        <label for="addr1" class="addr-modify-label">
          <div class="addr-modify-tit">深圳市龙岗区布吉街道吉政路135号</div>
          <div class="addr-modify-info">
            <span>陈先生</span><span>0755-2355 6366</span>
          </div>
        </label>
        <div class="addr-modify-edit iconfont icon-icon-test13" @click="goToEdit"></div>
      </div>
      <div class="addr-modify-li">
        <div class="addr-modify-radio">
          <input type="radio" id="addr2" name="group" value="2" />
          <span class="radio-icon"></span>
        </div>
        <label for="addr2" class="addr-modify-label">
          <div class="addr-modify-tit">深圳市龙岗区布吉街道吉政路135号</div>
          <div class="addr-modify-info">
            <span>陈先生</span><span>0755-2355 6366</span>
          </div>
        </label>
        <div class="addr-modify-edit iconfont icon-icon-test13" @click="goToEdit"></div>
      </div>
    </div>

    <div style="height: 20rem;"></div>
    <div class="addr-footer">
      <div class="addr-footer-btn" @click="goToAdd">＋新增地址</div>
    </div>
  </div>
</template>


<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

// 跳转至地址编辑页面
function goToEdit() {
  router.push('./addressEdit');
}
</script>

<style scoped>
.addr-header {
  padding: 4rem 2.5rem 2.5rem 2.5rem;
  font-size: 2.4rem;
  color: #aaa;
  font-weight: 500;
}

.addr-modify {
  padding: 0 2.5rem;
}
.addr-modify-li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3rem 0;
  border-bottom: .1rem solid #ddd;
}
.addr-modify-li:last-child {
  border-bottom: .1rem solid transparent;
}

/* radio样式 */
.addr-modify-radio input {
  position: absolute;
  opacity: 0;
}
.addr-modify-radio .radio-icon {
  display: inline-block;
  width: 3rem;
  height: 3rem;
  border: .1rem solid #ccc;
  border-radius: 50%;
  margin-right: 2rem;
  position: relative;
}
.addr-modify-radio input:checked + .radio-icon {
  border-color: #e62129;
}
.addr-modify-radio input:checked + .radio-icon::after {
  content: '';
  position: absolute;
  top: -.1rem;
  left: -.1rem;
  width: 3rem;
  height: 3rem;
  background: #e62129;
  border-radius: 50%;
  z-index: 1;
}
.addr-modify-radio input:checked + .radio-icon::before {
  content: '';
  position: absolute;
  top: .5rem;
  left: .5rem;
  width: 1.3rem;
  height: .6rem;
  border: .3rem solid #fff;
  border-right-color: transparent;
  border-top-color: transparent;
  transform: rotate(-50deg);
  z-index: 2;
}

/* 文字区域 */
.addr-modify-label {
  flex: 1;
  display: block;
}

.addr-modify-tit {
  font-size: 2.4rem;
  color: #000;
  font-weight: 500;
}

.addr-modify-info {
  margin-top: .6rem;
  display: flex;
  align-items: center;
}

.addr-modify-info span {
  display: inline-block;
  font-size: 2rem;
  color: #666;
  margin-right: 1rem;
}

.addr-modify-edit {
  display: block;
  font-size: 4rem;
  color: #000;
  padding-left: 2rem;
}

</style>