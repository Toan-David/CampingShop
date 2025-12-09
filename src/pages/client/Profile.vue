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
  <div class="profile-container">
    <div class="row">
      <div class="col-lg-4 mb-4">
        <div class="profile-card text-center">
          <div class="profile-img mb-3">
            <img src="../../assets/img/avt.jpg" alt="Avatar">
          </div>
          <div class="profile-details mb-3">
            <h2 id="profile-username">{{ users[0].username }}</h2>
          </div>

          <hr />
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card mb-4">
          <div class="card-header bg-success text-white">
            <i class="bi bi-person-lines-fill me-2"></i> Chi Tiết Liên Hệ
          </div>
          <div class="card-body contact-info">
            <p class="mb-2">
              <strong><i class="bi bi-envelope me-2"></i> Email: {{ users[0].email }}</strong>
              <a v-show="users[0].email === ''" href="#" id="profile-email">Chưa cập nhật</a>
            </p>
            <p class="mb-2">
              <strong
                ><i class="bi bi-telephone me-2"></i> Số điện thoại: {{ users[0].phone }}</strong
              >
              <a v-show="users[0].phone === ''" href="#" id="profile-phone">Chưa cập nhật</a>
            </p>
          </div>
        </div>

        <div class="order-history-section">
          <h4 class="mb-3" style="color: #2a9d8f">
            <i class="bi bi-box-seam me-2"></i> Lịch Sử Đơn Hàng
          </h4>
          <div id="order-history-list">
            <p class="text-center text-muted">Đang tải lịch sử đơn hàng...</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
