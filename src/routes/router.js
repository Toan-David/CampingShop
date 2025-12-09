import { createWebHistory, createRouter } from 'vue-router'
// Client
import DefaultLayout from '../pages/client/DefaultLayout.vue'
import Home from '../pages/client/Home.vue'
import Product from '../pages/client/Product.vue'
import Product_detail from '../pages/client/Product_detail.vue'
import AboutUS from '../pages/client/AboutUs.vue'
import Warranty from '../pages/client/Warranty.vue'
import Profile from '../pages/client/Profile.vue'
import Cart from '../pages/client/Cart.vue'
import Checkout from '../pages/client/Checkout.vue'
import Register from '../pages/client/Register.vue'

// Admin
import AdminLayout from '../pages/admin/AdminLayout.vue'
import Dashboard from '../pages/admin/Dashboard.vue'
import Category from '../pages/admin/Category.vue'
import Category_create from '../pages/admin/Category_create.vue'
import Category_edit from '../pages/admin/Category_edit.vue'
import Product_admin from '../pages/admin/Product.vue'
import Product_create from '../pages/admin/Product_create.vue'
import Product_edit from '../pages/admin/Product_edit.vue'
import Product_detail_admin from '../pages/admin/Product_detail.vue'
import Order from '../pages/admin/Order.vue'
import Order_detail from '../pages/admin/Order_detail.vue'
import User from '../pages/admin/User.vue'
import User_detail from '../pages/admin/User_detail.vue'


const routes = [
    {
        path: '/',
        component: DefaultLayout,
        children: [
            { path: '/', component: Home },
            { path: '/product', component: Product },
            { path: '/productdetail', component: Product_detail },
            { path: '/about', component: AboutUS },
            { path: '/warranty', component: Warranty },
            { path: '/profile', component: Profile },
            { path: '/cart', component: Cart },
            { path: '/checkout', component: Checkout },
            { path: '/register', component: Register },
        ]
    },
    {
        path: '/admin',
        component: AdminLayout,
        children: [
            { path: '/admin', component: Dashboard },
            { path: '/admin/category', component: Category },
            { path: '/admin/category/create', component: Category_create },
            { path: '/admin/category/edit', component: Category_edit },
            { path: '/admin/product', component: Product_admin },
            { path: '/admin/product/create', component: Product_create },
            { path: '/admin/product/edit', component: Product_edit },
            { path: '/admin/product/detail', component: Product_detail_admin },
            { path: '/admin/order', component: Order },
            { path: '/admin/order/detail', component: Order_detail },
            { path: '/admin/user', component: User },
            { path: '/admin/user/detail', component: User_detail },
        ]
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})