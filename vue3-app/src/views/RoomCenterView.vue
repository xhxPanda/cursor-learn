<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import AppShell from "../components/AppShell.vue";
import { fetchRooms } from "../services/roomService";
import type { Room, RoomQuery } from "../types/room";

const rooms = ref<Room[]>([]);
const loading = ref(false);
const pagination = reactive({
  total: 0,
  page: 1,
  pageSize: 10
});

const filters = reactive<RoomQuery>({
  roomId: "",
  roomTitle: "",
  boomId: "",
  sdk: "",
  status: ""
});

const statusOptions = [
  { label: "All", value: "" },
  { label: "On air", value: "On air" },
  { label: "Offline", value: "Offline" }
];

const sdkOptions = [
  { label: "All", value: "" },
  { label: "腾讯云", value: "腾讯云" },
  { label: "阿里云", value: "阿里云" }
];

async function loadRooms() {
  loading.value = true;
  const result = await fetchRooms({
    ...filters,
    page: pagination.page,
    pageSize: pagination.pageSize
  });
  rooms.value = result.data;
  pagination.total = result.total;
  loading.value = false;
}

function handleSearch() {
  pagination.page = 1;
  loadRooms();
}

function setPage(page: number) {
  pagination.page = page;
  loadRooms();
}

onMounted(() => {
  loadRooms();
});
</script>

<template>
  <AppShell breadcrumb="Live Rooms / Room Center">
    <div class="card search-card">
      <h2>Search</h2>
      <form class="search-form" @submit.prevent="handleSearch">
        <label>
          Room ID:
          <input v-model="filters.roomId" placeholder="Room ID" />
        </label>
        <label>
          Room Title:
          <input v-model="filters.roomTitle" placeholder="Room Title" />
        </label>
        <label>
          Boom ID:
          <input v-model="filters.boomId" placeholder="Boom ID" />
        </label>
        <label>
          SDK:
          <select v-model="filters.sdk">
            <option v-for="option in sdkOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </label>
        <label>
          Status:
          <select v-model="filters.status">
            <option v-for="option in statusOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </label>
        <div class="actions">
          <button type="submit">Search</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h2>Room List</h2>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Room ID</th>
              <th>Room Title</th>
              <th>Boom ID</th>
              <th>User Name</th>
              <th>Status</th>
              <th>SDK</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="6" class="empty-row">Loading...</td>
            </tr>
            <tr v-else-if="!rooms.length">
              <td colspan="6" class="empty-row">No data</td>
            </tr>
            <tr v-for="room in rooms" :key="room.roomId">
              <td>{{ room.roomId }}</td>
              <td>{{ room.roomTitle }}</td>
              <td>{{ room.boomId }}</td>
              <td>{{ room.userName }}</td>
              <td>{{ room.status }}</td>
              <td>{{ room.sdk }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="table-footer">
        <span>Total {{ pagination.total }}</span>
        <div class="page-size">
          <select v-model.number="pagination.pageSize" @change="handleSearch">
            <option :value="10">10/page</option>
            <option :value="20">20/page</option>
            <option :value="50">50/page</option>
          </select>
        </div>
        <div class="pagination">
          <button :disabled="pagination.page === 1" @click="setPage(pagination.page - 1)">‹</button>
          <button
            v-for="page in [1, 2, 3, 4, 5, 6]"
            :key="page"
            :class="{ active: page === pagination.page }"
            @click="setPage(page)"
          >
            {{ page }}
          </button>
          <span>…</span>
          <button class="ghost">20963</button>
          <div class="goto">
            <span>Go to</span>
            <input
              type="number"
              min="1"
              :max="Math.ceil(pagination.total / pagination.pageSize)"
              @keyup.enter="(event) => setPage(Number((event.target as HTMLInputElement).value) || 1)"
            />
          </div>
        </div>
      </div>
    </div>
  </AppShell>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}

.card h2 {
  margin: 0 0 1rem;
}

.search-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.search-form label {
  display: flex;
  flex-direction: column;
  font-size: 0.9rem;
  color: #475569;
  gap: 0.4rem;
}

.search-form input,
.search-form select {
  border: 1px solid #cbd5f5;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: #f8fafc;
}

.actions {
  display: flex;
  align-items: flex-end;
}

.actions button {
  padding: 0.65rem 1.5rem;
  background: #0ea5e9;
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  text-align: left;
  padding: 0.85rem 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

th {
  background: #0f172a;
  color: #fff;
  font-weight: 500;
}

tbody tr:hover {
  background: #f8fafc;
}

.empty-row {
  text-align: center;
  color: #94a3b8;
}

.table-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #475569;
}

.page-size select {
  border: 1px solid #cbd5f5;
  border-radius: 0.5rem;
  padding: 0.35rem 0.75rem;
  background: #fff;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.pagination button {
  border: 1px solid #cbd5f5;
  background: #fff;
  border-radius: 0.4rem;
  padding: 0.35rem 0.75rem;
  cursor: pointer;
}

.pagination button.active {
  background: #1d4ed8;
  color: #fff;
  border-color: #1d4ed8;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination .ghost {
  background: #f1f5f9;
}

.goto {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.goto input {
  width: 60px;
  border: 1px solid #cbd5f5;
  border-radius: 0.4rem;
  padding: 0.2rem 0.35rem;
}
</style>





