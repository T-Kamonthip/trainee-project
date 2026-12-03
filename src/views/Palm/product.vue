<template>
  <Navbar v-model:searchTerm="searchTerm" showSearchOnMobile />
  <Toast />
  <div class="product-container">
    <div v-if="!loading && !error" class="product-filters">
      <div class="product-filter-field">
        <label for="product-category-filter">หมวดหมู่</label>
        <Select
          v-model="selectedCategory"
          inputId="product-category-filter"
          :options="categoryOptions"
          optionLabel="label"
          optionValue="value"
        />
      </div>
    </div>

    <!-- แสดง Skeleton ระหว่างโหลดข้อมูล -->
    <div v-if="loading" class="skeleton-container">
      <div v-for="index in productsPerPage" :key="index" class="skeleton-item">
        <Skeleton width="160px" height="106px" borderRadius="6px" />

        <div class="skeleton-detail">
          <Skeleton width="80px" height="14px" />
          <Skeleton width="180px" height="20px" />
          <Skeleton width="55px" height="32px" borderRadius="20px" />
        </div>

        <div class="skeleton-actions">
          <Skeleton width="70px" height="24px" />

          <div class="skeleton-buttons">
            <Skeleton width="36px" height="36px" />
            <Skeleton width="104px" height="36px" />
          </div>
        </div>
      </div>
    </div>

    <!-- แสดงข้อความเมื่อโหลดข้อมูลไม่สำเร็จ -->
    <div v-else-if="error" class="product-error">
      {{ error }}
    </div>

    <!-- แสดงรายการสินค้า -->
    <DataView
      v-else
      v-model:first="firstProductIndex"
      :value="filteredProducts"
      paginator
      :rows="productsPerPage"
      :alwaysShowPaginator="false"
    >
      <template #empty>
        <div class="product-empty">
          <p>ไม่พบสินค้า</p>
          <Button
            v-if="searchTerm.trim() || selectedCategory"
            class="product-clear-filters"
            label="ล้างตัวกรอง"
            severity="secondary"
            variant="outlined"
            @click="clearFilters"
          />
        </div>
      </template>

      <template #list="slotProps">
        <div class="product-list">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="product-item"
          >
            <!-- รูปภาพสินค้า -->
            <div class="product-image-container">
              <img
                :src="item.image"
                :alt="item.name"
                class="product-image"
                loading="lazy"
              />
            </div>

            <!-- รายละเอียดสินค้า -->
            <div class="product-content">
              <div class="product-detail">
                <span class="product-category">
                  {{ item.category }}
                </span>

                <div class="product-name">
                  {{ item.name }}
                </div>

                <!-- คะแนนสินค้า -->
                <div class="product-rating">
                  <span>{{ item.rating }}</span>
                  <StarFill :size="14" />
                </div>
              </div>

              <!-- ราคาและปุ่ม -->
              <div class="product-actions">
                <span class="product-price">
                  ฿{{ item.price.toLocaleString() }}
                </span>

                <div class="product-purchase">
                  <span
                    v-if="remainingStock.get(item.id) > 0"
                    class="product-stock"
                  >
                    {{ formatStock(remainingStock.get(item.id)) }}
                  </span>

                  <div class="product-buttons">
                    <Button
                      variant="outlined"
                      class="favorite-button"
                      aria-label="เพิ่มรายการโปรด"
                    >
                      <Heart :size="14" />
                    </Button>

                    <Button
                      class="buy-button"
                      severity="success"
                      variant="outlined"
                      @click="show(item)"
                      :disabled="remainingStock.get(item.id) === 0"
                    >
                      <ShoppingCart :size="14" />
                      {{
                        remainingStock.get(item.id) === 0
                          ? "สินค้าหมด"
                          : "เพิ่มลงตะกร้า"
                      }}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </DataView>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from "vue";
import { ProductService } from "@/services/ProductService";

import Skeleton from "primevue/skeleton";
import DataView from "primevue/dataview";
import Button from "primevue/button";
import Select from "primevue/select";
import Toast from "primevue/toast";

