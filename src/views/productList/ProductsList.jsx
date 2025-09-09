import { useState, useEffect } from "react"
import { Card } from "../components/cards/Card";
import { collection, getDocs } from "firebase/firestore"; 
import { db } from "../../repositories/config";
import { AgregarProducto } from "./components/AgregarProducto";



export const ProductsList = () => {

  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const productsCollection = collection(db, "products");
    const productsSnapshot = await getDocs(productsCollection);
    const productsList = productsSnapshot.docs.map(doc => doc.data());
    setProducts(productsList);
  }

    useEffect(() => {
        getProducts();
    }, []);



return (
    <div style={{ padding: "2rem", background: "#f5f7fa", minHeight: "100vh" }}>
        <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "2rem" }}>Products List</h1>
        <AgregarProducto />
        <div
            className="row"
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "2rem",
                justifyContent: "center",
            }}
        >
            {products.map((product, index) => (
                <div
                    className="col-md-4 mb-3"
                    key={index}
                    style={{
                        background: "#fff",
                        borderRadius: "12px",
                        boxShadow: "0 2px 8px rgba(44,62,80,0.08)",
                        padding: "1rem",
                        minWidth: "260px",
                        maxWidth: "320px",
                        transition: "transform 0.2s",
                    }}
                >
                    <Card
                        name={product.nombre}
                        price={product.precio}
                        stock={product.stock}
                    />
                </div>
            ))}
        </div>
    </div>
)
}
