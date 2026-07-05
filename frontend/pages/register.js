import Layout from '../components/layout';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { authService } from '../lib/auth';
import { useForm } from 'react-hook-form';

export default function RegisterPage() {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      await authService.register({
        email: data.email,
        username: data.username,
        password: data.password,
        full_name: data.full_name || undefined
      });
      // Redirect to login page after successful registration
      router.push('/login?registered=true');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?
            <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
              Sign in
            </a>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$|$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              name="email"
              autoComplete="email"
              required
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.email ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="username"
              {...register('username', {
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters'
                }
              })}
              type="text"
              name="username"
              autoComplete="username"
              required
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.username ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">
              Full name (optional)
            </label>
            <input
              id="full_name"
              {...register('full_name')}
              type="text"
              name="full_name"
              autoComplete="name"
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
              `}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters'
                }
              })}
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.password ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div className="flex">
            <button
              type="submit"
              disabled={loading}
              className={`
                group relative w-full flex justify-center py-2 px-4 border border-transparent
                text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                disabled:opacity-50 disabled:cursor-not-allowed
                ${loading ? 'opacity-75' : ''}
              `}
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}