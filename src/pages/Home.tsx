import { useEffect, useState } from 'react';

const Home = () => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Home Page</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border rounded p-4 shadow hover:shadow-lg transition">
            <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto" />
            <h3 className="font-semibold text-lg mt-2">{product.title}</h3>
            <p className="text-sm">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
