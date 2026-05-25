
import styles from '@/styles/Login.module.css'


import { useRouter } from 'next/router';
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";

import { getCookies } from "@/utils/cookie";
import Link from 'next/link';
import api from '@/configs/api';
import { setCookie } from 'cookies-next';


function LoginFrom() {
    const router = useRouter()

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const changeHandler = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };
    const submitHandler = async (event) => {
        event.preventDefault();
        const username = formData.username;
        const password = formData.password;
        if (formData.username === "" && formData.password === "") {
            toast.error("لطفا نام کاربری و رمز عبور را وارد کنید");
            return;
        }
        if (formData.username === "") {
            toast.error("لطفا نام کاربری را وارد کنید");
            return;
        }
        if (formData.password === "") {
            toast.error("لطفا رمز عبور را وارد کنید");
            return;
        }
        const response = await api.post("auth/login", {
            username,
            password,
        });

        toast.success("کاربر با موفقیت وارد شد");

        // setCookie(`token=${response.token}; max-age=${24 * 60 * 60} ;path=/`);
        router.push("/admin-panel")
    };

    const init = () => {
        const cookie = getCookies();
        if (cookie) {
            location.assign("/admin-panel");
        }
    };

    init();
    return (
        <>
            <div className={styles.container}>
                <img src="/Union.png" alt="union" className={styles.union} />
                <p>فرم ورود</p>
                <form className={styles.inputs}>
                    <input
                        type="text"
                        placeholder="نام کاربری"
                        value={formData.username}
                        name="username"
                        onChange={changeHandler}
                    />
                    <input
                        type="password"
                        placeholder="رمز عبور"
                        value={formData.password}
                        name="password"
                        onChange={changeHandler}
                    />
                    <button type="submit" onClick={submitHandler} className={styles.submitButtonLogin}>
                        ورود
                    </button>
                    <Link href="/register" className={styles.link}>
                        ایجاد حساب کاربری!
                    </Link>
                </form>
            </div>
            <Toaster />
        </>
    );
}

export default LoginFrom;
