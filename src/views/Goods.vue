<template>
  <div class="main">
    <div class="header" ref="headerRef">
      <Navbar></Navbar>
      <div class="choice">
        <!-- 配送至客房 -->
        <div class="choice-con" v-if="selectedOption===1">
          <div class="choice-con-tit" @click="modalRef.open">
            <span class="tit-text">请输入房号</span>
            <span class="tit-icon iconfont icon-icon-test67"></span>
          </div>
          <div class="choice-con-time">
            <span class="time-icon iconfont icon-icon-test5"></span>
            <span class="time-text">请选择配送时间</span>
            <span class="time-right iconfont icon-icon-test67"></span>
          </div>
        </div>
        <!-- 邮寄快递 -->
        <div class="choice-con" v-else>
          <div class="choice-con-tit" @click="goCheckAddr">
            <span class="tit-text">邮寄地址</span>
            <span class="tit-icon iconfont icon-icon-test67"></span>
          </div>
        </div>
        <div class="choice-switch">
          <div class="choice-switch-li" :class="{ 'is-checked': selectedOption===1 }" @click="selectOption(1)">配送</div>
          <div class="choice-switch-li" :class="{ 'is-checked': selectedOption===2 }" @click="selectOption(2)">邮寄</div>
        </div>
      </div>
    </div>
    <div class="content">
      <view class="content-nav" :style="{ height : screenHeight - headerHeight + 'px'}">
        <div class="content-nav-ul">
          <div class="content-nav-li" :class="{ 'is-checked': navOption===1 }" @click="handleChangeNav(1)">
            <span>白云有礼<i>5</i></span>
          </div>
          <div class="content-nav-li" :class="{ 'is-checked': navOption===2 }" @click="handleChangeNav(2)">
            <span>白云臻选<i>2</i></span>
          </div>
          <div class="content-nav-li" :class="{ 'is-checked': navOption===3 }" @click="handleChangeNav(3)">
            <span>白云有味</span>
          </div>
          <div class="content-nav-li" :class="{ 'is-checked': navOption===4 }" @click="handleChangeNav(4)">
            <span>客房专享</span>
          </div>
          <div class="content-nav-li" :class="{ 'is-checked': navOption===5 }" @click="handleChangeNav(5)">
            <span>节日专享</span>
          </div>
        </div>
      </view>
      <view class="content-con" :style="{ height : screenHeight - headerHeight + 'px'}">
        <div class="content-swiper">
          <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
            <!-- <van-swipe-item v-for="(item, index) in images" :key="index">
              <img :src="item" />
            </van-swipe-item> -->
            <van-swipe-item>
              <img src="@/assets/img/index_swpt1.jpg" />
            </van-swipe-item>
            <van-swipe-item>
              <img src="@/assets/img/index_swpt2.jpg" />
            </van-swipe-item>
            <van-swipe-item>
              <img src="@/assets/img/index_swpt3.jpg" />
            </van-swipe-item>
          </van-swipe>
        </div>
        <div class="content-goods">
          <div class="content-goods-item">
            <div class="item-pic">
              <img src="@/assets/img/img1.jpg" alt="">
              <div class="item-mark"><span>热卖</span></div>
            </div>
            <div class="item-con">
              <div class="item-tit text-cut2">商品名称</div>
              <div class="item-other">
                <div class="item-price">
                  <i>¥</i>
                  <span>189</span>
                </div>
                <div class="item-num">
                  <div class="num-btn num-reduce">
                    <span class="iconfont icon-icons_delete"></span>
                  </div>
                  <div class="num-mid">2</div>
                  <div class="num-btn num-add">
                    <span class="iconfont icon-icons_add"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="content-goods-item">
            <div class="item-pic">
              <img src="@/assets/img/img2.jpg" alt="">
              <div class="item-mark"><span>热卖</span></div>
            </div>
            <div class="item-con">
              <div class="item-tit text-cut2">商品名称商品名称商品名称商品名称商品名称商品名称</div>
              <div class="item-other">
                <div class="item-price">
                  <i>¥</i>
                  <span>2688</span>
                </div>
                <div class="item-num">
                  <div class="num-btn num-reduce">
                    <span class="iconfont icon-icons_delete"></span>
                  </div>
                  <div class="num-mid">2</div>
                  <div class="num-btn num-add">
                    <span class="iconfont icon-icons_add"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="content-goods-item">
            <div class="item-pic">
              <img src="@/assets/img/img3.jpg" alt="">
              <div class="item-mark"><span>热卖</span></div>
            </div>
            <div class="item-con">
              <div class="item-tit text-cut2">商品名称商品名称商品名称商品名称商品名称商品名称</div>
              <div class="item-other">
                <div class="item-price">
                  <i>¥</i>
                  <span>266</span>
                </div>
                <div class="item-choice">
                  <span>选规格</span>
                  <i>2</i>
                </div>
              </div>
            </div>
          </div>
          <div class="content-goods-item">
            <div class="item-pic">
              <img src="@/assets/img/img4.jpg" alt="">
              <div class="item-mark"><span>热卖</span></div>
            </div>
            <div class="item-con">
              <div class="item-tit text-cut2">商品名称商品名称商品名称商品名称商品名称商品名称</div>
              <div class="item-other">
                <div class="item-price">
                  <i>¥</i>
                  <span>266</span>
                </div>
                <div class="item-choice">
                  <span>选规格</span>
                  <i>2</i>
                </div>
              </div>
            </div>
          </div>
          <div class="content-goods-item">
            <div class="item-pic">
              <img src="@/assets/img/img5.jpg" alt="">
              <div class="item-mark"><span>热卖</span></div>
            </div>
            <div class="item-con">
              <div class="item-tit text-cut2">商品名称</div>
              <div class="item-other">
                <div class="item-price">
                  <i>¥</i>
                  <span>189</span>
                </div>
                <div class="item-num">
                  <div class="num-btn num-reduce">
                    <span class="iconfont icon-icons_delete"></span>
                  </div>
                  <div class="num-mid">2</div>
                  <div class="num-btn num-add">
                    <span class="iconfont icon-icons_add"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </view>
    </div>
    <div class="footer">
      <div class="footer-body">
        <div class="footer-con">
          <div class="footer-cart">
            <span class="iconfont icon-gouwudai1"></span>
            <i>2</i>
          </div>
          <div class="footer-price">
            <i>¥</i>
            <span>3689</span>
          </div>
        </div>
        <div class="footer-btn">立即下单</div>
      </div>
    </div>
    <!-- 输入房号 弹窗 -->
    <Number ref="modalRef"></Number>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import Navbar from '../components/Navbar.vue';
