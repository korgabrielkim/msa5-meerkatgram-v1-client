import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import Login from "../pages/auth/Login.vue";
import SignUp from "../pages/users/SignUp.vue";

const routes = [
  {
    path: '/',
    // 'path'로 설정된 경로로 이동할 때, `redirect`에 설정된 경로로 재연결 시켜주는 속성.
    redirect: '/posts' // 이미 있는 속성으로 이동시키고 싶을 때, redirect를 사용할 수 있음.
  },

  // ――――――――――――――――――――――――
  // 인증 관련
  // ――――――――――――――――――――――――
  {
    path: '/login',
    component: Login
  },
  // ――――――――――――――――――――――――
  // 유저 관련
  // ――――――――――――――――――――――――
  {
    path: '/sign-up',
    component: SignUp
  },
  // ――――――――――――――――――――――――
  // 게시글 관련
  // ――――――――――――――――――――――――
  {
    path: '/posts', // 라우팅 경로 설정
    component: PostIndex, //해당 경로로 이동할 때 렌더링할 컴포넌트 지정
  },
  // ――――――――――――――――――――――――
  // 에러 관련
  // ――――――――――――――――――――――――
  {
    path: '/errors',
    component: CustomError
  },
];
// ――――――――――――――――――――――――
// 라우터 인스턴스 생성
// ――――――――――――――――――――――――
const router = createRouter({
  history: createWebHistory(),
  routes, // routes : routes → 변수명과 속성명이 동일할 경우 속성명은 생략 가능함. 즉, 변수명만 적어주면 됨.
});
// ――――――――――――――――――――――――
export default router; 
