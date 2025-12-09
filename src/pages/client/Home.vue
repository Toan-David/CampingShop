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
    categoryId: "ee96",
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

import { onMounted } from "vue";
import Swiper from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { RouterLink } from "vue-router";

Swiper.use([Navigation, Autoplay]);

onMounted(() => {
  new Swiper(".saleSwiper", {
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
</script>
<template>
  <section>
    <div class="container mt-2">
      <div
        id="carouselExampleCaptions"
        class="carousel slide"
        data-bs-ride="carousel"
      >
        <div class="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            class="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img
              src="../../assets/img/Banner_fisrt.jpg"
              class="d-block w-100"
              alt="..."
              width="1440px"
              height="600px"
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>Cắm trại thật sự yên bình</h5>
              <p>
                Một đêm cắm trại yên bình dưới bầu trời đầy sao, với lều sáng
                rực và ánh lửa trại ấm áp soi sáng khu rừng.
              </p>
            </div>
          </div>
          <div class="carousel-item">
            <img
              src="../../assets/img/Banner_seccond.jpg"
              class="d-block w-100"
              alt="..."
              width="1440px"
              height="600px"
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>Biển và Hoàng Hôn</h5>
              <p>
                Một buổi chiều cắm trại tuyệt đẹp bên bờ biển, với ánh hoàng hôn
                rực rỡ, những chiếc lều rực rỡ và tiếng cười đùa bên bàn picnic.
              </p>
            </div>
          </div>
          <div class="carousel-item">
            <img
              src="../../assets/img/Banner_third.jpg"
              class="d-block w-100"
              alt="..."
              width="1440px"
              height="600px"
            />
            <div class="carousel-caption d-none d-md-block">
              <h5>Đêm sao rực rỡ</h5>
              <p>
                Một đêm cắm trại huyền ảo giữa rừng sâu, dưới bầu trời rực rỡ
                với dải ngân hà lấp lánh. Những chiếc lều ấm áp ánh sáng bên
                cạnh đống lửa bập bùng, hòa quyện cùng tiếng gió nhẹ và hương
                thơm của thiên nhiên hoang dã, tạo nên không gian yên bình và kỳ
                diệu.
              </p>
            </div>
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  </section>
  <section>
    <div class="container">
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
      >
        Sản Phẩm Nổi Bật
      </h2>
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
          <div class="card product-card shadow-lg">
            <RouterLink to="/productdetail" class="product-link">
              <img :src="item.img" class="product-image" :alt="item.name" />
            </RouterLink>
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
                <RouterLink to="/cart" class="btn add-to-cart-button">
                  <i class="bi bi-cart"></i>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="container mt-5">
    <section class="sale-section my-5">
      <h2
        class="text-center mb-4 fw-bold text-uppercase"
        style="color: #cd853f"
      >
        🔥 Sản phẩm giảm giá 🔥
      </h2>
      <!-- Slider Container -->
      <div
        class="swiper saleSwiper"
      >
        <div class="swiper-wrapper"
>
          <div class="swiper-slide" v-for="sale in products .filter((p) => p.priceSale > 0)">
            <div class="card h-100 shadow-sm border-0">
              <div class="position-relative">
                <RouterLink to="/productdetail">
                  <img
                    :src="sale.img"
                    width="100%"
                    height="200"
                    class="card-img-top"
                    :alt="sale.name"
                  />
                  <span
                    class="badge bg-danger position-absolute top-0 start-0 m-2"
                  >
                    Sale
                  </span>
                </RouterLink>
              </div>

              <div class="card-body text-center">
                <h6 class="card-title fw-bold">{{ sale.name }}</h6>
                <p class="product-category text-muted small">
                  {{
                    categories.find((cat) => cat.id === sale.categoryId)?.name
                  }}
                </p>
                <p class="text-muted text-decoration-line-through">
                  {{
                    sale.price.toLocaleString("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    })
                  }}
                </p>

                <p class="text-danger fw-bold fs-5">
                  {{
                    sale.priceSale.toLocaleString("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    })
                  }}
                </p>

                <RouterLink to="/cart" class="btn btn-sm btn-outline-warning">
                  <i class="bi bi-cart-plus"></i> Thêm vào giỏ
                </RouterLink>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
      </div>
    </section>
  </div>
</template>
