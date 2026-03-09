import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, test, expect, beforeEach, vi } from 'vitest'
import VirtualList from './Products'

// Mock the react-window List component
vi.mock('react-window', () => ({
  List: ({ rowCount, rowHeight, rowComponent: Row, rowProps, style }: any) => (
    <div data-testid="virtual-list" style={style}>
      {Array.from({ length: Math.min(rowCount, 10) }).map((_, index) => (
        <Row
          key={index}
          index={index}
          style={{ height: rowHeight }}
          data={rowProps.data}
        />
      ))}
    </div>
  )
}))

// Mock fetch
global.fetch = vi.fn()

describe('Products/VirtualList Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders loading state initially', async () => {
    ;(global.fetch as any).mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 1000))
    )

    render(<VirtualList />)
    expect(screen.getByText('Loading users from API...')).toBeInTheDocument()
    
  })

  test('fetches and displays users data successfully', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031',
        company: { name: 'Romaguera-Crona' }
      },
      {
        id: 2,
        name: 'Ervin Howell',
        email: 'Shanna@melissa.tv',
        phone: '010-692-6593',
        company: { name: 'Deckow-Crist' }
      }
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<VirtualList />)

    await waitFor(() => {
      expect(screen.getByText('Real API - Virtual Scrolling')).toBeInTheDocument()
    })

    expect(screen.getByText('JSONPlaceholder API')).toBeInTheDocument()
  })

  test('displays total user count', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031',
        company: { name: 'Romaguera-Crona' }
      }
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<VirtualList />)

    await waitFor(() => {
      expect(screen.getByText(/Total Users:/)).toBeInTheDocument()
    })
  })

  test('handles fetch errors gracefully', async () => {
    ;(global.fetch as any).mockRejectedValueOnce(new Error('Network error'))

    render(<VirtualList />)

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch data')).toBeInTheDocument()
    })
  })

  test('displays user information in rows', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031',
        company: { name: 'Romaguera-Crona' }
      }
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<VirtualList />)

    await waitFor(() => {
      const userNames = screen.getAllByText('Leanne Graham')
      expect(userNames.length).toBeGreaterThan(0)
      expect(screen.getAllByText('Sincere@april.biz').length).toBeGreaterThan(0)
      expect(screen.getAllByText('1-770-736-8031').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Romaguera-Crona').length).toBeGreaterThan(0)
    })
  })

  test('renders virtual list with correct structure', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031',
        company: { name: 'Romaguera-Crona' }
      }
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<VirtualList />)

    await waitFor(() => {
      const virtualList = screen.getByTestId('virtual-list')
      expect(virtualList).toBeInTheDocument()
      expect(virtualList).toHaveStyle({ height: '600px', width: '100%' })
    })
  })

  test('duplicates data to create large dataset', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031',
        company: { name: 'Romaguera-Crona' }
      }
    ]

    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<VirtualList />)

    await waitFor(() => {
      // With 1 user duplicated 1000 times, total should be 1000
      const totalUsersText = screen.getByText(/Total Users:/)
      expect(totalUsersText.textContent).toContain('1,000')
    })
  })

  test('calls fetch with correct URL', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      json: async () => []
    })

    render(<VirtualList />)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/users'
      )
    })
  })
})
