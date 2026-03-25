import { useState, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../Layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../features/auth/context/AuthContext';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterForm>({ name: '', email: '', password: '' });
  const [error, setError] = useState<string>('');
  const [isSubmitting, setSubmitting] = useState<boolean>(false);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await register(form);
      navigate('/notes', { replace: true });
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full rounded-card bg-white p-6 shadow-panel sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <img src="/logo.svg" alt="Venture" className="h-10 w-auto" />
          <span className="font-display text-2xl font-bold tracking-tight">Venture</span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-venture-ink">Create your account</h1>

        <form className="mt-7 space-y-4" onSubmit={onSubmit}>
          <Input label="Name" placeholder="Full name" name="name" value={form.name} onChange={onChange} required />
          <Input label="Email" placeholder="name@example.com" name="email" value={form.email} onChange={onChange} type="email" required />
          <Input label="Password" placeholder="At least 6 characters" name="password" value={form.password} onChange={onChange} type="password" required />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Register
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
