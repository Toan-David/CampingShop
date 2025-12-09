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
</script>
<template>
  <!-- Trang quản lý danh mục-->
  <div class="card mb-3">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Quản lý danh mục</h5>
      <RouterLink
        to="/admin/category/create"
        class="btn btn-sm btn-primary"
        ><i class="bi bi-plus-circle"></i> Thêm danh mục</RouterLink
      >
    </div>
    <div class="card-body">
      <!-- Thanh tìm kiếm và lọc -->
      <div class="row mb-3 justify-content-center">
        <div class="col-md-4">
          <input
            type="text"
            class="form-control"
            placeholder="Tìm kiếm danh mục..."
            id="search-input"
          />
        </div>
        <div class="col-md-3">
          <select class="form-select" id="status-filter">
            <option value="">Tất cả trạng thái</option>
            <option value="1">Hoạt động</option>
            <option value="0">Hết hàng</option>
          </select>
        </div>
      </div>
    </div>
  </div>
  <div class="card mb-3">
<div class="table-responsive">
  <table class="table table-striped align-middle">
    <thead class="table-light">
      <tr>
        <th>Tên danh mục</th>
        <th>Trạng thái</th>
        <th>Thao tác</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="category in categories" :key="category.id">
        <td>{{ category.name }}</td>

        <td>
          <span
            :class="['badge', category.status === '1' ? 'bg-success' : 'bg-danger']"
          >
            {{ category.status === '1' ? 'Hoạt động' : 'Hết hàng' }}
          </span>
        </td>

        <td>
          <!-- sửa -->
          <RouterLink to="/admin/category/edit" class="btn btn-outline-warning">
            <i class="bi bi-pencil"></i>
          </RouterLink>

          <!-- nút xóa -->
          <button
            type="button"
            class="btn btn-outline-danger"
            data-bs-toggle="modal"
            :data-bs-target="'#modal-' + category.id"
          >
            <i class="bi bi-trash"></i>
          </button>

          <!-- modal -->
          <div
            class="modal fade"
            :id="'modal-' + category.id"
            tabindex="-1"
            :aria-labelledby="'label-' + category.id"
            aria-hidden="true"
          >
            <div class="modal-dialog">
              <div class="modal-content">
                <div class="modal-header">
                  <h5 class="modal-title" :id="'label-' + category.id">
                    Xóa danh mục
                  </h5>
                  <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>

                <div class="modal-body">
                  Bạn có chắc chắn muốn xóa <b>{{ category.name }}</b> không?
                </div>

                <div class="modal-footer">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Đóng
                  </button>

                  <button
                    type="button"
                    class="btn btn-danger"
                    @click="deleteCategory(category.id)"
                  >
                    Xóa
                  </button>
                </div>

              </div>
            </div>
          </div>

        </td>
      </tr>
    </tbody>
  </table>
</div>

  </div>
</template>
