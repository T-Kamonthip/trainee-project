<template>
  <div class="bar_darwer">
    <button type="button" class="menu-btn" @click="drawerVisible = true">
      <Bars :size="24" />
    </button>
    <span class="bar-title">Shop</span>
  </div>

  <AppDrawer v-model:visible="drawerVisible" :showButton="false" />

  <div class="shop">


    <div v-if="loading" class="shop-status">กำลังโหลดสินค้า...</div>

    <DataView v-else :value="products" layout="grid" paginator :rows="12">
      <template #grid="{ items }">
        <div class="shop-grid">
          <div v-for="item in items" :key="item.id" class="shop-card">
            <img :src="item.image" :alt="item.name" class="shop-card-img" />
            <div class="shop-card-body">
              <span class="shop-card-category">{{ item.category }}</span>
              <h3 class="shop-card-name">{{ item.name }}</h3>
              <Rating :modelValue="item.rating" readonly :stars="5" />
              <p class="shop-card-desc">{{ item.description }}</p>
              <p class="shop-card-qty">คงเหลือ {{ item.quantity }} ชิ้น</p>
              <div class="shop-card-footer">
                <span class="shop-card-price">฿{{ item.price.toLocaleString() }}</span>
                <span :class="['shop-card-stock', item.inventoryStatus.toLowerCase()]">
                  {{ item.inventoryStatus }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </DataView>
  </div>
</template>

<script setup>
// ---------- import ----------
import { ref, onMounted } from "vue";
import DataView from "primevue/dataview";
import Bars from "@primeicons/vue/bars";
import AppDrawer from "../../component/AppDrawer.vue";
import { ChartProductService } from "@/services/chartproduct";

// ---------- ตัวแปรทั่วไป ----------
const products = ref([]);
const loading = ref(true);
const drawerVisible = ref(false);

// ---------- โหลดข้อมูลสินค้า ----------
onMounted(async () => {
  products.value = await ChartProductService.getProducts();
  loading.value = false;
});
</script>
