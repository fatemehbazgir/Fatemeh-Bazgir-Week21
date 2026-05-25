import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from 'next/router';

import api from '@/configs/api';

import styles from '@/styles/Register.module.css'
import Link from "next/link";

function RegisterForm() {
    const router = useRouter()


    const [formData, setFormData] = useState({
        username: "",
        password: "",
        confirmPassword: "",
    });

    const changeHandler = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const submitHandler = (event) => {
        event.preventDefault()
        // Input validation
        if (formData.username === "" && formData.password === "") {
            toast.error("لطفا نام کاربری و رمز عبور را مشخص کنید");
            return;
        }
        if (formData.username === "") {
            toast.error("لطفا نام کاربری را وارد کنید");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error("رمز عبور و تکرار آن مطابقت ندارد");
            return;
        }
        if (formData.password === "") {
            toast.error("لطفا رمز عبور را وارد کنید");
            return;
        }

        if (formData.password.length < 6) {
            toast.error("رمز عبور باید حداقل 6 کاراکتر باشد");
            return;
        }

        // Submit user information for registration
        try {
            api
                .post("auth/register", {
                    username: formData.username,
                    password: formData.password,
                })
                .then((res) => toast.success("ثبت نام با موفقیت انجام شد"));

            setFormData({ username: "", password: "", confirmPassword: "" });
            router.push("/login")

        } catch (error) {
            if (error.response) {
                toast.error("خطا در ثبت نام");
            }
        }
    };

    return (
        <>
            <div className={styles.container}>
                <img src="Union.png" alt="union" className={styles.union} />
                <p>فرم ثبت نام</p>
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
                    <input
                        type="password"
                        placeholder="تکرار رمز عبور"
                        value={formData.confirmPassword}
                        name="confirmPassword"
                        onChange={changeHandler}
                    />
                    <button type="submit" onClick={submitHandler} className={styles.registerButton}>
                        ثبت نام
                    </button>
                    <Link href="/login" className={styles.link}>
                        حساب کاربری دارید؟
                    </Link>
                </form>
            </div>
            <Toaster />
        </>
    );
}

export default RegisterForm;
