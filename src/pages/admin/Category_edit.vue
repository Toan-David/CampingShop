<script setup>
const categories = 
  {
    name: "Túi ngủ",
    status: "0",
    id: "2",
  }
</script>
<template>
<div class="card">
            <div class="card-header fw-bold">
                <i class="bi bi-pencil-square"></i> Chỉnh sửa danh mục
            </div>
            <div class="card-body" id="category-detail">
                <div class="mb-3">
                    <label class="form-label fw-semibold">Tên danh mục</label>
                    <input type="text" class="form-control" :value="categories.name">
                </div>

                <div class="mb-3">
                    <label class="form-label fw-semibold">Trạng thái</label>
                    <select id="categoryStatus" class="form-select">
                        <option value="1" :selected="categories.status == '1'">Hoạt động</option>
                        <option value="0" :selected="categories.status == '0'">Hết hàng</option>
                    </select>
                </div>

                <div class="d-flex gap-2 mt-4">
                    <button class="btn btn-warning" id="btnSave" onclick="updateCategory('${cate.id}')">Lưu thay đổi</button>

                    <RouterLink to="/admin/category" class="btn btn-secondary">Quay lại</RouterLink>
                </div>
            </div>
        </div>
</template>