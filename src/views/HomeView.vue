<script>
import {applyPureReactInVue} from 'veaury';
import {reactive, ref} from 'vue';

import ChatReactComponent from '../react_app/Chat.jsx';

export default {
  components: {
    Chat: applyPureReactInVue(ChatReactComponent)
  },
  setup() {
    const userRef = ref(null);
    const messageCountRef = ref(null);
    // The access token stays only in memory. Don't save it in code, files, URLs, or browser storage.
    const form = reactive({ userId: '', accessToken: '', nickname: '' });
    const loginUser = ref(null);
    const loginError = ref('');
    return {
      form,
      loginUser,
      loginError,
      login: () => {
        const userId = form.userId.trim();
        const accessToken = form.accessToken.trim();
        if (!userId || !accessToken) {
          loginError.value = 'Enter a user ID and an access token.';
          return;
        }
        loginError.value = '';
        loginUser.value = { userId, accessToken, nickname: form.nickname.trim() };
        form.accessToken = '';
      },
      // Returns to the form when UIKit can't connect, for example because the access token is wrong.
      onLoginFailed: (error) => {
        loginError.value = error?.message || 'Failed to log in.';
        loginUser.value = null;
      },
      setSbUserInfo: (user)=>{
        userRef.value = user; 
      },
      setUnreadMessageCount: (count)=>{
        messageCountRef.value = count;
      },
      sbUserInfo: userRef,
      messageCount: messageCountRef
    }
  }
}
</script>

<template>
  <header class="header">
  <svg class="logo" viewBox="0 0 128 128" width="24" height="24" data-v-97393f76=""><path fill="#42b883" d="M78.8,10L64,35.4L49.2,10H0l64,110l64-110C128,10,78.8,10,78.8,10z" data-v-97393f76=""></path><path fill="#35495e" d="M78.8,10L64,35.4L49.2,10H25.6L64,76l38.4-66H78.8z" data-v-97393f76=""></path></svg>
    Your Vue.js App 
      <div class="message-count">
        <img class="message-icon" src="@/assets/message.png" alt=""/>
        <div class="current-count" v-if="messageCount> 0 ">{{messageCount}}</div>
      </div>
      <div class="nickname">{{sbUserInfo?.nickname}}</div>

  </header>

  <main>
      <Chat v-if="loginUser" :user="loginUser" :onLoginFailed="onLoginFailed" :setSbUserInfo="setSbUserInfo" :setUnreadMessageCount="setUnreadMessageCount"/>
      <form v-else class="login-form" @submit.prevent="login">
        <label>User ID <input v-model="form.userId" autocomplete="off" required /></label>
        <label>Access token <input v-model="form.accessToken" type="password" autocomplete="off" required /></label>
        <label>Nickname (optional) <input v-model="form.nickname" autocomplete="off" /></label>
        <button type="submit">Log in</button>
        <p v-if="loginError" class="login-error" role="alert">{{loginError}}</p>
      </form>
  </main>
</template>

<style scoped>
.login-form{
  display:flex;
  flex-direction:column;
  gap:12px;
  width:280px;
  margin:80px auto;
}
.login-form label{
  display:flex;
  flex-direction:column;
  gap:4px;
}
.login-form input{
  padding:8px;
}
.login-error{
  color:#c0392b;
}
.nickname{
  display:inline;
  font-size:17px;
  float:right;
  margin-right: 8px;
}
.message-count{
  display:inline;
  position:relative;
  font-size:17px;
  float:right;
}

.message-icon{
  width: 32px;
  filter: invert(1);
}

.current-count{
  position: absolute;
  top: -5px;
  right: -8px;
  font-size: 12px;
  background: #d02929;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  text-align: center;
}

.header{
  border-bottom: 1px solid #eaeaea;
  font-weight:700;
  background-color: #742ddd;
  padding:15px;
  color:white;
  font-size: 18px;
  box-shadow: 0px 0px 2px 0px #ccc;
}

.logo{
  display: inline-block;
  vertical-align:text-bottom;
}
</style>
