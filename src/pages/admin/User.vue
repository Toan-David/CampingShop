<script setup>
import { RouterLink } from 'vue-router';

const users = [
  {
    id: "1",
    username: "Quốc Toàn",
    email: "toan@gmail.com",
    password: "toan123",
    phone: "0909123456",
    role: "1",
    status: "0",
  },
  {
    id: "fd61",
    username: "okokokoko",
    email: "Benkkhongankien@gmail.com",
    phone: "0338650614",
    password: "123456",
    confirmPassword: "123456",
    role: "0",
    status: "0",
  },
  {
    id: "7957",
    username: "anhkhbiwt",
    email: "nguyenthimysuong99999@gmail.com",
    phone: "0338650614",
    password: "123456",
    confirmPassword: "123456",
    role: "1",
    status: "0",
  },
  {
    id: "60b1",
    username: "anhkhbiwt",
    email: "nguyenthimysuong99999@gmail.com",
    phone: "0338650614",
    password: "123456",
    confirmPassword: "123456",
    role: "0",
    status: "0",
  },
  {
    id: "83cc",
    username: "anhkhbiwt",
    email: "nguyenthimysuong99999@gmail.com",
    phone: "0338650614",
    password: "123456",
    confirmPassword: "123456",
    role: "0",
    status: "0",
  },
  {
    id: "3ae5",
    username: "HuyBen",
    email: "huyben@gmail.com",
    phone: "0338650614",
    password: "123456",
    confirmPassword: "123456",
    role: "0",
    status: "0",
  },
];
</script>
<template>
  <div class="card">
    <!-- Tìm kiếm -->
    <div class="row mb-3">
      <div class="col-md-4">
        <input
          type="text"
          class="form-control"
          placeholder="Tìm theo tên, email hoặc SĐT..."
        />
      </div>
      <div class="col-md-2">
        <button class="btn btn-outline-secondary w-100">
          <i class="bi bi-search"></i> Tìm
        </button>
      </div>
    </div>
  </div>
  <div class="card mt-4">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Danh sách người dùng</h5>
    </div>
    <div class="card-body">
      <!-- Bảng user -->
      <div class="table-responsive">
        <table class="table table-striped align-middle">
          <thead class="table-light">
            <tr>
              <th>#</th>
              <th>Tên người dùng</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Vai trò</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(user, index) in users" :key="user.id">
              <td>{{ index + 1 }}</td>
              <td>{{ user.username }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.phone }}</td>
              <td>
                <span :class="user.role === '0' ? 'badge bg-danger' : 'badge bg-primary'">
                  {{ user.role === "0" ? "Admin" : "Khách hàng" }}
                </span>
              </td>
              <td>
                <span class="user-status" :class="user.status === '0' ? 'badge bg-success' : 'badge bg-secondary'">
                  {{ user.status === "0" ? "Hoạt động" : "Bị khóa" }}
                </span>
              </td>
              <td>
                <RouterLink
                  :to="`/admin/user/detail`"
                  class="btn btn-outline-info"
                  ><i class="bi bi-eye"></i
                ></RouterLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
