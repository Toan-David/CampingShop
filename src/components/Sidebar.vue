<script setup>


</script>

<template>
    <RouterLink to="/admin">
        <h3>Camping Admin</h3>
</RouterLink>
<ul>
    <li>
        <RouterLink to="/admin" class="dashboard nav-link"  ><i class="bi bi-house"></i> Thống kê</RouterLink>
    </li>
    <li>
        <RouterLink to="/admin/category" class="category nav-link"><i class="bi bi-box"></i> Quản lý danh mục</RouterLink>
    </li>
    <li>
        <RouterLink to="/admin/product" class="product nav-link"><i class="bi bi-box"></i> Quản lý sản phẩm</RouterLink>
    </li>
    <li>
        <RouterLink to="/admin/order" class="order nav-link"><i class="bi bi-cart"></i> Quản lý đơn hàng</RouterLink>
    </li>
    <li>
        <RouterLink to="/admin/user" class="user nav-link"><i class="bi bi-people"></i> Quản lý người dùng</RouterLink>
    </li>
</ul>
</template>