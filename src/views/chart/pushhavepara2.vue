<template>
  <AppDrawer />
  <div class="pushhavepara2">
    <h1 class="pushhavepara2-title">pushhavepara2 (ฝั่งรับค่า)</h1>

    <div class="pushhavepara2-box">
      <h2>route</h2>
      <ul>
        <li><b>name</b> = {{ route.name }}</li>
        <li><b>path</b> = {{ route.path }}</li>
        <li><b>fullPath</b> = {{ route.fullPath }}</li>
      </ul>
    </div>

    <div class="pushhavepara2-box">
      <h2>params (route.params)</h2>
      <p v-if="!paramList.length" class="pushhavepara2-empty">ไม่มี</p>
      <ul v-else>
        <li v-for="[key, value] in paramList" :key="key">
          <b>{{ key }}</b> = {{ show(value) }}
        </li>
      </ul>
    </div>

    <div class="pushhavepara2-box">
      <h2>query (route.query)</h2>
      <p v-if="!queryList.length" class="pushhavepara2-empty">ไม่มี</p>
      <ul v-else>
        <li v-for="[key, value] in queryList" :key="key">
          <b>{{ key }}</b> = {{ show(value) }}
        </li>
      </ul>
    </div>

    <div class="pushhavepara2-box">
      <h2>hash (route.hash)</h2>
      <p v-if="!route.hash" class="pushhavepara2-empty">ไม่มี</p>
      <p v-else class="pushhavepara2-value">{{ route.hash }}</p>
    </div>

    <div class="pushhavepara2-box">
      <h2>state (history.state)</h2>
      <p v-if="!stateList.length" class="pushhavepara2-empty">ไม่มี</p>
      <ul v-else>
        <li v-for="[key, value] in stateList" :key="key">
          <b>{{ key }}</b> = {{ show(value) }}
        </li>
      </ul>
    </div>

    <div class="pushhavepara2-box">
      <h2>product (object ที่ส่งมา)</h2>
      <p v-if="!product" class="pushhavepara2-empty">ไม่มี</p>
      <template v-else>
        <p class="pushhavepara2-value">ได้มาจาก: {{ product.source }}</p>
        <ul>
          <li v-for="[key, value] in Object.entries(product.data)" :key="key">
            <b>{{ key }}</b> = {{ value }}
          </li>
        </ul>
      </template>
    </div>

    <div class="pushhavepara2-box">
      <h2>props (ส่งผ่าน route props)</h2>
      <p v-if="propsId === undefined && propsName === undefined" class="pushhavepara2-empty">ไม่มี</p>
      <ul v-else>
        <li><b>propsId</b> = {{ propsId }}</li>
        <li><b>propsName</b> = {{ propsName }}</li>
      </ul>
    </div>

    <button type="button" class="btn-red pushhavepara2-back" @click="back">Back</button>
  </div>
</template>

<script setup>
import AppDrawer from '../../component/AppDrawer.vue'
// ---------- import ----------
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// ---------- Props ----------
// ค่านี้จะมีเฉพาะตอนเข้ามาทาง route ที่ตั้ง props ไว้ (pushhavepara2Props)
defineProps({
  propsId: { type: String, default: undefined },
  propsName: { type: String, default: undefined }
})

// ---------- ของที่ import มา ----------
const route = useRoute()
const router = useRouter()

// ---------- ตัวแปรทั่วไป ----------
// key ภายในของ vue-router ที่อยู่ใน history.state ไม่ต้องแสดง
const internalStateKeys = ['back', 'current', 'forward', 'position', 'replaced', 'scroll']

// ---------- function ทั่วไป ----------
const back = () => router.push({ name: 'pushhavepara1' })

// แสดง array ให้อ่านง่าย
const show = (value) => {
  if (Array.isArray(value)) return `[${value.join(', ')}]`
  if (value && typeof value === 'object') return JSON.stringify(value)
  return value
}

// ---------- computed ----------
// เปลี่ยนเป็น array [key, value] เพื่อวนแสดงผลใน template
const paramList = computed(() =>
  Object.entries(route.params).filter(([, value]) => value !== '' && value != null)
)
const queryList = computed(() => Object.entries(route.query))

// รวมร่าง object สินค้าจากทุกช่องทางที่ส่งมาได้
const product = computed(() => {
  void route.fullPath
  const fromState = window.history.state?.product
  if (fromState) return { source: 'state', data: fromState }

  if (typeof route.query.product === 'string') {
    try {
      return { source: 'query (JSON.parse)', data: JSON.parse(route.query.product) }
    } catch {
      return null
    }
  }

  const { name, description, image } = route.query
  if (route.params.id && name && description && image) {
    return {
      source: 'params + query',
      data: { id: route.params.id, name, description, image }
    }
  }
  if (route.query.id && name && description && image) {
    return { source: 'query (แตกหลาย key)', data: { id: route.query.id, name, description, image } }
  }
  return null
})

const stateList = computed(() => {
  void route.fullPath // ให้คำนวณใหม่ทุกครั้งที่เปลี่ยนหน้า
  return Object.entries(window.history.state || {}).filter(
    ([key]) => !internalStateKeys.includes(key)
  )
})
</script>
