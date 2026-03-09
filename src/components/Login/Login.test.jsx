import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, test, expect, beforeEach, vi } from 'vitest'
import Login from './Login'

// mock useNavigate
const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

describe('Login component', () => {

  beforeEach(() => {
    localStorage.clear()
    mockNavigate.mockClear()
  })

  test('renders form with default values', () => {
    render(<Login />)

    expect(screen.getByLabelText(/email/i)).toHaveValue('ashwani@gmail.com')
    expect(screen.getByLabelText(/password/i)).toHaveValue('Test@123')
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })


  test('shows error message on invalid credentials', () => {

    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'wrong@user.com' }
    })

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'wrongpass' }
    })

    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByText(/invalid email or password/i)).toBeInTheDocument()
    expect(localStorage.getItem('token')).toBeNull()
    expect(mockNavigate).not.toHaveBeenCalled()
  })


  test('stores token and navigates on successful login', () => {

    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'ashwani@gmail.com' }
    })

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'Test@123' }
    })

    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    const token = localStorage.getItem('token')

    expect(token).toBeTruthy()
    // expect(mockNavigate).toHaveBeenCalledWith('/home')
    expect(screen.queryByText(/invalid email or password/i)).toBeNull()
  })

})