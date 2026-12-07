import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./features/home/page/Home";

// Imports das novas páginas e formulários
import ProfissionalPage from "./features/Profissional/page/ProfissionalPage";
import ProfissionalForm from "./features/Profissional/page/ProfissionalForm";
import MaeCuidadoraPage from "./features/Cliente/page/MaeCuidadoraPage";
import MaeCuidadoraForm from "./features/Cliente/page/MaeCuidadoraForm";
import FilhoPage from "./features/Filho/page/FilhoPage";
import FilhoForm from "./features/Filho/page/FilhoForm";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Profissional (Vitrine BemVi + Form) */}
        <Route path="/profissional" element={<ProfissionalPage />} />
        <Route path="/profissional-form" element={<ProfissionalForm />} />
        <Route path="/profissional-form/:idProfissional" element={<ProfissionalForm />} />

        {/* Mãe Cuidadora */}
        <Route path="/mae" element={<MaeCuidadoraPage />} />
        <Route path="/mae-form" element={<MaeCuidadoraForm />} />
        <Route path="/mae-form/:idMae" element={<MaeCuidadoraForm />} />

        {/* Filho */}
        <Route path="/filho" element={<FilhoPage />} />
        <Route path="/filho-form" element={<FilhoForm />} />
        <Route path="/filho-form/:idFilho" element={<FilhoForm />} />
      </Routes>
    </BrowserRouter>
  );
}