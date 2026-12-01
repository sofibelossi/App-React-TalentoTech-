
import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import {useCart} from '../../context/CartContext';
import {useAuth} from '../../context/AuthContext';


function Header() {
  const { getCartQuantity, clearCart } = useCart();
  const totalItems = getCartQuantity();
  const {user, logout} = useAuth();
  return (
    <header className={`${styles.header} w-full px-6 py-5`}>
      <h1 className="text-2xl sm:text-3xl font-bold">
        Bienvenidos a mi Libreria Online
      </h1>

      <nav className="mt-5">
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-6">
          <li>
            <Link className={styles.navLink} to="/">
              Inicio
            </Link>
          </li>

          <li>
            <Link className={styles.navLink} to="/productos">
              Productos
            </Link>
          </li>

          <li>
            <Link className={styles.navLink} to="/destacados">
              Destacados
            </Link>
          </li>

          <li>
            <Link className={styles.navLink} to="/carrito">
              Carrito {totalItems > 0 && 
              <span>({totalItems})</span>}
            </Link>
          </li>

          {user ? (
            <>
              {user.rol === 'admin' && (
                <li>
                  <Link className={styles.navLink} to="/gestion">Gestion</Link>
                </li>
              )}

              <li>
                <span className={styles.navLink}>¡Hola, {user.email}!</span>
              </li>

              <li>
                <button onClick={() => {
                  clearCart();
                  logout();
                }} className={styles.navLink}>Cerrar sesión</button>
              </li>
            </>
          ):(
            <li>
              <Link className={styles.navLink} to="/login">Login</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;