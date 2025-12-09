<script setup>
import { RouterLink, RouterView } from "vue-router";

const categories = [
  {
    name: "Túi ngủ",
    status: "0",
    id: "2",
  },
  {
    id: "4",
    name: "Ba lô",
    status: "1",
  },
  {
    id: "5",
    name: "Đèn cắm trại",
    status: "1",
  },
  {
    id: "f94b",
    name: "Bếp cắm trại",
    status: "1",
  },
  {
    id: "ea92",
    name: "Phụ kiện dã ngoại",
    status: "1",
  },
  {
    name: "Lều cắm trại",
    status: "1",
    id: "ee96",
  },
];
const products = [
  {
    name: "Lều cắm trại 2 người NatureHikeee",
    price: 1500000,
    priceSale: 1200000,
    img: "../src/assets/img/sp1.jpg",
    categoryId: "ee96",
    statusProduct: 0,
    isFeatured: 0,
    description: "Lều chống nước 2 lớp, dễ dựng, phù hợp cho 2 người.",
    id: "p001",
    variant_product: [
      {
        id: "v1761640255500",
        size: "XL",
        color: "Đen",
        price_variant: 70000,
        quantity: 2,
      },
      {
        id: "v1761640347276",
        size: "M",
        color: "Xanh Lá",
        price_variant: 50000,
        quantity: 10,
      },
      {
        id: "v1761640369541",
        size: "S",
        color: "Vàng",
        price_variant: 30000,
        quantity: 11,
      },
      {
        id: "v1761640390326",
        size: "XXL",
        color: "Xanh",
        price_variant: 30000,
        quantity: 11,
      },
    ],
  },
  {
    name: "Lều cắm trại 4 người Kazmi Dome",
    price: 2400000,
    priceSale: 2000000,
    img: "../src/assets/img/sp2.webp",
    categoryId: "ee96",
    statusProduct: 0,
    isFeatured: 0,
    description: "Lều siêu rộng 4 người, chống tia UV, thiết kế thoáng khí.",
    id: "p002",
  },
  {
    name: "Túi ngủ du lịch Coleman",
    price: 850000,
    priceSale: 750000,
    img: "../src/assets/img/sp3.webp",
    categoryId: "2",
    statusProduct: 0,
    isFeatured: 0,
    description: "Túi ngủ chống nước, lớp lót mềm mại, giữ ấm tốt.",
    id: "p003",
  },
  {
    name: "Túi ngủ mùa đông NatureHike",
    price: 980000,
    priceSale: 0,
    img: "../src/assets/img/sp4.jpg",
    categoryId: "2",
    statusProduct: 0,
    isFeatured: 0,
    description: "Túi ngủ dày, chịu nhiệt độ thấp, phù hợp leo núi.",
    id: "p004",
  },
  {
    name: "Ba lô dã ngoại 40L chống nước",
    price: 680000,
    priceSale: 0,
    img: "../src/assets/img/sp5.webp",
    categoryId: "4",
    statusProduct: 0,
    isFeatured: 1,
    description: "Ba lô du lịch dung tích 40L, nhiều ngăn, vải chống thấm.",
    id: "p005",
  },
  {
    name: "Ba lô leo núi 60L chuyên dụng",
    price: 980000,
    priceSale: 850000,
    img: "../src/assets/img/sp6.webp",
    categoryId: "4",
    statusProduct: 0,
    isFeatured: 0,
    description: "Dung tích 60L, khung trợ lực, dây đeo thoáng khí.",
    id: "p006",
  },
  {
    name: "Đèn cắm trại năng lượng mặt trời",
    price: 320000,
    priceSale: 0,
    img: "../src/assets/img/sp2.webp",
    categoryId: "5",
    statusProduct: 0,
    isFeatured: 0,
    description: "Đèn sạc năng lượng mặt trời, độ sáng cao, bền bỉ.",
    id: "p007",
  },
  {
    name: "Bếp gas du lịch gấp gọn",
    price: 350000,
    priceSale: 299000,
    img: "../src/assets/img/sp6.webp",
    categoryId: "f94b",
    statusProduct: 1,
    isFeatured: 0,
    description: "Bếp gas nhỏ gọn, dễ lắp bình mini, phù hợp picnic.",
    id: "p010",
  },
];
const quantity = products
  .map((p) =>
    p.variant_product
      ? p.variant_product.reduce((acc, v) => acc + v.quantity, 0)
      : 0
  )
  .reduce((acc, val) => acc + val, 0);
