import { useState, ChangeEvent, FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../Layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../features/auth/context/AuthContext';

interface LoginForm {
  email: string;
  password: string;
}

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const [error, setError] = useState<string>('');
  const [isSubmitting, setSubmitting] = useState<boolean>(false);

  const from = (location.state as { from?: string })?.from || '/notes';

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Login failed. Please check credentials.');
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
        <h1 className="mt-5 font-display text-3xl font-bold text-venture-ink">Nice to see you again</h1>

        <form className="mt-7 space-y-4" onSubmit={onSubmit}>
          <Input
            label="Login"
            placeholder="Email or phone number"
            name="email"
            value={form.email}
            onChange={onChange}
            type="email"
            required
          />
          <Input
            label="Password"
            placeholder="Enter password"
            name="password"
            value={form.password}
            onChange={onChange}
            type="password"
            required
          />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Sign in
          </Button>
        </form>

        <div className="my-6 h-px bg-venture-line" />

        <p className="text-center text-sm text-zinc-600">
          Do not have an account?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Sign up now
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
