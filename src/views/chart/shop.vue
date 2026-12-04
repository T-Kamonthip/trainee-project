<template>
  <div class="shop-bar">
    <button type="button" class="shop-bar-menu" aria-label="เปิดเมนู" @click="drawerVisible = true">
      <Bars :size="22" />
    </button>

    <div class="shop-bar-brand">
      <span class="shop-bar-logo"><Prime /></span>
      <span class="shop-bar-name">Gaming Store</span>
    </div>

    <button type="button" class="shop-bar-cart" aria-label="ตะกร้าสินค้า" @click="cartVisible = true">
      <ShoppingCart :size="22" />
      <span v-if="totalQuantity" class="shop-bar-badge">{{ totalQuantity }}</span>
    </button>
  </div>

  <Toast />

  <Drawer v-model:visible="cartVisible" header="ตะกร้าสินค้า" position="right" class="shop-cart">
    <div v-if="!cartItems.length" class="shop-cart-empty">ยังไม่มีสินค้าในตะกร้า</div>

    <template v-else>
      <div v-for="item in cartItems" :key="item.id" class="shop-cart-item">
        <img :src="item.image" :alt="item.name" class="shop-cart-img" />
        <div class="shop-cart-info">
          <span class="shop-cart-name">{{ item.name }}</span>
          <span class="shop-cart-price">฿{{ item.price.toLocaleString() }}</span>
          <div class="shop-cart-qty">
            <Button variant="outlined" size="small" :disabled="item.cartQuantity <= 1" @click="CartService.decreaseQuantity(item)">
              <Minus :size="12" />
            </Button>
            <span>{{ item.cartQuantity }}</span>
            <Button variant="outlined" size="small" :disabled="item.cartQuantity >= item.quantity" @click="CartService.increaseQuantity(item)">
              <Plus :size="12" />
            </Button>
          </div>
        </div>
        <div class="shop-cart-side">
          <span class="shop-cart-total">฿{{ (item.price * item.cartQuantity).toLocaleString() }}</span>
          <Button severity="danger" variant="text" size="small" @click="CartService.removeItem(item)">
            <Trash :size="14" />
          </Button>
        </div>
      </div>
    </template>

    <template v-if="cartItems.length" #footer>
      <div class="shop-cart-summary">
        <span>รวม {{ totalQuantity }} ชิ้น</span>
        <strong>฿{{ subtotal.toLocaleString() }}</strong>
      </div>
      <Button class="shop-cart-checkout" severity="success" @click="openCheckout">
        <CreditCard :size="16" />
        ชำระเงิน
      </Button>
      <Button label="ล้างตะกร้า" severity="secondary" variant="outlined" class="shop-cart-clear" @click="CartService.clearCart()" />
    </template>
  </Drawer>

  <AppDrawer v-model:visible="drawerVisible" :showButton="false" />

  <Dialog v-model:visible="checkoutVisible" modal header="ยืนยันการชำระเงิน" class="shop-checkout">
    <div v-for="item in cartItems" :key="item.id" class="shop-checkout-row">
      <span>{{ item.name }} × {{ item.cartQuantity }}</span>
      <span>฿{{ (item.price * item.cartQuantity).toLocaleString() }}</span>
    </div>

    <div class="shop-checkout-row">
      <span>ค่าจัดส่ง</span>
      <span>ฟรี</span>
    </div>

    <div class="shop-checkout-row shop-checkout-total">
      <span>ยอดรวมทั้งหมด</span>
      <strong>฿{{ subtotal.toLocaleString() }}</strong>
    </div>

    <label class="shop-checkout-label" for="shop-pay-method">วิธีชำระเงิน</label>
    <Select
      v-model="payMethod"
      inputId="shop-pay-method"
      :options="payMethods"
      placeholder="เลือกวิธีชำระเงิน"
      class="shop-checkout-select"
    />

    <template #footer>
      <Button label="ยกเลิก" severity="secondary" variant="text" @click="checkoutVisible = false" />
      <Button label="ยืนยันชำระเงิน" severity="success" :disabled="!payMethod" @click="confirmCheckout" />
    </template>
  </Dialog>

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
              <p class="shop-card-qty">คงเหลือ {{ remaining(item) }} ชิ้น</p>
              <div class="shop-card-footer">
                <span class="shop-card-price">฿{{ item.price.toLocaleString() }}</span>
                <span :class="['shop-card-stock', item.inventoryStatus.toLowerCase()]">
                  {{ item.inventoryStatus }}
                </span>
              </div>
              <Button class="shop-card-buy" severity="success" :disabled="remaining(item) <= 0" @click="addToCart(item)">
                <ShoppingCart :size="14" />
                {{ remaining(item) <= 0 ? "สินค้าหมด" : "เพิ่มลงตะกร้า" }}
              </Button>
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
import Prime from "@primeicons/vue/prime";
import AppDrawer from "../../component/AppDrawer.vue";
import Drawer from "primevue/drawer";
import Dialog from "primevue/dialog";
import Select from "primevue/select";
import Button from "primevue/button";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import ShoppingCart from "@primeicons/vue/shopping-cart";
import Plus from "@primeicons/vue/plus";
import Minus from "@primeicons/vue/minus";
import Trash from "@primeicons/vue/trash";
import CreditCard from "@primeicons/vue/credit-card";
import { ChartProductService } from "@/services/chartproduct";
import { CartService } from "@/services/CartService";

// ---------- ของที่ import มา ----------
const toast = useToast();
const { cartItems, totalQuantity, subtotal } = CartService;

// ---------- ตัวแปรทั่วไป ----------
const products = ref([]);
const loading = ref(true);
const drawerVisible = ref(false);
const cartVisible = ref(false);
const checkoutVisible = ref(false);
const payMethod = ref("");
const payMethods = ["โอนผ่านธนาคาร", "บัตรเครดิต/เดบิต", "พร้อมเพย์", "เก็บเงินปลายทาง"];

// ---------- onMounted ----------
onMounted(async () => {
  products.value = await ChartProductService.getProducts();
  loading.value = false;
});

// ---------- function ทั่วไป ----------
// ตะกร้า
// จำนวนคงเหลือ = สต็อก - จำนวนที่อยู่ในตะกร้า
const remaining = (item) => {
  const inCart = cartItems.value.find((p) => p.id === item.id);
  return item.quantity - (inCart ? inCart.cartQuantity : 0);
};

const addToCart = (item) => {
  const ok = CartService.addToCart(item);
  toast.add({
    severity: ok ? "success" : "warn",
    summary: ok ? "เพิ่มลงตะกร้าแล้ว" : "เพิ่มไม่ได้",
    detail: ok ? item.name : "สินค้าหมดหรือครบตามสต็อกแล้ว",
    life: 2000,
  });
};

// ชำระเงิน
const openCheckout = () => {
  payMethod.value = "";
  cartVisible.value = false;
  checkoutVisible.value = true;
};

const confirmCheckout = () => {
  const total = subtotal.value;

  // ตัดสต็อกสินค้าตามที่ซื้อ แล้วอัปเดตสถานะ
  cartItems.value.forEach((c) => {
    const product = products.value.find((p) => p.id === c.id);
    if (!product) return;
    product.quantity -= c.cartQuantity;
    product.inventoryStatus =
      product.quantity <= 0 ? "OUTOFSTOCK" : product.quantity <= 5 ? "LOWSTOCK" : "INSTOCK";
  });

  CartService.clearCart();
  checkoutVisible.value = false;

  toast.add({
    severity: "success",
    summary: "ชำระเงินสำเร็จ",
    detail: `ยอดชำระ ฿${total.toLocaleString()} (${payMethod.value})`,
    life: 3000,
  });
};
</script>
