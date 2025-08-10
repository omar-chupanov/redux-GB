import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProduct } from "../reducers/productsSlice";

export default function EditProductModal({ product, onClose }) {
    const [name, setName] = useState(product.name);
    const [description, setDescription] = useState(product.description);
    const [price, setPrice] = useState(product.price);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateProduct({
            ...product,
            name,
            description,
            price: parseFloat(price)
        }))
        onClose();
    }

    return (
        <div className="modal">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Название"
                    required
                />


                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание"></textarea>

                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Цена"
                    step='0.01'
                />

                <button type="submit">Сохранить</button>
                <button type="button" onClick={onClose}>Отмена</button>

            </form>    
        </div>
    )
}