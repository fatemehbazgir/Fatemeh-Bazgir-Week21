
import styles from '@/styles/Search.module.css'

import { useEffect, useState } from "react";
import api from '@/configs/api';

function Search({ search, setSearch, products, setProducts, page }) {
    const [allProducts, setAllProducts] = useState([]);
    useEffect(() => {
        api
            .get(`products?page=${page}&limit=6`)
            .then((res) => setAllProducts(res.data))
            .catch((error) => console.log(error.message));
    }, [search]);

    const searchHandler = () => {
        if (search) {
            const newProducts = products.filter((product) =>
                product.name.toLowerCase().includes(search),
            );
            setProducts(newProducts);
        } else {
            setProducts(allProducts);
        }
    };
    return (
        <div className={styles.searchBox}>
            <div className={styles.searchboxSearch}>
                <button className={styles.searchButton} onClick={searchHandler}>
                    <img src="search-normal.png" />
                </button>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
                    placeholder="جستجوی  کالا"
                    className={styles.searchInput}
                />
            </div>
            <div className={styles.manager}>
                <img src="image.png" alt="" />
                <div className={styles.titleManager}>
                    <p>فاطمه بازگیر</p>
                    <p>مدیر</p>
                </div>
            </div>
        </div>
    );
}

export default Search;
