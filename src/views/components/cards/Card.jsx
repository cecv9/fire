



export const Card = ({ name, price, stock }) => {
  return (
    <div>
        <div className="card shadow-sm mb-3" style={{ maxWidth: '350px' }}>
        <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <h6 className="card-subtitle mb-2 text-muted">Precio: ${price}</h6>
            <p className="card-text">Stock: {stock}</p>
        </div>
    </div>

    </div>
  )
}
