
import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import styled from 'styled-components';
import styles from './Login.module.css';

const TarjetaLogin = styled.div`
    width: 100%;
    max-width: 440px;
    padding: 35px;
    background-color: #fffaf2;
    border: 1px solid #e8d1a7;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(68, 45, 28, 0.12);
`;

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setCargando(true);
        setError('');

        try {
            const auth = getAuth();

            await signInWithEmailAndPassword(auth, email, password);

            alert('Inicio de sesión exitoso');
            navigate('/');
        } catch (error) {
            console.error('Error al iniciar sesión:', error.code, error.message);

            if (
                error.code === 'auth/invalid-credential' ||
                error.code === 'auth/wrong-password' ||
                error.code === 'auth/user-not-found'
            ) {
                setError('El correo o la contraseña son incorrectos.');
            } else {
                setError('No se pudo iniciar sesión. Intentá nuevamente.');
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className={styles.contenedorLogin}>
            <TarjetaLogin>
                <div className={styles.encabezado}>
                    <span className={styles.subtitulo}>
                        LIBRERÍA
                    </span>

                    <h1>¡Qué bueno verte!</h1>

                    <p>
                        Iniciá sesión para continuar explorando nuestro catálogo.
                    </p>
                </div>

                <form onSubmit={handleLogin} className={styles.formulario}>
                    <div className={styles.campo}>
                        <label htmlFor="email">Correo electrónico</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className={styles.campo}>
                        <label htmlFor="password">Contraseña</label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Ingresá tu contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {error && (
                        <p className={styles.mensajeError} role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className={styles.botonLogin}
                        disabled={cargando}
                    >
                        {cargando ? 'Ingresando...' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className={styles.pie}>
                    <p>
                        ¿No tenés cuenta?
                        <Link to="/registro"> Registrate aquí</Link>
                    </p>
                </div>
            </TarjetaLogin>
        </main>
    );
};

export default Login;
