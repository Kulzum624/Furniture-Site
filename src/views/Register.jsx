import FormInput from '../ui/FormInput';
import SubmitBtn from '../ui/SubmitBtn';
import { Form, Link, useNavigate } from 'react-router-dom';
import { customFetch } from '../services/api';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      await customFetch.post('/auth/local/register', data);
      toast.success('account created successfully');
      navigate('/login');
    } catch (error) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        'please double check your credentials';
      toast.error(errorMessage);
    }
  };

  return (
    <section className='h-screen grid place-items-center'>
      <Form
        onSubmit={handleRegister}
        className='card w-96 p-8 bg-base-100 shadow-lg flex flex-col gap-y-4'
      >
        <h4 className='text-center text-3xl font-bold'>Register</h4>
        <FormInput type='text' label='username' name='username' />
        <FormInput type='email' label='email' name='email' />
        <FormInput type='password' label='password' name='password' />
        <div className='mt-4'>
          <SubmitBtn text='register' />
        </div>
        <p className='text-center'>
          Already a member?{' '}
          <Link
            to='/login'
            className='ml-2 link link-hover link-primary capitalize'
          >
            login
          </Link>
        </p>
      </Form>
    </section>
  );
};
export default Register;
