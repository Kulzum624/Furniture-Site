import { useState } from 'react';
import FormInput from '../ui/FormInput';
import FormSelect from '../ui/FormSelect';
import FormRange from '../ui/FormRange';
import FormCheckbox from '../ui/FormCheckbox';

const Filters = ({ filters, applyFilters, meta }) => {
  const { search, company, category, shipping, order, price } = filters;
  const [resetKey, setResetKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newFilters = {
      search: formData.get('search') || '',
      category: formData.get('category') || 'all',
      company: formData.get('company') || 'all',
      order: formData.get('order') || 'a-z',
      price: parseInt(formData.get('price')) || 100000,
      shipping: formData.get('shipping') === 'on',
    };
    applyFilters(newFilters);
  };

  const handleReset = (e) => {
    e.preventDefault();
    setResetKey((prev) => prev + 1);
    applyFilters({
      search: '',
      category: 'all',
      company: 'all',
      order: 'a-z',
      price: 100000,
      shipping: false,
    });
  };

  return (
    <form
      key={resetKey}
      onSubmit={handleSubmit}
      className='bg-base-200 rounded-md px-8 py-4 grid gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center'
    >
      <FormInput
        type='search'
        label='search product'
        name='search'
        size='input-sm'
        defaultValue={search}
      />
      <FormSelect
        label='category'
        name='category'
        list={meta.categories}
        size='select-sm'
        defaultValue={category}
      />
      <FormSelect
        label='company'
        name='company'
        list={meta.companies}
        size='select-sm'
        defaultValue={company}
      />
      <FormSelect
        label='sort by'
        name='order'
        list={['a-z', 'z-a', 'high', 'low']}
        size='select-sm'
        defaultValue={order}
      />
      <FormRange
        name='price'
        label='select price'
        size='range-sm'
        price={price}
      />
      <FormCheckbox
        name='shipping'
        label='free shipping'
        size='checkbox-sm'
        defaultValue={shipping}
      />
      <button type='submit' className='btn btn-primary btn-sm'>
        search
      </button>
      <button type='button' onClick={handleReset} className='btn btn-accent btn-sm'>
        reset
      </button>
    </form>
  );
};
export default Filters;
