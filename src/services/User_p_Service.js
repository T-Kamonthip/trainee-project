import axios from "axios";

export async function getAllUser() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users",
  );
  return response.data;
}
