import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import {Item} from '../../componentes/Item/Item';
import styles from './ProductoDetalle.module.css';

const ProductoDetalle = () => {
    const { id } = useParams();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerProducto = async () => {
            try {
                setCargando(true);
                setError(null);

                const productoRef = doc(db, 'productos nacionales', id);
                const productoSnap = await getDoc(productoRef);

                if (!productoSnap.exists()) {
                    throw new Error('Producto no encontrado.');
                }

                setProducto({
                    ...productoSnap.data(),
                    id: productoSnap.id
                });

            } catch (error) {
                console.error('Error al obtener el producto:', error);
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        obtenerProducto();
    }, [id]);

    if (cargando) {
        return (
            <div className={styles.estado}>
                <p>Cargando detalles del libro...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.error}>
                <h2>No pudimos mostrar este libro</h2>
                <p>{error}</p>
                <Link to="/productos" className={styles.volver}>
                    Volver al catálogo
                </Link>
            </div>
        );
    }

    return (
        <section className={`${styles.contenedor} w-full`}>
            <Link to="/productos" className={styles.volver}>
                ← Volver al catálogo
            </Link>

            <article className={styles.detalle}>
                <div className={styles.imagenContenedor}>
                    <img
                        className={styles.imagen}
                        src={producto.Imagen}
                        alt={`Portada de ${producto.Nombre}`}
                    />
                </div>

                <div className={styles.informacion}>
                    <span className={styles.etiqueta}>DETALLE DEL LIBRO</span>

                    <h1 className="text-3xl sm:text-4xl font-bold">
                        {producto.Nombre}
                    </h1>

                    <p className={styles.precio}>
                        ${Number(producto.Precio).toLocaleString('es-AR')}
                    </p>

                    <div className={styles.divisor}></div>

                    <h2>Descripción</h2>

                    <p className={styles.descripcion}>
                        {producto.Descripcion || 'No hay una descripción disponible para este libro.'}
                    </p>

                    <p className={styles.stock}>
                        Stock disponible: <strong>{producto.Stock ?? 0}</strong>
                    </p>

                    <div className={styles.comprar}>
                        <Item
                            id={producto.id}
                            nombre={producto.Nombre}
                            precio={producto.Precio}
                            stock={producto.Stock ?? 0}
                        />
                    </div>
                </div>
            </article>
        </section>
    );
};

export default ProductoDetalle;
