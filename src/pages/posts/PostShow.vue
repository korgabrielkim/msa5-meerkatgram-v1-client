<script setup>
import { onBeforeMount, ref } from 'vue';
import myAxios from '../../api/myAxios';
import { useRoute } from 'vue-router';
import { dateFormatToYYYYMMDDHHmm } from '../../utils/dateFommatter';
import dayjs from 'dayjs';
import loadFailedImg from '../../assets/common/load-failed.png';
// useRouter : 페이지 전환 등 이동과 관련 처리를 담당 / useRoute : 패스 정보 등 메타 데이터를 이용할 때 이용.
// useRoute() : 현재 활성화 된 라우트 정보를 가져올 때 사용
// useRouter() : 페이지 이동과 같은 네비게이션을 제어할 때 사용
// ――――――――――――――――――――――――――――――――――――――――
// 이미지 로딩 실패시 대체 이미지 사용
// ――――――――――――――――――――――――――――――――――――――――
const handleLoadImageError = (event) => {
  event.target.onerror = null; // 대체 이미지도 실패할 경우, 무한루프 방지하는 코드.
  event.target.src = loadFailedImg;
}
const route = useRoute();

const post = ref(null); // object(객체)를 받을 때에는 null로 받는 경우가 많음.

// 백에 호출해서 마운트전에 받아오는 처리가 딱 한번 작동할 가능성이 높기 때문에 선언 없이 바로 함수를 작성하는 것임. 함수를 별도로 선언하는 것은 동일 함수가 복수로 사용될때.
onBeforeMount(async ()=>{
  try{
    const id = route.params.id;
    const response = await myAxios.get(`/api/posts/${id}`);
    post.value = response.data.payload;
  } catch(error){
    console.log(error);
  }
});

// Component를 생성할 때의 흐름(코드)
// 1. 해당 컴포넌트의 script를 먼저 읽고 준비한다.
// 2. mount를 하기위한 template을 먼저 읽고 mount할 준비를 한다.
// 2-1. `onBeforeMount()` 라이플 사이클 훅이 있다면, 해당 훅을 실행한다. (없으면 그냥 통과)
// 3. 해당 template를 mount한다.
</script>
<template>
  <main class="page">
    <!-- v-if는 조건이 참일 때, 동작을 하고 아닐때에는 동작하지 않는 명령어임.
     자바스크립터에서 false인 경우 : 0, "", undefined NaN -->
    <article v-if="post" class="post-detail">
        <div class="post-image">
          <img :src="post.image || loadFailedImg"
          :alt="`${post.id}번 이미지`"
          @error="handleLoadImageError">

        </div>
        <div class="post-body">
          <div class="post-meta">
            <div class="author-box">
              <img :src="post.author.profile" :alt="post.id" class="avatar">
              <div>
                <span class="post-author">{{ post.author.nickname }}</span>
                <!-- <span class="psot-date">{{dateFormatToYYYYMMDDHHmm(post.createdAt)}}</span> -->
                <span class="psot-date">{{dayjs(post.createdAt).format('YYYY년MM월DD일')}}</span>
              </div>
            </div>
            <div class="post-actions">
              <div class="like">
                <button class="btn btn-icon">
                  <span class="icon" :class="post.liked ? 'icon-heart' : 'icon-heart-outline'"></span>
                </button>
                <span>{{post.likeCount}}</span>
              </div>
              <!-- TODO: 로그인 구현 후 유저의 권한에 따라 출력 여부 수정 작업 진행할 것. -->
              <button class="btn btn-icon">
                <span class="icon icon-trash"></span>
              </button>
            </div>
          </div>
          <p class="post-content">{{ post.content }}</p>
          <!-- TODO: 코멘트 추가 후 구현하기 -->
        </div>
    </article>
  </main>
</template>

<style scoped>
.post-detail {
  display: grid;
  gap: var(--space-4);
}
.post-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.post-author {
  font-weight: 700;
  margin-right: var(--space-2);
}
.post-date {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
.post-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.post-content {
  margin: 0;
  white-space: pre-wrap;
}
.like {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 700;
}
.like-on {
  color: var(--color-accent);
}
.author-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--space-5);
  }
}
</style>
