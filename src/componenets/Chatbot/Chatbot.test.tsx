import { render, screen, fireEvent } from '@testing-library/react';
import Chatbot from './Chatbot';

// Mock axios
jest.mock('axios', () => ({
  get: jest.fn()
}));

describe('Chatbot Component', () => {
  test('renders chatbot toggle button', () => {
    render(<Chatbot />);
    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toBeInTheDocument();
  });

  test('opens chatbot window when toggle clicked', () => {
    render(<Chatbot />);
    const toggleButton = screen.getByRole('button');
    fireEvent.click(toggleButton);
    
    expect(screen.getByText('Detailing Assistant')).toBeInTheDocument();
    expect(screen.getByText("Hi! I'm your Detailing Mafia assistant. How can I help you today?")).toBeInTheDocument();
  });

  test('shows input field when chatbot is open', () => {
    render(<Chatbot />);
    const toggleButton = screen.getByRole('button');
    fireEvent.click(toggleButton);
    
    expect(screen.getByPlaceholderText('Type your message...')).toBeInTheDocument();
  });
});