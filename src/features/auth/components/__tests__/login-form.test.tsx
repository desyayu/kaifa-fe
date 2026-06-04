import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '../login-form';

const mockLogin = jest.fn();
const mockLogout = jest.fn();

jest.mock('../../hooks/use-auth', () => ({
  useAuth: () => ({
    login: mockLogin,
    logout: mockLogout,
    isLoading: false,
    error: null,
    user: null,
    isAuthenticated: false,
  }),
}));

describe('LoginForm', () => {
  beforeEach(() => {
    mockLogin.mockClear();
  });

  it('renders email and password fields', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('renders submit button', () => {
    render(<LoginForm />);
    expect(screen.getByRole('button', { name: /masuk/i })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    render(<LoginForm />);
    await userEvent.click(screen.getByRole('button', { name: /masuk/i }));
    await waitFor(() => {
      expect(screen.getByText(/format email tidak valid/i)).toBeInTheDocument();
    });
  });

  it('shows validation error for short password', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByLabelText(/email/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), '123');
    await userEvent.click(screen.getByRole('button', { name: /masuk/i }));
    await waitFor(() => {
      expect(screen.getByText(/password minimal 8 karakter/i)).toBeInTheDocument();
    });
  });

  it('calls login with correct credentials on valid submit', async () => {
    render(<LoginForm />);
    await userEvent.type(screen.getByLabelText(/email/i), 'demo@nulingo.id');
    await userEvent.type(screen.getByLabelText(/password/i), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /masuk/i }));
    await waitFor(() => {
      // react-hook-form calls the handler with (data, event)
      expect(mockLogin).toHaveBeenCalledWith(
        { email: 'demo@nulingo.id', password: 'password123' },
        expect.anything(),
      );
    });
  });
});
