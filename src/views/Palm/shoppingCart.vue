<template>
  <Navbar />
  <Toast />

  <div class="cart-container">
    <div class="cart-header">
      <div class="cart-title">
        <ShoppingCart />
        <h1>ตะกร้าสินค้า</h1>
      </div>

      <span>{{ totalQuantity }} รายการ</span>
    </div>

    <div class="cart-layout">
      <div class="cart-list">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="cart-image" />

          <!-- รายละเอียดสินค้า -->
          <div class="cart-detail">
            <span class="cart-category">
              {{ item.category }}
            </span>

            <h3>{{ item.name }}</h3>

            <span class="cart-price"> ฿{{ item.price.toLocaleString() }} </span>

            <!-- เพิ่มและลดจำนวนสินค้า -->
            <div class="quantity-control">
              <Button
                variant="outlined"
                class="quantity-button"
                :disabled="item.cartQuantity <= 1"
                @click="decreaseQuantity(item)"
              >
                <Minus />
              </Button>

              <span>{{ item.cartQuantity }}</span>

              <Button
                variant="outlined"
                class="quantity-button"
                :disabled="item.cartQuantity >= item.quantity"
                @click="increaseQuantity(item)"
              >
                <Plus />
              </Button>
            </div>
          </div>

          <!-- ราคารวมของสินค้าแต่ละรายการ -->
          <div class="cart-actions">
            <span class="item-total">
              ฿{{ (item.price * item.cartQuantity).toLocaleString() }}
            </span>

            <Button
              severity="danger"
              variant="text"
              class="remove-button"
              @click="removeItem(item)"
            >
              <Trash />
            </Button>
          </div>
        </div>

        <!-- กรณีไม่มีสินค้าในตะกร้า -->
        <div v-if="cartItems.length === 0" class="empty-cart">
          <ShoppingCart />

          <h2>ตะกร้าสินค้าว่างเปล่า</h2>

          <p>ยังไม่มีสินค้าในตะกร้าของคุณ</p>

          <Button label="เลือกซื้อสินค้า" @click="goToProducts" />
        </div>
      </div>

      <!-- สรุปยอดคำสั่งซื้อ -->
      <Card class="order-summary">
        <template #title> สรุปคำสั่งซื้อ </template>

        <template #content>
          <div class="summary-content">
            <div class="summary-row">
              <span>จำนวนสินค้า</span>
              <span>{{ totalQuantity }} ชิ้น</span>
            </div>

            <div class="summary-row">
              <span>ราคาสินค้า</span>
              <span>฿{{ subtotal.toLocaleString() }}</span>
            </div>

            <div class="summary-row">
              <span>ค่าจัดส่ง</span>
              <span class="free-shipping">ฟรี</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-row total-row">
              <span>ยอดรวมทั้งหมด</span>

              <span class="total-price">
                ฿{{ subtotal.toLocaleString() }}
              </span>
            </div>
          </div>
        </template>

        <template #footer>
          <div class="summary-buttons">
            <Button
              class="checkout-button"
              :disabled="cartItems.length === 0"
              @click="checkout"
            >
              <CreditCard />
              ดำเนินการชำระเงิน
            </Button>

            <Button
              variant="outlined"
              class="continue-button"
              @click="goToProducts"
            >
              <ArrowLeft />
              เลือกซื้อสินค้าต่อ
            </Button>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";

import Navbar from "../../components/์Navbar.vue";
import { CartService } from "@/services/CartService";

import Card from "primevue/card";
import Button from "primevue/button";
import Toast from "primevue/toast";

import ShoppingCart from "@primeicons/vue/shopping-cart";
import Plus from "@primeicons/vue/plus";
import Minus from "@primeicons/vue/minus";
import Trash from "@primeicons/vue/trash";
import CreditCard from "@primeicons/vue/credit-card";
import ArrowLeft from "@primeicons/vue/arrow-left";

const router = useRouter();
const toast = useToast();

const { cartItems, totalQuantity, subtotal } = CartService;

// เพิ่มจำนวนสินค้า
const increaseQuantity = (item) => {
  CartService.increaseQuantity(item);
};

// ลดจำนวนสินค้า
const decreaseQuantity = (item) => {
  CartService.decreaseQuantity(item);
};

// ลบสินค้าออกจากตะกร้า
const removeItem = (item) => {
  CartService.removeItem(item);

  toast.add({
    severity: "info",
    summary: "ลบสินค้าแล้ว",
    detail: `${item.name} ถูกนำออกจากตะกร้า`,
    life: 3000,
  });
};

// กลับไปหน้าเลือกซื้อสินค้า
const goToProducts = () => {
  router.push({ name: "Product" });
};

// ดำเนินการชำระเงิน
const checkout = () => {
  if (cartItems.value.length === 0) {
    return;
  }

  toast.add({
    severity: "info",
    summary: "สรุปยอดชำระเงิน",
    detail: `ยอดชำระทั้งหมด ฿${subtotal.value.toLocaleString()}`,
    life: 3000,
  });
};
</script>
