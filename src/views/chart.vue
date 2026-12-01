<template>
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

        <div class="row-center">
            <Listbox v-model="selectedCity" :options="cities" optionLabel="name" class="city-list" />
        </div>

        <Button class="back-btn" severity="danger" raised @click="back">Back To Home</Button>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Minus from '@primeicons/vue/minus';
import Plus from '@primeicons/vue/plus';

const router = useRouter();

// ---------- Organization chart ----------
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
const expandAll = () => (collapsedKeys.value = {});
const collapseAll = () => (collapsedKeys.value = { '0': true });

// ---------- Theme ----------
const checked = ref(false);
const theme = computed(() =>
    checked.value ? 'c_body c_body-blue' : 'c_body c_body-green'
);

// ---------- Rating ----------
const value1 = ref(5);
const value2 = ref(5);

// ---------- Listbox ----------
const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);

// ---------- Navigation ----------
const back = () => router.push({ name: 'Home' });
</script>