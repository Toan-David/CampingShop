<script setup>
import Sidebar from "../../components/Sidebar.vue";
import Topbar from "../../components/Topbar.vue";
</script>
<template>
  <div class="sidebar">
    <Sidebar></Sidebar>
  </div>
  <div class="main-content">
    <div class="topbar">
      <Topbar></Topbar>
    </div>
    <RouterView></RouterView>
  </div>
</template>
<style>
body {
  font-family: "Segoe UI", sans-serif;
  background: #f4f6f9;
  margin: 0;
}

/* Sidebar */
.sidebar {
  width: 250px;
  background: #f28c28;
  color: white;
  position: fixed;
  height: 100%;
  padding-top: 20px;
}
.sidebar li{
  list-style: none;
}
.sidebar ul{
    padding: 0;
}
.sidebar h3 {
  text-align: center;
  margin-bottom: 30px;
  font-weight: bold;
}

.sidebar a {
  display: block;
  padding: 12px 20px;
  color: white;
  text-decoration: none;
  transition: 0.3s;
  font-size: 15px;
}

.sidebar .nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
.sidebar .nav-link:visited {
background: white;
}

.sidebar a i {
  margin-right: 8px;
}

/* Nội dung chính */
.main-content {
  margin-left: 250px;
  padding: 20px;
}

.topbar {
  background: white;
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  align-items: center;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
}

.topbar h4 {
  margin: 0;
  font-weight: bold;
  color: #333;
}

.card {
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
</style>
