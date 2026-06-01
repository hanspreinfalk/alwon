import { describe, it, expect } from 'vitest'
import { generateAIResponse } from './ai-responses'

describe('AI Response Generator', () => {
  describe('generateAIResponse', () => {
    it('should respond to shrink-related queries', () => {
      const response = generateAIResponse('What is our shrink rate?')
      expect(response).toContain('shrink')
      expect(response).toContain('%')
    })

    it('should respond to loss prevention queries', () => {
      const response = generateAIResponse('Tell me about theft')
      expect(response).toContain('shrink')
      expect(response.toLowerCase()).toMatch(/incident|shrink|theft/)
    })

    it('should respond to inventory queries', () => {
      const response = generateAIResponse('How is our inventory?')
      expect(response).toContain('Inventory')
      expect(response).toMatch(/SKU|stock/i)
    })

    it('should respond to stock queries', () => {
      const response = generateAIResponse('What items are out of stock?')
      expect(response).toMatch(/stock|oos|inventory/i)
    })

    it('should respond to payment queries', () => {
      const response = generateAIResponse('How are payments doing?')
      expect(response).toContain('Payment')
      expect(response).toMatch(/success rate|failover|PSP/i)
    })

    it('should respond to store queries', () => {
      const response = generateAIResponse('Tell me about our stores')
      expect(response).toMatch(/store/i)
      expect(response).toMatch(/LIMA-03|MEX-CDMX-12/i)
    })

    it('should respond to camera queries', () => {
      const response = generateAIResponse('What is the camera status?')
      expect(response).toContain('camera')
      expect(response).toMatch(/online|offline/i)
    })

    it('should respond to checkout queries', () => {
      const response = generateAIResponse('Tell me about checkouts')
      expect(response).toContain('Checkout')
      expect(response).toMatch(/walk-out|kiosk/i)
    })

    it('should respond to event queries', () => {
      const response = generateAIResponse('What events have occurred?')
      expect(response).toMatch(/event|alert/i)
      expect(response).toContain('processed')
    })

    it('should respond to WhatsApp queries', () => {
      const response = generateAIResponse('Check WhatsApp messages')
      expect(response).toContain('WhatsApp')
      expect(response).toMatch(/conversation|customer|message/i)
    })

    it('should respond to revenue queries', () => {
      const response = generateAIResponse('What is our revenue?')
      expect(response).toMatch(/revenue|sales/i)
      expect(response).toContain('$')
    })

    it('should respond to settings queries', () => {
      const response = generateAIResponse('Show me the detection rules')
      expect(response).toMatch(/rule|detection|threshold/i)
      expect(response).toContain('enabled')
    })

    it('should respond to help queries', () => {
      const response = generateAIResponse('What can you do?')
      expect(response).toContain('Alwon AI')
      expect(response).toMatch(/help|capabilities/i)
    })

    it('should respond to greetings', () => {
      const response = generateAIResponse('Hello')
      expect(response).toMatch(/Good morning|Good afternoon|Good evening/i)
      expect(response).toContain('events')
    })

    it('should provide fallback for unknown queries', () => {
      const response = generateAIResponse('xyzabc123')
      expect(response).toContain('understand')
      expect(response).toContain('stores')
    })

    it('should handle empty strings', () => {
      const response = generateAIResponse('')
      expect(typeof response).toBe('string')
      expect(response.length).toBeGreaterThan(0)
    })

    it('should handle case-insensitive queries', () => {
      const response1 = generateAIResponse('SHRINK')
      const response2 = generateAIResponse('shrink')
      expect(response1).toContain('shrink')
      expect(response2).toContain('shrink')
    })

    it('should respond to specific store queries', () => {
      const response = generateAIResponse('Tell me about LIMA-03')
      expect(response).toContain('LIMA-03')
      expect(response).toMatch(/managed by|manager/i)
    })
  })
})
