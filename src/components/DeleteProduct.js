
import toast from "react-hot-toast";

import { getCookies } from "@/utils/cookie";
import api from '@/configs/api';

import styles from '@/styles/DeleteProduct.module.css'


function DeleteProduct({ setDeleteProduct, productId, setProducts }) {
  const deleteHandler = () => {
    if (!productId) return;

    try {
      const token = getCookies("token");
      api
        .delete(`products/${productId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) =>
          setProducts((prev) => prev.filter((p) => p.id !== productId)),
        );

      toast.success("محصول با موفقیت حذف شد");
      setDeleteProduct(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.questionDelete}>
        <img src="Close.png" className={styles.close} />
        <p>آیا از حذف این محصول مطمئنید؟</p>
        <div className={styles.buttons}>
          <button className={styles.deleteButton} onClick={deleteHandler}>
            حذف
          </button>
          <button onClick={() => setDeleteProduct(null)}>لغو</button>
        </div>
      </div>
    </div>
  );
}

export default DeleteProduct;
