
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import styled from 'styled-components';
import styles from './Registro.module.css';

const TarjetaRegistro = styled.div`
    width: 100%;
    max-width: 440px;
    padding: 35px;
    background: #fffaf2;
    border: 1px solid #e8d1a7;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(68, 45, 28, 0.12);
`;

const Registro = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();
    const auth = getAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setCargando(true);

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                const quiereLoguearse = window.confirm(
                    'Este correo ya está registrado. ¿Desea iniciar sesión?'
                );

                if (quiereLoguearse) {
                    navigate('/login');
                } else {
                    navigate('/');
                }
            } else if (error.code === 'auth/weak-password') {
                setError('La contraseña debe tener al menos 6 caracteres.');
            } else if (error.code === 'auth/invalid-email') {
                setError('El correo electrónico no es válido.');
            } else {
                setError('Ocurrió un error al registrar al usuario. Verificá los datos e intentá nuevamente.');
                console.error('Error en el registro:', error.message);
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className={styles.contenedorRegistro}>
            <TarjetaRegistro>
                <header className={styles.encabezado}>
                    <span className={styles.marca}>LIBRERÍA</span>
                    <h2>Creá tu cuenta</h2>
                    <p>Registrate para comenzar a disfrutar de nuestra tienda.</p>
                </header>

                <form onSubmit={handleSubmit} className={styles.formulario}>
                    <div className={styles.grupo}>
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ejemplo@correo.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className={styles.grupo}>
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Mínimo 6 caracteres"
                            autoComplete="new-password"
                            minLength={6}
                            required
                        />
                    </div>

                    {error && (
                        <p className={styles.error}>{error}</p>
                    )}

                    <button
                        type="submit"
                        className={styles.botonRegistro}
                        disabled={cargando}
                    >
                        {cargando ? 'Creando cuenta...' : 'Registrarse'}
                    </button>
                </form>

                <footer className={styles.pie}>
                    ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link>
                </footer>
            </TarjetaRegistro>
        </main>
    );
};

export default Registro;
