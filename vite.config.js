import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // 개발용 내장서버 포트 고정 변경 가능 / 프롱트엔드 개발용으로는 주로 5173, 5174,5175 등을 사용.
    strictPort: true, // 포트가 이미 사용 중이면 다른 포트로 실행하지 않고, 에러를 발생하도록 설정.
  }
})
