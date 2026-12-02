import { createRouter, createWebHistory } from "vue-router";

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
    {
      path: "/login",
      name: "Login",
      component: () => import("../views/Palm/login.vue"),
      meta: {
        title: "เข้าสู่ระบบ",
      },
    },
    {
      path: "/chart",
      name: "chart",
      component: () => import("../views/chart.vue"),
    },
    {
      path: "/product",
      name: "Product",
      component: () => import("../views/Palm/product.vue"),
      meta: {
        title: "หน้าแรก",
      },
    },
    {
      path: "/shopping",
      name: "shopping",
      component: () => import("../views/Palm/shoppingCart.vue"),
      meta: {
        title: "ตะกร้าสินค้า",
      },
    },

    {
      path: "/about",
      name: "About",
      component: () => import("../views/Palm/aboutme.vue"),
      meta: {
        title: "เกี่ยวกับเรา",
      },
    },
  ],
});

router.afterEach((to) => {
  document.title = `${to.meta.title || "หน้าแรก"} | Gaming Store`;
});

export default router;
