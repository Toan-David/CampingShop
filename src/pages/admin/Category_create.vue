<template>
  <div class="card">
    <div class="card-header fw-bold">
      <i class="bi bi-pencil-square"></i> Chỉnh sửa sản phẩm
    </div>
    <div class="card-body">
      <form>
        <!-- Danh mục -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Danh mục</label>
          <input
            type="text"
            id="categoryName"
            class="form-control"
            placeholder="Nhập tên danh mục"
          />
          <small id="mess_error_name" class="text-danger"></small>
        </div>

        <!-- Trạng thái -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Trạng thái</label>
          <select id="categoryStatus" class="form-select">
            <option value="">--Vui lòng chọn--</option>
            <option value="1">Còn hàng</option>
            <option value="0">Hết hàng</option>
          </select>
          <small id="mess_error_status" class="text-danger"></small>
        </div>

        <!-- Nút -->
        <div class="d-flex justify-content-end">
          <RouterLink to="/admin/category" class="btn btn-secondary me-2">
            <i class="bi bi-x-circle"></i> Hủy
          </RouterLink>
          <button type="button" id="addCategory" class="btn btn-primary">
            <i class="bi bi-save"></i> Thêm
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
