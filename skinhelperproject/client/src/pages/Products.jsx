import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, Filter } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSkinType, setFilterSkinType] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = '/products';
        if (filterSkinType) {
          url += `?skinType=${filterSkinType}`;
        }
        const res = await api.get(url);
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filterSkinType]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Products Directory</h1>
          <p className="text-slate-500 mt-1">Explore skincare products and ingredients.</p>
        </div>
        
        <div className="flex gap-4">
          <select 
            className="input-field py-2"
            value={filterSkinType}
            onChange={(e) => setFilterSkinType(e.target.value)}
          >
            <option value="">All Skin Types</option>
            <option value="oily">Oily</option>
            <option value="dry">Dry</option>
            <option value="combination">Combination</option>
            <option value="normal">Normal</option>
            <option value="sensitive">Sensitive</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product._id} className="glass-card p-5 hover:shadow-xl transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="font-bold text-primary-600">${product.price}</span>
              </div>
              <h3 className="font-bold text-lg text-slate-800 leading-tight">{product.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{product.brand}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {product.suitableFor.map(type => (
                  <span key={type} className="text-xs px-2 py-1 bg-primary-50 text-primary-600 rounded-full capitalize">
                    {type}
                  </span>
                ))}
              </div>
              
              <button className="w-full btn-secondary text-sm">View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
