<template>
  <div class="main">
    <div class="addr-add">
      <div class="addr-add-li">
        <div class="addr-add-tit">收货人</div>
        <input type="text" value="" placeholder="请填写收货人姓名" />
      </div>
      <div class="addr-add-li">
        <div class="addr-add-tit">手机号码</div>
        <input type="number" value="" placeholder="请填写收货人手机号" />
      </div>
      <div class='addr-add-li'>
        <div class="addr-add-tit">所在地区</div>
        <div class="addr-add-con">
          <van-field v-model="addressText" readonly label="收货地址" placeholder="点击选择省市区" @click="showPicker = true" />
          <van-popup v-model:show="showPicker" position="bottom" round>
            <van-area :area-list="areaList" @confirm="onConfirm" @cancel="showPicker = false" />
          </van-popup>
        </div>
      </div>
    </div>
    <div class="addr-add-detail">
      <div class="detail-tit">详细地址</div>
      <textarea placeholder="街道、楼牌号等"></textarea>
    </div>

    <div class='addr-default'>
      <div class="addr-default-checkbox">
        <input type="checkbox" name="" id="c1" value="1">
        <span class="checkbox-icon"></span>
      </div>
      <label for="c1" class="addr-default-label">
        <span>设置为默认地址</span>
      </label>
    </div>

    <div class="addr-add-del" @click="handleDelete">
      <span>删除地址</span>
    </div>

    <div style="height: 20rem;"></div>
    <div class="addr-footer">
      <div class="addr-footer-btn" @click="goToAdd">确定</div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Area, Field, Popup } from 'vant';
import { areaList } from '@vant/area-data';

const showPicker = ref(false);
const addressText = ref('');

const onConfirm = (selected) => {
  addressText.value = selected.map(item => item.name).join('/');
  showPicker.value = false;
};
</script>


<style scoped>
.addr-add {
  padding: 0 2.5rem;
}

.addr-add-li {
  padding: 4.5rem 0 2rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: .1rem solid #ddd;
}
.addr-add-tit {
  display: block;
  font-size: 2.2rem;
  color: #000;
  font-weight: 500;
}

.addr-add-li input {
  flex: 1;
  display: block;
  font-size: 2.2rem;
  color: #000;
  line-height: 3rem;
  height: 3rem;
  outline: none;
  background: none;
  border: none;
  text-align: right;
}

.addr-add-con {
  flex: 1;
}

/* 详细地址 */
.addr-add-detail {
  padding: 4.5rem 2.5rem 2rem 2.5rem;
}
.addr-add-detail .detail-tit {
  display: block;
  font-size: 2.2rem;
  color: #000;
  font-weight: 500;
}

.addr-add-detail textarea {
  display: block;
  width: 100%;
  margin: 1rem auto 0;
  padding: 1rem;
  font-size: 2.2rem;
  color: #000;
  text-align: left;
  padding: 0;
  border: none;
  outline: none;
  background: #f5f5f5;
  min-height: 40rem;
}

::placeholder {
  color: #aaa;
  font-size: 2.2rem;
}

/* 设置为默认发票 */
.addr-default {
  padding: 2.4rem 2.5rem;
  display: flex;
  align-items: center;
}

.addr-default-checkbox input {
  position: absolute;
  opacity: 0;
}
.addr-default-checkbox .checkbox-icon {
  display: inline-block;
  width: 3rem;
  height: 3rem;
  border: .1rem solid #ccc;
  border-radius: .3rem;
  margin-right: 1rem;
  position: relative;
}
.addr-default-checkbox input:checked + .checkbox-icon {
  border-color: #e62129;
}
.addr-default-checkbox input:checked + .checkbox-icon::after {
  content: '';
  position: absolute;
  top: -.1rem;
  left: -.1rem;
  width: 3rem;
  height: 3rem;
  background: #e62129;
  border-radius: .3rem;
  z-index: 1;
}
.addr-default-checkbox input:checked + .checkbox-icon::before {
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
.addr-default-label{
  flex: 1;
}
.addr-default-label span{
  display: block;
  font-size: 2.2rem;
  color: #000;
}

/* 删除地址 */
.addr-add-del {
  padding: 0 2.5rem;
  margin-top: 10rem;
}

.addr-add-del span {
  display: block;
  font-size: 2.2rem;
  color: #888;
  background: #f5f5f5;
  border-radius: 100rem;
  text-align: center;
  padding: 2rem 0;
}
</style>