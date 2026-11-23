import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const ProductosNacionalesDetalle = () => {
    const [prod, setItem] = useState(null);
    const {Id} = useParams();
    useEffect(() => {
        if (Id) {
            const docRef = doc(db, "productos nacionales", Id);
            getDoc(docRef)
                .then((resp) => {
                    if (resp.exists()) {
                        setItem({...resp.data(), Id: resp.Id});
                    } else {
                        console.log("No se encontro el producto!");
                    }
                })
                .catch(error => console.log(error));
        }
    }, [Id]);

    return (
        <div>
            {prod ? (
                <div>
                    <h2>{prod.Nombre}</h2>
                    <p>{prod.Descripcion}</p>
                    <p>Precio: ${prod.Precio}</p>
                </div>
            ) : (
                <p> Cargando Producto...</p>
            )}
        </div>
    );
};

export default ProductosNacionalesDetalle;