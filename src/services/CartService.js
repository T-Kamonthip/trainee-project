import { ref, computed } from "vue";

const cartItems = ref([]);

// คำนวณจำนวนสินค้าทั้งหมด
const totalQuantity = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.cartQuantity, 0);
});

// คำนวณราคารวมทั้งหมด
const subtotal = computed(() => {
  return cartItems.value.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0,
  );
});

export const CartService = {
  cartItems,
  totalQuantity,
  subtotal,

  // เพิ่มสินค้าลงตะกร้า
  addToCart(item) {
    // ตรวจสอบว่าสินค้าหมดหรือไม่
    if (item.quantity <= 0 || item.inventoryStatus === "OUTOFSTOCK") {
      return false;
    }

    // ตรวจสอบว่ามีสินค้ารายการนี้ในตะกร้าแล้วหรือไม่
    const existingItem = cartItems.value.find(
      (product) => product.id === item.id,
    );

    if (existingItem) {
      // เพิ่มจำนวนสินค้าเดิม โดยไม่เกินสต็อก
      if (existingItem.cartQuantity < existingItem.quantity) {
        existingItem.cartQuantity++;
        return true;
      }

      return false;
    }

    // เพิ่มสินค้ารายการใหม่
    cartItems.value.push({
      ...item,
      cartQuantity: 1,
    });

    return true;
  },

  // เพิ่มจำนวนสินค้า
  increaseQuantity(item) {
    if (item.cartQuantity < item.quantity) {
      item.cartQuantity++;
    }
  },

  // ลดจำนวนสินค้า
  decreaseQuantity(item) {
    if (item.cartQuantity > 1) {
      item.cartQuantity--;
    }
  },

  // ลบสินค้าออกจากตะกร้า
  removeItem(item) {
    cartItems.value = cartItems.value.filter(
      (product) => product.id !== item.id,
    );
  },

  // ล้างสินค้าทั้งหมดในตะกร้า
  clearCart() {
    cartItems.value = [];
  },
};
