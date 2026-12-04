<template>
  <AppDrawer />
  <div class="pushhavepara1">
    <h1 class="pushhavepara1-title">pushhavepara1 (ฝั่งส่งค่า)</h1>

    <div class="pushhavepara1-form">
      <label>
        id (path / params)
        <input v-model="id" type="number" class="input-text" />
      </label>
      <label>
        name (query)
        <input v-model="name" type="text" class="input-text" />
      </label>
      <label>
        category (params ตัวที่ 2)
        <input v-model="category" type="text" class="input-text" />
      </label>
      <label>
        tags (คั่นด้วย , เพื่อส่งเป็น array)
        <input v-model="tags" type="text" class="input-text" />
      </label>
      <label class="pushhavepara1-check">
        <input v-model="active" type="checkbox" />
        active (boolean)
      </label>
    </div>

    <div class="pushhavepara1-list">
      <div v-for="(item, index) in actions" :key="item.label" class="pushhavepara1-item">
        <button
          type="button"
          class="pushhavepara1-btn"
          :disabled="!previews[index].ok"
          @click="go(item)"
        >
          {{ index + 1 }}. {{ item.label }}
        </button>
        <div class="pushhavepara1-info">
          <code>{{ item.code }}</code>
          <span :class="{ 'pushhavepara1-error': !previews[index].ok }">→ {{ previews[index].text }}</span>
        </div>
      </div>
    </div>

    <h2 class="pushhavepara1-sub">ส่งด้วย &lt;RouterLink&gt;</h2>
    <div class="pushhavepara1-links">
      <RouterLink :to="{ name: 'pushhavepara2', params: { id }, query: { name } }">
        RouterLink :to (params + query)
      </RouterLink>
      <RouterLink replace :to="{ name: 'pushhavepara2', params: { id } }">
        RouterLink replace
      </RouterLink>
      <RouterLink :to="`/chart/pushhavepara2/${id}?name=${name}`">
        RouterLink :to แบบ string
      </RouterLink>
    </div>

    <button type="button" class="btn-red pushhavepara1-back" @click="back">Back</button>
  </div>
</template>

<script setup>
import AppDrawer from '../../component/AppDrawer.vue'
// ---------- import ----------
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// ---------- ของที่ import มา ----------
const router = useRouter()

// ---------- ตัวแปรทั่วไป ----------
const id = ref(1)
const name = ref('cza')
const category = ref('books')
const tags = ref('vue,router')
const active = ref(true)

// ข้อมูลแบบ object ที่จะส่งไปหน้า 2
const product = {
  id: '1000',
  name: 'Gaming Keyboard',
  description: 'Mechanical Gaming Keyboard RGB',
  image: 'keyboard.jpg'
}

