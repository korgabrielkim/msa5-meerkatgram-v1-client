<script setup>
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';
import loadFailedImg from '../../assets/common/load-failed.png';

const handleLoadImageError = (event) => {
  event.target.onerror = null; // 대체 이미지도 실패할 경우, 무한루프 방지하는 코드.
  event.target.src = loadFailedImg;
}
// ――――――――――――――――――――――――
// vue 데이터 바인딩
// ――――――――――――――――――――――――
// const posts = ref(초기값);
const posts = ref([]);

// ――――――――――――――――――――――――
// const page = ref(0);
const nextPage = ref(0);
const hasNext = ref(true);

// ――――――――――――――――――――――――
// 서버와 통신하는 함수 선언
// ――――――――――――――――――――――――
// async 는 함수 레벨에 작성을 해줘야 함.
const getPagination = async ()=>{
  try{
    const params = {
      page: nextPage.value,
    };
    
    // {params}라고 객체를 적은 형태 = params(키):params(값)와 동일 / -> 키와 값의 이름이 같을 때 값을 생략 가능!
    const response = await myAxios.get('/api/posts', {params});
    // script에서 데이터 바인딩한 ref()객체 안의 값에 접근을 하기 위해서 .value를 입력하는 것임.
    // posts.value = response.data.payload.posts; -> 해당 코드로 작성하면 데이터가 대체됨.
    posts.value.push(...response.data.payload.posts);
    nextPage.value = response.data.payload.page + 1; // page++가 작동하지 않는 이유 : page가 DB에서 받아오는 객체이기에 증감 연사자 먹히지 않는 것임.
    hasNext.value = response.data.payload.hasNext;

    console.log(response);
  } catch (error) {
    console.error(error);
  }
}


// ――――――――――――――――――――――――
// 라이플 사이클 훅스
// ――――――――――――――――――――――――
// beforeMount 상태에서 훅을 할 때
onBeforeMount(getPagination);
</script>

<!-- ―――――――――――――――――――――――― -->

<template>
  <!-- Vue의 스타일 전파 때문에 main을 생성해 준 것!  -->
  <main class="page">
    <div class="post-grid">
      <!-- 상세 페이지 경로 : 레스트풀한 네이밍을 할 때 접근하고 싶은 기능 or 자원의 명칭을 복수형(ex. posts) / 하나의 페이지를 볼 수 있는 세그먼트 파라미트를 넣는데 주로 PK를 이용 -->
       <!-- <div v-for="내용값(주로 객체의 단수형 사용) in 반복을 돌릴 객체" :key="루프처리를 할 때 겹치지 않는 고유한 id를 부여함으로써 분류하기 위한 값(주로 pk를 부여함)"> -->
       <div v-for="post in posts" :key="post.id">
        <!-- vue에서는 동적으로 변화하는 부분이 있으면 속성명 앞에 항상 :을 붙여주는 규칙이 있음. -->
        <!-- `${post.id}` => 앞에 /posts가 고정이고 뒤에 부분이 변화하는 값인데, `${}`은 (문자열)합치기 위해서 사용하는 것임. -->
        <!-- "/posts/" + post.id; 이 형태가 위에 형태랑 같은 작용을 하는 것이라고 보면 됨. -->
         <RouterLink class="post-thumb" :to="`/posts/${post.id}`">
          <!-- :alt에 실제 서비스에는 대체 이미지를 활용하며, 이는 프론트에서 작업을 한다고 함. -->
          <img :src="post.image || loadFailedImg"
          :alt="`${post.id}번 이미지`"
          @error="handleLoadImageError" >

         </RouterLink>
       </div>
    </div>
    <div class="more">
      <button
      v-if="hasNext"
      class="btn btn-outline"
      @click="getPagination()"
      >더 보기</button>
    </div>
  </main>
</template>

<!-- ―――――――――――――――――――――――― -->

<style scoped>
.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
