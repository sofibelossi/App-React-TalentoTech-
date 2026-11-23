
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { FormularioContainer } from '../FormularioContainer/FormularioContainer';
import { collection, getDocs, deleteDoc, updateDoc, doc } from 'firebase/firestore';

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const [productoAEditar, setProductoAEditar] = useState(null);

    const estadoInicialForm = {
        nombre: "",
        precio: 0,
        stock: 0,
        categoria: "",
        imagen: ""
    };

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
        <div>
            <h2>Gestión de Productos</h2>
            <hr />

            <FormularioContainer
                productoAEditar={productoAEditar}
                setProductoAEditar={setProductoAEditar}
                onProductoActualizado={(productoActualizado) => {
                    setProductos(prevProductos =>
                        prevProductos.map(prod =>
                            prod.Id === productoActualizado.Id ?  productoActualizado : prod
                        )
                    );
                }}
            />

            <hr />

            <h3>Listado de Productos</h3>

            <ul>
                {productos.map((prod) => (
                    <li key={prod.Id}>
                        {prod.Nombre} - ${prod.Precio}

                        <button onClick={() => handleDelete(prod.Id)}>
                            Eliminar
                        </button>
                        <button onClick={() => handleEditClick(prod)}>
                            Editar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Gestion;