import Number from '@/components/Number.vue';
import { Swipe, SwipeItem } from 'vant';

import { useRouter } from 'vue-router';
const router = useRouter();

const images = ref([
  '../../src/assets/img/index_swpt1.jpg',
  '../../src/assets/img/index_swpt1.jpg',
]);

// 跳转至选择邮寄地址页面
function goCheckAddr() {
  router.push('./user/address/addressSelect');
}

// 分类切换
const navOption = ref(1); // 默认选中第一个
function handleChangeNav(option) {
  navOption.value = option;
}

// 选择配送方式
const selectedOption = ref(1); // 默认选中配送
function selectOption(option) {
  selectedOption.value = option;
}

// 输入房号 弹窗
const modalRef = ref(null);

// 获取元素的高度，class为'header' 的高度
const headerRef = ref(null);
const headerHeight = ref(0);
 
watch(headerRef, (newVal, oldVal) => {
  if (newVal) {
    headerHeight.value = newVal.offsetHeight;
  }
}, { deep: true }); // 如果容器大小可能因子元素变化而改变，可以设置为true来深度观察变化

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

  // 获取元素的高度
  headerHeight.value = headerRef.value.offsetHeight;
});
 
onUnmounted(() => {
  window.removeEventListener('resize', updateScreenSize);
});

