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
  },
];
const totalQuantity = products.reduce((sum, pro) => {
    return sum + pro.variant_product.reduce((variantSum, variant) => variantSum + variant.quantity, 0);
}, 0);
</script>
<template>
  <!-- Breadcrumb -->
  <nav aria-label="breadcrumb" class="container mt-4">
    <ol class="breadcrumb">
      <li class="breadcrumb-item"><RouterLink to="/">Trang chủ</RouterLink></li>
      <li class="breadcrumb-item active" aria-current="page">
        Chi tiết sản phẩm
      </li>
    </ol>
  </nav>

  <!-- Chi tiết sản phẩm -->
  <section v-for="pro in products" class="container product-detail my-5">
    <div class="row g-4 align-items-center">
      <div class="col-md-6">
        <img
          :src="pro.img"
          :alt="pro.name"
          class="img-fluid product-detail-img"
        />
      </div>
      <div class="col-md-6">
        <h2 class="fw-bold mb-3">{{ pro.name }}</h2>
        <p class="product-price gap-3">
          <span class="text-danger fw-bold fs-2">{{
            pro.priceSale.toLocaleString("vi-VN", {
              style: "currency",
              currency: "VND",
            })
          }}</span>
          <s class="text-success fw-bold fs-4 ms-3">{{
            pro.price.toLocaleString("vi-VN", {
              style: "currency",
              currency: "VND",
            })
          }}</s>
        </p>

        <p class="text-muted mb-4">
          {{ pro.description || "Chưa có mô tả sản phẩm." }}
        </p>
        <div class="mb-3">
                    <label class="form-label fw-bold">Chọn màu sắc:</label>
                    <div id="colorOptions" class="d-flex flex-wrap gap-2">
                        <div class="form-check" v-for="variant in pro.variant_product" :key="variant.id">
                            <input
                                class="form-check-input"
                                type="radio"
                                :id="'color-' + variant.id"
                                name="color"
                                :value="variant.color"
                            >
                            <label class="form-check-label" :for="'color-' + variant.id">
                                {{ variant.color }}
                            </label>
                        </div>
                    </div>
                </div>
                <div class="mb-3">
                    <label class="form-label fw-bold">Chọn kích cỡ:</label>
                    <div id="colorOptions" class="d-flex flex-wrap gap-2">
                        <div class="form-check" v-for="variant in pro.variant_product" :key="variant.id">
                            <input
                                class="form-check-input"
                                type="radio"
                                :id="'size-' + variant.id"
                                name="size"
                                :value="variant.size"
                            >
                            <label class="form-check-label" :for="'size-' + variant.id">
                                {{ variant.size }}
                            </label>
                        </div>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="quantityInput" class="form-label fw-bold">Số lượng:</label>
                    <input id="quantityInput" type="number" class="form-control w-25" min="1" value="1" disabled>
                </div>
                <div id="variantInfo" class="mt-2 text-muted">
                    <p>Giá khi mua: <span class="text-danger fw-bold fs-4 ms-2" id="variantPrice">{{ pro.priceSale.toLocaleString("vi-VN", { style: "currency", currency: "VND" }) }}</span></p>
                    <p>Số lượng còn lại: <span id="variantQuantity">{{ totalQuantity }}</span></p>
                </div>
        <div class="d-flex gap-3 mb-4">
          <button id="btnAddCart" class="btn btn-add-to-cart">
            <i class="bi bi-cart-plus"></i> Thêm vào giỏ hàng
          </button>
          <button id="btnBuyNow" class="btn btn-buy-now">
            Mua ngay
          </button>
        </div>
        <hr class="my-4" />
        <h5 class="fw-bold mb-3">Thông tin</h5>
        <ul class="list-unstyled">
          <li class="mb-2">
            <i class="bi bi-check-circle-fill text-success me-2"></i> Loại:
            {{
              categories.find((cat) => cat.id === pro.categoryId)?.name ||
              "Chưa xác định"
            }}
          </li>
          <li class="mb-2">
            <i class="bi bi-check-circle-fill text-success me-2"></i> Mã sản
            phẩm: {{ pro.id }}
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Sản phẩm liên quan -->
</template>
<style scoped>
        :root {
            --primary-color: #fd7e14;
            --secondary-color: #ffaa5c;
            --accent-color: #20c997;
            --bg-light: #f5f5f5;
            --text-muted: #6c757d;
        }
        a{
            text-decoration: none;
            color: var(--text-muted);
        }
        .product-detail {
            background: #fff;
            border-radius: 20px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            padding: 2rem;
            margin-top: 2rem;
            animation: fadeIn 0.6s ease-in;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .product-detail-img {
            max-height: 550px;
            object-fit: cover;
            border-radius: 15px;
            border: 1px solid rgba(0, 0, 0, 0.05);
            transition: transform 0.5s ease, box-shadow 0.5s ease;
        }

        .product-detail-img:hover {
            transform: scale(1.03) rotate(2deg);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .product-price {
            color: var(--primary-color);
            font-size: 2.5rem;
            font-weight: 600;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
        }

        .btn-add-to-cart,
        .btn-buy-now {
            padding: 12px 25px;
            border-radius: 30px;
            font-weight: 500;
            transition: all 0.4s ease;
        }

        .btn-add-to-cart {
            background-color: var(--accent-color);
            border: none;
        }

        .btn-add-to-cart:hover {
            background-color: #1aa87a;
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 6px 20px rgba(32, 201, 151, 0.3);
        }

        .btn-buy-now {
            background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
            border: none;
        }

        .btn-buy-now:hover {
            background: linear-gradient(45deg, #ffaa5c, #fd7e14);
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 6px 20px rgba(253, 126, 20, 0.3);
        }

        .related-products .card {
            background: #fff;
            border: none;
            border-radius: 15px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
            transition: all 0.4s ease;
            overflow: hidden;
        }

        .related-products .card:hover {
            transform: translateY(-10px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
        }

        .card-img-top {
            height: 220px;
            object-fit: cover;
            transition: transform 0.4s ease;
        }

        .card:hover .card-img-top {
            transform: scale(1.1);
        }

        .btn-sm {
            background-color: var(--accent-color);
            color: #fff;
            border-radius: 20px;
            padding: 8px 20px;
            transition: all 0.3s ease;
        }

        .btn-sm:hover {
            background-color: #1aa87a;
            transform: scale(1.1);
        }

        .breadcrumb {
            background: rgba(255, 255, 255, 0.8);
            border-radius: 10px;
            padding: 0.75rem 1rem;
        }
        </style>
