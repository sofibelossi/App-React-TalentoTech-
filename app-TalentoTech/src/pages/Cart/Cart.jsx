
import React from "react";
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import styles from './Cart.module.css';

// Etiqueta de cantidad usando Styled Components
const EtiquetaCantidad = styled.span`
    background-color: #e8d1a7;
    color: #743014;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
`;

const Cart = () => {
    const { cart, clearCart, getCartTotal } = useCart();

    const finalizarCompra = () => {
        alert("¡Gracias por comprar!");
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <main className={styles.carritoVacio}>
                <div className={styles.contenidoVacio}>
                    <h1>Tu carrito está vacío</h1>
                    <p>¡Todavía no agregaste ningún producto!</p>
                    <Link to="/productos" className={styles.botonVolver}>
                        Explorar productos
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.carrito}>
            <h1 className={styles.titulo}>Mi carrito </h1>
            <div className={styles.listaProductos}>
                {cart.map(item => (
                    <article key={item.id} className={styles.producto}>
                        {item.imagen && (
                            <img
                                src={item.imagen}
                                alt={item.nombre}
                                className={styles.imagen}
                            />
                        )}

                        <div className={styles.infoProducto}>
                            <h2>{item.nombre}</h2>

                            <EtiquetaCantidad>
                                {item.quantity} unidades
                            </EtiquetaCantidad>
                        </div>

                        <div className={styles.precios}>
                            <p>Precio unitario: ${item.precio}</p>
                            <strong>
                                ${item.precio * item.quantity}
                            </strong>
                        </div>
                    </article>
                ))}
            </div>

            <section className={styles.resumen}>
                <h2>Resumen de compra</h2>

                <p className={styles.total}>
                    Total a pagar:
                    <strong>${getCartTotal()}</strong>
                </p>

                <div className={styles.acciones}>
                    <button
                        onClick={clearCart}
                        className={styles.botonVaciar}
                    >
                        Vaciar carrito
                    </button>

                    <Link
                        to="/"
                        onClick={finalizarCompra}
                        className={styles.botonFinalizar}
                    >
                        Finalizar compra
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default Cart;
