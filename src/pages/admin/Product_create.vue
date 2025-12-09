<script setup>

</script>
<template>
        <div class="card">
            <div class="card-header fw-bold">
                <i class="bi bi-plus-square"></i> Thêm sản phẩm
            </div>
            <div class="card-body">
                <form id="productForm">
                    <!-- Tên sản phẩm -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Tên sản phẩm</label>
                        <input type="text" id="productName" class="form-control" placeholder="Nhập tên sản phẩm">
                        <small class="text-danger" id="errorName"></small>
                    </div>

                    <!-- Giá -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Giá</label>
                        <input type="number" id="productPrice" class="form-control" placeholder="Nhập giá sản phẩm" min="0">
                        <small class="text-danger" id="errorPrice"></small>
                    </div>

                    <!-- Giá giảm -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Giá giảm</label>
                        <input type="number" id="productPriceSale" class="form-control" placeholder="Nhập giá giảm (nếu có)" min="0">
                        <small class="text-danger" id="errorPriceSale"></small>
                    </div>

                    <!-- Danh mục -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Danh mục</label>
                        <select id="productCategory" class="form-select">
                            <option value="" selected>--Vui lòng chọn--</option>
                        </select>
                        <small class="text-danger" id="errorCategory"></small>
                    </div>

                    <!-- Trạng thái -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Trạng thái</label>
                        <select id="productStatus" class="form-select">
                            <option value="" selected>--Vui lòng chọn--</option>
                            <option value="0">Đang bán</option>
                            <option value="1">Ngừng bán</option>
                        </select>
                        <small class="text-danger" id="errorStatus"></small>
                    </div>

                    <!-- Sản phẩm nổi bật -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Nổi bật</label>
                        <select id="productIsFeatured" class="form-select">
                            <option value="" selected>--Vui lòng chọn--</option>
                            <option value="1">Có</option>
                            <option value="0">Không</option>
                        </select>
                        <small class="text-danger" id="errorIsFeatured"></small>
                    </div>

                    <!-- Hình ảnh (Kéo/thả) -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Hình ảnh</label>
                        <div id="drop-zone" class="drop-zone">
                            <i class="bi bi-cloud-arrow-up-fill fs-3 text-primary mb-3"></i>
                            <p class="fs-6 fw-bold text-dark">Kéo và thả hình ảnh vào đây</p>
                            <p class="text-muted mb-3">hoặc</p>
                            <input type="file" id="productImage" accept="image/*" class="d-none">
                            <label for="productImage" class="btn btn-primary shadow-sm">Chọn ảnh</label>
                        </div>
                        <div id="preview-container" class="row mt-3 g-3"></div>
                        <small class="text-danger" id="errorImage"></small>
                    </div>

                    <!-- Mô tả -->
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Mô tả sản phẩm</label>
                        <textarea id="productDescription" class="form-control" rows="4" placeholder="Nhập mô tả sản phẩm"></textarea>
                        <small class="text-danger" id="errorDescription"></small>
                    </div>

                    <!-- Nút -->
                    <div class="d-flex justify-content-end">
                        <a href="product_management.html" class="btn btn-secondary me-2">
                            <i class="bi bi-x-circle"></i> Hủy
                        </a>
                        <button type="button" id="addProduct" class="btn btn-primary">
                            <i class="bi bi-save"></i> Thêm sản phẩm
                        </button>
                    </div>
                </form>
            </div>
        </div>
</template>
<style scoped>
.drop-zone {
            padding: 20px;
            border: 2px dashed #ccc;
            border-radius: 8px;
            text-align: center;
            background: #f8f9fa;
            transition: border-color 0.3s;
        }
        .drop-zone-active {
            border-color: #007bff;
            background: #e7f1ff;
        }
        .preview-img {
            width: 100%;
            max-width: 150px;
            border-radius: 8px;
        }
</style>