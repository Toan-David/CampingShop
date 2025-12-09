<script setup>
import { RouterLink } from 'vue-router';

const users =
  {
    id: "1",
    username: "Quốc Toàn",
    email: "toan@gmail.com",
    password: "toan123",
    phone: "0909123456",
    role: "1",
    status: "0",
    location: {
        address: "123 Đường ABC, Quận 1, TP.HCM",
    },
        createdAt: "2023-01-15"
  }

</script>
<template>
        <div class="card mt-4">
            <div class="card-header fw-bold"><i class="bi bi-person-badge"></i> Thông tin chi tiết người dùng</div>
            <div class="card-body">
                <div class="row mb-3">
                    <div class="col-md-3 text-center">
                        <img src="../../assets/img/avt.jpg" width="200" height="200"
                            class="rounded-circle mb-3 user-avatar" alt="User Avatar">
                        <h5 class="fw-bold user-name">{{ users.username }}</h5>
                        <span class="badge bg-success user-status">{{ users.status == 0 ? 'Hoạt Động' : 'Bị chặn' }}</span>
                    </div>
                    <div class="col-md-9">
                        <p><strong>Email:</strong> <span class="user-email">{{ users.email }}</span></p>
                        <p><strong>Số điện thoại:</strong> <span class="user-phone">{{ users.phone }}</span></p>
                        <p><strong>Địa chỉ:</strong> <span class="user-address">{{ users.location.address }}</span></p>
                        <p><strong>Ngày đăng ký:</strong> <span class="user-created">{{ users.createdAt }}</span></p>
                        <p><strong>Vai trò:</strong> <span class="user-role" :class="users.role == 1 ? 'badge bg-danger': 'badge bg-primary'">{{ users.role == 1 ? 'Admin': 'Khách hàng' }}</span></p>
                    </div>
                </div>
                <div class="d-flex justify-content-end">
                    <RouterLink to="/admin/user" class="btn btn-secondary">
                        <i class="bi bi-arrow-left"></i> Quay lại
                    </RouterLink>
                </div>
            </div>
        </div>

        <div class="card mt-4">
            <div class="card-header fw-bold">
                <i class="bi bi-pencil-square"></i> Cập nhật trạng thái người dùng
            </div>
            <div class="card-body">
                <form id="updateStatusForm" class="row g-3">
                    <div class="col-md-8">
                        <label for="selectStatus" class="form-label">Trạng thái mới</label>
                        <select class="form-select" id="selectStatus" required>
                            <option value="0">Hoạt Động</option>
                            <option value="1">Bị chặn</option>
                        </select>
                    </div>
                    <div class="col-md-4 d-flex align-items-end">
                        <button type="submit" class="btn btn-success w-100">
                            <i class="bi bi-save"></i> Cập nhật
                        </button>
                    </div>
                </form>
                <div id="updateMessage" class="mt-2"></div>
            </div>
        </div>
</template>