

import React from 'react';
import styled from 'styled-components';
import styles from './FormularioProducto.module.css';
import { Spinner } from '../Spinner/Spinner';

const ContenedorDestacado = styled.label`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 15px;
    background-color: #fffaf2;
    border: 1px solid #e8d1a7;
    border-radius: 10px;
    color: #743014;
    font-weight: 600;
    cursor: pointer;
`;

const CheckboxDestacado = styled.input.attrs({
    type: 'checkbox'
})`
    width: 19px;
    height: 19px;
    accent-color: #743014;
    cursor: pointer;
`;

export function FormularioProducto({
    datosForm,
    manejarCambio,
    manejarEnvio,
    manejarCambioImagen,
    cancelarEdicion,
    modoEdicion,
    cargando
}) {
    return (
        <section className={`${styles.contenedor} w-full`}>
            <div className={styles.encabezado}>
                <span className={styles.subtitulo}>GESTIÓN DE LA LIBRERÍA</span>
                <h1 className="text-3xl sm:text-4xl font-bold">
                    {modoEdicion ? 'Editar libro' : 'Agregar nuevo libro'}
                </h1>
                <p>
                    Completá los datos para incorporar un nuevo libro al catálogo.
                </p>
            </div>

            <form
                className={styles.formulario}
                onSubmit={manejarEnvio}
            >
                <div className={styles.campo}>
                    <label htmlFor="nombre">Nombre del libro</label>
                    <input
                        id="nombre"
                        type="text"
                        placeholder="Ej.: Don Quijote de la Mancha"
                        name="nombre"
                        value={datosForm.nombre}
                        onChange={manejarCambio}
                        required
                        maxLength={120}
                    />
                </div>

                <div className={styles.campo}>
                    <label htmlFor="precio">Precio del libro</label>
                    <div className={styles.entradaPrecio}>
                        <span>$</span>
                        <input
                            id="precio"
                            type="number"
                            placeholder="Ej.: 19000"
                            name="precio"
                            value={datosForm.precio}
                            onChange={manejarCambio}
                            min="1"
                            step="1"
                            required
                        />
                    </div>
                </div>

                <div className={styles.campo}>
                    <label htmlFor="stock">Stock disponible</label>
                    <input
                        id="stock"
                        type="number"
                        placeholder="Ej.: 10"
                        name="stock"
                        value={datosForm.stock}
                        onChange={manejarCambio}
                        min="0"
                        step="1"
                        required
                    />
                </div>

                <div className={styles.campo}>
                    <label htmlFor="categoria">Categoría (opcional)</label>
                    <input
                        id="categoria"
                        type="text"
                        placeholder="Ej.: Literatura clásica"
                        name="categoria"
                        value={datosForm.categoria}
                        onChange={manejarCambio}
                    />
                </div>

                <div className={styles.campo}>
                    <label htmlFor="descripcion">Descripción (opcional)</label>
                    <textarea
                        id="descripcion"
                        name="descripcion"
                        placeholder="Escribí una breve descripción del libro..."
                        value={datosForm.descripcion}
                        onChange={manejarCambio}
                        rows={4}
                    />
                </div>

                <ContenedorDestacado>
                    <CheckboxDestacado
                        name="destacado"
                        checked={datosForm.destacado}
                        onChange={manejarCambio}
                    />
                    Mostrar este libro como producto destacado
                </ContenedorDestacado>

                <div className={styles.campo}>
                    <label htmlFor="imagen">Portada del libro</label>
                    <input
                        id="imagen"
                        className={styles.archivo}
                        type="file"
                        name="imagen"
                        accept="image/*"
                        onChange={manejarCambioImagen}
                        required={!modoEdicion}
                    />

                    {modoEdicion && datosForm.imagen && (
                        <div>
                            <p>Imagen actual:</p>
                            <img
                                src={datosForm.imagen}
                                alt="Imagen actual del libro"
                                style={{ width: 100 }}
                            />
                        </div>
                    )}
                </div>

                <button
                    className={`${styles.botonEnviar} w-full py-3 px-4`}
                    type="submit"
                    disabled={cargando}
                >
                    {modoEdicion ? 'Actualizar libro' : 'Agregar libro al catálogo'}
                </button>

                {modoEdicion && (
                    <button
                        className={`${styles.botonCancelar} w-full py-3 px-4 mt-2`}
                        type="button"
                        onClick={cancelarEdicion}
                    >
                        Cancelar edición
                    </button>
                )}

                {cargando && (
                    <p className={styles.mensajeCarga} role="status">
                        <Spinner />
                    </p>
                )}
            </form>
        </section>
    );
}
