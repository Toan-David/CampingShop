<script setup>
const order = {
  id: "d5b0",
  customerInfo: {
    fullName: "Đinh Quốc Toàn",
    email: "toan@example.com",
    phone: "0123456789",
    address: "123 Đường ABC",
    ward: "Phường 1",
    city: "Thành phố XYZ",
    paymentMethod: "Thanh toán khi nhận hàng",
  },
  items: [
    { productId: "p007", quantity: 50, price: 320000 },
    { productId: "p002", quantity: 42, price: 2000000 },
    { productId: "p001", quantity: 20, price: 1200000 },
  ],
  totalAmount: 131870000,
  createdAt: "2025-10-28T20:13:46.164Z",
  status: 1,
};

// Format tiền
const formatCurrency = (num) => {
  return num.toLocaleString("vi-VN") + "₫";
};

// Convert trạng thái
const convertStatus = (status) => {
  switch (status) {
    case 0:
      return "Đang xử lý";
    case 1:
      return "Hoàn thành";
    case 2:
      return "Đã hủy";
    default:
      return "Không xác định";
  }
};
</script>
<template>
  <div class="card">
    <div class="card-header fw-bold">
      <i class="bi bi-receipt"></i> Chi tiết đơn hàng #{{ order.id }}
    </div>

    <div class="card-body">
      <!-- Thông tin đơn -->
      <div class="row mb-3">
        <div class="col-md-6">
          <p><strong>Khách hàng:</strong> {{ order.customerInfo.fullName }}</p>
          <p><strong>Email:</strong> {{ order.customerInfo.email }}</p>
          <p><strong>Số điện thoại:</strong> {{ order.customerInfo.phone }}</p>
        </div>

        <div class="col-md-6">
          <p>
            <strong>Ngày đặt:</strong>
            {{ new Date(order.createdAt).toLocaleString("vi-VN") }}
          </p>

          <p>
            <strong>Trạng thái:</strong>
            <span class="badge bg-warning">
              {{ convertStatus(order.status) }}
            </span>
          </p>

          <p>
            <strong>Tổng tiền:</strong>
            <span class="fw-bold text-danger">
              {{ formatCurrency(order.totalAmount) }}
            </span>
          </p>
        </div>
      </div>

      <!-- Sản phẩm -->
      <table class="table table-bordered">
        <thead class="table-light">
          <tr>
            <th>#</th>
            <th>Tên sản phẩm</th>
            <th>Số lượng</th>
            <th>Đơn giá</th>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, idx) in order.items" :key="item.productId">
            <td>{{ idx + 1 }}</td>
            <td>{{ item.productName || item.productId }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ formatCurrency(item.price) }}</td>
            <td>{{ formatCurrency(item.price * item.quantity) }}</td>
          </tr>
        </tbody>
      </table>

      <!-- Giao hàng -->
      <h6 class="fw-bold fs-3 mt-4">Thông tin giao hàng</h6>
      <p class="mt-3">
        <strong>Địa chỉ:</strong>
        {{ order.customerInfo.address }}, {{ order.customerInfo.ward }},
        {{ order.customerInfo.city }}
      </p>

      <p>
        <strong>Phương thức thanh toán:</strong>
        {{ order.customerInfo.paymentMethod }}
      </p>

      <div>
        <h6 class="fw-bold">Cập nhật trạng thái</h6>
        <div class="row g-2">
          <div class="col-md-3">
            <select class="form-select" id="statusSelect">
              <option value="0">Đang xử lý</option>
              <option value="1">Hoàn thành</option>
              <option value="2">Đã hủy</option>
            </select>
          </div>
          <div class="col-md-2">
            <button class="btn btn-primary" id="updateStatusBtn">
              Cập nhật
            </button>
          </div>
        </div>
      </div>

      <!-- Nút -->
      <div class="d-flex justify-content-end mt-4">
        <RouterLink to="/admin/order" class="btn btn-secondary">
          <i class="bi bi-arrow-left"></i> Quay lại
        </RouterLink>
      </div>
    </div>
  </div>
</template>
