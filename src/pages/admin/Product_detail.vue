<script setup>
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
const product =
  {
    name: "Lều cắm trại 2 người NatureHikeee",
    price: 1500000,
    priceSale: 1200000,
    img: "../../src/assets/img/sp1.jpg",
    categoryId: "ee96",
    statusProduct: 0,
    isFeatured: 0,
    description: "Lều chống nước 2 lớp, dễ dựng, phù hợp cho 2 người.",
    id: "p001",
    variant_product: [
        {
          "id": "v1761640255500",
          "size": "XL",
          "color": "Đen",
          "price_variant": 70000,
          "quantity": 2
        },
        {
          "id": "v1761640347276",
          "size": "M",
          "color": "Xanh Lá",
          "price_variant": 50000,
          "quantity": 10
        },
        {
          "id": "v1761640369541",
          "size": "S",
          "color": "Vàng",
          "price_variant": 30000,
          "quantity": 11
        },
        {
          "id": "v1761640390326",
          "size": "XXL",
          "color": "Xanh",
          "price_variant": 30000,
          "quantity": 11
        }
      ],
  }
</script>
<template>
<div class="modal-content">
            <div class="modal-body">
                <div class="row">
                    <div class="col-md-4 text-center">
                        <img :src="product.img" :alt="product.name" class="img-fluid rounded shadow-sm mb-3" width="200">
                        <p class="fw-bold mt-2">{{ product.name }}</p>
                        <span class="badge bg-secondary">Mã: {{ product.id }}</span>
                    </div>
                    <div class="col-md-8">
                        <table class="table table-bordered align-middle">
                            <tbody>
                                <tr><th style="width: 30%">Tên sản phẩm</th><td>{{ product.name }}</td></tr>
                                <tr><th>Danh mục</th><td>{{ categories.find(c => c.id === product.categoryId)?.name }}</td></tr>
                                <tr><th>Giá</th><td>{{ product.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }) }}</td></tr>
                                <tr><th>Giá giảm</th><td>{{ product.priceSale ? product.priceSale.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }) : 'Không có' }}</td></tr>
                                <tr><th>Số lượng</th><td>{{ product.variant_product ? product.variant_product.reduce((acc, v) => acc + v.quantity, 0) : 0 }}</td></tr>
                                <tr><th>Trạng thái</th><td><span class="badge" :class="product.statusProduct == 0 ? 'bg-success' : 'bg-danger'">{{ product.statusProduct == 0 ? 'Đang bán' : 'Ngừng bán' }}</span></td></tr>
                                <tr><th>Nổi bật</th><td><span class="badge" :class="product.isFeatured == 0 ? 'bg-success' : 'bg-danger'">{{ product.isFeatured == 0 ? 'Có' : 'Không' }}</span></td></tr>
                                <tr><th>Mô tả</th><td style="white-space: normal;">{{ product.description || 'Chưa có mô tả' }}</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
        <h6 class="mt-4 mb-3 fw-bold text-primary">Danh sách biến thể</h6>
    <div class="d-flex justify-content-end mb-2">
        <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addVariantModal">
            <i class="bi bi-plus-circle"></i> Thêm biến thể
        </button>
    </div>

    <div class="table-responsive">
        <table class="table table-sm table-bordered align-middle">
            <thead class="table-light">
                <tr>
                    <th>#</th>
                    <th>Kích thước</th>
                    <th>Màu</th>
                    <th>Số lượng</th>
                    <th>Giá</th>
                    <th class="text-center">Hành động</th>
                </tr>
            </thead>
            <tbody>
                    <tr v-for="(v, i) in product.variant_product" :key="v.id">
                        <td>{{ i + 1 }}</td>
                        <td>{{ v.size }}</td>
                        <td>{{ v.color }}</td>
                        <td>{{ v.quantity }}</td>
                        <td>{{ v.price_variant.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }) }}</td>
                        <td>
                            <button class="btn btn-outline-warning btn-sm" data-bs-toggle="modal" :data-bs-target="`#editVariant-${v.id}`">
                                <i class="bi bi-pencil-square"></i>
                            </button>
                            <button class="btn btn-outline-danger btn-sm" data-bs-toggle="modal" :data-bs-target="`#deleteVariantModal-${v.id}`">
                                <i class="bi bi-trash"></i>
                            </button>
                            <div class="modal fade" :id="`editVariant-${v.id}`" tabindex="-1">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Sửa biến thể</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                </div>
                                <div class="modal-body">
                                    <div class="mb-2">
                                        <label class="form-label">Kích thước</label>
                                        <input type="text" class="form-control" :id="`variantSize-${v.id}`" :value="v.size">
                                    </div>
                                    <div class="mb-2">
                                        <label class="form-label">Màu</label>
                                        <input type="text" class="form-control" :id="`variantColor-${v.id}`" :value="v.color">
                                    </div>
                                    <div class="mb-2">
                                        <label class="form-label">Số lượng</label>
                                        <input type="number" class="form-control" :id="`variantQuantity-${v.id}`" :value="v.quantity">
                                    </div>
                                    <div class="mb-2">
                                        <label class="form-label">Giá</label>
                                        <input type="number" class="form-control" :id="`variantPrice-${v.id}`" :value="v.price_variant">
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                                    <button class="btn btn-warning" @click="updateVariant('${id}', '${v.id}')">Lưu</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Modal Xóa -->
                    <div class="modal fade" :id="`deleteVariantModal-${v.id}`" tabindex="-1">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">Xóa biến thể</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                </div>
                                <div class="modal-body">
                                    Xóa biến thể <b>{{ v.size }} - {{ v.color }}</b> ?
                                </div>
                                <div class="modal-footer">
                                    <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                                    <button type="button" class="btn btn-danger" @click="deleteVariant(id, v.id)">Xóa</button>
                                </div>
                            </div>
                        </div>
                    </div>
                        </td>

                    <!-- Modal Sửa -->
                    
                    </tr>
            </tbody>
        </table>
    </div>

    <!-- Modal Thêm -->
    <div class="modal fade" id="addVariantModal" tabindex="-1">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Thêm biến thể mới</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-2">
    <label class="form-label">Kích thước</label>
    <input type="text" class="form-control" id="variantSize">
</div>
<div class="mb-2">
    <label class="form-label">Màu</label>
    <input type="text" class="form-control" id="variantColor">
</div>
<div class="mb-2">
    <label class="form-label">Số lượng</label>
    <input type="number" class="form-control" id="variantQuantity">
</div>
<div class="mb-2">
    <label class="form-label">Giá</label>
    <input type="number" class="form-control" id="variantPrice">
</div>

                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button class="btn btn-primary" onclick="createVariant('${id}')">Thêm</button>
                </div>
            </div>
        </div>
    </div>
</template>