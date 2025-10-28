<template>
  <div class="tickets-page">
    <h2>Manage Tickets</h2>
    <form @submit.prevent="createTicket" class="ticket-form">
      <input v-model="title" placeholder="Title" required />
      <input v-model="price" placeholder="Price" type="number" />
      <select v-model="status">
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <button type="submit">Add Ticket</button>
    </form>

    <div class="ticket-list">
      <div v-for="ticket in tickets" :key="ticket.id" class="ticket-card">
        <h3>{{ ticket.title }}</h3>
        <p>Status: <span :class="ticket.status">{{ ticket.status }}</span></p>
        <p>₦{{ ticket.price }}</p>
        <button @click="deleteTicket(ticket.id)">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { v4 as uuidv4 } from "uuid";

const title = ref("");
const price = ref("");
const status = ref("open");
const tickets = ref([]);

onMounted(() => {
  tickets.value = JSON.parse(localStorage.getItem("tickets")) || [];
});

const createTicket = () => {
  const newTicket = {
    id: uuidv4(),
    title: title.value,
    price: Number(price.value) || 0,
    status: status.value,
  };
  tickets.value.push(newTicket);
  localStorage.setItem("tickets", JSON.stringify(tickets.value));
  title.value = "";
  price.value = "";
};

const deleteTicket = (id) => {
  tickets.value = tickets.value.filter((t) => t.id !== id);
  localStorage.setItem("tickets", JSON.stringify(tickets.value));
};
</script>
