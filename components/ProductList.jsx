import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, toggleAvialability } from "../reducers/productsSlice";

export default function ProductList() {
    const products = useSelector(state => state.products.items);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Каталог продуктов</h2>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Цена : {product.price} рублей</p>
                        <p>Доступность {product.avialable ? 'В наличии' : 'Нет в наличии'}</p>
                        <button onClick={() => dispatch(deleteProduct(product.id))}>Удалить</button>
                        <button onClick={() => dispatch(toggleAvialability(product.id))}>
                            {product.avialable ? 'Отметить как проданную' : 'Вернуть в каталог'}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}