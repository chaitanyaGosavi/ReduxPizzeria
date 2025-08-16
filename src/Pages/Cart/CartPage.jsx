import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getTotalPrice } from '../../Store/CartSlice';
import CartItem from './CartItem';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {

    const cart = useSelector((state) => state.cart.cart);
    const totalCartPrice = useSelector((state) => getTotalPrice(state));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleCheckout = (e) =>{
        e.preventDefault();
        dispatch(clearCart());
        navigate("/cart/OrderSucces");
    }

    return (
        <main className="w-full lg:w-[60%] m-auto h-[80vh] max-h-[80vh] p-8 rounded-3xl shadow-2xl backdrop-blur-sm bg-white/70 flex flex-col gap-5">
            <h2 className="w-full text-4xl font-bold text-center text-[#6a0505] title">Your Cart</h2>
            { cart && cart.length === 0 ? (
                <p className="text-center text-2xl italic text-gray-600">Your cart is empty.</p>
            ) : (
                <>
                    <div className="space-y-4 mb-8 overflow-y-scroll scrollable p-2">
                        {cart.map(item => {
                            if (!item) return null; // Fallback in case item is not found
                            return (
                                <CartItem item={item}/>
                            );
                        })}
                    </div>
                    <div className="flex justify-between items-center font-bold text-xl py-4 border-t-2 border-[#d4af37]">
                        <p>Total:</p>
                        <p>$ {totalCartPrice}</p>
                    </div>
                    <div className="text-center mt-8 flex justify-between gap-5">
                        <button
                            onClick={handleCheckout}
                            className="bg-[#6a0505] text-[#fff8e1] font-bold py-2 px-4 rounded-lg transform transition-all duration-100 hover:shadow-xl"
                        >
                            Proceed to Checkout
                        </button>
                        <button
                            onClick={(e) => {
                                try {
                                    e.preventDefault();
                                    dispatch(clearCart());
                                } catch (error) {
                                    console.log(error);
                                }
                            }}
                            className="bg-none text-[#6a0505] border-2 border-[#6a0505] font-bold py-2 px-4 rounded-lg transform transition-all duration-100 hover:shadow-xl hover:bg-red-100"
                        >
                            Clear Cart
                        </button>
                    </div>
                </>
            )}

        </main>
    )
}

export default CartPage
