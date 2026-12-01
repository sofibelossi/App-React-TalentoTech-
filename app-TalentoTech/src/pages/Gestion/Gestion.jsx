

import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { FormularioContainer } from '../../componentes/FormularioContainer/FormularioContainer';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { FaEdit, FaTrash } from 'react-icons/fa';
import styled from 'styled-components';
import styles from './Gestion.module.css';

const EtiquetaDestacado = styled.span`
    display: inline-block;
    padding: 5px 10px;
    border-radius: 20px;
    background-color: #e8d1a7;
    color: #743014;
    font-size: 0.8rem;
    font-weight: 600;
`;

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const [productoAEditar, setProductoAEditar] = useState(null);

    useEffect(() => {
        const fetchProductos = async () => {
            const productosRef = collection(db, "productos nacionales");
            const resp = await getDocs(productosRef);

            setProductos(
                resp.docs.map((documento) => ({
                    ...documento.data(),
                    Id: documento.id
                }))
            );
        };

        fetchProductos();
    }, []);

    const handleEditClick = (producto) => {
        setProductoAEditar(producto);
    };

    const handleDelete = async (Id) => {
        const confirmacion = window.confirm(
            "¿Estás seguro de que deseas eliminar este producto?"
        );

        if (confirmacion) {
            try {
                const docRef = doc(db, "productos nacionales", Id);

                await deleteDoc(docRef);

                setProductos(prevProductos =>
                    prevProductos.filter(prod => prod.Id !== Id)
                );

                alert("Producto eliminado");
            } catch (error) {
                console.error("Error al eliminar el producto:", error);
                alert("No se pudo eliminar el producto.");
            }
        }
    };

    return (
        <main className={styles.gestion}>
            <h2 className={styles.titulo}>Gestión de Productos</h2>

            <section className={styles.seccionFormulario}>
                <FormularioContainer
                    productoAEditar={productoAEditar}
                    setProductoAEditar={setProductoAEditar}
                    onProductoActualizado={(productoActualizado) => {
                        setProductos(prevProductos =>
                            prevProductos.map(prod =>
                                prod.Id === productoActualizado.Id
                                    ? productoActualizado
                                    : prod
                            )
                        );
                    }}
                />
            </section>

            <section className={styles.seccionListado}>
                <div className={styles.encabezadoListado}>
                    <h3>Listado de Productos</h3>
                    <span>{productos.length} productos</span>
                </div>

                {productos.length === 0 ? (
                    <p className={styles.sinProductos}>
                        Todavía no hay productos registrados.
                    </p>
                ) : (
                    <div className={styles.tablaContenedor}>
                        <table className={styles.tabla}>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Categoría</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {productos.map((prod) => (
                                    <tr key={prod.Id}>
                                        <td className={styles.nombreProducto}>
                                            {prod.Nombre}
                                        </td>

                                        <td className={styles.precio}>
                                            ${prod.Precio}
                                        </td>

                                        <td>{prod.Stock}</td>

                                        <td>
                                            {prod.Categoria || 'Sin categoría'}
                                        </td>

                                        <td>
                                            {prod.Destacado ? (
                                                <EtiquetaDestacado>
                                                    Destacado
                                                </EtiquetaDestacado>
                                            ) : (
                                                <span className={styles.noDestacado}>
                                                    Normal
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            <div className={styles.acciones}>
                                                <button
                                                    onClick={() => handleEditClick(prod)}
                                                    className={styles.botonEditar}
                                                    aria-label={`Editar ${prod.Nombre}`}
                                                    title="Editar producto"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(prod.Id)}
                                                    className={styles.botonEliminar}
                                                    aria-label={`Eliminar ${prod.Nombre}`}
                                                    title="Eliminar producto"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
};

export default Gestion;

