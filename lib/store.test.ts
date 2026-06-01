import { describe, it, expect, beforeEach } from 'vitest'
import { useEventStore, useFilterStore, useStoreSelection } from './store'
import { generateEvent } from './mock-data'

describe('Zustand stores', () => {
  describe('useEventStore', () => {
    beforeEach(() => {
      // Reset store state before each test
      useEventStore.setState({
        events: [],
        paused: false,
        selectedEventId: null,
      })
    })

    it('should have initial state', () => {
      const state = useEventStore.getState()
      expect(state).toHaveProperty('events')
      expect(state).toHaveProperty('paused')
      expect(state).toHaveProperty('selectedEventId')
      expect(state.paused).toBe(false)
      expect(state.selectedEventId).toBe(null)
    })

    it('should add an event', () => {
      const event = generateEvent()
      useEventStore.getState().addEvent(event)
      const state = useEventStore.getState()
      expect(state.events).toHaveLength(1)
      expect(state.events[0]).toEqual(event)
    })

    it('should add events to the beginning of the array', () => {
      const event1 = generateEvent()
      const event2 = generateEvent()
      useEventStore.getState().addEvent(event1)
      useEventStore.getState().addEvent(event2)
      const state = useEventStore.getState()
      expect(state.events[0]).toEqual(event2)
      expect(state.events[1]).toEqual(event1)
    })

    it('should limit events to MAX_BUFFER (500)', () => {
      const initialEvents = Array.from({ length: 500 }, () => generateEvent())
      useEventStore.setState({ events: initialEvents })

      const newEvent = generateEvent()
      useEventStore.getState().addEvent(newEvent)

      const state = useEventStore.getState()
      expect(state.events).toHaveLength(500)
      expect(state.events[0]).toEqual(newEvent)
    })

    it('should pause stream', () => {
      useEventStore.getState().pauseStream()
      expect(useEventStore.getState().paused).toBe(true)
    })

    it('should resume stream', () => {
      useEventStore.getState().pauseStream()
      useEventStore.getState().resumeStream()
      expect(useEventStore.getState().paused).toBe(false)
    })

    it('should select an event', () => {
      useEventStore.getState().selectEvent('evt-001')
      expect(useEventStore.getState().selectedEventId).toBe('evt-001')
    })

    it('should deselect an event', () => {
      useEventStore.getState().selectEvent('evt-001')
      useEventStore.getState().selectEvent(null)
      expect(useEventStore.getState().selectedEventId).toBe(null)
    })
  })

  describe('useFilterStore', () => {
    beforeEach(() => {
      useFilterStore.setState({
        categories: [],
        severities: [],
        search: '',
      })
    })

    it('should have initial state', () => {
      const state = useFilterStore.getState()
      expect(state.categories).toEqual([])
      expect(state.severities).toEqual([])
      expect(state.search).toBe('')
    })

    it('should set categories', () => {
      useFilterStore.getState().setCategories(['category1', 'category2'])
      expect(useFilterStore.getState().categories).toEqual(['category1', 'category2'])
    })

    it('should set severities', () => {
      useFilterStore.getState().setSeverities(['info', 'warning'])
      expect(useFilterStore.getState().severities).toEqual(['info', 'warning'])
    })

    it('should set search query', () => {
      useFilterStore.getState().setSearch('test query')
      expect(useFilterStore.getState().search).toBe('test query')
    })

    it('should update filters independently', () => {
      useFilterStore.getState().setCategories(['cat1'])
      useFilterStore.getState().setSeverities(['info'])
      useFilterStore.getState().setSearch('query')

      const state = useFilterStore.getState()
      expect(state.categories).toEqual(['cat1'])
      expect(state.severities).toEqual(['info'])
      expect(state.search).toBe('query')
    })
  })

  describe('useStoreSelection', () => {
    beforeEach(() => {
      useStoreSelection.setState({
        selectedStore: 'LIMA-03',
      })
    })

    it('should have initial state with default store', () => {
      const state = useStoreSelection.getState()
      expect(state.selectedStore).toBe('LIMA-03')
    })

    it('should set selected store', () => {
      useStoreSelection.getState().setStore('MEX-CDMX-12')
      expect(useStoreSelection.getState().selectedStore).toBe('MEX-CDMX-12')
    })

    it('should update selected store multiple times', () => {
      useStoreSelection.getState().setStore('BOG-NORTE-04')
      expect(useStoreSelection.getState().selectedStore).toBe('BOG-NORTE-04')

      useStoreSelection.getState().setStore('SCL-PROV-07')
      expect(useStoreSelection.getState().selectedStore).toBe('SCL-PROV-07')
    })
  })
})
