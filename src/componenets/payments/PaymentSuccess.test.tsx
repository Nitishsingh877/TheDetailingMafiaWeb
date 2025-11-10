import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PaymentSuccess from './PaymentSuccess';
import Paymentapi from '../../api/PaymentsApi';

jest.mock('../../api/PaymentsApi');
const mockedPaymentApi = Paymentapi as jest.Mocked<typeof Paymentapi>;

const renderPaymentSuccess = (paymentId = 'test-payment-id') => {
  const searchParams = new URLSearchParams({ paymentId });
  window.history.pushState({}, '', `?${searchParams}`);
  
  return render(
    <BrowserRouter>
      <PaymentSuccess />
    </BrowserRouter>
  );
};

describe('PaymentSuccess Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('shows loading state initially', () => {
    mockedPaymentApi.post.mockImplementation(() => new Promise(() => {}));
    renderPaymentSuccess();
    expect(screen.getByText('Confirming Payment...')).toBeInTheDocument();
  });

  test('displays success message on successful payment confirmation', async () => {
    mockedPaymentApi.post.mockResolvedValueOnce({
      data: { status: 'SUCCESS' }
    });

    renderPaymentSuccess();

    await waitFor(() => {
      expect(screen.getByText('Payment Successful!')).toBeInTheDocument();
      expect(screen.getByText('Payment successful! Your car detailing service is confirmed.')).toBeInTheDocument();
    });
  });

  test('shows next steps when payment is successful', async () => {
    mockedPaymentApi.post.mockResolvedValueOnce({
      data: { status: 'SUCCESS' }
    });

    renderPaymentSuccess();

    await waitFor(() => {
      expect(screen.getByText('What happens next?')).toBeInTheDocument();
      expect(screen.getByText('Your washer will begin the service shortly')).toBeInTheDocument();
      expect(screen.getByText("You'll receive email updates on progress")).toBeInTheDocument();
    });
  });

  test('displays action buttons', async () => {
    mockedPaymentApi.post.mockResolvedValueOnce({
      data: { status: 'SUCCESS' }
    });

    renderPaymentSuccess();

    await waitFor(() => {
      expect(screen.getByText('View Current Bookings')).toBeInTheDocument();
      expect(screen.getByText('Go to Dashboard')).toBeInTheDocument();
    });
  });
});