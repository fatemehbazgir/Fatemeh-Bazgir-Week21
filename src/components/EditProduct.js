
import { useEffect } from "react";

import styles from '@/styles/EditProduct.module.css'

import api from '@/configs/api';
import toast from "react-hot-toast";

function EditProduct({
  setEditProduct,
  formData,
  setFormData,
  productId,
  products,
  setProducts,
}) {
  const changeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };
  useEffect(() => {
    const newProducts = products.find((product) => product.id === productId);
    if (newProducts) {
      setFormData({
        name: newProducts.name,
        quantity: newProducts.quantity,
        price: newProducts.price,
      });
    }
  }, []);
  const applyEditHandler = (event) => {
    event.preventDefault();
    const name = formData.name;
    const quantity = formData.quantity;
    const price = formData.price;

    api
      .put(`products/${productId}`, {
        name: name,
        quantity: Number(quantity),
        price: Number(price),
      })
      .then((res) => {
        setProducts((prevProducts) => [...prevProducts, res.data]);
      });

    toast.success("محصول با موفقیت ویرایش شد");
    setEditProduct(null);
  };

  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <p className={styles.titleEditProduct}>ویرایش اطلاعات</p>
        <div className={styles.fields}>
          <label htmlFor="name-product" className={styles.label}>
            نام کالا
          </label>
          <input
            type="text"
            id="name-product"
            placeholder="نام کالا"
            className={styles.inputs}
            value={formData.name}
            name="name"
            onChange={changeHandler}
          />
        </div>
        <div className={styles.fields}>
          <label htmlFor="quantity-product" className={styles.label}>
            تعداد موجودی
          </label>
          <input
            type="text"
            id="quantity-product"
            placeholder="تعداد"
            className={styles.inputs}
            value={formData.quantity}
            onChange={changeHandler}
            name="quantity"
          />
        </div>
        <div className={styles.fields}>
          <label htmlFor="price-product" className={styles.label}>
            قیمت
          </label>
          <input
            type="text"
            id="price-product"
            placeholder="قیمت"
            className={styles.inputs}
            value={formData.price}
            name="price"
            onChange={changeHandler}
          />
        </div>
        <div className={styles.buttons}>
          <button onClick={applyEditHandler} className={styles.editButton}>
            ثبت اطلاعات جدید
          </button>
          <button onClick={() => setEditProduct(null)}>انصراف</button>
        </div>
      </form>
    </div>
  );
}

export default EditProduct;