let index = 1;
</script>
<template>
  <div class="card mb-3">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Quản lý sản phẩm</h5>
      <RouterLink to="/admin/product/create" class="btn btn-sm btn-primary">
        <i class="bi bi-plus-circle"></i> Thêm sản phẩm
      </RouterLink>
    </div>
    <div class="card-body">
      <div class="row mb-3">
        <div class="col-md-4">
          <input
            type="text"
            id="searchInput"
            class="form-control"
            placeholder="Tìm kiếm sản phẩm..."
          />
        </div>
        <div class="col-md-3">
          <select class="form-select" id="productCategory">
            <option value="">Tất cả danh mục</option>
            <option v-for="cate in categories" :value="cate.id">
              {{ cate.name }}
            </option>
          </select>
        </div>
        <div class="col-md-2">
          <input
            type="number"
            id="minPrice"
            class="form-control"
            placeholder="Giá tối thiểu"
            min="0"
          />
        </div>
        <div class="col-md-2">
          <input
            type="number"
            id="maxPrice"
            class="form-control"
            placeholder="Giá tối đa"
            min="0"
          />
        </div>
        <div class="col-md-1">
          <button class="btn btn-outline-secondary w-100" id="filterBtn">
            <i class="bi bi-funnel"></i> Lọc
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Bảng sản phẩm -->
  <div class="card">
    <div class="card-header fw-bold">
      <i class="bi bi-list"></i> Danh sách sản phẩm
    </div>
    <div class="card-body">
      <table class="table table-bordered" id="product-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Tên</th>
            <th>Hình ảnh</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products">
            <td>{{ index++ }}</td>
            <td>{{ product.name }}</td>
            <td>
              <img
                :src="product.img"
                :alt="product.name"
                height="100"
                class="rounded"
              />
            </td>
            <td>
              {{ categories.find((c) => c.id === product.categoryId)?.name }}
            </td>
            <td>
              {{
                new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(product.price || 0)
              }}
            </td>
            <td>{{ quantity }}</td>
            <td>
              <span
                class="badge"
                :class="product.statusProduct == 0 ? 'bg-success' : 'bg-danger'"
                >{{
                  product.statusProduct == 0 ? "Đang bán" : "Ngừng bán"
                }}</span
              >
            </td>
            <td>
              <RouterLink
                :to="`/admin/product/detail`"
                class="btn btn-outline-info"
              >
                <i class="bi bi-eye"></i>
              </RouterLink>
              <RouterLink
                :to="`/admin/product/edit`"
                class="btn btn-outline-warning"
              >
                <i class="bi bi-pencil"></i>
              </RouterLink>
              <button
                class="btn btn-outline-danger"
                data-bs-toggle="modal"
                :data-bs-target="`#deleteModal-${product.id}`"
              >
                <i class="bi bi-trash"></i>
              </button>
              <div
                class="modal fade"
                :id="`deleteModal-${product.id}`"
                tabindex="-1"
                :aria-labelledby="`deleteModalLabel-${product.id}`"
                aria-hidden="true"
              >
                <div class="modal-dialog">
                  <div class="modal-content">
                    <div class="modal-header">
                      <h5
                        class="modal-title"
                        :id="`deleteModalLabel-${product.id}`"
                      >
                        Xóa sản phẩm
                      </h5>
                      <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                      ></button>
                    </div>
                    <div class="modal-body">
                      Bạn có chắc chắn muốn xóa <b>{{ product.name }}</b> không?
                    </div>
                    <div class="modal-footer">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal"
                      >
                        Đóng
                      </button>
                      <button
                        type="button"
                        class="btn btn-danger"
                        @click="productService.delete(product.id)"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
