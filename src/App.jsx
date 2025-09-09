import { BrowserRouter, Routes, Route } from "react-router"
import { Navbar } from "./views/navbar/Navbar"
import { ProductsList } from "./views/productList/ProductsList"
import { Inicio } from "./views/inicio/Inicio"
import { Login } from "./views/session/Login"


function App() {
  

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/products" element={<ProductsList />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
