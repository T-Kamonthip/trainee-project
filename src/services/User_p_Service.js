import axios from "axios";

const baseUrl = "https://jsonplaceholder.typicode.com";

const createdPosts = [];
const deletedPostIds = new Set();
const editedPosts = new Map();

// ไว้เรียกโพสทั้งหมด
export async function getAllPosts() {
  const response = await axios.get(`${baseUrl}/posts`);
  return [
    ...createdPosts,
    ...response.data
      .filter((post) => !deletedPostIds.has(post.id))
      .map((post) => editedPosts.get(post.id) ?? post),
  ];
}

// ไว้เรียกผู้ใช้งานทั้งหมด
export async function getAllUsers() {
  const response = await axios.get(`${baseUrl}/users`);
  return response.data;
}

// ไว้เรียกใช้การสร้างโพส
export async function createPosts({ userId, title, body }) {
  const response = await axios.post(`${baseUrl}/posts`, {
    userId,
    title,
    body,
  });
  const post = { ...response.data };
  if (createdPosts.some((item) => item.id === post.id)) {
    post.id = Math.max(...createdPosts.map((item) => item.id)) + 1;
  }
  createdPosts.unshift(post);
  return post;
}

// เรียกโพสแต่ละอัน
export async function getPostById(id) {
  const postId = Number(id);
  if (deletedPostIds.has(postId)) return null;

  const localPost =
    createdPosts.find((post) => post.id === postId) ?? editedPosts.get(postId);

  if (localPost) return localPost;

  const response = await axios.get(
    `${baseUrl}/posts/${encodeURIComponent(id)}`,
  );
  return response.data;
}

// ความคิดเห็นของโพสต์ที่เลือก
export async function getPostComments(postId) {
  const response = await axios.get(`${baseUrl}/comments`, {
    params: { postId },
  });
  return response.data;
}

// อัปเดตโพสต์
export async function updatePost(id, { userId, title, body }) {
  const changes = { userId, title, body };
  const index = createdPosts.findIndex((post) => post.id === id);

  if (index !== -1) {
    const updated = { ...createdPosts[index], ...changes };
    createdPosts[index] = updated;
    return updated;
  }

  const response = await axios.patch(`${baseUrl}/posts/${id}`, changes);
  editedPosts.set(id, response.data);
  return response.data;
}

// เรียกการลบโพส
export async function deletePosts(id) {
  const index = createdPosts.findIndex((post) => post.id === id);
  if (index >= 0) {
    createdPosts.splice(index, 1);
    return;
  }
  await axios.delete(`${baseUrl}/posts/${encodeURIComponent(id)}`);
  deletedPostIds.add(id);
}
