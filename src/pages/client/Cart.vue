<script setup>

const products = [
  {
    name: "Lều cắm trại 2 người NatureHikeee",
    price: 1500000,
    priceSale: 1200000,
    img: "../src/assets/img/sp1.jpg",
    categoryId: "fe72",
    statusProduct: 0,
    isFeatured: 0,
    description: "Lều chống nước 2 lớp, dễ dựng, phù hợp cho 2 người.",
    id: "p001",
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
</script>
<template>
  <div class="container my-5">
    <h2 class="mb-4">🛒 Giỏ hàng của bạn</h2>
    <div class="row">
      <div class="container my-5">
        <div class="row">
          <div class="col-lg-8" id="cartItems">
            <div
              v-for="cart in carts"
              class="card cart-card d-flex flex-row p-2 align-items-center mb-3"
              data-variant-id="${item.variantId}"
            >
              <img
                :src="
                  products.find((product) => product.id === cart.productId).img
                "
                :alt="cart.name"
              />
              <div class="card-body d-flex flex-column flex-grow-1">
                <h5 class="card-title">{{ cart.name }}</h5>
                <p class="text-muted mb-1">
                  Màu: {{ cart.color }}, Size: {{ cart.size }}
                </p>
                <p class="fw-bold text-success mb-1">
                  Giá:
                  {{
                    (cart.price + cart.variantPrice).toLocaleString("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    })
                  }}
                </p>
                <div class="d-flex align-items-center gap-2 mt-2">
                  <input
                    type="number"
                    class="form-control w-auto qty-input"
                    min="1"
                    max="50"
                    :value="cart.quantity"
                    data-productid="${item.productId}"
                    data-variantid="${item.variantId}"
                  />
                  <button
                    class="btn btn-danger btn-sm btn-remove"
                    data-productid="${item.productId}"
                    data-variantid="${item.variantId}"
                  >
                    <i class="bi bi-trash"></i> Xóa
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-4" id="cartSummary">
            <h4>Tóm tắt đơn hàng</h4>
            <p>
              Tạm tính:
              <span class="float-end fw-bold">{{
                total.toLocaleString("vi-VN", {
                  style: "currency",
                  currency: "VND",
                })
              }}</span>
            </p>
            <p>
              Phí vận chuyển: <span class="float-end fw-bold">30.000 ₫</span>
            </p>
            <hr />
            <p class="fw-bold">
              Tổng cộng:
              <span class="float-end text-success">{{
                (total + 30000).toLocaleString("vi-VN", {
                  style: "currency",
                  currency: "VND",
                })
              }}</span>
            </p>
            <RouterLink to="/checkout" class="btn btn-orange w-100 mt-3"
              >Thanh toán ngay</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.cart-card {
  border-radius: 15px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.cart-card img {
  border-radius: 15px 0 0 15px;
  object-fit: cover;
  width: 120px;
  height: 120px;
}

.cart-summary {
  border-radius: 15px;
  padding: 20px;
  background: #fff3e6;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.08);
}

.btn-orange {
  background: #f28b39;
  color: #fff;
  border-radius: 25px;
}

.btn-orange:hover {
  background: #d9772f;
  color: #fff;
}
</style>
