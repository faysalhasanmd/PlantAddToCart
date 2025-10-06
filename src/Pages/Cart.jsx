import React, { use } from "react";
import { CartContext } from "../Layout/RootLayout";

const Cart = () => {
  const { cart, setCart } = use(CartContext);

  return (
    <div className="w-[1200px] mx-auto grid grid-cols-3 m-3.5">
      {cart.map((single) => (
        <div className="card bg-base-100 w-75 h-80 shadow-sm rounded-2xl mt-3">
          <figure>
            <img src={single.image} alt="plant" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{single.name}</h2>
            <p>{single.description}</p>
            <div className="card-actions justify-end"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
