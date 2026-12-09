import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";


const STORE_KEY = "posts_local";
const API_POST_COUNT = 100;

// อ่านข้อมูลที่เก็บในเครื่อง (created / edited / deleted)
const loadLocal = () => {
  try {
    return { created: [], edited: {}, deleted: [], ...JSON.parse(localStorage.getItem(STORE_KEY)) };
  } catch {
    return { created: [], edited: {}, deleted: [] };
  }
};
// บันทึกข้อมูลลง localStorage
const saveLocal = (d) => localStorage.setItem(STORE_KEY, JSON.stringify(d));
// id > 100 = โพสต์ที่สร้างเองในเครื่อง (ไม่มีใน API)
const isLocalId = (id) => Number(id) > API_POST_COUNT;

export const Service_C_User = {

  //---User
  // ดึง user ทั้งหมด (ใช้ใน dropdown / ตาราง Users)
  async getAllUsers() {
    const res = await axios.get(`${BASE_URL}/users`);
    return res.data;
  },

  // ดึง user ตาม id (หน้า user detail)
  async getUserById(id) {
    const res = await axios.get(`${BASE_URL}/users/${id}`);
    return res.data;
  },

  // ลบ user ตาม id
  async deleteUser(id) {
    const res = await axios.delete(`${BASE_URL}/users/${id}`);
    return res.data;
  },

  //---Post
  // ดึงโพสต์ทั้งหมด หรือเฉพาะของ userId; รวมผล create/edit/delete ในเครื่อง
  async getAllPost(userId) {
    const res = await axios.get(`${BASE_URL}/posts`, {
      params: userId ? { userId } : {},
    });
    const local = loadLocal();
    const apiPosts = res.data
      .filter((p) => !local.deleted.includes(p.id))
      .map((p) => local.edited[p.id] ?? p);
    const created = local.created.filter((p) => !userId || p.userId === Number(userId));
    return [...apiPosts, ...created];
  },

  // ดึงโพสต์ตาม id (หน้า view / edit)
  async getPostById(id) {
    const local = loadLocal();
    if (isLocalId(id)) {
      const post = local.created.find((p) => p.id === Number(id));
      if (!post) throw new Error("Post not found");
      return { ...post };
    }
    if (local.deleted.includes(Number(id))) throw new Error("Post deleted");
    if (local.edited[id]) return { ...local.edited[id] };
    const res = await axios.get(`${BASE_URL}/posts/${id}`);
    return res.data;
  },

  // ดึง comments ของโพสต์
  async getCommentsByPost(postId) {
    if (isLocalId(postId)) return [];
    const res = await axios.get(`${BASE_URL}/posts/${postId}/comments`);
    return res.data;
  },

  // สร้างโพสต์ใหม่ (เก็บในเครื่อง เพราะ fake API ไม่บันทึกจริง)
  async createPost({ userId, title, body }) {
    await axios.post(`${BASE_URL}/posts`, { userId, title, body });
    const local = loadLocal();
    const id = Math.max(API_POST_COUNT, ...local.created.map((p) => p.id)) + 1;
    const post = { id, userId: Number(userId), title, body };
    local.created.push(post);
    saveLocal(local);
    return post;
  },

  // แก้ไขโพสต์ (หน้า edit)
  async updatePost(id, { userId, title, body }) {
    const local = loadLocal();
    const post = { id: Number(id), userId: Number(userId), title, body };
    if (isLocalId(id)) {
      local.created = local.created.map((p) => (p.id === post.id ? post : p));
    } else {
      await axios.put(`${BASE_URL}/posts/${id}`, post);
      local.edited[id] = post;
    }
    saveLocal(local);
    return post;
  },

  // ลบโพสต์ (หลังกดยืนยันในหน้า Posts)
  async deletePost(id) {
    const local = loadLocal();
    if (isLocalId(id)) {
      local.created = local.created.filter((p) => p.id !== Number(id));
    } else {
      await axios.delete(`${BASE_URL}/posts/${id}`);
      local.deleted.push(Number(id));
    }
    saveLocal(local);
  },
};
