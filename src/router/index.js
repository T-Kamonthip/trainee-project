import { createRouter, createWebHistory } from "vue-router";
import emptyLayout from "../component/layout/emptyLayout.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: "/home",
    //   name: "Home",
    //   component: () => import("../views/main-vue.vue"),
    // },
    {
      path: "/home/:mode",
      name: "HomeEx",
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
        },
        {
          path: "about/",
          name: "About",
          component: () => import("../views/Palm/aboutme.vue"),
        },
        {
          path: "product/",
          name: "Product",
          component: () => import("../views/Palm/product.vue"),
        },
        {
          path: "sendPath1/",
          name: "sendPath1",
          component: () => import("../views/Palm/ex_2/sendPath1.vue"),
        },
        {
          path: "sendPath2/:id?",
          name: "sendPath2",
          component: () => import("../views/Palm/ex_2/sendPath2.vue"),
        },
        {
          path: "productList",
          name: "ProductList",
          component: () => import("../views/Palm/ex_2/productList.vue"),
        },
        {
          path: "productDetail/:id",
          name: "ProductDetail",
          component: () => import("../views/Palm/ex_2/productDetail.vue"),
        },
        {
          path: "aboutAxios",
          name: "AboutAxios",
          component: () => import("../views/Palm/ex_3_axios/about_axios.vue"),
        },
        {
          path: "posts_p",
          name: "Posts_p",
          component: () => import("../views/Palm/ex_4/posts_p.vue"),
          children: [
            {
              path: "add_p",
              name: "Add",
              component: () => import("../views/Palm/ex_4/add_posts_p.vue"),
            },
            {
              path: "editPost_p/:id",
              name: "EditPost_p",
              props: true,
              component: () => import("../views/Palm/ex_4/edit_posts_p.vue"),
            },
          ],
        },
        {
          path: "postDetails_p/:id",
          name: "PostDetails",
          component: () => import("../views/Palm/ex_4/posts_detail.vue"),
          props: true,
        },
        {
          path: "user_p",
          name: "User_p",
          component: () => import("../views/Palm/ex_4/user_p.vue"),
          children: [
            {
              path: "user_detail/:id",
              name: "User_Detail",
              props: true,
              component: () => import("../views/Palm/ex_4/user_detail.vue"),
            },
          ],
        },
      ],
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
        {
          path: "login_c",
          name: "login",
          component: () => import("../views/chart/login_c.vue"),
        },
        {
          path: "drawer",
          name: "drawer",
          component: () => import("../views/chart/drawer.vue"),
        },
        // จำลอง route แบบมี parameter: pushhavepara1 = ฝั่งส่ง, pushhavepara2 = ฝั่งรับ
        {
          path: "pushhavepara1",
          name: "pushhavepara1",
          component: () => import("../views/chart/pushhavepara1.vue"),
        },
        {
          path: "pushhavepara2/:id?",
          name: "pushhavepara2",
          component: () => import("../views/chart/pushhavepara2.vue"),
        },
        // params หลายตัว
        {
          path: "pushhavepara2/multi/:id/:category",
          name: "pushhavepara2Multi",
          component: () => import("../views/chart/pushhavepara2.vue"),
        },
        // params แบบ array (ต้องมีอย่างน้อย 1 ค่า)
        {
          path: "pushhavepara2/tags/:tags+",
          name: "pushhavepara2Tags",
          component: () => import("../views/chart/pushhavepara2.vue"),
        },
        // ส่งค่าเข้า component เป็น props
        {
          path: "pushhavepara2/props/:id",
          name: "pushhavepara2Props",
          component: () => import("../views/chart/pushhavepara2.vue"),
          props: (route) => ({
            propsId: route.params.id,
            propsName: route.query.name,
          }),
        },
        // route เก่า redirect ไปหน้าใหม่ พร้อมเก็บ params / query
        {
          path: "pushhavepara2/old/:id",
          name: "pushhavepara2Old",
          redirect: (to) => ({
            name: "pushhavepara2",
            params: { id: to.params.id },
            query: { ...to.query, from: "redirect" },
          }),
        },
        {
          path: "shop",
          name: "shop",
          component: () => import("../views/chart/shop.vue"),
          meta: { title: "Shop" },
        },
        {
          path: "plus_c",
          name: "plus_c",
          component: () => import("../views/chart/Ex1/plus_c.vue"),
          meta: { title: "child" },
        },
        {
          path: "plus_m",
          name: "plus_m",
          component: () => import("../views/chart/Ex1/plus_m.vue"),
          meta: { title: "Mom" },
        },
        {
          path: "post_c",
          name: "post_c",
          component: () => import("../views/chart/work/post_c.vue"),
          meta: { title: "All" },
        },
        {
          path: "edit_c/:id",
          name: "edit_c",
          component: () => import("../views/chart/work/PostForm.vue"),
          props: { mode: "edit" },
          meta: { title: "Edit" },
        },
        {
          path: "create_c",
          name: "create_c",
          component: () => import("../views/chart/work/PostForm.vue"),
          props: { mode: "create" },
          meta: { title: "Create" },
        },
        {
          path: "view_c/:id",
          name: "view_c",
          component: () => import("../views/chart/work/PostForm.vue"),
          props: { mode: "view" },
          meta: { title: "View" },
        },
        {
          path: "users_c",
          name: "users_c",
          component: () => import("../views/chart/work/users_c.vue"),
          meta: { title: "Users" },
        },
        {
          path: "userdetail_c/:id",
          name: "userdetail_c",
          component: () => import("../views/chart/work/userdetail_c.vue"),
          meta: { title: "User Detail" },
        },

        {
          path: "allpost",
          name: "allpost",
          component: () => import("../views/chart/work_friday/post_chart.vue"),
          meta: { title: "All Posts" },
        },
        {
          path: "alluser",
          name: "alluser",
          component: () => import("../views/chart/work_friday/user_chart.vue"),
          meta: { title: "All Users" },
        },
        


      ],
      
    },
  ],
});

router.afterEach((to) => {
  document.title = `${to.meta.title || "หน้าแรก"} | Gaming Store`;
});

export default router;
