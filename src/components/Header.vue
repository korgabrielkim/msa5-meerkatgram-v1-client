<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import myAxios from '../api/myAxios';


const router = useRouter();
const authsotre = useAuthStore();

const redirectLogin = () => {
  router.push('/login');
  // login을 적는 이유 : router.js에서 연결한 패치 명을 적은 것임.
  // push 메소드는 기존 URL을 히스토리 스택에 추가하고 해당 URL로 이동.
}

const redirectSignUp = () => {
  router.push('/sign-up')
}

const logOut = async () => {
  // 만약 로그아웃 처리가 여러 곳에서 사용될 것 같으면 Store에서 작업하는 것이 맞음.
  try {
    await myAxios.post('/api/auth/logout');
  } catch (error) {
    console.log(error);
    alert('로그아웃 처리에 실패했습니다.')
  }
  authsotre.clearAuthStore();
}

</script>
<!-- ―――――――――――――――――――――――― -->
<template>
  <header class="header">
    <RouterLink class="logo" to="/">MeerkatGram</RouterLink>
    <!-- RouterLink를 연결할 때, VueRouter에서 제공해주는 것으로 선택을 해야 함.  -->
    
    <!-- <a class="logo" href="/">MeerkatGram</a> -->
    <!-- a 태그 속성을 사용하면 항상 새로운 정보를 서버에 재요청하기에 불필요하게 서버에 부하를 줄 수 있음  -->
    <!-- RouterLink를 이용하여 a 태그를 대체했다고 보면 될 것 같음   -->

    <div class="header-actions">
      <button
      v-if="!authsotre.isLoggedIn"
        class="btn btn-small btn-outline"
        @click="redirectLogin()"
        >로그인</button>

      <button
      v-if="!authsotre.isLoggedIn" 
      class="btn btn-small"
      @click="redirectSignUp()"
      >회원가입</button>

      <button
      v-if="authsotre.isLoggedIn"
      class="btn btn-small"
      @click="logOut">로그아웃</button>
    </div>
  </header>
</template>
<!-- ―――――――――――――――――――――――― -->
<style scoped>
.header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: var(--width-wide);
  margin: 0px auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.logo{
  font-size: 22px;
  font-weight: 800;
  text-decoration: none;
  /* 글자의 자간 조절 (em: 부모의 자간 대비 크기 조절) */
  letter-spacing: -0.02em; 
}
.header-actions{
  display: flex;
  gap: var(--space-2);
}

</style>
