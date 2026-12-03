<template>
  <Toolbar
    class="main-navbar"
    :class="{ 'navbar-mobile-search': showSearchOnMobile }"
  >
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
          <Button @click="goToAbout" variant="text" class="nav-link">
            เกี่ยวกับเรา
          </Button>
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

          <InputText
            v-model="searchTerm"
            type="search"
            aria-label="ค้นหาชื่อสินค้า"
            placeholder="ค้นหาสินค้า..."
          />
        </IconField>

        <!-- ตะกร้าสินค้า -->
        <Button
          variant="text"
          class="cart-button"
          @click="goToShoppingCart"
          aria-label="ตะกร้าสินค้า"
        >
          <ShoppingCart class="cart-icon" />

          <Badge
            v-if="totalQuantity > 0"
            :value="totalQuantity > 99 ? '99+' : totalQuantity"
            severity="success"
            class="cart-badge"
          />
        </Button>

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

import Badge from "primevue/badge";
import Button from "primevue/button";
import Toolbar from "primevue/toolbar";
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputText from "primevue/inputtext";

import { useRouter } from "vue-router";
import { CartService } from "@/services/CartService";

defineProps({
  showSearchOnMobile: Boolean,
});

const searchTerm = defineModel("searchTerm", { type: String });
const router = useRouter();

const { totalQuantity } = CartService;

const goToMain = () => {
  router.push({ name: "product" });
};

const goToShoppingCart = () => {
  router.push({ name: "shopping" });
};

const goToLogout = () => {
  router.push({ name: "login" });
};

const goToAbout = () => {
  router.push({ name: "about" });
};
</script>
