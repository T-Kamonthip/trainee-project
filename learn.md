# เรียนรู้ PrimeVue (สรุปภาษาไทย)

> สรุปจากเว็บทางการ https://primevue.org (ตอนนี้ redirect ไปที่ https://primevue.dev)
> เวอร์ชันล่าสุดที่เว็บแสดง: **5.x** (มีคู่มือย้ายเวอร์ชันที่ `/migration/v5/` และ `/migration/v4/`)
> ⚠️ โค้ดตัวอย่างในไฟล์นี้เขียนตามรูปแบบ v4 ซึ่งยังเป็นแนวทางหลัก ก่อนใช้จริงให้เช็กเวอร์ชันใน `package.json` และเทียบกับหน้า Installation ของเว็บอีกครั้ง

---

## 1. PrimeVue คืออะไร

- ชุด **UI Component สำหรับ Vue** พัฒนาโดยบริษัท PrimeTek
- มี component สำเร็จรูปกว่า **90 ตัว** (ปุ่ม, ตาราง, ฟอร์ม, popup, เมนู ฯลฯ) ไม่ต้องเขียนเองตั้งแต่ศูนย์
- ออกแบบให้ **ไม่ผูกกับดีไซน์ใดดีไซน์หนึ่ง** (design-agnostic) เปลี่ยนธีมได้ง่าย
- โอเพนซอร์ส (MIT) แต่มีส่วน **PRO / เทมเพลตแบบเสียเงิน** แยกต่างหาก (เช่น Charts, Diagram, Scheduler, Task Board, Text Editor)

---

## 2. การติดตั้ง (Vite)

```powershell
npm install primevue @primeuix/themes
```

ตั้งค่าใน `src/main.js`:

```js
import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.mount('#app')
```

> หน้า Vite บนเว็บมีตัวอย่างโปรเจกต์เต็ม ๆ ที่ GitHub: `primefaces/primevue-examples` (โฟลเดอร์ `vite-quickstart`)

---

## 3. การใช้ Component

import แล้วใช้ใน template ได้เลย (แบบ import ทีละตัว):

```vue
<script setup>
import Button from 'primevue/button'
</script>

<template>
  <Button label="Submit" />
  <!-- หรือใส่ข้อความใน slot -->
  <Button>Submit</Button>
</template>
```

มี **Auto Import** ด้วย (หน้า `/autoimport/`) ใช้ได้ถ้าตั้งค่า resolver ของ Vite

### ตัวอย่าง props ของ Button

| Prop | ความหมาย | ค่าที่ใช้ได้ |
|---|---|---|
| `severity` | สีตามความหมาย | `secondary`, `success`, `info`, `warn`, `help`, `danger`, `contrast` |
| `variant` | รูปแบบปุ่ม | `text`, `outlined`, `link` |
| `size` | ขนาด | `small`, `large` |
| `raised` | ปุ่มมีเงายกขึ้น | boolean |
| `rounded` | ปุ่มมน | boolean |
| `iconOnly` | มีแต่ไอคอน | boolean |
| `loading` | แสดงสถานะกำลังโหลด | boolean |
| `disabled` | ปิดการใช้งาน | boolean |
| `fluid` | กว้างเต็มพื้นที่ | boolean |

---

## 4. หมวด Component ทั้งหมด (ตัวอย่าง)

| หมวด | ตัวอย่าง component |
|---|---|
| **Form** (ฟอร์ม) | AutoComplete, Checkbox, DatePicker, InputText, InputNumber, Select, Slider, ToggleSwitch |
| **Button** (ปุ่ม) | Button, SpeedDial, SplitButton |
| **Data** (ข้อมูล) | DataTable, DataView, Tree, TreeTable, Timeline, Paginator, VirtualScroller |
| **Panel** (กรอบ/จัดวาง) | Accordion, Card, Divider, Fieldset, Panel, Splitter, Stepper, Tabs, Toolbar |
| **Overlay** (ซ้อนทับ) | Dialog, ConfirmDialog, DynamicDialog, Drawer, Popover, Tooltip |
| **File** | FileUpload |
| **Menu** (เมนู) | Breadcrumb, ContextMenu, Menu, Menubar, Sidebar, TieredMenu |
| **Messages** (แจ้งเตือน) | Message, Toast |
| **Media** (สื่อ) | Carousel, Gallery, Compare |
| **Misc** (อื่น ๆ) | Avatar, Badge, Chip, Tag, ProgressBar, Skeleton, Ripple |

---

## 5. ธีม (Styled Mode)

