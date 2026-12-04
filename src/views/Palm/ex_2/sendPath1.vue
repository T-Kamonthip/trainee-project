<template>
  <main class="route-lab">
    <header class="route-lab__header">
      <h1>ทดลองส่งข้อมูลข้ามหน้า</h1>
      <p>เลือกวิธีส่งข้อมูลจากหน้าส่งไปหน้ารับ แล้วลองส่งข้อความกลับมาหน้านี้</p>
      <code class="route-lab__path">{{ route.fullPath }}</code>
    </header>

    <section v-if="typeof route.query.reply === 'string'" class="route-lab__reply">
      <h2>ข้อความจากหน้ารับ</h2>
      <p>{{ route.query.reply }}</p>
      <code>route.query.reply</code>
    </section>

    <div class="route-lab__grid">
      <form class="route-lab__card" @submit.prevent="sendParams">
        <h2>รหัสในเส้นทาง <code>params</code></h2>
        <p>ใช้ส่งรหัสของรายการ เช่น <code>/ex_2/receive/P-101</code></p>
        <label>
          รหัสสินค้า
          <input v-model.trim="productId" required />
        </label>
        <button type="submit">ส่งรหัสสินค้า</button>
      </form>

      <form class="route-lab__card" @submit.prevent="sendQuery">
        <h2>ค่าต่อท้าย URL <code>query</code></h2>
        <p>ส่งข้อความและแท็กหลายค่า เหมาะกับตัวค้นหาหรือตัวกรอง</p>
        <label>
          คำค้น
          <input v-model.trim="search" required />
        </label>
        <label>
          แท็ก (คั่นด้วยเครื่องหมายจุลภาค)
          <input v-model="tags" />
        </label>
        <button type="submit">ส่งคำค้นและแท็ก</button>
      </form>

      <form class="route-lab__card" @submit.prevent="sendState">
        <h2>ออบเจ็กต์ <code>state</code></h2>
        <p>ส่งรายละเอียดคำสั่งซื้อผ่านประวัติการนำทางของแท็บนี้</p>
        <label>
          รหัสคำสั่งซื้อ
          <input v-model.trim="orderId" required />
        </label>
        <label>
          จำนวนสินค้า
          <input v-model.number="quantity" type="number" min="1" required />
        </label>
        <label class="route-lab__check">
          <input v-model="isGift" type="checkbox" />
          ห่อของขวัญ
        </label>
        <button type="submit">ส่งรายละเอียดคำสั่งซื้อ</button>
      </form>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import "./sendPath.css";

const route = useRoute();
const router = useRouter();

const productId = ref("P-101");
const search = ref("คีย์บอร์ด");
const tags = ref("เกมมิ่ง, ไร้สาย");
const orderId = ref("ORD-205");
const quantity = ref(2);
const isGift = ref(true);

function sendParams() {
  return router.push({ name: "PalmSendPath2", params: { id: productId.value } });
}

function sendQuery() {
  const tag = tags.value.split(",").map((value) => value.trim()).filter(Boolean);
  return router.push({ name: "PalmSendPath2", query: { search: search.value, tag } });
}

function sendState() {
  return router.push({
    name: "PalmSendPath2",
    state: {
      palmOrder: {
        id: orderId.value,
        quantity: quantity.value,
        isGift: isGift.value,
      },
    },
  });
}
</script>
