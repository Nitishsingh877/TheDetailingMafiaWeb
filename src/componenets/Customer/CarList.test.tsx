import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CarList from './CarList';
import axios from '../../api/axiosInstance';

jest.mock('../../api/axiosInstance');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const renderCarList = () => {
  return render(
    <BrowserRouter>
      <CarList />
    </BrowserRouter>
  );
};

describe('CarList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders car list header', () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [] });
    renderCarList();
    expect(screen.getByText('My Vehicles')).toBeInTheDocument();
  });

  test('displays cars when data is loaded', async () => {
    const mockCars = [
      { id: 1, brand: 'BMW', model: 'X5', licenseNumberPlate: 'ABC123' },
      { id: 2, brand: 'Audi', model: 'A4', licenseNumberPlate: 'XYZ789' }
    ];
    
    mockedAxios.get.mockResolvedValueOnce({ data: mockCars });
    renderCarList();

    await waitFor(() => {
      expect(screen.getByText('BMW')).toBeInTheDocument();
      expect(screen.getByText('ABC123')).toBeInTheDocument();
    });
  });

  test('displays empty state when no cars', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [] });
    renderCarList();

    await waitFor(() => {
      expect(screen.getByText('No Vehicles Found')).toBeInTheDocument();
    });
  });

  test('displays error message on API failure', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('API Error'));
    renderCarList();

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch cars. Please try again later.')).toBeInTheDocument();
    });
  });
});