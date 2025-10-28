<template>
  <div class="dashboard">
    <h1>Welcome to your Dashboard</h1>
    <div class="stats">
      <div class="card"><h3>Total Tickets</h3><p>{{ tickets.length }}</p></div>
      <div class="card"><h3>Open</h3><p>{{ open }}</p></div>
      <div class="card"><h3>Closed</h3><p>{{ closed }}</p></div>
    </div>
    <router-link class="btn" to="/tickets">Manage Tickets</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const tickets = ref([]);
const open = ref(0);
const closed = ref(0);

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem("tickets")) || [];
  tickets.value = saved;
  open.value = saved.filter(t => t.status === "open").length;
  closed.value = saved.filter(t => t.status === "closed").length;
});
</script>
