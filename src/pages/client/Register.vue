<template>
  <div class="register-box">
    <h3 class="text-center fw-bold mb-4">Tạo tài khoản</h3>
    <form id="register-form">
      <div class="mb-3">
        <label for="username" class="form-label">Tên người dùng</label>
        <input
          type="text"
          id="username"
          name="username"
          class="form-control"
          placeholder="Nhập tên người dùng"
        />
        <span class="text-danger small" id="username-error"></span>
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          class="form-control"
          placeholder="Nhập email"
        />
        <span class="text-danger small" id="email-error"></span>
      </div>

      <div class="mb-3">
        <label for="phone" class="form-label">Số điện thoại</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          class="form-control"
          placeholder="Nhập số điện thoại"
        />
        <span class="text-danger small" id="phone-error"></span>
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Mật khẩu</label>
        <input
          type="password"
          id="password"
          name="password"
          class="form-control"
          placeholder="Nhập mật khẩu"
        />
        <span class="text-danger small" id="password-error"></span>
      </div>

      <div class="mb-3">
        <label for="confirmPassword" class="form-label"
          >Xác nhận mật khẩu</label
        >
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          class="form-control"
          placeholder="Xác nhận mật khẩu"
        />
        <span class="text-danger small" id="confirmPassword-error"></span>
      </div>

      <div class="d-grid">
        <button
          type="button"
          id="registerBtn"
          class="btn btn-primary"
          onclick="registerUser()"
        >
          Đăng ký
        </button>
      </div>
    </form>
  </div>
</template>
  <style scoped>
    .register-box {
      max-width: 450px;
      margin: 50px auto;
      padding: 30px 35px;
      border-radius: 15px;
      background: #fff;
      box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.1);
      font-family: 'Segoe UI', sans-serif;
    }

    .register-box h3 {
      color: #cd853f;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .register-box .form-label {
      font-weight: 600;
      color: #444;
    }

    .register-box .form-control {
      border-radius: 10px;
      padding: 10px 12px;
      border: 1px solid #ccc;
      transition: all 0.3s ease;
    }

    .register-box .form-control:focus {
      border-color: #cd853f;
      box-shadow: 0 0 6px rgba(205, 133, 63, 0.4);
    }

    .register-box button {
      background-color: #cd853f;
      border: none;
      padding: 12px;
      font-weight: 600;
      border-radius: 25px;
      transition: all 0.3s ease;
    }

    .register-box button:hover {
      background-color: #a0522d;
      transform: scale(1.02);
    }

    .register-box a {
      color: #cd853f;
      font-weight: 600;
    }

    .register-box a:hover {
      color: #a0522d;
      text-decoration: underline;
    }
  </style>
