import React, { useState } from 'react';
import { Upload, Camera, X } from 'lucide-react';
import '../../styles/ImageUpload.css';

interface ImageUploadProps {
  onUpload: (file: File) => Promise<void>;
  currentImage?: string;
  type: 'profile' | 'car' | 'service';
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ 
  onUpload, 
  currentImage, 
  type, 
  className = '' 
}) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setError(null);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    // Upload file
    setUploading(true);
    try {
      await onUpload(file);
    } catch (error) {
      console.error('Upload failed:', error);
      setError('Upload failed. Please try again.');
      setPreview(currentImage || null);
    } finally {
      setUploading(false);
    }
  };

  const clearImage = () => {
    setPreview(null);
    setError(null);
  };

  const getSize = () => {
    switch (type) {
      case 'profile': return 'upload-profile';
      case 'car': return 'upload-car';
      case 'service': return 'upload-service';
      default: return 'upload-default';
    }
  };

  return (
    <div className={`image-upload-container ${className}`}>
      <div className={`image-upload-area ${getSize()}`}>
        {preview ? (
          <div className="image-preview">
            <img 
              src={preview} 
              alt="Preview" 
              className="preview-image" 
            />
            <button
              onClick={clearImage}
              className="remove-image-btn"
              type="button"
            >
              <X size={12} />
            </button>
          </div>
        ) : (
          <div className="upload-placeholder">
            <Camera size={24} className="upload-icon" />
            <span className="upload-text">
              {type === 'profile' ? 'Profile' : type === 'car' ? 'Car Image' : 'Service'} Image
            </span>
          </div>
        )}
      </div>
      
      <input
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="file-input"
        disabled={uploading}
      />
      
      {uploading && (
        <div className="upload-overlay">
          <div className="upload-spinner">
            <div className="spinner"></div>
            <span className="upload-status">Uploading...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="upload-error">
          {error}
        </div>
      )}
    </div>
  );
};