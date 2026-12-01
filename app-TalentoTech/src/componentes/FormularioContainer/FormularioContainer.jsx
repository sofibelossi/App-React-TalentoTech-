import React, { useState, useEffect } from 'react';
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';
import { db } from '../../firebase/config';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';

export function FormularioContainer({
    productoAEditar,
    setProductoAEditar,
    onProductoActualizado
}) {
    const estadoInicialForm = {
        nombre: '',
        precio: '',
        stock: '',
        categoria: '',
        imagen: '',
        descripcion: '',
        destacado: false
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [imagenFile, setImagenFile] = useState(null);
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        if (productoAEditar) {
            setDatosForm({
                nombre: productoAEditar.Nombre || '',
                precio: productoAEditar.Precio ?? '',
                stock: productoAEditar.Stock ?? '',
                categoria: productoAEditar.Categoria || '',
                imagen: productoAEditar.Imagen || '',
                descripcion: productoAEditar.Descripcion || '',
                destacado: productoAEditar.Destacado ?? false
            });
        } else {
            setDatosForm(estadoInicialForm);
            setImagenFile(null);
        }
    }, [productoAEditar]);

    const manejarCambio = (e) => {
        const { name, value, type, checked } = e.target;

        setDatosForm(datosAnteriores => ({
            ...datosAnteriores,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const manejarCambioImagen = (e) => {
        const archivo = e.target.files?.[0] || null;
        setImagenFile(archivo);
    };

    const cancelarEdicion = () => {
        setProductoAEditar(null);
        setDatosForm(estadoInicialForm);
        setImagenFile(null);
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();

        if (!datosForm.nombre.trim()) {
            alert('Ingresá el nombre del libro.');
            return;
        }

        if (datosForm.precio === '' || Number(datosForm.precio) <= 0) {
            alert('Ingresá un precio válido.');
            return;
        }

        if (
            datosForm.stock === '' ||
            !Number.isInteger(Number(datosForm.stock)) ||
            Number(datosForm.stock) < 0
        ) {
            alert('Ingresá un stock válido.');
            return;
        }

        if (!productoAEditar && !imagenFile) {
            alert('Por favor, seleccioná una imagen para el libro.');
            return;
        }

        if (imagenFile && !imagenFile.type.startsWith('image/')) {
            alert('El archivo seleccionado no parece ser una imagen.');
            return;
        }

        if (imagenFile && imagenFile.size > 32 * 1024 * 1024) {
            alert('La imagen supera el límite de 32 MB.');
            return;
        }

        setCargando(true);

        try {
            let urlImagen = datosForm.imagen;

            if (imagenFile) {
                const apiKey = import.meta.env.VITE_IMGBB_API_KEY;

                const formData = new FormData();
                formData.append('image', imagenFile, imagenFile.name);

                const respuesta = await fetch(
                    `https://api.imgbb.com/1/upload?key=${apiKey}`,
                    {
                        method: 'POST',
                        body: formData
                    }
                );

                const resultado = await respuesta.json();

                if (!respuesta.ok || !resultado.success) {
                    throw new Error(
                        resultado.error?.message ||
                        'Error al subir la imagen a ImgBB.'
                    );
                }

                urlImagen = resultado.data.url;
            }

            const productoFinal = {
                Nombre: datosForm.nombre.trim(),
                Precio: Number(datosForm.precio),
                Stock: Number(datosForm.stock),
                Categoria: datosForm.categoria,
                Imagen: urlImagen,
                Descripcion: datosForm.descripcion,
                Destacado: datosForm.destacado
            };

            if (productoAEditar) {
                const docRef = doc(
                    db,
                    'productos nacionales',
                    productoAEditar.Id
                );

                await updateDoc(docRef, productoFinal);

                if (onProductoActualizado) {
                    onProductoActualizado({
                        ...productoAEditar,
                        ...productoFinal
                    });
                }

                alert('Producto actualizado correctamente.');
            } else {
                await addDoc(
                    collection(db, 'productos nacionales'),
                    productoFinal
                );

                alert('Producto agregado correctamente.');
            }

            setDatosForm(estadoInicialForm);
            setImagenFile(null);
            setProductoAEditar(null);

        } catch (error) {
            console.error('Error al guardar el producto:', error);
            alert(`No se pudo guardar el producto: ${error.message}`);
        } finally {
            setCargando(false);
        }
    };

    return (
        <FormularioProducto
            datosForm={datosForm}
            manejarCambio={manejarCambio}
            manejarEnvio={manejarEnvio}
            manejarCambioImagen={manejarCambioImagen}
            cancelarEdicion={cancelarEdicion}
            modoEdicion={Boolean(productoAEditar)}
            cargando={cargando}
        />
    );
}