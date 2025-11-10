import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Car, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import carAxios from '../../api/CarService';
import bookingAxios from '../../api/BookingService';
import '../../styles/Booking.css';
import { toast } from 'react-toastify';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Car {
  carId: number;
  brand: string;
  model: string;
  licenseNumberPlate: string;
}

const CreateBooking = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCar, setSelectedCar] = useState<number | null>(null);
  const [bookingType, setBookingType] = useState('now');
  const [scheduledTime, setScheduledTime] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await carAxios.get('/all');
        setCars(response.data);
      } catch (error) {
        console.error('Error fetching cars:', error);
        toast.error('Failed to load cars.');
      }
    };

    fetchCars();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!selectedCar) {
      toast.error("Please select a car.");
      return;
    }

    const requestData =
      bookingType === 'schedule'
        ? { carId: selectedCar, scheduledTime }
        : { carId: selectedCar };

    const endpoint = bookingType === 'now' ? '/wash-now' : '/schdule/wash';

    setLoading(true);
    try {
      await bookingAxios.post(endpoint, requestData);
      toast.success('Booking successful!');
      setSelectedCar(null);
      setScheduledTime('');
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Booking failed.');
    } finally {
      setLoading(false);
    }
  };

  const selectedCarData = cars.find(car => car.carId === selectedCar);

  return (
    <DashboardLayout>
      <div className="booking-container modern">
        <motion.div 
          className="booking-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-icon">
            <Calendar size={32} />
          </div>
          <h1>Book Car Detailing Service</h1>
          <p>Schedule your premium car detailing experience</p>
        </motion.div>

        <div className="booking-content">
          <motion.div 
            className="booking-form-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="booking-form modern" onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>
                  <Car size={20} />
                  Select Your Vehicle
                </h3>
                <div className="car-selector">
                  {cars.length === 0 ? (
                    <div className="no-cars">
                      <p>No vehicles found. Please add a vehicle first.</p>
                    </div>
                  ) : (
                    <select
                      value={selectedCar ?? ''}
                      onChange={(e) => setSelectedCar(Number(e.target.value))}
                      required
                      className="car-select"
                    >
                      <option value="">-- Choose your vehicle --</option>
                      {cars.map((car) => (
                        <option key={car.carId} value={car.carId}>
                          {car.brand} {car.model} ({car.licenseNumberPlate})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="form-section">
                <h3>
                  <Clock size={20} />
                  Service Timing
                </h3>
                <div className="booking-type-selector">
                  <motion.label 
                    className={`booking-option ${bookingType === 'now' ? 'active' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <input
                      type="radio"
                      name="bookingType"
                      value="now"
                      checked={bookingType === 'now'}
                      onChange={() => setBookingType('now')}
                    />
                    <div className="option-content">
                      <CheckCircle size={20} />
                      <div>
                        <strong>Wash Now</strong>
                        <p>Immediate service booking</p>
                      </div>
                    </div>
                  </motion.label>

                  <motion.label 
                    className={`booking-option ${bookingType === 'schedule' ? 'active' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <input
                      type="radio"
                      name="bookingType"
                      value="schedule"
                      checked={bookingType === 'schedule'}
                      onChange={() => setBookingType('schedule')}
                    />
                    <div className="option-content">
                      <Calendar size={20} />
                      <div>
                        <strong>Schedule Later</strong>
                        <p>Choose your preferred time</p>
                      </div>
                    </div>
                  </motion.label>
                </div>

                {bookingType === 'schedule' && (
                  <motion.div 
                    className="schedule-input"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <label>Select Date & Time:</label>
                    <input
                      type="datetime-local"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      required
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  </motion.div>
                )}
              </div>

              <Button 
                type="submit" 
                disabled={loading || !selectedCar}
                size="lg"
                className="w-full gap-2"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Calendar size={20} />
                    Confirm Booking
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {selectedCarData && (
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="booking-summary">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="summary-content">
                  <div className="selected-car">
                    <Car size={24} />
                    <div>
                      <h4>{selectedCarData.brand} {selectedCarData.model}</h4>
                      <p>{selectedCarData.licenseNumberPlate}</p>
                    </div>
                  </div>
                  
                  <div className="service-details">
                    <div className="detail-row">
                      <span>Service Type:</span>
                      <Badge>Premium Car Detailing</Badge>
                    </div>
                    <div className="detail-row">
                      <span>Timing:</span>
                      <Badge variant={bookingType === 'now' ? 'default' : 'secondary'}>
                        {bookingType === 'now' ? 'Immediate' : 'Scheduled'}
                      </Badge>
                    </div>
                    {bookingType === 'schedule' && scheduledTime && (
                      <div className="detail-row">
                        <span>Date & Time:</span>
                        <strong>{new Date(scheduledTime).toLocaleString()}</strong>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateBooking;