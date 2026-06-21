import api from './axios'

export const processPayment = (bookingId, data) =>
  api.post(`/payments/${bookingId}`, data)

export const getPayment = (bookingId) =>
  api.get(`/payments/booking/${bookingId}`)
