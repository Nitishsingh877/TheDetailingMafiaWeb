const MEDIA_API_BASE = 'http://localhost:8080/api/media';

export const mediaService = {
  uploadProfileImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${MEDIA_API_BASE}/profile/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }
    
    return response.text();
  },

  uploadCarImage: async (file: File, carId: string): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('carId', carId);
    
    const response = await fetch(`${MEDIA_API_BASE}/car/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }
    
    return response.text();
  },

  uploadServiceImage: async (file: File, orderId: string, type: 'before' | 'after'): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('orderId', orderId);
    
    const response = await fetch(`${MEDIA_API_BASE}/service/${type}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }
    
    return response.text();
  },

  getImageUrl: (fileId: string): string => {
    return `${MEDIA_API_BASE}/display/${fileId}`;
  },

  getFilesByEntity: async (entityId: string): Promise<any[]> => {
    const response = await fetch(`${MEDIA_API_BASE}/entity/${entityId}`);
    return response.json();
  }
};