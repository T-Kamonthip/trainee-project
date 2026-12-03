import { createRouter, createWebHistory } from "vue-router";
import emptyLayout from "../component/layout/emptyLayout.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/home",
      name: "Home",
      component: () => import("../views/main-vue.vue"),
    },
    {
      path: "/example",
      name: "Example",
      component: () => import("../views/example.vue"),
    },

    // Palm
    {
      path: "/login",
      component: emptyLayout,
      meta: { title: "เข้าสู่ระบบ" },
      children: [
        {
          path: "",
          name: "Login",
          component: () => import("../views/Palm/login.vue"),
        },
        {
          path: "shopping/",
          name: "shopping",
          component: () => import("../views/Palm/shoppingCart.vue"),
          meta: { title: "ตะกร้าสินค้า" },
        },
        {
          path: "about/",
          name: "About",
          component: () => import("../views/Palm/aboutme.vue"),
          meta: { title: "เกี่ยวกับเรา" },
        },
        {
          path: "product",
          name: "Product",
          component: () => import("../views/Palm/product.vue"),
          meta: { title: "เกี่ยวกับเรา" },
        },
      ],
    },

    {
      path: "/ex_2",
      name: "PalmSendPath1",
      component: () => import("../views/Palm/ex_2/sendPath1.vue"),
      meta: { title: "ทดลองส่งข้อมูล" },
    },
    {
      path: "/ex_2/receive/:id?",
      name: "PalmSendPath2",
      component: () => import("../views/Palm/ex_2/sendPath2.vue"),
      meta: { title: "ข้อมูลที่ได้รับ" },
    },

    // Chart
    {
      path: "/chart",
      component: emptyLayout,
      children: [
        {
          path: "",
          name: "chart",
          component: () => import("../views/chart/chart.vue"),
        },
        {
          path: "ex1",
          name: "ex1",
          component: () => import("../views/chart/Ex1/numbermom.vue"),
        },
      ],
    },
    {
      path: "/login_c",
      name: "login",
      component: () => import("../views/chart/login_c.vue"),
    },
    {
      path: "/drawer",
      name: "drawer",
      component: () => import("../views/chart/drawer.vue"),
    },
  ],
});

router.afterEach((to) => {
  document.title = `${to.meta.title || "หน้าแรก"} | Gaming Store`;
});

export default router;
