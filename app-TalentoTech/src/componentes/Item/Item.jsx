import {Link} from 'react-router-dom';
import {useCart} from '../../context/CartContext';
import { useState, useEffect } from 'react';
import styles from './Item.module.css';

export function Item({ id, nombre, precio, stock, imagen }) {

    const producto = { id, nombre, precio, stock, imagen };

    const { addToCart, getCantidadActual } = useCart();
    const [cantidad, setCantidad] = useState(0);

    const cantidadActual = getCantidadActual(producto.id);
    const stockDisponible = Math.max(0, Number(stock || 0 ) - cantidadActual);
    useEffect (() =>{
        setCantidad(prev => Math.min(prev, stockDisponible));
    }, [stockDisponible]); 

    const handleAddToCart = () => {
    if (cantidad <= 0) {
        alert('Seleccioná al menos una unidad.');
        return;
    }
    if (cantidad > stockDisponible) {
        alert('No hay suficiente stock disponible');
        return;
    }


    addToCart(producto, cantidad);

    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
    setCantidad(0);
    };

    const [esFavorito, setEsFavorito] = useState(false);
    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };
    
    const incrementar = () => {
        if (cantidad < stockDisponible) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    /*const agregarAlCarrito = () => {
        if (cantidad === 0) {
            alert('Seleccioná al menos una unidad.');
            return;
        }

        alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
    };*/
    

    return (
        <article className={`${styles.tarjeta} bg-white p-5 sm:p-6`}>
            <div className={styles.etiqueta}>LIBRERÍA ONLINE</div>

            <h3 className={styles.nombre}>{nombre}</h3>

            <p className={styles.precio}>
                ${Number(precio).toLocaleString('es-AR')}
            </p>

            <p className={styles.stock}>
                <span className={styles.punto}></span>
                Stock disponible: {stockDisponible}
            </p>
            <Link to={`/productos/${producto.id}`} className={styles.detalle}>
                Ver detalle
            </Link>
            <div className={styles.controles}>
                <button
                    type="button"
                    className={styles.botonCantidad}
                    onClick={decrementar}
                    disabled={cantidad === 0}
                    aria-label="Disminuir cantidad"
                >
                    −
                </button>

                <span className={styles.cantidad}>{cantidad}</span>

                <button
                    type="button"
                    className={styles.botonCantidad}
                    onClick={incrementar}
                    disabled={cantidad >= stock}
                    aria-label="Aumentar cantidad"
                >
                    +
                </button>
            </div>

            <button
                type="button"
                className={`${styles.botonCarrito} w-full py-3 px-4`}
                onClick={handleAddToCart} aria-label='Agregar al carrito'
            >
                Agregar {cantidad} al carrito
            </button>
        </article>
    );
}