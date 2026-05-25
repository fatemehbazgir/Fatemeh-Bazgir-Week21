import { getCookie } from "cookies-next";

const getCookies = () => {
    const cookie = getCookie("token");
    
    if (cookie) {
        const arrayCookie = cookie.split("=");
        return {
            [arrayCookie[0]]: arrayCookie[1],
        };
    } else {
        return false
    }
}

export { getCookies }