// รูปแบบการส่งค่าทั้งหมด (target = ปลายทางที่จะส่งไป, mode = push | replace | newTab)
const actions = [
  {
    label: 'name + params',
    code: "push({ name, params: { id } })",
    target: () => ({ name: 'pushhavepara2', params: { id: id.value } })
  },
  {
    label: 'name + query',
    code: "push({ name, query: { name } })",
    target: () => ({ name: 'pushhavepara2', query: { name: name.value } })
  },
  {
    label: 'params + query',
    code: "push({ name, params: { id }, query: { name } })",
    target: () => ({
      name: 'pushhavepara2',
      params: { id: id.value },
      query: { name: name.value }
    })
  },
  {
    label: 'path แบบ string',
    code: "push(`/chart/pushhavepara2/${id}`)",
    target: () => `/chart/pushhavepara2/${id.value}`
  },
  {
    label: 'path + query',
    code: 'push({ path, query })  // ใช้ path แล้ว params แยกไม่ได้',
    target: () => ({
      path: `/chart/pushhavepara2/${id.value}`,
      query: { name: name.value }
    })
  },
  {
    label: 'params + query + hash',
    code: "push({ name, params, query, hash: '#section' })",
    target: () => ({
      name: 'pushhavepara2',
      params: { id: id.value },
      query: { name: name.value },
      hash: '#section'
    })
  },
  {
    label: 'ไม่ส่งอะไรเลย (optional param)',
    code: "push({ name })  // :id? ไม่ใส่ก็ได้",
    target: () => ({ name: 'pushhavepara2' })
  },
  {
    label: 'params หลายตัว',
    code: "push({ name: 'pushhavepara2Multi', params: { id, category } })",
    target: () => ({
      name: 'pushhavepara2Multi',
      params: { id: id.value, category: category.value }
    })
  },
  {
    label: 'params หลายตัว + query',
    code: "push({ name: 'pushhavepara2Multi', params, query: { name, active } })",
    target: () => ({
      name: 'pushhavepara2Multi',
      params: { id: id.value, category: category.value },
      query: { name: name.value, active: active.value }
    })
  },
  {
    label: 'params แบบ array (:tags+)',
    code: "push({ name: 'pushhavepara2Tags', params: { tags: ['a', 'b'] } })",
    target: () => ({ name: 'pushhavepara2Tags', params: { tags: tagList.value } })
  },
  {
    label: 'query แบบ array',
    code: "push({ name, query: { tag: ['a', 'b'] } })",
    target: () => ({ name: 'pushhavepara2', query: { tag: tagList.value } })
  },
  {
    label: 'query หลายชนิด (number / boolean)',
    code: "push({ name, query: { page: 1, active: true, price: 99.5 } })",
    target: () => ({
      name: 'pushhavepara2',
      query: { page: id.value, active: active.value, price: 99.5 }
    })
  },
  {
    label: 'state (ไม่โชว์ใน URL)',
    code: "push({ name, state: { from, category } })",
    target: () => ({
      name: 'pushhavepara2',
      state: { from: 'pushhavepara1', category: category.value }
    })
  },
  {
    label: 'object → state (ส่งทั้งก้อน)',
    code: 'push({ name, state: { product } })  // รับ: history.state.product',
    target: () => ({ name: 'pushhavepara2', state: { product: { ...product } } })
  },
  {
    label: 'object → query (JSON.stringify)',
    code: 'push({ name, query: { product: JSON.stringify(product) } })  // รับ: JSON.parse',
    target: () => ({
      name: 'pushhavepara2',
      query: { product: JSON.stringify(product) }
    })
  },
  {
    label: 'object → query (แตกเป็นหลาย key)',
    code: 'push({ name, query: { ...product } })',
    target: () => ({ name: 'pushhavepara2', query: { ...product } })
  },
  {
    label: 'object → id ใน params + ที่เหลือ query',
    code: 'push({ name, params: { id: product.id }, query: { name, description, image } })',
    target: () => ({
      name: 'pushhavepara2',
      params: { id: product.id },
      query: {
        name: product.name,
        description: product.description,
        image: product.image
      }
    })
  },
  {
    label: 'ส่งเป็น props',
    code: "route: props: (route) => ({ propsId, propsName })",
    target: () => ({
      name: 'pushhavepara2Props',
      params: { id: id.value },
      query: { name: name.value }
    })
  },
  {
    label: 'redirect (route เก่า → ใหม่)',
    code: "push({ name: 'pushhavepara2Old', params: { id } })",
    target: () => ({ name: 'pushhavepara2Old', params: { id: id.value } })
  },
  {
    label: 'ตัวอักษรไทย / อักขระพิเศษ',
    code: "push({ name, params: { id: 'สมชาย ใจดี/01' }, query: { name: 'ก&ข=ค?' } })",
    target: () => ({
      name: 'pushhavepara2',
      params: { id: 'สมชาย ใจดี/01' },
      query: { name: 'ก&ข=ค?' }
    })
  },
  {
    label: 'router.replace',
    code: "replace({ name, params: { id } })  // กดย้อนกลับแล้วไม่กลับมาหน้านี้",
    mode: 'replace',
    target: () => ({ name: 'pushhavepara2', params: { id: id.value } })
  },
  {
    label: 'เปิดแท็บใหม่',
    code: "window.open(router.resolve({ ... }).href, '_blank')",
    mode: 'newTab',
    target: () => ({
      name: 'pushhavepara2',
      params: { id: id.value },
      query: { name: name.value }
    })
  }
]

// ---------- function ทั่วไป ----------
const go = (item) => {
  const to = item.target()
  if (item.mode === 'replace') return router.replace(to)
  if (item.mode === 'newTab') return window.open(router.resolve(to).href, '_blank')
  return router.push(to)
}

const back = () => router.push({ name: 'chart' })

// ---------- computed ----------
const tagList = computed(() =>
  tags.value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
)

// ปลายทางจริงของแต่ละปุ่ม (ถ้าค่าที่กรอกไม่พอ จะกดไม่ได้)
const previews = computed(() =>
  actions.map((item) => {
    try {
      return { ok: true, text: router.resolve(item.target()).fullPath }
    } catch {
      return { ok: false, text: 'ค่าไม่ครบ (เช่น tags ต้องมีอย่างน้อย 1 ค่า)' }
    }
  })
)
</script>