import Heart from "@primeicons/vue/heart";
import ShoppingCart from "@primeicons/vue/shopping-cart";
import StarFill from "@primeicons/vue/star-fill";
import Navbar from "../../components/์Navbar.vue";
import { CartService } from "@/services/CartService";
import "@/components/์Navbar.vue";
import { useToast } from "primevue";

// ตัวแปรเก็บข้อมูลสินค้า
const products = ref([]);
const searchTerm = ref("");
const selectedCategory = ref("");
const firstProductIndex = ref(0);
const productsPerPage = 5;

const categoryOptions = computed(() => {
  const categories = [...new Set(products.value.map((item) => item.category))];

  return [
    { label: "ทุกหมวดหมู่", value: "" },
    ...categories.sort().map((category) => ({ label: category, value: category })),
  ];
});

const filteredProducts = computed(() => {
  const query = searchTerm.value.trim().toLowerCase();
  const category = selectedCategory.value;

  return products.value.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(query);
    const matchesCategory = !category || item.category === category;

    return matchesName && matchesCategory;
  });
});

watch([searchTerm, selectedCategory], () => {
  firstProductIndex.value = 0;
});

const clearFilters = () => {
  searchTerm.value = "";
  selectedCategory.value = "";
};

// สถานะการโหลดข้อมูล
const loading = ref(true);

// ข้อความแจ้งเตือนเมื่อเกิดข้อผิดพลาด
const error = ref("");

const toast = useToast();
const { cartItems } = CartService;

const remainingStock = computed(() => {
  const quantitiesInCart = new Map(
    cartItems.value.map((item) => [item.id, item.cartQuantity]),
  );

  return new Map(
    products.value.map((item) => {
      const cartQuantity = quantitiesInCart.get(item.id) ?? 0;
      const stock = item.inventoryStatus === "OUTOFSTOCK" ? 0 : item.quantity;

      return [item.id, Math.max(0, stock - cartQuantity)];
    }),
  );
});

// แสดงข้อความแจ้งเตือนตามสินค้าที่เลือก
// เพิ่มสินค้าที่เลือกลงตะกร้า
const show = (item) => {
  const isAdded = CartService.addToCart(item);

  // ตรวจสอบว่าสามารถเพิ่มสินค้าได้หรือไม่
  if (!isAdded) {
    toast.add({
      severity: "warn",
      summary: "ไม่สามารถเพิ่มสินค้าได้",
      detail: "สินค้าหมดหรือจำนวนสินค้าในตะกร้าถึงจำนวนสต็อกแล้ว",
      life: 3000,
    });

    return;
  }

  // แจ้งเตือนเมื่อเพิ่มสินค้าสำเร็จ
  toast.add({
    severity: "success",
    summary: "เพิ่มสินค้าลงตะกร้าสำเร็จ",
    detail: `${item.name} ถูกเพิ่มลงตะกร้าสินค้าแล้ว`,
    life: 3000,
  });
};

// โหลดข้อมูลสินค้าเมื่อเปิดหน้าเว็บ
onMounted(async () => {
  try {
    loading.value = true;

    products.value = await ProductService.getProducts();
  } catch (err) {
    error.value = "ไม่สามารถโหลดข้อมูลสินค้าได้";
    console.error(err);
  } finally {
    loading.value = false;
  }
});

const formatStock = (quantity) =>
  quantity <= 5 ? `เหลือ ${quantity} ชิ้น` : `มีสินค้า (${quantity} ชิ้น)`;
</script>

<style scoped>
.product-filters {
  display: flex;
  padding: 1rem clamp(1rem, 4vw, 1.5rem);
  border-bottom: 1px solid #3f3f46;
  color: #fff;
}

.product-filter-field {
  display: grid;
  width: min(100%, 16rem);
  gap: 0.375rem;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
}

.product-container .product-list {
  display: grid;
  flex: none;
  grid-template-rows: repeat(v-bind(productsPerPage), 1fr);
}

.product-empty {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  padding: 2rem 1rem;
  text-align: center;
}

.product-empty p {
  margin: 0;
}

.product-clear-filters {
  position: static;
  width: auto;
  height: auto;
  font-size: 0.875rem;
}

.product-purchase {
  display: grid;
  gap: 0.375rem;
}

.product-stock {
  font-size: 0.875rem;
}
</style>
