<script setup>
import { RouterLink } from 'vue-router';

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
<div class="card">
            <div class="card-header fw-bold">
                <i class="bi bi-pencil-square"></i> Chỉnh sửa sản phẩm
            </div>
            <div class="card-body" id="product-edit">
                    <form id="editProductForm" data-old-img="${p.img || ''}">
                        <input type="hidden" id="productId" value="{{ product.id }}">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Tên sản phẩm</label>
                            <input type="text" class="form-control" id="editProductName" :value="product.name ?? ''" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-semibold">Giá</label>
                            <input type="number" class="form-control" id="editProductPrice" :value="product.price ?? 0" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-semibold">Giá giảm</label>
                            <input type="number" class="form-control" id="editProductPriceSale" :value="product.priceSale ?? ''" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Danh mục</label>
                            <select class="form-select" id="selectEditCategory">
                                <option v-for="cate in categories" :value="cate.id" :selected="cate.id == product.categoryId">{{ cate.name }}</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-semibold">Trạng thái</label>
                            <select class="form-select" id="editProductStatus" required>
                                <option value="0" :selected="product.statusProduct == 0">Còn bán</option>
                                <option value="1" :selected="product.statusProduct == 1">Ngừng bán</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-semibold">Nổi bật</label>
                            <select class="form-select" id="editProductFeatured" required>
                                <option value="0" :selected="product.isFeatured == 0">Có</option>
                                <option value="1" :selected="product.isFeatured == 1">Không</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <img :src="product.img" height="100" class="rounded mb-2" id="currentImagePreview"/>
                            <input type="file" class="form-control" id="editProductImage" accept="image/*">
                            <div id="preview-container" class="row mt-3 g-3"></div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-semibold">Mô tả sản phẩm</label>
                            <textarea class="form-control" id="editProductDescription" rows="4">{{ product.description ?? 'Trống' }}</textarea>
                        </div>

                        <div class="d-flex justify-content-end">
                            <RouterLink to="/admin/product" class="btn btn-secondary me-2">Hủy</RouterLink>
                            <button type="button" class="btn btn-primary" id="btnSaveChanges" @click="updateProduct(product.id)">Lưu thay đổi</button>
                        </div>
                    </form>
            </div>
        </div>
</template>