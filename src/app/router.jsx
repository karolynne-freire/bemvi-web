import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cliente from "./features/Cliente/page/Cliente";
import Home from "./features/home/page/Home";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cliente" element={<Cliente />} />
      </Routes>
    </BrowserRouter>
  );
}
