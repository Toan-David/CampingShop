<template>
  <header>
    <nav class="navbar navbar-expand-sm navbar-light cl-primary">
      <div class="container">
        <RouterLink class="navbar-brand" to="/"
          ><img src="../assets/img/Logo.png" width="80" alt="logo"
        /></RouterLink>
        <button
          class="navbar-toggler d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavId"
          aria-controls="collapsibleNavId"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="collapsibleNavId">
          <ul class="navbar-nav me-auto mt-2 mt-lg-0">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/">Trang Chủ</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/product">Sản Phẩm</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/about">Về Chúng Tôi</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/warranty">Bảo Hành</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/admin">Trang Quản trị</RouterLink>
            </li>
          </ul>
          <form class="d-flex align-items-center flex-nowrap">
            <!-- Hiển thị user đã đăng nhập -->
            <div class="dropdown">
              <a
                class="text-white text-decoration-none dropdown-toggle"
                href="#"
                role="button"
                id="profileDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i class="bi bi-person-circle fs-4"></i>
              </a>
              <ul
                class="dropdown-menu dropdown-menu-end"
                aria-labelledby="profileDropdown"
              >
                <li><RouterLink class="dropdown-item" to="/profile">Hồ sơ</RouterLink></li>
                <li>
                  <button class="dropdown-item" id="logoutBtn">
                    Đăng xuất
                  </button>
                </li>
              </ul>
            </div>
            <!-- Giỏ hàng -->
            <RouterLink
              to="/cart"
              class="text-white position-relative me-2"
              style="font-size: 1.4rem"
            >
              <i class="bi bi-cart"></i>
            </RouterLink>

            <!-- Nút đăng nhập -->
            <button
              id="login-btn"
              class="btn btn-light me-2"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
            >
              Đăng nhập
            </button>
          </form>
        </div>
      </div>
    </nav>
    <div class="modal fade" id="exampleModal" tabindex="-1">
      <div class="modal-dialog">
        <form action="">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">Đăng Nhập</h1>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="email-login" class="form-label">Email</label>
                <input
                  type="text"
                  class="form-control"
                  id="email-login"
                  placeholder="Nhập email"
                />
                <small id="email-login-error" class="text-danger"></small>
              </div>
              <div class="mb-3">
                <label for="password-login" class="form-label">Mật khẩu</label>
                <input
                  type="password"
                  class="form-control"
                  id="password-login"
                  placeholder="Nhập mật khẩu"
                />
                <small id="password-login-error" class="text-danger"></small>
              </div>
              <button
                type="button"
                class="btn-login btn-primary"
                onclick="loginUser()"
              >
                Đăng nhập
              </button>
              <p class="register-text mt-2">
                Bạn chưa có tài khoản?
                <RouterLink to="/register" class="text-decoration-none">Đăng ký</RouterLink>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  </header>
</template>
