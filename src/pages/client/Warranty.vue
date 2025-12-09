<template>
  <div class="container py-5">
    <!-- Giới thiệu -->
    <div class="mb-5">
      <h2 class="fw-bold text-center mb-4">Cam Kết Bảo Hành</h2>
      <p>
        Outdoor Store luôn đặt sự hài lòng của khách hàng lên hàng đầu. Vì vậy,
        chúng tôi xây dựng chính sách bảo hành minh bạch, đảm bảo mọi sản phẩm
        đến tay khách hàng đều được hỗ trợ đầy đủ trong suốt quá trình sử dụng.
      </p>
      <p>
        Đội ngũ kỹ thuật viên của chúng tôi luôn sẵn sàng tiếp nhận, kiểm tra và
        sửa chữa sản phẩm trong thời gian ngắn nhất. Chúng tôi cam kết sử dụng
        linh kiện chính hãng, quy trình chuẩn và đảm bảo khách hàng sẽ hài lòng
        tuyệt đối.
      </p>
    </div>

    <!-- Accordion -->
    <div class="accordion mb-5" id="warrantyAccordion">
      <div class="accordion-item">
        <h2 class="accordion-header" id="headingOne">
          <button
            class="accordion-button"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseOne"
            aria-expanded="true"
            aria-controls="collapseOne"
          >
            1. Thời gian bảo hành
          </button>
        </h2>
        <div
          id="collapseOne"
          class="accordion-collapse collapse show"
          aria-labelledby="headingOne"
          data-bs-parent="#warrantyAccordion"
        >
          <div class="accordion-body">
            Tất cả sản phẩm được bảo hành <strong>12 tháng</strong> kể từ ngày
            mua. Một số sản phẩm đặc biệt có thời gian bảo hành lên đến
            <strong>24 tháng</strong>.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header" id="headingTwo">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTwo"
            aria-expanded="false"
            aria-controls="collapseTwo"
          >
            2. Điều kiện bảo hành
          </button>
        </h2>
        <div
          id="collapseTwo"
          class="accordion-collapse collapse"
          aria-labelledby="headingTwo"
          data-bs-parent="#warrantyAccordion"
        >
          <div class="accordion-body">
            - Sản phẩm còn tem bảo hành, không bị tháo rời, không bị can thiệp
            bởi bên thứ ba. <br />
            - Lỗi phát sinh do nhà sản xuất, không phải từ việc sử dụng sai quy
            cách. <br />
            - Cung cấp đầy đủ hóa đơn mua hàng khi yêu cầu bảo hành.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header" id="headingThree">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseThree"
            aria-expanded="false"
            aria-controls="collapseThree"
          >
            3. Trường hợp không bảo hành
          </button>
        </h2>
        <div
          id="collapseThree"
          class="accordion-collapse collapse"
          aria-labelledby="headingThree"
          data-bs-parent="#warrantyAccordion"
        >
          <div class="accordion-body">
            - Hư hỏng do va đập, rơi vỡ, ngập nước, cháy nổ. <br />
            - Hao mòn tự nhiên theo thời gian như: vải, khóa kéo, màu sắc phai
            dần. <br />
            - Khách hàng tự ý sửa chữa mà không thông báo cho trung tâm bảo
            hành.
          </div>
        </div>
      </div>
    </div>

    <!-- Quy trình bảo hành -->
    <div class="mb-5">
      <h2 class="fw-bold text-center mb-4">Quy Trình Bảo Hành</h2>
      <div class="row text-center">
        <div class="col-md-3 step">
          <i class="bi bi-telephone"></i>
          <h5>Bước 1</h5>
          <p>Liên hệ với trung tâm bảo hành</p>
        </div>
        <div class="col-md-3 step">
          <i class="bi bi-box-seam"></i>
          <h5>Bước 2</h5>
          <p>Gửi sản phẩm cần bảo hành</p>
        </div>
        <div class="col-md-3 step">
          <i class="bi bi-tools"></i>
          <h5>Bước 3</h5>
          <p>Kiểm tra & sửa chữa sản phẩm</p>
        </div>
        <div class="col-md-3 step">
          <i class="bi bi-truck"></i>
          <h5>Bước 4</h5>
          <p>Hoàn trả sản phẩm cho khách hàng</p>
        </div>
      </div>
    </div>

    <!-- Form bảo hành -->
    <div>
      <h2 class="fw-bold text-center mb-4">Gửi Yêu Cầu Bảo Hành</h2>
      <form class="row g-3">
        <div class="col-md-6">
          <label class="form-label">Họ và tên</label>
          <input type="text" class="form-control" placeholder="Nguyễn Văn A" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Số điện thoại</label>
          <input type="text" class="form-control" placeholder="0123 456 789" />
        </div>
        <div class="col-md-12">
          <label class="form-label">Mô tả sự cố</label>
          <textarea
            class="form-control"
            rows="4"
            placeholder="Mô tả lỗi sản phẩm..."
          ></textarea>
        </div>
        <div class="col-12 text-center">
          <button type="submit" class="btn btn-success">Gửi yêu cầu</button>
        </div>
      </form>
    </div>
  </div>
</template>
