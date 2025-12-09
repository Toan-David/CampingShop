<script setup>

const orders = [
  {
    id: "d5b0",
    customerInfo: { fullName: "Đinh Quốc Toàn" },
    items: [
      { productId: "p007", quantity: 50, price: 320000 },
      { productId: "p002", quantity: 42, price: 2000000 },
      { productId: "p001", quantity: 20, price: 1200000 },
    ],
    totalAmount: 131870000,
    createdAt: "2025-10-28T20:13:46.164Z",
    status: 1
  },
  {
    id: "a3c9",
    customerInfo: { fullName: "Nguyễn Thị Hồng" },
    items: [
      { productId: "p005", quantity: 10, price: 750000 },
      { productId: "p003", quantity: 5, price: 500000 },
    ],
    totalAmount: 12500000,
    createdAt: "2025-10-29T14:25:30.500Z",
    status: 0
  },
  {
    id: "f1e2",
    customerInfo: { fullName: "Trần Văn Nam" },
    items: [
      { productId: "p004", quantity: 2, price: 2000000 },
      { productId: "p006", quantity: 1, price: 300000 },
    ],
    totalAmount: 4300000,
    createdAt: "2025-10-30T09:45:12.300Z",
    status: 2
  }
];
</script>
<template>
  <div class="card mt-4">
        <div class="card-body">
      <div class="row mb-3">
        <div class="col-md-3">
          <select class="form-select" id="productCategory">
            <option value="">Trạng thái</option>
            <option>Đã giao hàng</option>
            <option>Đang xử lý</option>
            <option>Đã hủy</option>
          </select>
        </div>
      </div>
    </div>
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Quản lý đơn hàng</h5>
      <button class="btn btn-sm btn-success">
        <i class="bi bi-arrow-repeat"></i> Làm mới
      </button>
    </div>

    <div class="card-body">
      <div class="table-responsive">
        <table class="table table-striped align-middle">
          <thead class="table-light">
            <tr>
              <th>#</th>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Sản phẩm</th>
              <th>Tổng tiền</th>
              <th>Ngày đặt</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(o, i) in orders" :key="o.id">
              <td>{{ i + 1 }}</td>
              <td>{{ o.id }}</td>
              <td>{{ o.customerInfo.fullName }}</td>

              <td>
                {{ o.items.map(it => it.productId).join(', ') }}
              </td>

              <td>
                {{ new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND"
                   }).format(o.totalAmount)
                }}
              </td>

              <td>{{ new Date(o.createdAt).toLocaleString() }}</td>

              <td>
                <span
                  class="badge"
                  :class="{
                    'bg-warning': o.status === 0,
                    'bg-success': o.status === 1,
                    'bg-danger': o.status !== 0 && o.status !== 1
                  }"
                >
                  {{ o.status === 0 ? 'Đang xử lý'
                    : o.status === 1 ? 'Hoàn thành'
                    : 'Đã hủy'
                  }}
                </span>
              </td>

              <td>
                <RouterLink
                  to="/admin/order/detail"
                  class="btn btn-sm btn-outline-info"
                >
                  <i class="bi bi-eye"></i>
                </RouterLink>
              </td>
            </tr>
          </tbody>

        </table>
      </div>
    </div>
  </div>
</template>
