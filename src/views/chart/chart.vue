<template>
  <AppDrawer />
    <div>
        <div :class="theme">
            <p class="title">Organization Chart By Chart</p>

            <div class="btn-group">
                <Button label="ขยาย" @click="expandAll" />
                <Button label="ยุบ" @click="collapseAll" />
            </div>

            <div class="chart-wrap">
                <OrganizationChart v-model:collapsedKeys="collapsedKeys" :value="data" collapsible>
                    <template #toggleicon="{ collapsed }">
                        <Plus v-if="collapsed" />
                        <Minus v-else />
                    </template>
                </OrganizationChart>
            </div>

            <div class="toggle-row">
                <label for="switch">green</label>
                <ToggleSwitch v-model="checked" inputId="switch" />
                <label for="switch">blue</label>
            </div>

            <div class="rating-row">
                <div class="rating-item">
                    <label>Full Star</label>
                    <Rating v-model="value1" />
                </div>
                <div class="rating-item">
                    <label>Half Star</label>
                    <Rating v-model="value2" allowHalf />
                </div>
            </div>
              <div class="flex justify-center">
                <Panel header="Order Summary" class="order-panel">
                    <div class="order-list">
                        <div class="order-row">
                            <span class="order-name">Wireless Headphones</span>
                            <span class="order-price">$79.00</span>
                        </div>
                        <div class="order-row">
                            <span class="order-name">Phone Case</span>
                            <span class="order-price">$15.00</span>
                        </div>
                        <div class="order-row">
                            <span class="order-name">Shipping</span>
                            <span class="order-price">$5.99</span>
                        </div>

                        <Divider />

                        <div class="order-row order-total">
                            <span>Total</span>
                            <span>$99.99</span>
                        </div>
                    </div>
                </Panel>
            </div>

            <div class="row-center">
                <Listbox v-model="selectedCity" :options="cities" optionLabel="name" class="city-list" />
            </div>

            <Button class="back-btn" severity="danger" raised @click="back">Back To Home</Button>
        </div>

        <div class="opara">
        
            <Select v-model="selectedOpa" :options="oparator" optionLabel="label" optionValue="value" placeholder="Select a Oparator" class="w-full md:w-56" :disabled="isLocked" />
           <br> <input type="number" v-model="num1" class="input-text" :disabled="isLocked" />
            <p class="result-text">{{ selectedOpa }}</p>
            <input type="number" v-model="num2" class="input-text" :disabled="isLocked" />
                        <p class="result-text"> = </p>
            <p class="result-text"> {{ result }} </p>
            <br><br>
            <p >*Note: Cannot divide by zero</p>
        <ToggleButton v-model="isLocked" onLabel="Locked" offLabel="Unlocked" class="min-w-29"></ToggleButton> 
        </div>


        <div class="container container-size">
              <Tabs value="tab1">
                    <TabList>
                        <Tab value="tab1">สมชาย Info</Tab>
                        <Tab value="tab2">First Tab</Tab>
                        <Tab value="tab3">second Tab</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel value="tab1">
                            <h2 class="text-lg font-bold">สมชาย Info</h2>
                            <p class="text-surface-500 mt-1">เรียกผมว่าสมชายก็ได้ ผมเป็นคนธรรมดาที่สุดในออฟฟิศ และผมภูมิใจกับมันมาก
