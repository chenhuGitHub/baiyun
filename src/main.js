import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/icon.css' //引入全局的icon字体图标文件
import Vant from 'vant'
import 'vant/lib/index.css'
import './assets/common/common.css'

createApp(App).use(router).use(Vant).mount('#app')