import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import ProductCard from '../components/ProductCard';
import Status from '../components/Status';

export default function Home() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  const categories = useFetch('/products/categories');
  const products = useFetch(
    category === 'all' ? '/products' : `/products/category/${encodeURIComponent(category)}`
  );

  const visible = (products.data ?? [])
    .filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return 0;
    });

  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input
          type="search" placeholder="Search by title" aria-label="Search by title"
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.data?.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <Status loading={products.loading} error={products.error} />
      {products.data && visible.length === 0 && <p className="status">No products match your search.</p>}

      <div className="grid">
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
