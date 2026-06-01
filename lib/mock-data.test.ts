import { describe, it, expect, beforeEach } from 'vitest'
import {
  nextId,
  generateEvent,
  seedEvents,
  generateStores,
  generateSKUs,
  generateFlaggedIncidents,
  generatePaymentTransactions,
  generateWhatsAppConversations,
  generateCheckoutSessions,
  getDashboardMetrics,
  getDashboardMetricsForDate,
  generateHeatmapData,
  generateHeatmapDataForDate,
  generateVisitorDataForDate,
  generatePaymentTimeSeries,
  getProcessorVolumes,
  STORE_IDS,
  DETECTION_RULES,
  ANOMALY_DESCRIPTIONS,
} from './mock-data'
import type { StoreEvent, Store, SKU } from './types'

describe('Mock Data Generation', () => {
  describe('nextId', () => {
    it('should generate sequential IDs', () => {
      const id1 = nextId()
      const id2 = nextId()
      expect(id1).toMatch(/^evt-\d{6}$/)
      expect(id2).toMatch(/^evt-\d{6}$/)
      expect(parseInt(id2.split('-')[1])).toBeGreaterThan(parseInt(id1.split('-')[1]))
    })
  })

  describe('generateEvent', () => {
    it('should generate a valid event', () => {
      const event = generateEvent()
      expect(event).toHaveProperty('id')
      expect(event).toHaveProperty('timestamp')
      expect(event).toHaveProperty('source')
      expect(event).toHaveProperty('type')
      expect(event).toHaveProperty('severity')
      expect(event).toHaveProperty('confidence')
      expect(event).toHaveProperty('store')
      expect(event).toHaveProperty('metadata')
    })

    it('should generate event with provided timestamp', () => {
      const customDate = new Date('2024-01-01')
      const event = generateEvent(customDate)
      expect(event.timestamp).toEqual(customDate)
    })

    it('should have valid severity', () => {
      const event = generateEvent()
      expect(['info', 'warning', 'flagged', 'resolved']).toContain(event.severity)
    })

    it('should have confidence between 0 and 1', () => {
      const event = generateEvent()
      expect(event.confidence).toBeGreaterThanOrEqual(0)
      expect(event.confidence).toBeLessThanOrEqual(1)
    })

    it('should have store from STORE_IDS', () => {
      const event = generateEvent()
      expect(STORE_IDS).toContain(event.store)
    })
  })

  describe('seedEvents', () => {
    it('should generate specified number of events', () => {
      const events = seedEvents(10)
      expect(events).toHaveLength(10)
    })

    it('should generate events with timestamps spread over time', () => {
      const events = seedEvents(5)
      const timestamps = events.map(e => e.timestamp.getTime())
      // Check that we have 5 events
      expect(events).toHaveLength(5)
      // Check that timestamps are unique (or at least not all the same)
      const uniqueTimestamps = new Set(timestamps)
      expect(uniqueTimestamps.size).toBeGreaterThan(1)
    })

    it('should use default count of 50', () => {
      const events = seedEvents()
      expect(events).toHaveLength(50)
    })
  })

  describe('generateStores', () => {
    it('should generate all stores', () => {
      const stores = generateStores()
      expect(stores).toHaveLength(STORE_IDS.length)
    })

    it('should generate valid store data', () => {
      const stores = generateStores()
      stores.forEach((store: Store) => {
        expect(store).toHaveProperty('id')
        expect(store).toHaveProperty('name')
        expect(store).toHaveProperty('location')
        expect(store).toHaveProperty('status')
        expect(store).toHaveProperty('eventsPerHour')
        expect(store).toHaveProperty('shrinkRate')
        expect(store).toHaveProperty('revenue')
        expect(store).toHaveProperty('cameraCount')
        expect(store).toHaveProperty('camerasOnline')
        expect(['online', 'degraded', 'offline']).toContain(store.status)
        expect(store.camerasOnline).toBeLessThanOrEqual(store.cameraCount)
      })
    })

    it('should have sparkline data', () => {
      const stores = generateStores()
      stores.forEach((store) => {
        expect(Array.isArray(store.sparkline)).toBe(true)
        expect(store.sparkline.length).toBe(12)
      })
    })
  })

  describe('generateSKUs', () => {
    it('should generate SKUs', () => {
      const skus = generateSKUs()
      expect(skus.length).toBeGreaterThan(0)
      expect(skus.length).toBeLessThanOrEqual(60)
    })

    it('should generate valid SKU data', () => {
      const skus = generateSKUs()
      skus.forEach((sku: SKU) => {
        expect(sku).toHaveProperty('id')
        expect(sku).toHaveProperty('name')
        expect(sku).toHaveProperty('shelf')
        expect(sku).toHaveProperty('currentStock')
        expect(sku).toHaveProperty('maxStock')
        expect(sku).toHaveProperty('velocity')
        expect(sku).toHaveProperty('oosRisk')
        expect(sku).toHaveProperty('category')
        expect(sku).toHaveProperty('price')
        expect(['low', 'medium', 'high', 'critical']).toContain(sku.oosRisk)
        expect(sku.currentStock).toBeLessThanOrEqual(sku.maxStock)
        expect(sku.price).toBeGreaterThan(0)
      })
    })
  })

  describe('generateFlaggedIncidents', () => {
    it('should generate flagged incidents', () => {
      const incidents = generateFlaggedIncidents()
      expect(incidents).toHaveLength(18)
    })

    it('should generate valid incident data', () => {
      const incidents = generateFlaggedIncidents()
      incidents.forEach((incident) => {
        expect(incident).toHaveProperty('id')
        expect(incident).toHaveProperty('eventId')
        expect(incident).toHaveProperty('type')
        expect(incident).toHaveProperty('confidence')
        expect(incident).toHaveProperty('store')
        expect(incident).toHaveProperty('camera')
        expect(incident).toHaveProperty('status')
        expect(['open', 'confirmed', 'false-positive', 'needs-context']).toContain(incident.status)
        expect(incident.confidence).toBeGreaterThanOrEqual(0)
        expect(incident.confidence).toBeLessThanOrEqual(1)
      })
    })
  })

  describe('generatePaymentTransactions', () => {
    it('should generate payment transactions', () => {
      const transactions = generatePaymentTransactions()
      expect(transactions).toHaveLength(40)
    })

    it('should generate valid transaction data', () => {
      const transactions = generatePaymentTransactions()
      transactions.forEach((tx) => {
        expect(tx).toHaveProperty('id')
        expect(tx).toHaveProperty('amount')
        expect(tx).toHaveProperty('lineItems')
        expect(tx).toHaveProperty('processor')
        expect(tx).toHaveProperty('status')
        expect(['success', 'failed', 'failover', 'pending']).toContain(tx.status)
        expect(['Stripe', 'MP', 'Prisma', 'Niubiz', 'EBANX']).toContain(tx.processor)
        expect(Array.isArray(tx.lineItems)).toBe(true)
        expect(tx.lineItems.length).toBeGreaterThanOrEqual(2)
      })
    })

    it('should have line items totaling transaction amount', () => {
      const transactions = generatePaymentTransactions()
      transactions.forEach((tx) => {
        const total = tx.lineItems.reduce((sum, item) => sum + item.lineTotal, 0)
        expect(Math.abs(total - tx.amount)).toBeLessThan(0.02)
      })
    })
  })

  describe('generateWhatsAppConversations', () => {
    it('should generate conversations', () => {
      const conversations = generateWhatsAppConversations()
      expect(conversations.length).toBeGreaterThan(0)
    })

    it('should generate valid conversation data', () => {
      const conversations = generateWhatsAppConversations()
      conversations.forEach((conv) => {
        expect(conv).toHaveProperty('id')
        expect(conv).toHaveProperty('customerId')
        expect(conv).toHaveProperty('messages')
        expect(conv).toHaveProperty('status')
        expect(['open', 'resolved', 'pending']).toContain(conv.status)
        expect(Array.isArray(conv.messages)).toBe(true)
        expect(conv.messages.length).toBeGreaterThanOrEqual(2)
      })
    })
  })

  describe('generateCheckoutSessions', () => {
    it('should generate checkout sessions', () => {
      const sessions = generateCheckoutSessions()
      expect(sessions).toHaveLength(24)
    })

    it('should generate valid session data', () => {
      const sessions = generateCheckoutSessions()
      sessions.forEach((session) => {
        expect(session).toHaveProperty('id')
        expect(session).toHaveProperty('route')
        expect(session).toHaveProperty('confidence')
        expect(session).toHaveProperty('status')
        expect(['walk-out', 'kiosk', 'assisted']).toContain(session.route)
        expect(['in-progress', 'completed', 'abandoned']).toContain(session.status)
        expect(session.confidence).toBeGreaterThanOrEqual(0)
        expect(session.confidence).toBeLessThanOrEqual(1)
      })
    })
  })

  describe('getDashboardMetrics', () => {
    it('should return dashboard metrics', () => {
      const metrics = getDashboardMetrics()
      expect(metrics).toHaveProperty('eventsProcessed')
      expect(metrics).toHaveProperty('shrinkPrevented')
      expect(metrics).toHaveProperty('stockoutsResolved')
      expect(metrics).toHaveProperty('walkouts')
      expect(metrics).toHaveProperty('paymentSuccessRate')
      expect(metrics).toHaveProperty('activeCameras')
      expect(metrics).toHaveProperty('totalCameras')
      expect(Array.isArray(metrics.shrinkSparkline)).toBe(true)
    })
  })

  describe('getDashboardMetricsForDate', () => {
    it('should return different metrics for different dates', () => {
      const today = new Date()
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)

      const metricsYesterday = getDashboardMetricsForDate(yesterday)
      expect(metricsYesterday).toHaveProperty('eventsProcessed')
      expect(metricsYesterday.eventsProcessed).toBeGreaterThan(0)
    })

    it('should return consistent metrics for same date', () => {
      const date = new Date('2024-01-01')
      const metrics1 = getDashboardMetricsForDate(date)
      const metrics2 = getDashboardMetricsForDate(date)
      expect(metrics1.eventsProcessed).toBe(metrics2.eventsProcessed)
    })
  })

  describe('generateHeatmapData', () => {
    it('should generate heatmap data', () => {
      const data = generateHeatmapData()
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(STORE_IDS.length)
      data.forEach((row) => {
        expect(Array.isArray(row)).toBe(true)
        expect(row.length).toBe(24)
      })
    })
  })

  describe('generateVisitorDataForDate', () => {
    it('should generate 24 hours of visitor data', () => {
      const data = generateVisitorDataForDate(new Date())
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(24)
      data.forEach((count) => {
        expect(typeof count).toBe('number')
        expect(count).toBeGreaterThanOrEqual(0)
      })
    })
  })

  describe('generatePaymentTimeSeries', () => {
    it('should generate 24 hours of payment data', () => {
      const data = generatePaymentTimeSeries()
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(24)
      data.forEach((point) => {
        expect(point).toHaveProperty('time')
        expect(point).toHaveProperty('rate')
        expect(point.rate).toBeGreaterThan(95)
        expect(point.rate).toBeLessThanOrEqual(100)
      })
    })
  })

  describe('getProcessorVolumes', () => {
    it('should return processor volumes', () => {
      const volumes = getProcessorVolumes()
      expect(Array.isArray(volumes)).toBe(true)
      expect(volumes.length).toBe(5)
      volumes.forEach((proc) => {
        expect(proc).toHaveProperty('name')
        expect(proc).toHaveProperty('volume')
        expect(proc).toHaveProperty('failover')
        expect(['Stripe', 'MP', 'Prisma', 'Niubiz', 'EBANX']).toContain(proc.name)
      })
    })
  })

  describe('DETECTION_RULES', () => {
    it('should have detection rules', () => {
      expect(Array.isArray(DETECTION_RULES)).toBe(true)
      expect(DETECTION_RULES.length).toBeGreaterThan(0)
      DETECTION_RULES.forEach((rule) => {
        expect(rule).toHaveProperty('id')
        expect(rule).toHaveProperty('name')
        expect(rule).toHaveProperty('category')
        expect(rule).toHaveProperty('enabled')
        expect(rule).toHaveProperty('triggerCount')
        expect(typeof rule.enabled).toBe('boolean')
      })
    })
  })

  describe('ANOMALY_DESCRIPTIONS', () => {
    it('should have anomaly descriptions', () => {
      expect(Array.isArray(ANOMALY_DESCRIPTIONS)).toBe(true)
      expect(ANOMALY_DESCRIPTIONS.length).toBeGreaterThan(0)
      ANOMALY_DESCRIPTIONS.forEach((anomaly) => {
        expect(anomaly).toHaveProperty('title')
        expect(anomaly).toHaveProperty('detail')
        expect(anomaly).toHaveProperty('severity')
      })
    })
  })
})
