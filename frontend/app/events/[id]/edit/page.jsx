'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'
import api from '@/lib/api'
import { getUser } from '@/lib/auth'

export default function EditEventPage() {
  const { id } = useParams()
  const router = useRouter()
  const user = getUser()
  const [form, setForm] = useState({
    title: '', description: '', date: '', location: '', eventType: '', guestCount: '', coverImage: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/api/events/${id}`)
        const event = res.data

        if (event.ownerId !== user?.id) {
          router.push(`/events/${id}`)
          return
        }

        setForm({
          title: event.title || '',
          description: event.description || '',
          date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
          location: event.location || '',
          eventType: event.eventType || '',
          guestCount: event.guestCount || '',
          coverImage: event.coverImage || ''
        })
      } catch {
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => setForm(prev => ({ ...prev, coverImage: e.target.result }))
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.title) return setError('Title is required')
    setSaving(true)
    try {
      await api.put(`/api/events/${id}`, form)
      router.push(`/events/${id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#2563FF] border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Edit Event" />

        <main className="flex-1 p-10">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl border border-[#EEF1F6] p-8">
              <h2 className="text-lg font-bold text-[#111827] mb-6">Edit Event Details</h2>

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3 mb-5">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Event Title</label>
                  <input
                    type="text" name="title" value={form.title} onChange={handleChange} required
                    className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Description</label>
                  <textarea
                    name="description" value={form.description} onChange={handleChange} rows={3}
                    className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#344054] mb-1.5">Date</label>
                    <input
                      type="date" name="date" value={form.date} onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#344054] mb-1.5">Location</label>
                    <input
                      type="text" name="location" value={form.location} onChange={handleChange}
                      placeholder="City or venue"
                      className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#344054] mb-1.5">Event Type</label>
                    <input
                      type="text" name="eventType" value={form.eventType} onChange={handleChange}
                      placeholder="Wedding, Birthday..."
                      list="eventTypesList"
                      className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                    />
                    <datalist id="eventTypesList">
                      {['Wedding', 'Birthday', 'Baby Shower', 'Graduation', 'Anniversary', 'Housewarming'].map(t => (
                        <option key={t} value={t} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#344054] mb-1.5">Expected Guests</label>
                    <input
                      type="number" name="guestCount" value={form.guestCount} onChange={handleChange}
                      placeholder="e.g. 50" min="1"
                      className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                    />
                  </div>
                </div>

                {/* Cover Image */}
                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Cover Image</label>
                  <div
                    onClick={() => document.getElementById('editCoverInput').click()}
                    className="w-full h-36 rounded-xl border-2 border-dashed border-[#D0D5DD] hover:border-[#2563FF] cursor-pointer overflow-hidden relative transition-all"
                  >
                    {form.coverImage ? (
                      <>
                        <img src={form.coverImage} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <p className="text-white text-sm font-semibold">Click to change</p>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full gap-2">
                        <svg className="w-6 h-6 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                        </svg>
                        <p className="text-sm text-[#98A2B3]">Click to upload cover image</p>
                      </div>
                    )}
                    <input
                      id="editCoverInput" type="file" accept="image/*"
                      onChange={(e) => handleImageFile(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => router.push(`/events/${id}`)}
                    className="flex-1 border border-[#D0D5DD] text-[#344054] font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition-all text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit" disabled={saving}
                    className="flex-1 bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-60 text-sm flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                        </svg>
                        Saving...
                      </>
                    ) : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}