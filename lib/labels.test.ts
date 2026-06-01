import { describe, it, expect } from 'vitest'
import {
  friendlyEvent,
  friendlyStatus,
  friendlySeverity,
  EVENT_TYPE_LABELS,
  SEVERITY_LABELS,
  STATUS_LABELS,
  EVENT_ACTIONS,
} from './labels'
import type { EventType, EventSeverity } from './types'

describe('Label functions', () => {
  describe('friendlyEvent', () => {
    it('should return friendly label for pick-detected', () => {
      expect(friendlyEvent('pick-detected')).toBe('Item picked up')
    })

    it('should return friendly label for tailgating', () => {
      expect(friendlyEvent('tailgating')).toBe('Multiple people entered')
    })

    it('should return friendly label for pick-without-pay', () => {
      expect(friendlyEvent('pick-without-pay')).toBe('Possible theft')
    })

    it('should return the type itself if not found', () => {
      expect(friendlyEvent('unknown-type' as EventType)).toBe('unknown-type')
    })

    it('should handle all event types', () => {
      const allTypes: EventType[] = [
        'pick-detected',
        'tailgating',
        'pick-without-pay',
        'low-stock',
        'oos',
        'misplacement',
        'checkout-init',
        'walk-out',
        'payment-success',
        'payment-failover',
        'cart-tampering',
        'camera-offline',
        'camera-degraded',
      ]

      allTypes.forEach((type) => {
        const result = friendlyEvent(type)
        expect(result).toBe(EVENT_TYPE_LABELS[type])
      })
    })
  })

  describe('friendlyStatus', () => {
    it('should return friendly label for open', () => {
      expect(friendlyStatus('open')).toBe('Awaiting review')
    })

    it('should return friendly label for confirmed', () => {
      expect(friendlyStatus('confirmed')).toBe('Confirmed')
    })

    it('should return the status itself if not found', () => {
      expect(friendlyStatus('unknown-status')).toBe('unknown-status')
    })

    it('should handle all status types', () => {
      const statuses = Object.keys(STATUS_LABELS)
      statuses.forEach((status) => {
        const result = friendlyStatus(status)
        expect(result).toBe(STATUS_LABELS[status])
      })
    })
  })

  describe('friendlySeverity', () => {
    it('should return friendly label for info', () => {
      expect(friendlySeverity('info')).toBe('Normal')
    })

    it('should return friendly label for warning', () => {
      expect(friendlySeverity('warning')).toBe('Heads up')
    })

    it('should return friendly label for flagged', () => {
      expect(friendlySeverity('flagged')).toBe('Needs review')
    })

    it('should return friendly label for resolved', () => {
      expect(friendlySeverity('resolved')).toBe('Resolved')
    })

    it('should return the severity itself if not found', () => {
      expect(friendlySeverity('unknown' as EventSeverity)).toBe('unknown')
    })
  })

  describe('EVENT_ACTIONS', () => {
    it('should have actions for all event types', () => {
      const allTypes: EventType[] = [
        'pick-detected',
        'tailgating',
        'pick-without-pay',
        'low-stock',
        'oos',
        'misplacement',
        'checkout-init',
        'walk-out',
        'payment-success',
        'payment-failover',
        'cart-tampering',
        'camera-offline',
        'camera-degraded',
      ]

      allTypes.forEach((type) => {
        expect(EVENT_ACTIONS[type]).toBeDefined()
        expect(typeof EVENT_ACTIONS[type]).toBe('string')
      })
    })

    it('should have appropriate action verbs', () => {
      expect(EVENT_ACTIONS['pick-without-pay']).toBe('Review')
      expect(EVENT_ACTIONS['low-stock']).toBe('Restock')
      expect(EVENT_ACTIONS['camera-offline']).toBe('Inspect')
    })
  })
})
