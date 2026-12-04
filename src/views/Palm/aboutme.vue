<template>
  <Navbar />

  <div class="about-container">
    <!-- ส่วนแนะนำเว็บไซต์ -->
    <section class="about-hero">
      <span class="section-label">ABOUT GAMING STORE</span>

      <h1>
        อัปเกรดทุกประสบการณ์
        <span>การเล่นเกมของคุณ</span>
      </h1>

      <p>
        พื้นที่สำหรับคนรักเกมและเทคโนโลยี รวมอุปกรณ์ Gaming Gear
        ที่ตอบโจทย์ทุกสไตล์การเล่น
      </p>

      <Button class="explore-button" @click="goToProducts">
        เลือกชมสินค้า
        <ArrowRight />
      </Button>
    </section>

    <!-- เรื่องราวของเว็บไซต์ -->
    <section class="about-story">
      <div class="story-image">
        <img
          src="https://assets3.razerzone.com/88LMh2j5oFnZaaz47uVJWSJuSFQ%3D/1500x1000/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhe5%2Fh2f%2F9981463756830%2F251028-huntsman-v3-pro-8khz-b-2-1500x1000-2.jpg"
          alt="Gaming Setup"
        />
      </div>

      <div class="story-content">
        <span class="section-label">OUR STORY</span>

        <h2>เราคือใคร?</h2>

        <p>
          Gaming Store คือโปรเจกต์ร้านค้าออนไลน์
          ที่เกิดจากความสนใจในเกมและเทคโนโลยี
        </p>

        <p>
          เราต้องการสร้างประสบการณ์การเลือกซื้ออุปกรณ์ คอมพิวเตอร์ที่เรียบง่าย
          สะดวกสบาย และตอบโจทย์ผู้ใช้งาน
        </p>
      </div>
    </section>

    <!-- จุดเด่นของเว็บไซต์ -->
    <section class="about-features">
      <h2>ทำไมต้อง Gaming Store?</h2>

      <div class="feature-grid">
        <Card
          v-for="feature in features"
          :key="feature.title"
          class="feature-card"
        >
          <template #content>
            <div class="feature-icon">
              <component :is="feature.icon" />
            </div>

            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </template>
        </Card>
      </div>
    </section>

    <!-- ข้อมูลผู้พัฒนา -->
    <section class="about-developer">
      <div class="developer-icon">
        <Code />
      </div>

      <span class="section-label">ABOUT DEVELOPER</span>

      <h2>Software Developer</h2>

      <p>
        เว็บไซต์นี้สร้างขึ้นเพื่อฝึกพัฒนา Web Application และเรียนรู้การทำงานของ
        Vue.js รวมถึงการออกแบบ UI และการจัดการข้อมูลภายในเว็บไซต์
      </p>

      <!-- เทคโนโลยีที่ใช้พัฒนา -->
      <div class="technology-list">
        <Tag
          v-for="tech in technologies"
          :key="tech"
          :value="tech"
          severity="success"
          class="technology-tag"
        />
      </div>
    </section>

    <!-- ส่วนท้ายเว็บไซต์ -->
    <footer class="about-footer">
      <p>© 2026 Gaming Store</p>
      <span>Designed for gamers, built for learning.</span>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

import Navbar from "../../components/์Navbar.vue";

import Card from "primevue/card";
import Button from "primevue/button";
import Tag from "primevue/tag";

import ArrowRight from "@primeicons/vue/arrow-right";
import Shield from "@primeicons/vue/shield";
import Desktop from "@primeicons/vue/desktop";
import Headphones from "@primeicons/vue/headphones";
import Code from "@primeicons/vue/code";

const router = useRouter();

const features = [
  {
    icon: Shield,
    title: "สินค้ามีคุณภาพ",
    description: "ให้ความสำคัญกับคุณภาพของอุปกรณ์",
  },
  {
    icon: Desktop,
    title: "เทคโนโลยี",
    description: "รวมอุปกรณ์สำหรับเกมเมอร์และคนรักเทคโนโลยี",
  },
  {
    icon: Headphones,
    title: "ใส่ใจผู้ใช้งาน",
    description: "ออกแบบประสบการณ์การใช้งานให้เรียบง่าย",
  },
];

const technologies = [
  "Vue.js",
  "PrimeVue",
  "SCSS",
  "Vue Router",
  "JavaScript",
  "Vite",
];

const goToProducts = () => {
  router.push({ name: "Product" });
};
</script>
