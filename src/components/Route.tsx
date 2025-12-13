"use client"

import { useState, ChangeEvent } from 'react'
import { Pencil, Trash2, Plus, X, Save, MapPin, Truck } from 'lucide-react'

interface RouteData {
  id: string
  code: string
  location: string
  delivery: string
  route: string
}

export default function Route() {
  const [routes, setRoutes] = useState<RouteData[]>([
    {
      id: '1',
      code: 'RT001',
      location: 'Kuala Lumpur',
      delivery: 'Express',
      route: 'KL - Selangor - Putrajaya'
    },
    {
      id: '2',
      code: 'RT002',
      location: 'Penang',
      delivery: 'Standard',
      route: 'Penang - Kedah - Perlis'
    },
    {
      id: '3',
      code: 'RT003',
      location: 'Johor Bahru',
      delivery: 'Express',
      route: 'JB - Melaka - Seremban'
    }
  ])

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState<RouteData | null>(null)
  const [formData, setFormData] = useState<Omit<RouteData, 'id'>>({
    code: '',
    location: '',
    delivery: '',
    route: ''
  })

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleAddRoute = () => {
    if (!formData.code || !formData.location || !formData.delivery || !formData.route) {
      alert('Please fill in all fields')
      return
    }

    const newRoute: RouteData = {
      id: Date.now().toString(),
      ...formData
    }

    setRoutes([...routes, newRoute])
    resetForm()
  }

  const handleEditRoute = (route: RouteData) => {
    setEditingRoute(route)
    setFormData({
      code: route.code,
      location: route.location,
      delivery: route.delivery,
      route: route.route
    })
    setIsFormOpen(true)
  }

  const handleUpdateRoute = () => {
    if (!editingRoute) return

    if (!formData.code || !formData.location || !formData.delivery || !formData.route) {
      alert('Please fill in all fields')
      return
    }

    setRoutes(routes.map(r => 
      r.id === editingRoute.id 
        ? { ...r, ...formData }
        : r
    ))
    resetForm()
  }

  const handleDeleteRoute = (id: string) => {
    if (confirm('Are you sure you want to delete this route?')) {
      setRoutes(routes.filter(r => r.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      code: '',
      location: '',
      delivery: '',
      route: ''
    })
    setEditingRoute(null)
    setIsFormOpen(false)
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-6 transition-all duration-300 page-content">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold">Route Management</h1>
          <p className="text-muted-foreground mt-1">Manage delivery routes</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Add Route
        </button>
      </div>

      {/* Route Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {editingRoute ? 'Edit Route' : 'Add New Route'}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-muted rounded-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Code <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleInputChange}
                    placeholder="RT001"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Location <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Kuala Lumpur"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Delivery Type <span className="text-destructive">*</span>
                </label>
                <select
                  name="delivery"
                  value={formData.delivery}
                  onChange={handleSelectChange}
                  className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select delivery type</option>
                  <option value="Express">Express</option>
                  <option value="Standard">Standard</option>
                  <option value="Economy">Economy</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Route <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  name="route"
                  value={formData.route}
                  onChange={handleInputChange}
                  placeholder="City A - City B - City C"
                  className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={editingRoute ? handleUpdateRoute : handleAddRoute}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  <Save className="h-4 w-4" />
                  {editingRoute ? 'Update Route' : 'Add Route'}
                </button>
                <button
                  onClick={resetForm}
                  className="px-4 py-2 rounded-md border border-input font-medium hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Routes Table */}
      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">No</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Code</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Location</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Delivery</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Route</th>
                <th className="px-4 py-3 text-center text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {routes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                    No routes yet. Add your first route!
                  </td>
                </tr>
              ) : (
                routes.map((route, index) => (
                  <tr key={route.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-sm">{index + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                          <Truck className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{route.code}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{route.location}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        route.delivery === 'Express' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : route.delivery === 'Standard'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                      }`}>
                        {route.delivery}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{route.route}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditRoute(route)}
                          className="p-2 hover:bg-muted rounded-md transition-colors group"
                          title="Edit route"
                        >
                          <Pencil className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                        </button>
                        <button
                          onClick={() => handleDeleteRoute(route.id)}
                          className="p-2 hover:bg-muted rounded-md transition-colors group"
                          title="Delete route"
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground group-hover:text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
