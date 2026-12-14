import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./shared/util/ProtectedRoute";

import AuthenticationForm from "./features/Authentication/AuthenticationForm";
import AdminDashboard from "./features/home/page/AdminDashboard";
import Home from "./features/home/page/Home";

import AreaMae from "./features/Cliente/page/AreaMae";
import MaeCuidadoraForm from "./features/Cliente/page/MaeCuidadoraForm";
import MaeCuidadoraPage from "./features/Cliente/page/MaeCuidadoraPage";

import PainelProfissional from "./features/Profissional/page/PainelProfissional";
import ProfissionalForm from "./features/Profissional/page/ProfissionalForm";
import ProfissionalPage from "./features/Profissional/page/ProfissionalPage";

import FilhoForm from "./features/Filho/page/FilhoForm";
import FilhoPage from "./features/Filho/page/FilhoPage";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Público */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthenticationForm />} />
        <Route path="/mae-form" element={<MaeCuidadoraForm />} />

        {/* Visão da Mãe Cuidadora */}
        <Route
          path="/area-mae"
          element={
            <ProtectedRoute>
              <AreaMae />
            </ProtectedRoute>
          }
        />

        {/* Visão do Profissional */}
        <Route
          path="/painel-profissional"
          element={
            <ProtectedRoute>
              <PainelProfissional />
            </ProtectedRoute>
          }
        />

        {/* Visão do Admin e CRUDs */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profissional-admin"
          element={
            <ProtectedRoute>
              <ProfissionalPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profissional-form"
          element={
            <ProtectedRoute>
              <ProfissionalForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profissional-form/:idProfissional"
          element={
            <ProtectedRoute>
              <ProfissionalForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mae"
          element={
            <ProtectedRoute>
              <MaeCuidadoraPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mae-form/:idMae"
          element={
            <ProtectedRoute>
              <MaeCuidadoraForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/filho"
          element={
            <ProtectedRoute>
              <FilhoPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/filho-form"
          element={
            <ProtectedRoute>
              <FilhoForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/filho-form/:idFilho"
          element={
            <ProtectedRoute>
              <FilhoForm />
            </ProtectedRoute>
          }
        />

        {/* Aliases e fallback */}
        <Route path="/profissionais" element={<Navigate to="/area-mae" replace />} />
        <Route path="/profissional" element={<Navigate to="/area-mae" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}