</script>

<style scoped>
.header{
  background: #e62129;
  padding: 2rem 2.5rem;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 10;
  width: 100%;
}
.choice{
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2.5rem;
}
.choice-con{
  flex: 1;
}
.choice-con-tit{
  display: flex;
  align-items: flex-start;
}
.choice-con-tit .tit-text{
  display: block;
  font-size: 2.4rem;
  color: #fff;
  font-weight: 500;
}
.choice-con-tit .tit-icon{
  display: block;
  font-size: 3rem;
  color: #fff;
}
.choice-con-time{
  display: flex;
  align-items: center;
}
.choice-con-time .time-icon{
  display: block;
  font-size: 1.7rem;
  color: #fff;
  margin-right: .2rem;
}
.choice-con-time .time-text{
  display: block;
  font-size: 1.6rem;
  color: #fff;
}
.choice-con-time .time-right{
  display: block;
  font-size: 2rem;
  color: #fff;
}

.choice-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-left: 2rem;
  padding: .2rem .2rem;
  border-radius: 100rem;
  background: #fff;
}

.choice-switch-li {
  width: 8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem .8rem;
  text-align: center;
  font-size: 1.6rem;
  color: #888;
}

.choice-switch-li.is-checked {
  color: #fff;
  background: #e62129;
  border-radius: 100rem;
}

/* ==================
    主体信息样式区域
 ==================== */
.content{
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background: #f5f5f5;
}
.content-nav{
  width: 17rem;
  background: #fff;
  overflow-y: auto;
}
.content-nav-ul{
  width: 100%;
}
.content-nav-li{
  width: 100%;
  padding: 2.8rem 1rem;
  position: relative;
  text-align: center
}
.content-nav-li span{
  display: inline-block;
  font-size: 2rem;
  color: #888;
  position: relative;
}
.content-nav-li i{
  display: block;
  text-align: center;
  font-size: 1.4rem;
  font-style: normal;
  color: #fff;
  background: #e62129;
  border-radius: 100rem;
  width: 2rem;
  height: 2rem;
  line-height: 2rem;
  position: absolute;
  top: -1rem;
  right: -2rem;
  z-index: 2;
}
.content-nav-li.is-checked{
  background: #f5f5f5;
}
.content-nav-li.is-checked span{
  color: #e62129;
  font-weight: 500;
}
.content-nav-li.is-checked::after{
  content: '';
  position: absolute;
  right: 0;
  width: .6rem;
  height: 2.6rem;
  background: #e62129;
  border-radius: 2rem 0 0 2rem;
}

/* 右侧商品区域 */
.content-con{
  width: calc(100% - 17rem);
  padding: 1rem 1rem 5rem 1rem;
  overflow-y: auto;
}

/* 轮播图 */
.content-swiper {
  width: 100%;
  margin-bottom: 1rem;
}
.my-swipe .van-swipe-item {
  height: 24rem;
}
.my-swipe img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* 修改轮播容器样式 */
.van-swipe {
  border-radius: 1rem;
}
/* 修改指示器（小圆点）样式 */
::v-deep .van-swipe__indicators {
  bottom: 1.4rem;
}
::v-deep .van-swipe__indicator {
  width: 1rem;
  height: 1rem;
  background: #fff;
  margin: 0 .5rem;
}
::v-deep .van-swipe__indicator--active {
  background: #e62129;
}

