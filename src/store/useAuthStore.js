import { defineStore } from "pinia";
import { ref } from "vue";
import myAxios from "../api/myAxios";

// 훅스에 사용한다면 관습적으로 use를 파일명이나 메소드명 앞에 붙힘.
// Store의 역할은 컴포넌트와 관계 없이 여러 값을 공유해서 동일하게 사용하기 위한 것.
export const useAuthStore = defineStore('authStore', () => {
  // 1. State : 상황에 따라서 값이 변하는 것 // 쌤 멘트 : 모든 컴포넌트(*.vue)가 공유하는 중앙 데이터

  const isLoggedIn = ref(false); // 로그인의 여부를 판단하기 위한 것이기에 참 거짓으로 데이터 바인딩을 하는 것임.
  const accessToken = ref('');
  const userInfo = ref(null); // 데이터 바인딩할 때 오브젝트로 오는 것은 null 초기화 하는 것이 좋음. 이렇게 할 경우, if문에서 사용하기가 좋음.
  const isReissued = ref(false); // 화면을 처을 불러온 뒤, 한번이라도 토큰 재발급 시도 여부를 저장하는 플래그.

  // 2. Getters : state를 기반으로 계산된 파생 데이터를 정의  


  // 3. Actions : state를 변경하거나 비즈니스 로직 처리를 담당하는 메소드들을 정의
  const clearAuthStore = () => {
    isLoggedIn.value = false;
    accessToken.value = '';
    userInfo.value = null;
  }

  /**
   * // 로그인 결과를 State에 저장하는 메소드(JS Document로 만들어달라고 AI에게 이야기하면 만들어 줌.)
   * @param {object} newUserInfo 
   * @param {string} newAccessToken 
   */
  const setAuthState = (newUserInfo, newAccessToken) => {
    accessToken.value = newAccessToken;
    userInfo.value = newUserInfo;
    isLoggedIn.value = true;
  }

const reissue = async() => {
  try {
    const response = await myAxios.post('/api/auth/reissue-token');
    accessToken.value = response.data.payload.accessToken;
    userInfo.value = response.data.payload.user;
    isLoggedIn.value = true;
  } catch (error) {
    console.error(error);
  } finally {
    isReissued.value = true;
  }
}


  return {
  // state
    isLoggedIn,
    accessToken,
    userInfo,
  
  // Getters

  // Actions
  clearAuthStore,
  setAuthState,
  reissue
}
});
