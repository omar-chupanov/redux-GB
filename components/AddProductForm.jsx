import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../reducers/productsSlice";

export default function AddProductForm(params) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now(),
            name,
            description,
            price: parseFloat(price),
            avialable: true
        };

        dispatch(addProduct(newProduct));
        setName('');
        setDescription('');
        setPrice('');
    };
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                onChange={(e)=> setName(e.target.value)}
                placeholder="Название"
                required
            />

                
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Описание"></textarea>

             <input
                type="number"
                value={price}
                onChange={(e)=> setPrice(e.target.value)}
                placeholder="Цена"
                step='0.01'
            />

            <button type="submit">Добавить продукт</button>
        </form>
    )
}