/* 商品列表信息 */
.content-goods{
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
}
.content-goods::after{
  content: '';
  width: 32.5%;
}
.content-goods-item{
  width: 32.5%;
  background: #fff;
  border-radius: 1rem;
  overflow: hidden;
  margin-bottom: .6rem;
}
.content-goods-item .item-pic{
  position: relative;
  width: 100%;
  height: 13.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #f5f5f5;
}
.content-goods-item .item-pic img{
  width: 100%;
  margin: 0 auto;
  display: block;
}
.content-goods-item .item-mark{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 2;
  padding: .8rem .8rem;
}
.content-goods-item .item-mark span{
  display: inline-block;
  font-size: 1.6rem;
  color: #fff;
  background: #e62129;
  padding: .3rem 1rem;
  border-radius: 1rem 0 1rem 0;
}
.content-goods-item .item-con{
  padding: 1.4rem 1rem;
}
.content-goods-item .item-tit{
  font-size: 1.8rem;
  line-height: 2.2rem;
  height: 4.4rem; 
  color: #000;
}
.content-goods-item .item-other{
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.content-goods-item .item-price{
  flex: 1;
  display: flex;
  align-items: baseline;
}
.content-goods-item .item-price i{
  display: block;
  font-size: 1.4rem;
  font-weight: 600;
  color: #e62129;
  font-style: normal;
  line-height: 1;
}
.content-goods-item .item-price span{
  display: block;
  font-size: 2.4rem;
  font-weight: 600;
  color: #e62129;
  line-height: 1;
}

.content-goods-item .item-num{
  display: flex;
  align-items: center;
  margin-left: 1rem;
}
.content-goods-item .item-num .num-btn{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 100rem;
  background: #e62129;
}
.content-goods-item .item-num .num-btn span{
  display: block;
  font-size: 1.6rem;
  line-height: 2.1rem;
  color: #fff;
}
.content-goods-item .item-num .num-mid{
  display: block;
  font-size: 2rem;
  color: #000;
  padding: 0 .6rem;
  font-weight: 500;
}

.content-goods-item .item-choice{
  display: inline-block;
  padding: .3rem .8rem;
  background: #e62129;
  position: relative;
  border-radius: .4rem;
}
.content-goods-item .item-choice span{
  display: inline-block;
  font-size: 1.2rem;
  color: #fff;
}
.content-goods-item .item-choice i{
  display: block;
  text-align: center;
  font-size: 1.4rem;
  font-style: normal;
  color: #fff;
  background: #e62129;
  border-radius: 100rem;
  width: 2rem;
  height: 2rem;
  line-height: 2rem;
  position: absolute;
  top: -1.2rem;
  right: -.6rem;
  z-index: 2;
  border: 1px solid #fff;
}

/* ==================
    底部按钮提交
 ==================== */
.footer{
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 2;
  padding: 2.5rem 2.5rem;
}
.footer-body{
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 100rem;
  overflow: hidden;
  box-shadow: .1rem .1rem 4rem rgba(0,0,0,.1);
}
.footer-con{
  flex: 1;
  display: flex;
  align-items: center;
  padding: 1rem 1rem;
}
.footer-cart{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 7rem;
  height: 7rem;
  border-radius: 100rem;
  background: #e62129;
  position: relative;
}
.footer-cart span{
  display: block;
  text-align: center;
  line-height: 4rem;
  color: #fff;
  font-size: 3.8rem;
}
.footer-cart i{
  display: block;
  text-align: center;
  font-size: 1.4rem;
  font-style: normal;
  color: #fff;
  background: #e62129;
  border-radius: 100rem;
  width: 2rem;
  height: 2rem;
  line-height: 2rem;
  position: absolute;
  top: -.4rem;
  right: 0;
  z-index: 2;
  border: 1px solid #fff;
}
.footer-price {
  display: flex;
  align-items: baseline;
  padding-left: 3rem;
}
.footer-price i{
  display: block;
  font-style: normal;
  font-size: 2.2rem;
  color: #e62129;
  font-weight: bold;
  line-height: 1;
}
.footer-price span{
  display: block;
  font-size: 3.6rem;
  color: #e62129;
  font-weight: bold;
  line-height: 1;
}
.footer-btn{
  background: #e62129;
  color: #fff;
  font-size: 2.8rem;
  padding: 2.6rem 4.5rem;
  font-weight: 500;
}
</style>