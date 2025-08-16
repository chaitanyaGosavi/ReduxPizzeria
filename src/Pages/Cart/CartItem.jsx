import { Trash2 } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeItem } from '../../Store/CartSlice';

const CartItem = ({item}) => {
    const dispatch = useDispatch();

    const handleDeleteItem = function (id){
        dispatch(removeItem(id))
    }

    return (
        <div key={item.pizzaId} className="flex items-center justify-between p-4 rounded-lg border-2 border-[#d4af37] bg-white/70" >
            <div className="flex items-center gap-4 flex-grow">
                <img src={item.imageUrl} alt={item.pizzaName} className="w-16 h-16 object-cover rounded-lg" />
                <div>
                    <p className="font-bold text-[#6a0505]">{item.pizzaName}</p>
                    <p className="text-gray-600">Quantity: {item.quantity}</p>
                    <p className="text-lg font-bold text-green-600" >${(item.unitPrice * item.quantity).toFixed(2)}</p>
                </div>
            </div>
            <button
                className="p-2 rounded-full transition-colors duration-300 hover:bg-red-100"
                onClick={function (e) {
                    try {
                        e.preventDefault();
                        handleDeleteItem(item.pizzaId);
                    } catch (error) {
                        console.log(error);
                    }
                }}
            >
                <Trash2 size={24} />
            </button>
        </div>

    )
}

export default CartItem
