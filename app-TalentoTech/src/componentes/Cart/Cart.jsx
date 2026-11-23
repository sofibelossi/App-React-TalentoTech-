import React from "react";
import {useCart} from '../../context/CartContext';
import {Link} from 'react-router-dom';

const Cart = () => {
    const {cart, clearCart, getCartTotal} = useCart();

    if(cart.length === 0) {
        return (
            <div>
                <h1>El carrito está vacío</h1>
                <p>Agregá productos para verlos aquí</p>
                <Link to="/productos">
                Ver productos
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Carrito de compras</h1>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: ${item.precio}</p>
                    <p>Total: ${item.precio * item.quantity}</p>
                </div>
            ))}
            <hr></hr>
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <button onClick={clearCart}> Vaciar carrito </button>
            <Link to="/" onClick={()=>alert("Gracias por comprar")}>
            Finalizar compra
            </Link>
        </div>
    );
}

export default Cart;