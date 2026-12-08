import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const Service_User = {
  async getAllUsers() {
    const res = await axios.get(`${BASE_URL}/users`);
    return res.data;
  },

  async getUserById(id) {
    const res = await axios.get(`${BASE_URL}/users/${id}`);
    return res.data;
  },

  async deleteUser(id) {
    const res = await axios.delete(`${BASE_URL}/users/${id}`);
    return res.data;
  },

//   async createPost(userId, title = "My Post", body = "This is the content of my post.") {
//     const res = await axios.post(`${BASE_URL}/posts`, { title, body, userId });
//     return res.data;
//   },
};
