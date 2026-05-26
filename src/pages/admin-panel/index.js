import toast, { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";


import api from '@/configs/api';



import styles from '@/styles/AdminPanel.module.css'
import Search from "@/components/Search";
import EditProduct from "@/components/EditProduct";
import DeleteProduct from "@/components/DeleteProduct";
import AddProduct from "@/components/AddProduct";
import Pagination from "@/components/Pagination";
import { getCookies } from "cookies-next";
import { useProducts } from "@/context/ProductsContext";
import { useRouter } from "next/router";

function ProductsList() {
    const router=useRouter()
    const [allProducts, setAllProducts] = useProducts();
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [addProduct, setAddProduct] = useState(null);
    const [editProduct, setEditProduct] = useState(null);
    const [deleteProduct, setDeleteProduct] = useState(null);
    const [products, setProducts] = useState([]);

    const [productId, setProductId] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        quantity: "",
        price: "",
    });

    useEffect(() => {
        api
            .get(`products?page=${page}&limit=10`)
            .then((res) => setProducts(res.data))
            .catch((error) => console.log(error.message));
        setIsLoading(false);
    }, [page]);

    const init = () => {
        const cookie = getCookies();
        if (!cookie) {
            location.assign("home");
        }
    };
    init();

    const addProductHandler = () => {
        setAddProduct(true);
       
    };
    const editButtonHandler = () => {
        setEditProduct(true);
    };
    const deleteProductHandler = (id) => {
        setDeleteProduct(true);
        setProductId(id);
    };

    return (
        <>
            <Search
                search={search}
                setSearch={setSearch}
                products={products}
                setProducts={setProducts}
                page={page}
            />
            <div className={styles.productManagement}>
                <div className={styles.titleProductManagement}>
                    <img src="ProductManagement.svg" alt="" />
                    <p>مدیریت کالا</p>
                </div>
                <div>
                    <button
                        className={styles.addProductButton}
                        onClick={addProductHandler}
                    >
                        افزودن محصول
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className={styles.loader}>

                    <p>Loading...</p>
                </div>

            ) : (
                <div className={styles.container}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>نام کالا</th>
                                <th>موجودی</th>
                                <th>قیمت</th>
                                <th>شناسه کالا</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{product.quantity}</td>
                                    <td>{product.price} هزار تومان</td>
                                    <td>{product.id}</td>
                                    <td>
                                        <button
                                            className={styles.editButton}
                                            onClick={() =>
                                                editButtonHandler(setProductId(product.id))
                                            }
                                        >
                                            <img src="edit.png" />
                                        </button>
                                        <button
                                            className={styles.trashButton}
                                            onClick={() =>
                                                deleteProductHandler(setProductId(product.id))
                                            }
                                        >
                                            <img src="trash.png" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {!!addProduct && (
                <AddProduct addProduct={addProduct} setAddProduct={setAddProduct} />
            )}
            {!!editProduct && (
                <EditProduct
                    setEditProduct={setEditProduct}
                    formData={formData}
                    setFormData={setFormData}
                    productId={productId}
                    products={products}
                    setProducts={setProducts}
                />
            )}
            {!!deleteProduct && (
                <DeleteProduct
                    setDeleteProduct={setDeleteProduct}
                    productId={productId}
                    setProducts={setProducts}
                />
            )}
            <Pagination page={page} setPage={setPage} />
            <Toaster />
        </>
    );
}

export default ProductsList;
