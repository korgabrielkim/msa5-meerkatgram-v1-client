import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js'

createApp(App)
.use(router) // vue-router를 사용하기 위해 등록하는 과정이라고 볼 수 있음.
.mount('#app')
