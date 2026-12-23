<script setup>
import Header from './components/Header.vue';
import UserInfo from './components/UserInfo.vue';
</script>

<template>
    <Header></Header>
    <UserInfo></UserInfo>
    <!-- 뷰 라우터를 출력하는 위치 -->
    <router-view></router-view>
    <!-- ―――――――――――――――――――――――― -->
    <!-- 위에 것과 동일 -->
    <!-- <Header /> -->
    <!-- <UserInfo></UserInfo> -->
    <!-- <router-view /> -->
</template>
