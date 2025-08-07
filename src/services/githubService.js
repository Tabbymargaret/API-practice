
// async function fetchUserData(username) {
//     const response = await fetch(`https://api.github.com/users/${username}`);
//     if (!response.ok) {
//         throw new Error("User not found");
//     }
//     return await response.json();
// }

import axios from "axios";

const fetchUserData = async (username) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}`
    );
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch user data");
  }
};

export { fetchUserData };