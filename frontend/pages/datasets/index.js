import Layout from '../components/layout';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { datasetService } from '../lib/dataset';
import Link from 'next/link';

export default function DatasetsPage() {
  const router = useRouter();
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        setLoading(true);
        const data = await datasetService.getDatasets();
        setDatasets(data);
      } catch (err) {
        setError(err.message || 'Failed to load datasets');
      } finally {
        setLoading(false);
      }
    };

    if (typeof window !== 'undefined') {
      if (localStorage.getItem('attf_access_token')) {
        fetchDatasets();
      } else {
        router.replace('/login');
      }
    }
  }, [router]);

  if (loading) {
    return <div>Loading datasets...</div>;
  }

  return (
    <Layout>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Link href="/" className="flex items-center">
                    <span className="text-xl font-semibold">ATTF</span>
                  </Link>
                </div>
                <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-4">
                    <Link href="/datasets/upload" className="px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-blue-300">
                      Upload
                    </Link>
                    <Link href="/datasets" className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium">
                      My Datasets
                    </Link>
                    <Link href="/pipelines" className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-blue-300">
                      Pipelines
                    </Link>
                    <Link href="/experiments" className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-blue-300">
                      Experiments
                    </Link>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="ml-4 flex items-center md:ml-6">
                  <div className="ml-3 relative">
                    <div>
                      <button type="button" className="bg-white rounded-md flex items-center space-x-3 rtl:space-x-reverse p-2 text-base font-medium text-right text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-200">
                        <img className="h-8 w-8 rounded-full" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
                        <div className="ml-3">
                          <div className="text-base font-medium text-gray-900">{JSON.parse(localStorage.getItem('attf_user') || '{}').username || 'User'}</div>
                          <div className="text-sm text-gray-500">{JSON.parse(localStorage.getItem('attf_user') || '{}').email || ''}</div>
                        </div>
                      </button>
                    </div>
                    <div className="ml-3 w-48 origin-top-right absolute right-0 mt-2 bg-white ring-1 ring-black ring-opacity-5 shadow-lg">
                      <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="user-menu-button" tabindex="-1">
                        <a href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem" tabindex="-1" id="user-menu-profile">
                          Your profile
                        </a>
                        <a href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem" tabindex="-1" id="user-menu-settings">
                          Settings
                        </a>
                        <button type="button" className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-200" onClick={() => {
                          localStorage.removeItem('attf_access_token');
                          localStorage.removeItem('attf_refresh_token');
                          localStorage.removeItem('attf_user');
                          router.push('/login');
                        }}>
                          Sign out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6" role="alert">
              <strong className="font-bold">Error!</strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="mb-6 flex justify-between items-start sm:items-center">
            <h1 className="text-2xl font-bold">My Datasets</h1>
            <Link href="/datasets/upload" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              Upload New Dataset
            </Link>
          </div>

          {datasets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">
                You haven't uploaded any datasets yet. <Link href="/datasets/upload" className="text-indigo-600 hover:underline">Upload your first dataset</Link>.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {datasets.map((dataset) => (
                <div key={dataset.id} className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
                  <div className="px-6 py-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-lg font-medium text-gray-900">{dataset.name}</h2>
                        <p className="mt-1 text-sm text-gray-500">
                          {dataset.filename} • {dataset.rows_count} rows × {dataset.columns_count} columns
                        </p>
                        {dataset.description && (
                          <p className="mt-2 text-sm text-gray-600">{dataset.description}</p>
                        )}
                      </div>
                      <div className="text-right space-y-2">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                          {dataset.is_processed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {dataset.is_processed ? 'Ready' : 'Processing'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(dataset.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">File Type:</span>
                        <span className="font-medium">{dataset.file_type.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-gray-600">Size:</span>
                        <span className="font-medium">
                          {dataset.file_size > 1024 * 1024
                            ? `${(dataset.file_size / (1024 * 1024)).toFixed(2)} MB`
                            : `${Math.round(dataset.file_size / 1024)} KB`}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-medium ${dataset.is_virus_free ? 'text-green-600' : 'text-red-600'`}>
                          {dataset.is_virus_free ? 'Virus Free' : 'Virus Detected'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer className="bg-white border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row sm:justify-between">
              <span className="text-sm text-gray-500">
                © {new Date().getFullYear()} Adaptive Tit-for-Tat Data Cleaning. All rights reserved.
              </span>
              <div className="mt-4 flex space-x-4 sm:mt-0">
                <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
                  About
                </a>
                <a href="#" className="mx-4 text-sm text-gray-500 hover:text-gray-700">
                  Terms
                </a>
                <a href="#" className="ml-4 text-sm text-gray-500 hover:text-gray-700">
                  Privacy
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Layout>
  );
}