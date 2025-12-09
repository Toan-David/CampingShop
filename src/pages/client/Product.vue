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
</script>
<template>
  <section>
    <div class="container">
      <div class="text-center my-5">
        <h2 class="fw-bold">Danh sách sản phẩm</h2>
        <p class="text-muted">
          Khám phá các sản phẩm cắm trại chất lượng cho hành trình của bạn
        </p>
      </div>

      <!-- Thanh lọc sản phẩm -->
      <div class="filter-bar">
        <form class="row justify-content-center g-3 mb-4">
          <div class="col-md-4">
            <select class="form-select">
              <option selected>Tất cả</option>
              <option value="1">Giá thấp đến cao</option>
              <option value="2">Giá cao đến thấp</option>
            </select>
          </div>
          <div class="col-md-4">
            <input
              type="text"
              id="searchInput"
              class="form-control"
              placeholder="Tìm kiếm sản phẩm..."
            />
          </div>
        </form>
      </div>
      <h2
        class="text-center mb-4"
        style="
          color: #e76f51;
          font-weight: 700;
          font-size: 2rem;
          border-bottom: 2px solid #e76f51;
          display: inline-block;
          padding-bottom: 0.25rem;
        "
      ></h2>
      <div
        class="category-tags d-flex flex-wrap gap-2 mt-3 justify-content-center"
      >
        <button
          v-for="cate in categories"
          class="category-chip"
          data-category="null"
        >
          {{ cate.name }}
        </button>
      </div>
      <div class="row">
        <div v-for="item in products" class="col-lg-3 mt-3 fade-in">
          <div class="card product-card h-100 shadow-lg">
            <a href="#" class="product-link">
              <img :src="item.img" class="product-image" :alt="item.name" />
            </a>
            <div class="card-body">
              <RouterLink to="/productdetail" class="product-title-link">
                <h5 class="product-title">{{ item.name }}</h5>
              </RouterLink>
              <p class="product-category text-muted small">
                {{ categories.find((cat) => cat.id === item.categoryId)?.name }}
              </p>
              <p class="product-price d-inline">
                {{
                  item.price.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                }}
              </p>
              <p class="product-description">{{ item.description }}</p>
              <div class="d-flex justify-content-center">
                <a href="#" class="btn add-to-cart-button">
                  <i class="bi bi-cart"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
