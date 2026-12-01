import {Layout} from './componentes/layout/Layout';
import {ItemListContainer} from './componentes/ItemListContainer/ItemListContainer';
import Productos from './pages/producto/Producto';
import {Routes, Route} from 'react-router-dom';
import ProductoDetalle from './pages/producto/ProductoDetalle';
import {Inicio} from './pages/Inicio/Inicio';
import Cart from './pages/Cart/Cart';
import Gestion from './pages/Gestion/Gestion';
import Registro from './pages/Registro/Registro';
import Login from './pages/Login/Login';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';
import { SearchProvider } from './context/SearchContext';
import './App.css'


function App() {
  return (
    <SearchProvider>
      <Routes>
        <Route element={<Layout/>}>
          <Route path='/' element={<Inicio/>}/>
          <Route path='/productos' element={<Productos Mensaje="Listado de productos"/>}/>
          <Route path='/destacados' element={<ItemListContainer Mensaje="Productos destacados"/>}/>
          <Route path='/productos/:id' element={<ProductoDetalle/>}/>
          <Route path='/carrito' element={<Cart/>}/>
          <Route path='/gestion' element={<ProtectedRoute rolesPermitidos={['admin']}><Gestion/></ProtectedRoute>}/>
          <Route path='/registro' element={<Registro/>}/>
          <Route path='/login' element={<Login/>}/>
        </Route>
      </Routes>
    </SearchProvider>
  );
}

export default App;