import axios from "axios"
import { getCookie } from "cookies-next";
import { setCookie } from "cookies-next";


// const token = document.cookie.split("=")[1];
// const token = getCookie("token").split("=")[1]
// const token = getToken.split("=")[1];

const tokenCookie = getCookie("token");
if (tokenCookie) {
    const token = tokenCookie.split("=")[1];
    setCookie(token)
} else {
    console.log("توکن یافت نشد");
}




const api = axios.create({
    baseURL: `http://localhost:3000/`,
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getCookie("token")}`

    }

})

api.interceptors.response.use((response) => response.data, (error) => Promise.reject(error))


export default api;



