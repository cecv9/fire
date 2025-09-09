
import { Link } from "react-router"

export const Navbar = () => {
return (
    <nav>
        <ul className="nav nav-pills mb-3 p-3 bg-light rounded-3 border shadow-sm d-flex justify-content-between align-items-center">
            <li className="nav-item">
                <Link
                    to="/"
                    className="nav-link px-4 py-2 rounded-pill text-dark fw-bold"
                    style={{ fontSize: '20px', background: 'linear-gradient(90deg, #7e8185 60%, #bfc3c7 100%)', transition: 'background 0.3s' }}
                >
                    Home
                </Link>
            </li>
            <li className="nav-item">
                <Link
                    to="/products"
                    className="nav-link px-4 py-2 rounded-pill text-dark fw-bold"
                    style={{ fontSize: '20px', background: 'linear-gradient(90deg, #7e8185 60%, #bfc3c7 100%)', transition: 'background 0.3s' }}
                >
                    Products
                </Link>
            </li>
            <li className="nav-item">
                <Link
                    to="/login"
                    className="nav-link px-4 py-2 rounded-pill text-dark fw-bold"
                    style={{ fontSize: '20px', background: 'linear-gradient(90deg, #7e8185 60%, #bfc3c7 100%)', transition: 'background 0.3s' }}
                >
                    Login
                </Link>
            </li>
        </ul>
    </nav>
)
}
