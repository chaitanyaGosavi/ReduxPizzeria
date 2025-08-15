import React from 'react'
import { useLoaderData } from 'react-router-dom';
import { getMenu } from '../../APIs/MenuAPI';
import MenuItem from './MenuItem';

const MenuPage = () => {
    const menuItems = useLoaderData();

    return (
        <main className="w-full lg:w-[60%] m-auto h-[80vh] max-h-[80vh] p-8 rounded-3xl shadow-2xl backdrop-blur-sm bg-white/70 flex flex-col gap-5">
            <h2 className="w-full text-4xl font-bold text-center text-[#6a0505] title">Our Pizza Menu</h2>
            <div className=" w-full overflow-y-scroll grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 p-2 scrollable">
                {menuItems.map(pizza => (
                    <MenuItem pizza={pizza} />
                ))}
            </div>
        </main>
    );
}


export async function loader() {
    const menu = await getMenu();
    return menu;
}


export default MenuPage


