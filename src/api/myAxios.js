import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const myAxios = axios.create({

  // baseURL : Axios 호출 시, url 가장 앞에 자동으로 내가 설정한 값으로 세팅함
  // .env 파일에 작성한 환경 변수 코드를 불러오기 위한 공식 : import.meta.env.상수명
  baseURL: import.meta.env.VITE_API_SERVER_URL,

  // header 메타 데이터를 셋팅하기 위한 작업
  headers: {
    // 데이터 형태를 json 양식으로 보내겠다는 설정임.
    'Content-Type' : 'application/json',
  }, 
  // 크로스 도메인(서로 다른 도메인)에 요청을 보낼 때, credential 정보를 담아서 보낼지 여부를 설정하는 것
    // credential 정보 : Cookies, Header, Authrization 항목 등
  // 즉, 해더의 오쓰라인제이션 등 민감 정보를 전달해 주겠다는 설정임. 
  withCredentials : true,
});

// Request Interceptor 처리
// config는 엑시오스로 백으로 요청을 보내는 리퀘스트의 모든 정보가 들어있는 객체.
myAxios.interceptors.request.use((config)=>{
  const authStore = useAuthStore();

// TODO : 엑세스 토큰이 만료될 시, API 서버로의 요청이 모두 401 에러가 발생하는 이슈 수정
  // - 새로고침으로 해결은 되나, 유저의 편의성을 위해서 추후 처리 필요.

// 엑세스 토큰이 있으면 Header의 Authorization에 Bearer 토큰을 셋팅
if(authStore.accessToken){
  config.headers.Authorization = `Bearer ${authStore.accessToken}`; // Bearer 뒤에 한칸의 여백을 두는 것이 토큰을 만들 때의 규칙!

}
return config;
});



// 자바스크립트에서 그 내부에 있는 객체, 함수, 변수를 외부에 내보내고 싶을 때에는 반드시 export 처리를 해줘야함.
export default myAxios;
