
import React, { useState, useContext, createContext } from "react";

export const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart debe ser usado dentro de un CartProvider");
    }

    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (producto, quantity) => {
        if (quantity <= 0) return;

        setCart(prevCart => {
            const itemInCart = prevCart.find(
                item => item.id === producto.id
            );

            if (itemInCart) {
                return prevCart.map(item =>
                    item.id === producto.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...prevCart, { ...producto, quantity }];
        });
    };
    // Función para eliminar un producto del carrito
    const removeItem = (productoId) => {
        const updateCart = cart.filter(item => item.id !== productoId);
        setCart(updateCart);
    };

    //Funcion para verificar si un producto ya está en el carrito
    const isInCart = (productoId) => {
        return cart.some(item => item.id === productoId);
    };

    // Función para obtener la cantidad actual de un producto en el carrito
    const getCantidadActual = (productoId) => {
        const item = cart.find(item => item.id === productoId);
        return item ? item.quantity: 0;
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    };

    const getCartTotal = () => {
        return cart.reduce(
            (acc, item) => acc + Number(item.precio) * item.quantity,
            0
        );
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                clearCart,
                getCartQuantity,
                getCartTotal,
                getCantidadActual,
                removeItem,
                isInCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