### ธีมสำเร็จรูป (preset)
- **Aura** (ค่าแนะนำ), **Material**, **Lara**, **Nora**
- แต่ละธีมมีรุ่น `-compat` สำหรับโปรเจกต์ที่ root font = 14px (ดูแลถึง มิ.ย. 2027)
- component ใช้หน่วย **rem** โดยสมมติว่า root font = 16px

### ตัวเลือกการตั้งค่า `theme.options`

| Option | ความหมาย |
|---|---|
| `prefix` | คำนำหน้าชื่อ CSS variable ค่าเริ่มต้น `p` (เช่น `--p-primary-color`) |
| `darkModeSelector` | ค่าเริ่มต้น `system` = ตามระบบเครื่อง (`prefers-color-scheme`) ถ้าอยากสลับเองให้ใส่ class เช่น `.app-dark` แล้วเพิ่ม class นี้ที่ `<html>` / ใส่ `false` หรือ `none` เพื่อปิดโหมดมืด |
| `cssLayer` | ค่าเริ่มต้น `false` ถ้าเปิด สไตล์ของ PrimeVue จะอยู่ใน layer ชื่อ `primevue` ทำให้ CSS ของเราที่ไม่อยู่ใน layer ชนะเสมอ (มีประโยชน์เวลาใช้ร่วมกับ Tailwind) |
| `cssVariables`, `classPrefix` | ตัวเลือกเพิ่มเติม |

ตัวอย่างการสลับโหมดมืดด้วย class:

```js
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.app-dark'
    }
  }
})
```

```js
// ปุ่มสลับ dark mode
document.documentElement.classList.toggle('app-dark')
```

### ฟังก์ชันปรับแต่งธีม
- `definePreset` – สร้าง preset ใหม่จากของเดิม (เช่น เปลี่ยนสีหลัก)
- `usePreset` / `updatePreset` – เปลี่ยน preset ตอนรัน
- `updatePrimaryPalette` – เปลี่ยนสีหลัก
- `updateSurfacePalette` – เปลี่ยนสีพื้นผิว (พื้นหลัง/กรอบ)
- `$dt` – ดึงค่า design token มาใช้

---

## 6. Unstyled Mode และ Pass Through (ปรับแต่งขั้นสูง)

- **`unstyled`** (boolean, ค่าเริ่มต้น `false`) – ปิด CSS ที่มากับ component ทั้งหมด เหมาะกับคนที่อยากออกแบบเองเต็มที่ (เช่นใช้ Tailwind ล้วน)
- **`pt`** (Pass Through) – ส่ง attribute / class ไปยัง **element ภายใน** ของ component ได้ เช่น แก้ class ของ header ใน Dialog
- **`ptOptions`** – ตัวเลือกเสริมของ pass through

```vue
<Button label="Save" :pt="{ root: { class: 'my-button' } }" />
```

> เว็บหน้า `/theming/unstyled/` และ `/passthrough/` ยังไม่ได้อ่านละเอียด ให้เข้าไปดูเพิ่มถ้าจะใช้จริง

---

## 7. ไอคอน (PrimeIcons)

- ใช้ชุดไอคอน **PrimeIcons**
- ใน v5 มี package `@primeicons/vue` ให้ import ไอคอนเป็น component:

```vue
<script setup>
import Button from 'primevue/button'
import Check from '@primeicons/vue/check'
</script>

<template>
  <Button>
    <Check />
    บันทึก
  </Button>
</template>
```

- แบบเดิม (ใช้ class) เช่น `icon="pi pi-check"` ก็ยังเจอในเอกสารรุ่นก่อน

---

## 8. สรุปขั้นตอนเริ่มต้นแบบเร็ว

1. `npm install primevue @primeuix/themes`
2. ตั้งค่า `app.use(PrimeVue, { theme: { preset: Aura } })` ใน `main.js`
3. `import Button from 'primevue/button'` แล้วใช้ `<Button />`
4. ถ้าต้องการโหมดมืด ตั้ง `darkModeSelector` แล้ว toggle class
5. ถ้าใช้ร่วมกับ Tailwind / CSS ของเอง ให้เปิด `cssLayer`

---

## 9. ลิงก์ที่ควรอ่านต่อ

- หน้าแรก: https://primevue.org
- ติดตั้งกับ Vite: https://primevue.dev/vite/
- Styled Mode (ธีม): https://primevue.dev/theming/styled/
- Button: https://primevue.dev/button/
- เอกสาร component แบบ Markdown (อ่านง่าย/โยนให้ AI ได้): https://primevue.dev/llms/components/button.md
- ตัวอย่างโปรเจกต์: https://github.com/primefaces/primevue-examples
