import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UserSlice";
import cartReducer from "./CartSlice";

const PizzaStore = configureStore({
    reducer:{
        user: userReducer,
        cart: cartReducer
    }
});

export default PizzaStore