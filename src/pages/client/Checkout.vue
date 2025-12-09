<script setup>
const carts = [
  {
    productId: "p001",
    variantId: "v001",
    name: "Lều cắm trại 2 người NatureHikeee",
    color: "Xanh lá",
    size: "M",
    price: 1200000,
    variantPrice: 0,
    quantity: 2,
  },
  {
    productId: "p002",
    variantId: "v002",
    name: "Lều cắm trại 4 người Kazmi Dome",
    color: "Xám",
    size: "L",
    price: 2000000,
    variantPrice: 100000,
    quantity: 1,
  },
];
const total = carts.reduce(
  (sum, cart) => sum + (cart.price + cart.variantPrice) * cart.quantity,
  0
);
const shippingFee = 30000;
</script>
<template>
  <div class="content">
    <div class="row">
      <!-- Form khách hàng -->
      <div class="col-lg-6 mb-4">
        <div class="card">
          <div class="card-header text-center">Thông Tin Khách Hàng</div>
          <div class="card-body">
            <form id="checkoutForm">
              <div class="mb-3">
                <label class="form-label">Họ và Tên</label>
                <input
                  type="text"
                  class="form-control"
                  id="fullName"
                  placeholder="Nhập họ và tên"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Số Điện Thoại</label>
                <input
                  type="tel"
                  class="form-control"
                  id="phone"
                  placeholder="Nhập số điện thoại"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Thành Phố</label>
                <select class="form-select" id="city" required>
                  <option value="">Chọn thành phố</option>
                  <option value="hanoi">Hà Nội</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="danang">Đà Nẵng</option>
                  <option value="hue">Huế</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Phường</label>
                <select class="form-select" id="ward" required>
                  <option value="">Chọn phường</option>
                  <option value="phuocmy">Phước Mỹ</option>
                  <option value="haichau">Hải Châu</option>
                  <option value="thanhtam">Thanh Tâm</option>
                  <option value="sontra">Sơn Trà</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Địa Chỉ Cụ Thể</label>
                <input
                  type="text"
                  class="form-control"
                  id="address"
                  placeholder="Nhập địa chỉ cụ thể"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input
                  type="email"
                  class="form-control"
                  id="email"
                  placeholder="Nhập email"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Phương Thức Thanh Toán</label>
                <select class="form-select" id="paymentMethod" required>
                  <option value="">Chọn phương thức</option>
                  <option value="cod">Thanh toán khi nhận hàng (COD)</option>
                  <option value="bank">Chuyển khoản ngân hàng</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary w-100">
                Xác Nhận Thanh Toán
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Giỏ hàng và summary -->
      <div class="col-lg-6 mb-4">
        <div class="card">
          <div class="card-header text-center">Giỏ Hàng</div>
          <div class="card-body">
            <div v-for="item in carts" class="d-flex justify-content-between mt-3" id="checkoutItems">
              <span>
                {{ item.name }}
                <p>({{ item.color }} x {{ item.quantity }})</p>
              </span>
              <span>{{((item.price + item.variantPrice) * item.quantity).toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })}}</span>
            </div>
            <div class="summary mt-3">
              <div class="checkout-item">
                <span>Tạm tính:</span>
                <span>{{
                  total.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                }}</span>
              </div>
              <div class="checkout-item">
                <span>Phí vận chuyển:</span>
                <span>{{
                  shippingFee.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                }}</span>
              </div>
              <div
                class="checkout-item"
                style="border-bottom: none; font-size: 1.1em"
              >
                <strong>Tổng cộng:</strong>
                <strong class="text-danger">{{
                  (total + shippingFee).toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.content {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.card {
  border: none;
  border-radius: 0.75rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}

.card-header {
  background-color: #2a9d8f;
  color: #ffffff;
  font-size: 1.25rem;
  border-bottom: none;
}

.form-label {
  font-weight: 600;
}

.form-control,
.form-select {
  border-radius: 0.5rem;
}

.btn-primary {
  background-color: #e76f51;
  border: none;
}

.btn-primary:hover {
  background-color: #d65a3c;
}

.summary {
  background-color: #fff3e6;
  border-left: 4px solid #f4a261;
  padding: 1rem;
  border-radius: 0.5rem;
}

.checkout-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.checkout-item:last-child {
  border-bottom: none;
}
</style>
