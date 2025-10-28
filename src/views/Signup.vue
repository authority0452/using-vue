<template>
  <div class="auth-page">
    <h2>Sign Up</h2>
    <form @submit.prevent="signup">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Create Account</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { setSession } from "../store/session";

const email = ref("");
const password = ref("");
const router = useRouter();

const signup = () => {
  setSession({ token: "fake-jwt", user: { email: email.value } });
  router.push("/dashboard");
};
</script>
