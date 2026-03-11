import { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router-dom';
import Filters from '../components/Filters';
import ProductsContainer from '../components/ProductsContainer';
import PaginationContainer from '../components/PaginationContainer';
import { customFetch } from '../services/api';

const url = '/products';

export const loader = async () => {
  const response = await customFetch(url);
  let allProducts = [...response.data.data];
  const { pageCount } = response.data.meta.pagination;

  if (pageCount > 1) {
    const promises = [];
    for (let i = 2; i <= pageCount; i++) {
      promises.push(customFetch(`${url}?page=${i}`));
    }
    const responses = await Promise.all(promises);
    responses.forEach((res) => {
      allProducts = [...allProducts, ...res.data.data];
    });
  }

  return { products: allProducts, meta: response.data.meta };
};

const Products = () => {
  const { products, meta } = useLoaderData();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    company: 'all',
    order: 'a-z',
    price: 100000,
    shipping: false,
  });

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  useEffect(() => {
    let tempProducts = [...products];

    if (filters.search) {
      tempProducts = tempProducts.filter((product) =>
        product.attributes.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category !== 'all') {
      tempProducts = tempProducts.filter(
        (product) => product.attributes.category === filters.category
      );
    }

    if (filters.company !== 'all') {
      tempProducts = tempProducts.filter(
        (product) => product.attributes.company === filters.company
      );
    }

    if (filters.shipping) {
      tempProducts = tempProducts.filter((product) => product.attributes.shipping);
    }

    tempProducts = tempProducts.filter(
      (product) => product.attributes.price <= filters.price
    );

    if (filters.order === 'a-z') {
      tempProducts.sort((a, b) =>
        a.attributes.title.localeCompare(b.attributes.title)
      );
    }
    if (filters.order === 'z-a') {
      tempProducts.sort((a, b) =>
        b.attributes.title.localeCompare(a.attributes.title)
      );
    }
    if (filters.order === 'high') {
      tempProducts.sort((a, b) => b.attributes.price - a.attributes.price);
    }
    if (filters.order === 'low') {
      tempProducts.sort((a, b) => a.attributes.price - b.attributes.price);
    }

    setFilteredProducts(tempProducts);
  }, [filters, products]);

  const pageCount = Math.ceil(filteredProducts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize);

  return (
    <>
      <Filters filters={filters} applyFilters={applyFilters} meta={meta} />
      <ProductsContainer filteredProducts={filteredProducts} paginatedProducts={paginatedProducts} />
      <PaginationContainer
        pageCount={pageCount}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default Products;
