<template>
  <div class="auth-page">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { setSession } from "../store/session";

const email = ref("");
const password = ref("");
const error = ref("");
const router = useRouter();

const login = () => {
  if (email.value && password.value) {
    setSession({ token: "fake-jwt", user: { email: email.value } });
    router.push("/dashboard");
  } else {
    error.value = "Invalid credentials!";
  }
};
</script>
