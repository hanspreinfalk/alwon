import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useIsMobile } from './use-mobile'

describe('useIsMobile hook', () => {
  let matchMediaMock: any

  beforeEach(() => {
    matchMediaMock = vi.fn()
    window.matchMedia = matchMediaMock
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should return false for desktop width', () => {
    const listeners: Array<(e: any) => void> = []

    matchMediaMock.mockReturnValue({
      matches: false,
      addEventListener: (event: string, listener: (e: any) => void) => {
        listeners.push(listener)
      },
      removeEventListener: vi.fn(),
    })

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })

  it('should return true for mobile width', () => {
    const listeners: Array<(e: any) => void> = []

    matchMediaMock.mockReturnValue({
      matches: true,
      addEventListener: (event: string, listener: (e: any) => void) => {
        listeners.push(listener)
      },
      removeEventListener: vi.fn(),
    })

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 600,
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it('should update when window is resized', () => {
    const listeners: Array<(e: any) => void> = []

    matchMediaMock.mockReturnValue({
      matches: false,
      addEventListener: (event: string, listener: (e: any) => void) => {
        listeners.push(listener)
      },
      removeEventListener: vi.fn(),
    })

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)

    // Simulate resize to mobile
    act(() => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 600,
      })
      listeners.forEach(listener => listener({ matches: true }))
    })

    expect(result.current).toBe(true)
  })

  it('should clean up event listeners on unmount', () => {
    const removeEventListener = vi.fn()

    matchMediaMock.mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener,
    })

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    const { unmount } = renderHook(() => useIsMobile())
    unmount()

    expect(removeEventListener).toHaveBeenCalled()
  })

  it('should use 768px as mobile breakpoint', () => {
    const listeners: Array<(e: any) => void> = []

    matchMediaMock.mockReturnValue({
      matches: false,
      addEventListener: (event: string, listener: (e: any) => void) => {
        listeners.push(listener)
      },
      removeEventListener: vi.fn(),
    })

    // Test at exactly 767px (mobile)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 767,
    })

    const { result: result1 } = renderHook(() => useIsMobile())
    expect(result1.current).toBe(true)

    // Test at exactly 768px (desktop)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    })

    const { result: result2 } = renderHook(() => useIsMobile())
    expect(result2.current).toBe(false)
  })
})
