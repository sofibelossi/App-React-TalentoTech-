import React, { useState, useEffect } from "react";
import { collection, getDocs, getFirestore } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";

const ProductosNacionales = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const productosDB = collection(db, "productos nacionales");
        getDocs(productosDB).then((resp) => {
            setProductos(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        });
    }, []);

    console.log("Estado productos:", productos);

    return (
        <div>
            <h1>Productos nacionales</h1>
            <div className="lista-productos">
                {productos.map((prod) => (
                    <div key={prod.Id}>
                        <img src={prod.Imagen} alt={prod.Nombre} />
                        <h3>{prod.Nombre}</h3>
                        <p>Categoria: {prod.Categoria}</p>
                        <p>Precio: ${prod.Precio}</p>
                        <p>Stock: {prod.Stock}</p>
                        <Link to={`/producto/${prod.Id}`}>Ver detalles</Link>
                        <hr />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductosNacionales;