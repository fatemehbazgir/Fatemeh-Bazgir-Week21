import toast from "react-hot-toast";

import { useState } from "react";
import { useProducts } from "@/context/ProductsContext.js";
import api from '@/configs/api';

import styles from '@/styles/AddProduct.module.css'

function AddProduct({ setAddProduct }) {
    const [products, setProducts] = useProducts()
    const [formData, setFormData] = useState({
        name: "",
        quantity: "",
        price: "",
    });

    const changeHandler = (event) => {
        const { name, value } = event.target;
        setFormData((data) => ({ ...data, [name]: value }));
    };

    const createProductHandler = async (event) => {
        event.preventDefault();

        if (!formData.name || !formData.quantity || !formData.price) {
            toast.error("لطفاً تمام فیلدها را پر کنید");
            return;
        }

        const name = formData.name;
        const quantity = formData.quantity;
        const price = formData.price;

        api.post("products", {
            name: name,
            quantity: Number(quantity),
            price: Number(price),
        }).then((res) => setProducts((prevProducts) => [...prevProducts, res.data]))

        setFormData({
            name: "",
            quantity: "",
            price: "",
        });
        toast.success("محصول با موفقیت اضافه شد");
        setAddProduct(null);
    };
    const cancelHandler = () => {
        setAddProduct(null);

    }
    return (
        <div className={styles.container}>
            <form className={styles.form}>
                <p className={styles.titleAddProduct}>ایجاد محصول جدید</p>
                <div className={styles.fields}>
                    <label htmlFor="name-product" className={styles.label}>
                        نام کالا
                    </label>
                    <input
                        type="text"
                        id="name-product"
                        placeholder="نام کالا"
                        className={styles.inputs}
                        name="name"
                        value={formData.name}
                        onChange={changeHandler}
                    />
                </div>
                <div className={styles.fields}>
                    <label htmlFor="quantity-product" className={styles.label}>
                        تعداد موجودی
                    </label>
                    <input
                        type="number"
                        id="quantity-product"
                        placeholder="تعداد"
                        className={styles.inputs}
                        name="quantity"
                        value={formData.quantity}
                        onChange={changeHandler}
                    />
                </div>
                <div className={styles.fields}>
                    <label htmlFor="price-product" className={styles.label}>
                        قیمت
                    </label>
                    <input
                        type="number"
                        id="price-product"
                        placeholder="قیمت"
                        className={styles.inputs}
                        name="price"
                        value={formData.price}
                        onChange={changeHandler}
                    />
                </div>
                <div className={styles.buttons}>
                    <button className={styles.addButton} onClick={createProductHandler}>
                        ایجاد
                    </button>
                    <button onClick={cancelHandler}>انصراف</button>
                </div>
            </form>
        </div>
    );
}

export default AddProduct;
