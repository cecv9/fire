export const Inicio = () => {
  return (
    <>
      <div
        className="container"
        style={{
          background: "linear-gradient(90deg, #7e8185 60%, #bfc3c7 100%)",
        }}
      >
        <h1 className="text-center text-white py-5">Welcome to Our Store!</h1>
      </div>
      <div className="container">
        <p className="text-center text-white">
          Explore our wide range of products and enjoy the best shopping
          experience.
        </p>
        <div className="text-center">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Store"
            className="img-fluid rounded shadow-lg"
            style={{ maxHeight: "500px", objectFit: "cover" }}
          />
          <p className="text-center text-white">
            Discover the latest trends and exclusive offers.
          </p>

          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
              alt="Store"
              className="img-fluid rounded shadow-lg"
              style={{ maxHeight: "500px", objectFit: "cover" }}
            />
          </div>
          <p className="text-center text-white">
            Shop now and experience the difference!
          </p>
        </div>
      </div>
    </>
  );
};
