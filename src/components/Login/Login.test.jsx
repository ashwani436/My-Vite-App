import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';

// mock useNavigate from react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Login component', () => {
  beforeEach(() => {
    // clear localStorage and mocks between tests
    localStorage.clear();
    mockNavigate.mockClear();
  });

  test('renders form with default values', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    expect(screen.getByLabelText(/email/i)).toHaveValue('ashwani@gmail.com');
    expect(screen.getByLabelText(/password/i)).toHaveValue('Test@123');
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  test('shows error message on invalid credentials', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'wrong@user.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'wrongpass' },
    });

    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    expect(screen.getByText(/invalid email or password/i)).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBeNull();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  test('stores token and navigates on successful login', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    // confirm initial form values
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    fireEvent.change(emailInput, {
      target: { value: 'ashwani@gmail.com' },
    });
    fireEvent.change(passwordInput, {
      target: { value: 'Test@123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    // token should be set in localStorage
    const token = localStorage.getItem('token');
    expect(token).toBeTruthy();

    // navigate should have been called with /home
    expect(mockNavigate).toHaveBeenCalledWith('/home');

    // no error message should be visible
    expect(screen.queryByText(/invalid email or password/i)).toBeNull();
  });
});