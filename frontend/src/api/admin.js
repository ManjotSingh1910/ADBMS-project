import api from './axios'

export const getStats = () =>
  api.get('/admin/stats')

export const getUsers = () =>
  api.get('/admin/users')

export const deleteUser = (id) =>
  api.delete(`/admin/users/${id}`)

export const updateUserRole = (id, roleName) =>
  api.put(`/admin/users/${id}/role`, null, { params: { roleName } })

export const createVehicle = (data) =>
  api.post('/admin/vehicles', data)

export const updateVehicle = (id, data) =>
  api.put(`/admin/vehicles/${id}`, data)

export const deleteVehicle = (id) =>
  api.delete(`/admin/vehicles/${id}`)

export const getAllBookings = () =>
  api.get('/admin/bookings')

export const updateBookingStatus = (id, status) =>
  api.put(`/admin/bookings/${id}/status`, null, { params: { status } })
