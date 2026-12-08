import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // 개발용 내장서버 포트 고정 변경 가능 / 프롱트엔드 개발용으로는 주로 5173, 5174,5175 등을 사용.
    strictPort: true, // 포트가 이미 사용 중이면 다른 포트로 실행하지 않고, 에러를 발생하도록 설정.
    proxy: {
      // Proxy를 설정할 경우, axios 처리에서 Backend의 Origin을 명확하게 설정하면 안됨 So, .env의 VITE_API_SERVER_URL의 값을 지워줌으로써 myAxios의 baseURL의 값 세팅을 해지할 수 있음.
      // (Proxy가 동작하려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 요청을 가로채서 동작)
      // '키명 ※ 특수기호가 사용된 경우는 ''를 꼭 써야함)' : {}
      // URL의 Path 부분이 '/api'로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청을 보내겠다란 의미.
      '/api' : {
        target: 'http://localhost:8080', // target은 Request를 보낼 대상 서버 Origin으로 입력.
        changeOrigin: true, // Request Header Host 속성의 값을 'target'으로 변경.
        secure: false // SSL 인증서 검증 무시
      }
    }
  }
})
