<script setup>
const users = [
  {
    id: "1",
    username: "Quốc Toàn",
    email: "toan@gmail.com",
    password: "toan123",
    phone: "0909123456",
    role: "0",
    status: "1",
  },
];
</script>
<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light p-3">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Hệ Thống Quản Lí</a>
      <div class="d-flex align-items-center ms-auto">
        <i class="bi bi-bell me-3 fs-4"></i>

        <!-- Dropdown user -->
        <div class="dropdown">
          <button
            class="btn btn-light d-flex align-items-center"
            type="button"
            id="dropdownUser"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span class="fw-bold me-2">{{ users[0].username }}</span>
            <img
              src="../assets/img/avt.jpg"
              alt="avatar"
              class="rounded-circle"
              width="35"
              height="35"
            />
          </button>
          <!-- <ul
            class="dropdown-menu dropdown-menu-end"
            aria-labelledby="dropdownUser"
          >
            <li><a class="dropdown-item" href="profile.html">Profile</a></li>
            <li><hr class="dropdown-divider" /></li>
            <li>
              <button class="dropdown-item" id="logout-btn">Đăng xuất</button>
            </li>
          </ul> -->
        </div>
      </div>
    </div>
  </nav>
</template>
