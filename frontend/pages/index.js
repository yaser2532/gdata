import Layout from '../components/layout';

export default function HomePage() {
  return (
    <Layout>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to ATTF
        </h1>
        <p className="mt-4 max-w-xl text-xl text-gray-500">
          The Adaptive Tit-for-Tat Data Cleaning platform helps you build intelligent preprocessing pipelines that learn from your data.
        </p>
        <div className="mt-8">
          <a href="/datasets/upload" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Get Started
          </a>
        </div>
      </div>
    </Layout>
  );
}