ผมไม่เคยเข้าประชุมสาย ไม่เคยลืมกดล็อกเอาต์ และไม่เคยตอบ "รับทราบ" ทั้งที่ยังไม่ได้อ่านเมล
ผมกินข้าวเที่ยงร้านเดิม สั่งเมนูเดิม และจ่ายด้วยเหรียญที่เตรียมมาพอดี
ตกเย็นผมเดินกลับบ้านทางเดิม รดน้ำต้นไม้กระถางเดียวที่รอดมาได้สามปี แล้วเปิดเพลงเบา ๆ
คืนไหนที่หลับสนิทโดยไม่มีเรื่องให้คิด ผมถือว่าวันนั้นผมชนะแล้ว
ผมไม่ต้องการเป็นที่หนึ่ง ไม่ต้องการเป็นที่รู้จัก ขอแค่ให้พรุ่งนี้เหมือนวันนี้
และถ้าใครมาทำให้ความสงบนี้สะเทือน ผมจะ… ถอนหายใจยาว ๆ แล้วไปชงชาใหม่.</p>
                        </TabPanel>
                        <TabPanel value="tab2">
                            <h2 class="text-lg font-bold">Payment</h2>
                            <p class="text-surface-500 mt-1">รายจ่ายเดือนล่าสุดแยกหมวดค่าห้อง 6,500 อาหาร 6,000เดินทาง 2,200 ค่าน้ำ-ไฟ-เน็ต 1,800 ต้นไม้และงานอดิเรก 900 อื่น ๆ 4,500  ทรัพย์สิน  เงินฝากออมทรัพย์ 85,000  กองทุนรวม 120,000  เงินฉุเฉิน 96,000   หนี้สินบัตรเครดิต 0   ผ่อนโทรศัพท์ คงเหลือ 9,000 (ผ่อนเดือนละ 1,500)สรุป: เก็บออมได้ราว 1 ใน 3 ของรายได้ ไม่มีหนี้บัตรเครดิต</p>
                        </TabPanel>
                        <TabPanel value="tab3">
                            <h2 class="text-lg font-bold">Inspiration</h2>
                            <p class="text-surface-500 mt-1">Sun เก่งแต่ไม่โอ้อวด  ใจดีกับคนที่เพิ่งเริ่ม  รับผิดชอบเสมอเมื่องานพลาด  เรียนรู้ไม่หยุด และไม่ลืมแบ่งปัน </p>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            <div class="child child-green">
                <button @click="GoTOLogin" class="btn-red">Login</button>
            </div>
        </div>
          
     
    </div>

    
</template>

<script setup>
// ---------- import ----------
import AppDrawer from '../../component/AppDrawer.vue'
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Minus from '@primeicons/vue/minus';
import Plus from '@primeicons/vue/plus';
import Divider from 'primevue/divider';
import Panel from 'primevue/panel';

// ---------- ของที่ import มา ----------
const router = useRouter();

// ---------- ตัวแปรทั่วไป ----------
// Organization chart
const data = ref([
    {
        key: '0',
        label: 'King',
        children: [
            {
                key: '0-0',
                label: 'Cza',
                children: [
                    { key: '0-0-0', label: 'Monkey1' },
                    { key: '0-0-1', label: 'Monkey2' }
                ]
            },
            {
                key: '0-1',
                label: 'Destroyer',
                children: [
                    { key: '0-1-0', label: 'Katie' },
                    { key: '0-1-1', label: 'Dora' }
                ]
            }
        ]
    }
]);

const collapsedKeys = ref({});

// Theme
const checked = ref(false);

// Rating
const value1 = ref(5);
const value2 = ref(5);

// Listbox
const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);

// Select / Calculator
const selectedOpa = ref('');
const oparator = ref([
    { label: '+', value: '+' },
    { label: '-', value: '-' },
    { label: '*', value: '*' },
    { label: '/', value: '/' }
]);
const num1 = ref(0);
const num2 = ref(0);
const isLocked = ref(false);

// ---------- function ทั่วไป ----------
const expandAll = () => (collapsedKeys.value = {});
const collapseAll = () => (collapsedKeys.value = { '0': true });

const back = () => router.push({ name: 'Home' });

const GoTOLogin = () => router.push({ name: 'login' });

// ---------- computed ----------
const theme = computed(() =>
    checked.value ? 'c_body c_body-blue' : 'c_body c_body-green'
);

const result = computed(() => {
    switch (selectedOpa.value) {
        case '+':
            return num1.value + num2.value;
        case '-':
            return num1.value - num2.value;
        case '*':
            return num1.value * num2.value;
        case '/':
            return num2.value !== 0 ? num1.value / num2.value : 'Cannot divide by zero';
        default:
            return '';
    }
});

// ---------- watch ----------

</script>