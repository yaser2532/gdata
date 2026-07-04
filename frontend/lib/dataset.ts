import { authService } from './auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const datasetService = {
  uploadDataset: async (file: File, name?: string, description?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (name) formData.append('name', name);
    if (description) formData.append('description', description);

    const response = await fetch(`${API_BASE_URL}/datasets/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authService.getAccessToken()}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Upload failed');
    }

    return await response.json();
  },

  getDatasets: async (skip: number = 0, limit: number = 100) => {
    const response = await fetch(`${API_BASE_URL}/datasets?skip=${skip}&limit=${limit}`, {
      headers: {
        Authorization: `Bearer ${authService.getAccessToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch datasets');
    }

    return await response.json();
  },

  getDataset: async (datasetId: number) => {
    const response = await fetch(`${API_BASE_URL}/datasets/${datasetId}`, {
      headers: {
        Authorization: `Bearer ${authService.getAccessToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error('Dataset not found');
    }

    return await response.json();
  },

  deleteDataset: async (datasetId: number) => {
    const response = await fetch(`${API_BASE_URL}/datasets/${datasetId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authService.getAccessToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete dataset');
    }

    return await response.json();
  },
};