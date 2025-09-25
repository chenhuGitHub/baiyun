<template>
  <div class="main">
    <div class="addr-header">选择收货地址</div>
    <div class="addr-modify">
      <div class="addr-modify-li">
        <label class="addr-modify-label">
          <input type="radio">
          <div class="addr-modify-con">
            <div class="addr-modify-txt">深圳市龙岗区布吉街道吉政路135号</div>
            <div class="addr-modify-info">
              <span>陈先生</span><span>0755-2355 6366</span>
            </div>
          </div>
        </label>
        <div class="addr-modify-href" @click="goToEdit">
          <span class="iconfont icon-icon-test13"></span>
        </div>
      </div>
    </div>
    
    <div style="height: 20rem;"></div>
    <div class="addr-footer">
      <div class="addr-footer-btn" @click="goToAdd">＋新增地址</div>
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style>

</style>