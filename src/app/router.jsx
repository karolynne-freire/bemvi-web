import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./features/home/page/Home";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
