import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Car, Calendar, Hash } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../componenets/Layouts/DashboardLayout";
import carServiceAxios from "../../api/CarService";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import "../../styles/CarList.css";

interface CarData {
  id: number;
  brand: string;
  model: string;
  licenseNumberPlate: string;
  imageUrl?: string;
}

const CarList: React.FC = () => {
  const [cars, setCars] = useState<CarData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("No token found!");
        }

        const response = await carServiceAxios.get("/all");
        const carsData = response.data;
        
        // Fetch images for each car from MongoDB
        const carsWithImages = await Promise.all(
          carsData.map(async (car: CarData) => {
            try {
              // Try to get car images from media service
              const imageResponse = await fetch(`http://localhost:8080/api/media/entity/${car.id}`);
              
              if (imageResponse.ok) {
                const images = await imageResponse.json();
                if (images && images.length > 0) {
                  // Filter for car images and use the first one
                  const carImages = images.filter((img: any) => img.entityType === 'CAR');
                  if (carImages.length > 0) {
                    car.imageUrl = `http://localhost:8080/api/media/display/${carImages[0].id}`;
                  }
                }
              }
            } catch (error) {
              console.error(`Failed to fetch image for car ${car.id}:`, error);
            }
            return car;
          })
        );
        
        setCars(carsWithImages);
      } catch (err) {
        console.error("Failed fetching cars:", err);
        setError("Failed to fetch cars. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your vehicles...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="car-list-container modern">
        <motion.div 
          className="car-list-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-content">
            <h1>My Vehicles</h1>
            <p>Your registered vehicles for detailing services</p>
          </div>
        </motion.div>

        {error && (
          <motion.div 
            className="error-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="error-message">{error}</p>
          </motion.div>
        )}

        <div className="car-list-content">
          {cars.length === 0 ? (
            <motion.div 
              className="empty-state"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="empty-icon">
                <Car size={64} />
              </div>
              <h3>No Vehicles Found</h3>
              <p>Contact support to register your vehicles for our services</p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-4 max-w-6xl mx-auto">
              {cars.map((car, index) => (
                <motion.div
                  key={car.id}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="relative rounded-xl border border-border p-3">
                    <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                    <div className="relative flex flex-row items-center gap-6 p-4 bg-background rounded-lg">
                      <div className="flex-shrink-0 w-32 h-32">
                        {car.imageUrl ? (
                          <img 
                            src={car.imageUrl} 
                            alt={`${car.brand} ${car.model}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
                            <Car size={48} className="text-muted-foreground" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col gap-2">
                        <h3 className="text-2xl font-bold">{car.brand} {car.model}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Hash size={16} />
                          <span>{car.licenseNumberPlate}</span>
                        </div>
                      </div>

                      <Link to="/booking/create">
                        <motion.button 
                          className="book-service-btn compact"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Calendar size={16} />
                          Book Service
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            }
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CarList;