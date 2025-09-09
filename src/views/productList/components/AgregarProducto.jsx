
import { useState } from 'react';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

export const AgregarProducto = () => {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [loading, setLoading] = useState(false);
    const [mensaje, setMensaje] = useState('');

    const db = getFirestore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMensaje('');
        try {
            await addDoc(collection(db, 'products'), {
                nombre,
                precio: parseFloat(precio),
                stock: parseInt(stock),
                creado: new Date()
            });
            setMensaje('Producto agregado correctamente');
            setNombre('');
            setPrecio('');
            setStock('');
        } catch (error) {
            setMensaje('Error al agregar producto');
        }
        setLoading(false);
    };

    return (
        <div style={{
            maxWidth: 400,
            margin: '40px auto',
            padding: 24,
            borderRadius: 12,
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            background: '#fff'
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Agregar Producto</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    required
                    style={{
                        padding: 10,
                        borderRadius: 6,
                        border: '1px solid #ccc',
                        fontSize: 16
                    }}
                />
                <input
                    type="number"
                    placeholder="Precio"
                    value={precio}
                    onChange={e => setPrecio(e.target.value)}
                    required
                    min="0"
                    step="0.01"
                    style={{
                        padding: 10,
                        borderRadius: 6,
                        border: '1px solid #ccc',
                        fontSize: 16
                    }}
                />
                <input
                    type="number"
                    placeholder="Stock" 
                    value={stock}
                    onChange={e => setStock(e.target.value)}
                    required
                    min="0"
                    step="1"
                    style={{
                        padding: 10,
                        borderRadius: 6,
                        border: '1px solid #ccc',
                        fontSize: 16
                    }}
                />
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: '12px 0',
                        borderRadius: 6,
                        border: 'none',
                        background: '#1976d2',
                        color: '#fff',
                        fontWeight: 600,
                        fontSize: 16,
                        cursor: loading ? 'not-allowed' : 'pointer',
                        transition: 'background 0.2s'
                    }}
                >
                    {loading ? 'Agregando...' : 'Agregar'}
                </button>
                {mensaje && (
                    <div style={{
                        marginTop: 8,
                        color: mensaje.includes('Error') ? '#d32f2f' : '#388e3c',
                        textAlign: 'center',
                        fontWeight: 500
                    }}>
                        {mensaje}
                    </div>
                )}
            </form>
        </div>
    );
};
