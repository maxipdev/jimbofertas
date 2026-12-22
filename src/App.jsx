import { AdminPage } from "./pages/adminPage";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Buscador } from "./components/buscador";
import { Header } from "./components/header";
import { ProductList } from "./pages/productList";
import { Login } from "./pages/login";
import { DinamicPage } from "./pages/dinamicPage";
import { PrivateRoute } from "./hooks/privateRoute";
import { RedirectToAdminPage } from "./hooks/redirectToAdminPage";
import { Toaster } from "sonner";
import "./styles/footer.css";
import { Contact } from "./components/contact";

function App() {
  return (
    <>
      <Header></Header>

      <Buscador></Buscador>

      <Toaster position="top-right" richColors />

      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/:category" element={<DinamicPage />} />

          {/*Private routes*/}
          <Route element={<PrivateRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/*TE lleva a la ruta privada una vez inicida la sesion*/}
          <Route element={<RedirectToAdminPage />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/*No se encontro la ruta*/}
          <Route path="*" element={<ProductList />} />
        </Routes>
      </main>

      <Contact></Contact>

      <footer id="contacto">
        <h1>Contacto:</h1>
        <div className="contacto">whatsapp: 1159388165</div>
        <div className="contacto">Instagram: estacion sur</div>
        <div className="publicidad">
          <span>@Todos los derechos reservados</span>
          <span>Web site created by Maximo Penacino</span>
        </div>
      </footer>
    </>
  );
}

export default App;
