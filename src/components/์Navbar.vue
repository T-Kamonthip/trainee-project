<template>
  <Toolbar class="main-navbar">
    <template #start>
      <div class="navbar-start">
        <!-- โลโก้เว็บไซต์ -->
        <div class="navbar-brand">
          <span class="brand-icon">
            <Prime />
          </span>

          <span class="brand-name">Gaming Store</span>
        </div>

        <!-- เมนู Navigation -->
        <div class="navbar-menu">
          <Button @click="goToMain" variant="text" class="nav-link">
            หน้าแรก
          </Button>

          <Button variant="text" class="nav-link"> สินค้า </Button>

          <Button variant="text" class="nav-link"> เกี่ยวกับเรา </Button>
        </div>
      </div>
    </template>

    <template #end>
      <div class="navbar-end">
        <!-- ช่องค้นหาสินค้า -->
        <IconField class="navbar-search">
          <InputIcon class="search-icon">
            <Search />
          </InputIcon>

          <InputText placeholder="ค้นหาสินค้า..." />
        </IconField>

        <ShoppingCart @click="goToShoppingCart" />

        <!-- ปุ่มออกจากระบบ -->
        <Button @click="goToLogout" class="logout-button" size="small">
          Logout
        </Button>
      </div>
    </template>
  </Toolbar>
</template>

<script setup>
import Prime from "@primeicons/vue/prime";
import Search from "@primeicons/vue/search";
import ShoppingCart from "@primeicons/vue/shopping-cart";

import { useRouter } from "vue-router";

const router = useRouter();

const goToMain = () => {
  router.push("/page1");
};

const goToShoppingCart = () => {
  router.push("/shopping");
};

const goToLogout = () => {
  router.push("/palm");
};
</script>
