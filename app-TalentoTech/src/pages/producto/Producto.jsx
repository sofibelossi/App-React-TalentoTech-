
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, limit, startAfter } from 'firebase/firestore';
import { db } from '../../firebase/config';
import {Item} from '../../componentes/Item/Item';
import styles from './Producto.module.css';
import {Spinner} from '../../componentes/Spinner/Spinner';
import { FaSearch } from 'react-icons/fa';
import styled from 'styled-components';

const BarraBusqueda = styled.input`
    width: 100%;
    max-width: 500px;
    margin: 0 auto 35px;
    padding: 14px 18px;

    color: #442d1c;
    background: #fffaf0;
    border: 1px solid #9d9167;
    border-radius: 12px;

    font-size: 1rem;
    outline: none;
    transition: all 0.2s ease;

    &::placeholder {
        color: #9d9167;
    }

    &:focus {
        border-color: #743014;
        box-shadow: 0 0 0 3px rgb(116, 48, 20, 0.13);
    }
`; 

const BotonVerMas = styled.button`
    min-width: 130px;
    padding: 12px 24px;

    color: #fffaf0;
    background: #743014;
    border: 1px solid #743014;
    border-radius: 10px;

    font-weigth: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
        background: #442d1c;
        border-color: #442d1c;
        transform: translateY(-2px);
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

const BotonVerMenos = styled.button`
    min-width: 130px;
    padding: 12px 24px;

    color: #743014;
    background: #e8d1a7;
    border: 1px solid #9d9167;
    border-radius: 10px;

    font-weigth: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        background: #d9bd8c;
        border-color: #743014;
        transform: translateY(-2px);
    }
`;

function Productos({ Mensaje }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [cargandoMas, setCargandoMas] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [ultimoVisible, setUltimoVisible] = useState(null);
    const [hayMas, setHayMas] = useState(true);

    const PRODUCTOS_POR_PAGINA = 4;

    const obtenerProductosIniciales = async () => {
        setCargando(true);
        setError(null);

        try {
            const productosDb = collection(db, 'productos nacionales');
            const q = query(productosDb, limit(PRODUCTOS_POR_PAGINA));
            const resp = await getDocs(q);

            const productosData = resp.docs.map(doc => ({
                ...doc.data(),
                id: doc.id
            }));

            setProductos(productosData);

            const ultimoDoc = resp.docs[resp.docs.length - 1] || null;
            setUltimoVisible(ultimoDoc);
            setHayMas(resp.docs.length === PRODUCTOS_POR_PAGINA);

        } catch (error) {
            console.error('Error al obtener productos:', error);
            setError('No se pudo cargar la información de los productos.');
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerProductosIniciales();
    }, []);

    const obtenerMasProductos = async () => {
        if (!hayMas || cargandoMas || !ultimoVisible) return;

        setCargandoMas(true);

        try {
            const productosDb = collection(db, 'productos nacionales');
            const q = query(
                productosDb,
                startAfter(ultimoVisible),
                limit(PRODUCTOS_POR_PAGINA)
            );

            const resp = await getDocs(q);

            const productosData = resp.docs.map(doc => ({
                ...doc.data(),
                id: doc.id
            }));

            setProductos(productosAnteriores => [
                ...productosAnteriores,
                ...productosData
            ]);

            const ultimoDoc = resp.docs[resp.docs.length - 1] || null;
            setUltimoVisible(ultimoDoc);
            setHayMas(resp.docs.length === PRODUCTOS_POR_PAGINA);

        } catch (error) {
            console.error('Error al cargar más productos:', error);
            setError('No se pudieron cargar más productos.');
        } finally {
            setCargandoMas(false);
        }
    };

    const verMenos = () => {
        obtenerProductosIniciales();
        window.scrollTo(0, 0);
    };

    const productosFiltrados = productos.filter(prod =>
        (prod.Nombre || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (cargando) {
        return (
            <div className={styles.mensajeEstado}>
                <Spinner/>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.mensajeError}>
                <h2>No pudimos cargar los libros</h2>
                <p>{error}</p>
                <button onClick={obtenerProductosIniciales}>
                    Reintentar
                </button>
            </div>
        );
    }

    if (productos.length === 0) {
        return (
            <div className={styles.mensajeEstado}>
                <h2>El catálogo está vacío</h2>
                <p>Pronto habrá nuevos libros disponibles.</p>
            </div>
        );
    }

    return (
        <section className={`${styles.contenedor} w-full`}>
            <header className={styles.encabezado}>
                <span className={styles.subtitulo}>
                    EXPLORÁ NUESTRO CATÁLOGO
                </span>

                <h1 className="text-3xl sm:text-4xl font-bold">
                    {Mensaje || 'Nuestros libros'}
                </h1>

                <p>
                    Encontrá tu próxima lectura entre nuestros libros disponibles.
                </p>
            </header>

            <BarraBusqueda
                type="text"
                placeholder="Buscar productos por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className={`${styles.lista} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`}>
                {productosFiltrados.map(producto => (
                    <article className={styles.tarjeta} key={producto.id}>
                        <Link
                            className={styles.enlaceDetalle}
                            to={`/productos/${producto.id}`}
                        >
                            <div className={styles.contenedorImagen}>
                                <img
                                    className={styles.imagen}
                                    src={producto.Imagen}
                                    alt={`Portada de ${producto.Nombre}`}
                                    loading="lazy"
                                />
                            </div>

                            <h2 className={styles.nombre}>
                                {producto.Nombre}
                            </h2>
                        </Link>

                        <div className={styles.comprar}>
                            <Item
                                id={producto.id}
                                nombre={producto.Nombre}
                                precio={producto.Precio}
                                stock={producto.Stock}
                            />
                        </div>
                    </article>
                ))}
            </div>

            {productosFiltrados.length === 0 && (
                <div className={styles.mensajeEstado}>
                    <p>No encontramos libros con ese nombre.</p>
                </div>
            )}

            <div className="flex justify-center items-center gap-4 mt-8">
                {productos.length > PRODUCTOS_POR_PAGINA && (
                    <BotonVerMenos onClick={verMenos}>
                        Ver menos
                    </BotonVerMenos>
                )}

                {hayMas && (
                    <BotonVerMas
                        onClick={obtenerMasProductos}
                        disabled={cargandoMas}
                    >
                        {cargandoMas ? <Spinner/> : 'Ver más'}
                    </BotonVerMas>
                )}
            </div>
        </section>
    );
}

export default Productos;
