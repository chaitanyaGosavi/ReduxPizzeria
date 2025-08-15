import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";
import reducer from "./UserSlice";

const initialCartState = {
    "cart": [
    ]
}

const CartSlice = createSlice({
    name: "cart",
    initialState: initialCartState,
    reducers: {

        addItem: function (state, action) {
            state.cart.push(action.payload)
        },

        removeItem: function (state, action) {
            state.cart = state.cart.filter((pizza) => {
                if (pizza.pizzaId !== action.payload) {
                    return pizza;
                }
            })
        },

        increaseItemQuantity: function (state, action) {
            const item = state.cart.find((pizza) => {
                if (pizza.pizzaId === action.payload) {
                    return pizza;
                }
            });

            item.quantity += 1;
            item.totalPrice = item.quantity * item.unitPrice;
        },

        decreaseItemQuantity: function (state, action) {
            const item = state.cart.find((pizza) => {
                if (pizza.pizzaId === action.payload) {
                    return pizza;
                }
            });

            item.quantity -= 1;
            item.totalPrice = item.quantity * item.unitPrice;
        },

        clearCart: function (state) {
            state.cart = initialCartState.cart;
        }


    }
});

export const {addItem, removeItem, increaseItemQuantity, decreaseItemQuantity, clearCart} = CartSlice.actions;
export default CartSlice.reducer;

export const getTotalPrice = (state) =>{
    if (state.cart) {
    const totalPrice = state.cart.cart.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    return totalPrice; 
    }else{
        return 0;
    }
}

