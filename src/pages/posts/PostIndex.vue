<script setup lang="ts">
import { onBeforeMount } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';

// ――――――――――――――――――――――――
// 서버와 통신하는 함수 선언
// ――――――――――――――――――――――――
// async 는 함수 레벨에 작성을 해줘야 함.
const getPagination = async ()=>{
  try{
    const response = await myAxios.get('/api/posts');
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
      <RouterLink class="post-thumb" to="/posts/1">
        <img src="" alt="">
      </RouterLink>
       <RouterLink class="post-thumb" to="/posts/2">
        <img src="" alt="">
      </RouterLink>
       <RouterLink class="post-thumb" to="/posts/3">
        <img src="" alt="">
      </RouterLink>
       <RouterLink class="post-thumb" to="/posts/4">
        <img src="" alt="">
      </RouterLink>
       <RouterLink class="post-thumb" to="/posts/5">
        <img src="" alt="">
      </RouterLink>
       <RouterLink class="post-thumb" to="/posts/6">
        <img src="" alt="">
      </RouterLink>
    </div>
    <div class="more">
      <button class="btn btn-outline">더 보기</button>
    </div>
  </main>
</template>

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
