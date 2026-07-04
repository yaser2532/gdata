import Layout from '../components/layout';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { datasetService } from '../lib/dataset';
import { useForm } from 'react-hook-form';

export default function DatasetUploadPage() {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await datasetService.uploadDataset(
        data.file[0],
        data.name || undefined,
        data.description || undefined
      );

      setSuccess('Dataset uploaded successfully!');

      // Redirect to dataset list after a short delay
      setTimeout(() => {
        router.push('/datasets');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Upload Dataset
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Upload a CSV, JSON, or text file to begin analyzing your data.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="file" className="block text-sm font-medium text-gray-700">
              File
            </label>
            <div className="mt-1 flex justify-center px-6 pt-2 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <input
                  id="file"
                  type="file"
                  name="file"
                  ref={register({
                    required: 'File is required',
                  })}
                  className="sr-only"
                />
                <label htmlFor="file" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus:with:ring-2 focus:with:ring-offset-2 focus:with:ring-indigo-500">
                  Upload a file from your device
                  <span className="block text-xs text-gray-500">or drag and drop</span>
                </label>
                {errors.file && (
                  <p className="mt-1 text-sm text-red-600">{errors.file.message}</p>
                )}
              </div>
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Allowed file types: CSV, JSON, TXT (max 100MB)
            </p>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Dataset Name (optional)
            </label>
            <input
              id="name"
              {...register('name')}
              type="text"
              name="name"
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.name ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description (optional)
            </label>
            <textarea
              id="description"
              {...register('description')}
              rows={3}
              name="description"
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.description ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember_me"
                name="remember_me"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900">
                Remember file selection
              </label>
            </div>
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
              {loading ? 'Uploading...' : 'Upload Dataset'}
            </button>
          </div>

          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
          {success && (
            <p className="mt-2 text-sm text-green-600">{success}</p>
          )}
        </form>
      </div>
    </Layout>
  );
}