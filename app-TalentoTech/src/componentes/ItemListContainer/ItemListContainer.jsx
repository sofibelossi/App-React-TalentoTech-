
import { ItemList } from '../ItemList/ItemList';
import styles from './ItemListContainer.module.css';
import { useState, useEffect} from 'react';
import {db} from '../../firebase/config';
import {collection, getDocs, query, where, limit} from 'firebase/firestore';
import { Spinner } from '../Spinner/Spinner';


export function ItemListContainer({ Mensaje }) {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerDestacados = async () => {
            try {
                const productosRef = collection(db, 'productos nacionales');

                const consulta = query (
                    productosRef,
                    where('Destacado', '==', true),
                    limit(3)
                );
                const resultado = await getDocs(consulta);

                const productosDestacados = resultado.docs.map(documento => ({
                    id: documento.id,
                    nombre: documento.data().Nombre,
                    precio: documento.data().Precio,
                    stock: documento.data().Stock,
                    imagen: documento.data().Imagen,
                }));

                setProductos(productosDestacados);
            } catch (error) {
                console.error("Error al obtener destacados: ", error);
                setError("No se pudieron cargar los productos destacados");
            } finally {
                setCargando(false);
            }
        };
        obtenerDestacados();
    }, []);

    return (
        <section className={`${styles.contenedor} w-full`}>
            <div className={styles.encabezado}>
                <span className={styles.subtitulo}>NUESTRA SELECCIÓN</span>

                <h2 className="text-2xl sm:text-3xl font-bold">
                    {Mensaje || 'Libros destacados'}
                </h2>

                <p className={styles.descripcion}>
                    Descubrí historias inolvidables y encontrá tu próxima lectura.
                </p>
            </div>

            {cargando ? (
                <Spinner/>
                ) : error ? (
                    <p>{error}</p>
                ) : productos.length === 0 ? (
                    <p>No hay productos destacados disponibles</p>
                ) : (
                    <ItemList productos={productos} />
                )
            }
        </section>
    );
}