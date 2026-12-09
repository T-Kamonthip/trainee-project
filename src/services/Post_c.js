import axios from "axios";


const BASE_URL = "https://jsonplaceholder.typicode.com";


export const Post_c ={
// ดึง ผู้ใช้ทั้งหมด
    async getAllUser(){
        const res = await axios.get(`${BASE_URL}/users`);
        return res.data;
    },
// ดึง โพสต์ทั้งหมด
    async getAllPost(){
        const res =await axios.get(`${BASE_URL}/posts`);
        return res.data;

    },
// สร้างโพสต์
    async createPost(data){
        const res = await axios.post(`${BASE_URL}/posts` , data)
        return res.data;
    },
// แก้ไขโพสต์
    async updatePost(id, data){
        const res = await axios.put(`${BASE_URL}/posts/${id}`, data);
        return res.data;
    },
// ดึง comment ของโพสต์
    async getCommentsByPost(postId){
        const res = await axios.get(`${BASE_URL}/posts/${postId}/comments`);
        return res.data;
    },
// ลบโพสต์
    async deletePost(id){
        const res = await axios.delete(`${BASE_URL}/posts/${id}`);
        return res.data;
    },

}