<script setup>
import { onMounted } from 'vue';
import Chart from 'chart.js/auto';

onMounted(() => {
    // Biểu đồ doanh thu
    const revenueCanvas = document.getElementById('revenueChart');
    if (revenueCanvas) {
        const ctx1 = revenueCanvas.getContext('2d');
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
                datasets: [{
                    label: 'Doanh thu (triệu)',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#f28c28',
                    backgroundColor: 'rgba(242,140,40,0.2)',
                    fill: true,
                    tension: 0.3
                }]
            }
        });
    }

    // Biểu đồ đơn hàng
    const orderCanvas = document.getElementById('orderChart');
    if (orderCanvas) {
        const ctx2 = orderCanvas.getContext('2d');
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Hoàn thành', 'Đang xử lý', 'Hủy'],
                datasets: [{
                    data: [200, 100, 50],
                    backgroundColor: ['#28a745', '#ffc107', '#dc3545']
                }]
            }
        });
    }
});
</script>

<template>
    <div>
        <!-- Biểu đồ -->
        <div class="row mt-4">
            <div class="col-md-6">
                <div class="card p-3">
                    <h6 class="fw-bold">Doanh thu theo tháng</h6>
                    <canvas id="revenueChart"></canvas>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3">
                    <h6 class="fw-bold">Đơn hàng theo trạng thái</h6>
                    <canvas id="orderChart"></canvas>
                </div>
            </div>
        </div>
    </div>
</template>
