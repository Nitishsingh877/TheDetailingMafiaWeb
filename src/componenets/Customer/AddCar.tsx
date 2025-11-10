import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Plus, Hash } from 'lucide-react';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import carServiceAxios from '../../api/CarService';
import '../../styles/AddCar.css';
import { toast } from 'react-toastify';
import { ImageUpload } from '../Media/ImageUpload';
import { mediaService } from '../../api/MediaService';
import { GlowingEffect } from '@/components/ui/glowing-effect';

const AddCarForm = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    licenseNumberPlate: '',
  });

  const [loading, setLoading] = useState(false);
  const [carImage, setCarImage] = useState<string | null>(null);
  const [carId, setCarId] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await carServiceAxios.post('/add', formData);
      setCarId(response.data.id || response.data);
      toast.success("Car Added Successfully");
      setFormData({ brand: '', model: '', licenseNumberPlate: '' });
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Error adding car");
    } finally {
      setLoading(false);
    }
  };

  const handleCarImageUpload = async (file: File) => {
    if (!carId) {
      toast.error("Please add the car details first");
      return;
    }
    try {
      const fileId = await mediaService.uploadCarImage(file, carId);
      const imageUrl = mediaService.getImageUrl(fileId);
      setCarImage(imageUrl);
      toast.success("Car image uploaded successfully");
    } catch (error) {
      console.error('Error uploading car image:', error);
      toast.error("Failed to upload car image");
    }
  };

  return (
    <DashboardLayout>
      <div className="add-car-container modern">
        <motion.div 
          className="add-car-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-icon">
            <Plus size={32} />
          </div>
          <h1>Add New Vehicle</h1>
          <p>Register your car for our premium detailing services</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative rounded-xl border border-border p-3 max-w-6xl mx-auto">
            <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
            <div className="relative flex flex-row items-start gap-6 p-6 bg-background rounded-lg">
              <div className="flex-1">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium">
                        <Car size={16} />
                        Brand
                      </label>
                      <input
                        type="text"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="e.g., BMW, Mercedes"
                        className="w-full px-3 py-2 border rounded-md"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium">
                        <Car size={16} />
                        Model
                      </label>
                      <input
                        type="text"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        placeholder="e.g., X5, C-Class"
                        className="w-full px-3 py-2 border rounded-md"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Hash size={16} />
                      License Plate
                    </label>
                    <input
                      type="text"
                      name="licenseNumberPlate"
                      value={formData.licenseNumberPlate}
                      onChange={handleChange}
                      placeholder="e.g., ABC-1234"
                      className="w-full px-3 py-2 border rounded-md"
                      required
                    />
                  </div>

                  <motion.button 
                    type="submit" 
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <>
                        <div className="loading-spinner"></div>
                        Adding Vehicle...
                      </>
                    ) : (
                      <>
                        <Plus size={20} />
                        Add Vehicle
                      </>
                    )}
                  </motion.button>
                </form>
              </div>

              <div className="flex-shrink-0 w-64 space-y-2">
                <label className="text-sm font-medium">Car Image</label>
                <ImageUpload
                  onUpload={handleCarImageUpload}
                  currentImage={carImage}
                  type="car"
                />
                <small className="text-xs text-muted-foreground">Upload car image (optional)</small>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="info-cards"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="info-card">
            <h3>Why Register Your Car?</h3>
            <ul>
              <li>Quick booking process</li>
              <li>Service history tracking</li>
              <li>Personalized recommendations</li>
              <li>Priority scheduling</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AddCarForm;