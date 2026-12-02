<template>
  <Navbar />
  <Toast />
  <div class="product-container">
    <!-- แสดง Skeleton ระหว่างโหลดข้อมูล -->
    <div v-if="loading" class="skeleton-container">
      <div v-for="index in 5" :key="index" class="skeleton-item">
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
    <DataView v-else :value="products" paginator :rows="5">
      <template #list="slotProps">
        <div class="product-list">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="product-item"
          >
            <!-- รูปภาพและสถานะสินค้า -->
            <div class="product-image-container">
              <img
                :src="item.image"
                :alt="item.name"
                class="product-image"
                loading="lazy"
              />

              <Tag
                :value="item.inventoryStatus"
                :severity="getSeverity(item)"
                class="product-status"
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
                    :disabled="item.inventoryStatus === 'OUTOFSTOCK'"
                  >
                    <ShoppingCart :size="14" />
                    Buy Now
                  </Button>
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
import { ref, onMounted } from "vue";
import { ProductService } from "@/services/ProductService";

import Skeleton from "primevue/skeleton";
import DataView from "primevue/dataview";
import Tag from "primevue/tag";
import Button from "primevue/button";
import Toast from "primevue/toast";

import Heart from "@primeicons/vue/heart";
import ShoppingCart from "@primeicons/vue/shopping-cart";
import StarFill from "@primeicons/vue/star-fill";
import Navbar from "../../components/์Navbar.vue";
import { CartService } from "@/services/CartService";
import { useRouter } from "vue-router";
import "@/components/์Navbar.vue";
import { useToast } from "primevue";

// ตัวแปรเก็บข้อมูลสินค้า
const products = ref([]);

// สถานะการโหลดข้อมูล
const loading = ref(true);

// ข้อความแจ้งเตือนเมื่อเกิดข้อผิดพลาด
const error = ref("");

const toast = useToast();
const router = ref();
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

  // เปลี่ยนไปยังหน้าตะกร้าสินค้า
  router.push({ name: "page2" });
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

// กำหนดสี Tag ตามสถานะสินค้า
const getSeverity = (item) => {
  switch (item.inventoryStatus) {
    case "INSTOCK":
      return "success";

    case "LOWSTOCK":
      return "warning";

    case "OUTOFSTOCK":
      return "danger";

    default:
      return null;
  }
};
</script>
