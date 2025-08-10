import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [
        {
            id: 1,
            name: "Name1",
            description: 'Description1',
            price: 2500,
            avialable: true
        },
        {
            id: 2,
            name: "Name2",
            description: 'Description2',
            price: 1500,
            avialable: true
        }
    ]
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, { payload: newProduct }) => {
            if (state.items.some((item) => item.id === newProduct.id)) {
                return
            }
            state.items.push(newProduct)
        },
        deleteProduct: (state, action) => {
            state.items = state.items.filter(product => product.id !== action.payload);
        },
        updateProduct: (state, action) => {
            const index = state.items.findIndex(item => item.id === action.payload.id)
            if (index !== -1) {
                state.items[index] = action.payload
            }
        },
        toggleAvialability: (state, action) => {
            const product = state.items.find(item => item.id === action.payload);
            if (product) {
                product.avialable = !product.avialable;
            }
        }

    }
})

export const { addProduct, deleteProduct, updateProduct, toggleAvialability } = productsSlice.actions;
export default productsSlice.reducer;