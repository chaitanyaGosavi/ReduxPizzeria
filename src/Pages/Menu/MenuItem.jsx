import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addItem, increaseItemQuantity } from '../../Store/CartSlice';


const MenuItem = ({ pizza }) => {

    const cartData = useSelector((state) => state.cart.cart);
    const dispatch = useDispatch();

    const handleAddToCart = function (pizza) {
        try {
            const cartObj = {
                "pizzaId": pizza.id,
                "pizzaName": pizza.name,
                "imageUrl": pizza.imageUrl,
                "unitPrice": pizza.unitPrice,
                "quantity": 1,
            }

            if (cartData.length > 0) {
                const matchedPizza = cartData.find((cPizza) => {
                    if (cPizza.pizzaId === pizza.id) {
                        return cPizza
                    }
                });
                if (matchedPizza) {
                    dispatch(increaseItemQuantity(matchedPizza.pizzaId))
                } else {
                    dispatch(addItem(cartObj));
                }
            } else {
                dispatch(addItem(cartObj));
            }
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div key={pizza.id} className="bg-white p-4 rounded-xl shadow-lg flex flex-col border-[#d4af37] border-2">
            <img src={pizza.imageUrl} alt={pizza.name} className="w-full h-42 object-cover rounded-lg mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 subtitle">{pizza.name}</h3>
            <p className="text-gray-500 text-sm mt-1 flex-grow">{pizza.ingredients.join(" | ")}</p>
            <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-bold text-green-600">${pizza.unitPrice.toFixed(2)}</span>
                <button
                    className="bg-[#6a0505] text-[#fff8e1] font-bold py-2 px-4 rounded-lg transform transition-all duration-100 hover:shadow-xl"
                    onClick={(e) => {
                        try {
                            e.preventDefault();
                            handleAddToCart(pizza);
                        } catch (error) {
                            console.log(error);
                        }
                    }}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default MenuItem
