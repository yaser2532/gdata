import Head from 'next/head';
import { useAuth } from '../contexts/auth.context';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <>
      <Head>
        <title>ATTF - Adaptive Tit-for-Tat Data Cleaning</title>
        <meta name="description" content="Adaptive Tit-for-Tat Data Cleaning platform" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0">
                <a href="/" className="flex items-center">
                  <img className="h-8 w-auto" src="/logo.png" alt="ATTF" />
                </a>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <a href="/datasets" className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-indigo-500">
                    Datasets
                  </a>
                  <a href="/pipelines" className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-indigo-500">
                    Pipelines
                  </a>
                  <a href="/experiments" className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-indigo-500">
                    Experiments
                  </a>
                  <a href="/reputation" className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-indigo-500">
                    Reputation
                  </a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              {user ? (
                <div className="ml-4 flex items-center md:ml-6">
                  <div className="ml-3 relative">
                    <div>
                      <button type="button" className="bg-white rounded-md flex items-center space-x-3 rtl:space-x-reverse p-2 text-base font-medium text-right text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-200">
                        <img className="h-8 w-8 rounded-full" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
                        <div className="ml-3">
                          <div className="text-base font-medium text-gray-900">{user.username}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </button>
                    </div>
                    {/* Dropdown menu */}
                    <div className="ml-3 w-48 origin-top-right absolute right-0 mt-2 bg-white ring-1 ring-black ring-opacity-5 shadow-lg">
                      <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="user-menu-button" tabindex="-1">
                        <a href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem" tabindex="-1" id="user-menu-profile">
                          Your profile
                        </a>
                        <a href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem" tabindex="-1" id="user-menu-settings">
                          Settings
                        </a>
                        <button type="button" className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-200" onClick={() => {
                          // Implement logout functionality
                          // For now, just redirect
                          window.location.href = '/login';
                        }}>
                          Sign out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <a href="/login" className="text-indigo-600 hover:text-indigo-500 mr-4">Sign in</a>
                  <a href="/register" className="text-indigo-600 hover:text-indigo-500">Sign up</a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex flex-col min-h-screen bg-gray-50">
        <div className="flex-1 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      {/* Footer */}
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
              <a href="#" className="ml-4 text-sm text-gray-500 hover:text-gray-700">
                Terms
              </a>
              <a href="#" className="ml-4 text-sm text-gray-500 hover:text-gray-700">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}