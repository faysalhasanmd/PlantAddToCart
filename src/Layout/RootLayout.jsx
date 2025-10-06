import React, { createContext, useState } from "react";
import { Outlet, useNavigation } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import LoadingSpeeners from "../Components/LoadingSpeeners";

export const CartContext = createContext({});

const RootLayout = () => {
  const [cart, setCart] = useState([]);

  const navigation = useNavigation();
  console.log(navigation);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <Navbar></Navbar>
      {navigation.state === "loading" ? (
        <LoadingSpeeners />
      ) : (
        <section className="min-h-[calc(100vh-285px)]">
          <Outlet></Outlet>
        </section>
      )}
      <Footer></Footer>
    </CartContext.Provider>
  );
};

export default RootLayout;
