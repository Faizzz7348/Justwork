"use client"

import { useState, ChangeEvent } from 'react'
import { Pencil, Trash2, Plus, X, Mail, Phone, MapPin, Building, Save, Power, Info, Search, User as UserIcon } from 'lucide-react'

interface Contact {
  id: string
  name: string
  email: string
  phone: string
  company: string
  address: string
  isActive: boolean
}

interface ContactProps {
  editMode: boolean
}

export default function Contact({ editMode }: ContactProps) {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'Ahmad Faiz',
      email: 'faiz@example.com',
      phone: '+60 12-345 6789',
      company: 'Tech Solutions',
      address: 'Kuala Lumpur, Malaysia',
      isActive: true
    },
    {
      id: '2',
      name: 'Sarah Lee',
      email: 'sarah@example.com',
      phone: '+60 12-987 6543',
      company: 'Digital Agency',
      address: 'Penang, Malaysia',
      isActive: true
    },
    {
      id: '3',
      name: 'Rajesh Kumar',
      email: 'rajesh.k@yahoo.com',
      phone: '+60 13-456 7890',
      company: 'Creative Studios',
      address: 'Subang Jaya, Malaysia',
      isActive: false
    }
  ])

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState<Omit<Contact, 'id'>>({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    isActive: true
  })

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery) ||
    contact.company.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleAddContact = () => {
    if (!formData.name || !formData.email) {
      alert('Please fill in at least name and email')
      return
    }

    const newContact: Contact = {
      id: Date.now().toString(),
      ...formData
    }

    setContacts([...contacts, newContact])
    resetForm()
  }

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact)
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company,
      address: contact.address,
      isActive: contact.isActive
    })
    setIsFormOpen(true)
  }

  const handleUpdateContact = () => {
    if (!editingContact) return

    if (!formData.name || !formData.email) {
      alert('Please fill in at least name and email')
      return
    }

    setContacts(contacts.map(c => 
      c.id === editingContact.id 
        ? { ...c, ...formData }
        : c
    ))
    resetForm()
  }

  const handleDeleteContact = (id: string) => {
    if (confirm('Are you sure you want to delete this contact?')) {
      setContacts(contacts.filter(c => c.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      address: '',
      isActive: true
    })
    setEditingContact(null)
    setIsFormOpen(false)
  }

  const handleTogglePower = (id: string) => {
    setContacts(contacts.map(c => 
      c.id === id ? { ...c, isActive: !c.isActive } : c
    ))
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-6 transition-all duration-300 page-content">
      {/* Header with Search and Add Button */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search contacts by name, email, phone or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          Add Contact
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Contacts</p>
              <h3 className="text-3xl font-bold mt-2">{contacts.length}</h3>
            </div>
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <UserIcon className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Contacts</p>
              <h3 className="text-3xl font-bold mt-2">{contacts.filter(c => c.isActive).length}</h3>
            </div>
            <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Power className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Found</p>
              <h3 className="text-3xl font-bold mt-2">{filteredContacts.length}</h3>
            </div>
            <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Contact List */}
      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Contact List</h2>
        </div>
        
        {filteredContacts.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-muted-foreground text-lg">
              {contacts.length === 0 ? 'No contacts yet. Add your first contact!' : 'No contacts found. Try a different search.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="p-6 hover:bg-muted/50 transition-colors flex items-center gap-4"
              >
                {/* Avatar */}
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center font-semibold flex-shrink-0">
                  {getInitials(contact.name)}
                </div>

                {/* Contact Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg">{contact.name}</h3>
                  {contact.company && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Building className="h-3 w-3" />
                      {contact.company}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                    <div className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span>{contact.phone}</span>
                    </div>
                    {contact.address && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{contact.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleTogglePower(contact.id)}
                    className={`p-2 rounded-md transition-colors group ${
                      contact.isActive 
                        ? 'hover:bg-green-100 dark:hover:bg-green-900/30' 
                        : 'hover:bg-red-100 dark:hover:bg-red-900/30'
                    }`}
                    title={contact.isActive ? 'Disable contact' : 'Enable contact'}
                  >
                    <Power className={`h-4 w-4 ${
                      contact.isActive 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`} />
                  </button>
                  {editMode && (
                    <button
                      onClick={() => handleEditContact(contact)}
                      className="p-2 hover:bg-muted rounded-md transition-colors group"
                      title="Edit contact"
                    >
                      <Pencil className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    </button>
                  )}
                  <div className="relative group/info">
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    <div className="absolute bottom-full right-0 transform mb-2 hidden group-hover/info:block z-10">
                      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs rounded-md py-2 px-3 whitespace-nowrap">
                        Status: {contact.isActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    className="p-2 hover:bg-muted rounded-md transition-colors group"
                    title="Delete contact"
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground group-hover:text-destructive" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {editingContact ? 'Edit Contact' : 'Add New Contact'}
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
                    Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+60 12-345 6789"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company Name"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="City, Country"
                  className="w-full px-3 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={editingContact ? handleUpdateContact : handleAddContact}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  <Save className="h-4 w-4" />
                  {editingContact ? 'Update Contact' : 'Add Contact'}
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
    </div>
  )
}
