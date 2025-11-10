import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import WasherDashboard from './WasherDashboard';
import axios from '../api/axiosInstance';

jest.mock('../api/axiosInstance');
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock('jwt-decode', () => ({
  jwtDecode: jest.fn(() => ({ sub: 'washer123', role: 'WASHER' }))
}));

const renderWasherDashboard = () => {
  return render(
    <BrowserRouter>
      <WasherDashboard />
    </BrowserRouter>
  );
};

describe('WasherDashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.setItem('token', 'mock-token');
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('renders dashboard header', () => {
    renderWasherDashboard();
    expect(screen.getByText('Welcome Back, Washer!')).toBeInTheDocument();
    expect(screen.getByText('Manage your orders and track your performance')).toBeInTheDocument();
  });

  test('renders stats cards', () => {
    renderWasherDashboard();
    expect(screen.getByText('Pending Orders')).toBeInTheDocument();
    expect(screen.getByText('Completed Today')).toBeInTheDocument();
    expect(screen.getByText("Today's Earnings")).toBeInTheDocument();
    expect(screen.getByText('Total Customers')).toBeInTheDocument();
  });

  test('toggles availability status', async () => {
    mockedAxios.put.mockResolvedValueOnce({ data: { success: true } });
    
    renderWasherDashboard();
    
    const availabilityBtn = screen.getByText('Available');
    fireEvent.click(availabilityBtn);

    await waitFor(() => {
      expect(mockedAxios.put).toHaveBeenCalledWith(
        'http://localhost:8081/api/users/washer123/status?isActive=false'
      );
    });
  });

  test('displays quick actions', () => {
    renderWasherDashboard();
    expect(screen.getByText('View Pending Orders')).toBeInTheDocument();
    expect(screen.getByText('Mark as Complete')).toBeInTheDocument();
    expect(screen.getByText('Generate Invoice')).toBeInTheDocument();
  });
});