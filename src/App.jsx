import { useState } from 'react';
import { DollarSign, MapPin, CheckCircle, Trophy, ChevronLeft } from 'lucide-react';

const initialCoaches = [];

const initialBookings = [];

export default function App() {
  const [view, setView] = useState('home');
  const [coaches, setCoaches] = useState(initialCoaches);
  const [bookings, setBookings] = useState(initialBookings);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  
  const handleLogoClick = () => {
    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);
    if (newClicks >= 5) {
      setView('admin');
      setLogoClicks(0);
    } else {
      setView('home');
      setSelectedCoach(null);
    }
  };
  
  const [coachForm, setCoachForm] = useState({
    name: '', email: '', phone: '', location: '', yearsExperience: '', background: '', bio: '', hourlyRate: '', courts: '', availability: ''
  });
  const [bookingForm, setBookingForm] = useState({
    studentName: '', email: '', phone: '', date: '', time: '', court: ''
  });

  const approvedCoaches = coaches.filter(c => c.approved);
  const pendingCoaches = coaches.filter(c => !c.approved);

  const handleCoachSubmit = () => {
    if (!coachForm.name || !coachForm.email || !coachForm.location || !coachForm.yearsExperience || !coachForm.hourlyRate || !coachForm.courts) return;
    const newCoach = {
      id: Date.now(),
      ...coachForm,
      yearsExperience: parseInt(coachForm.yearsExperience),
      hourlyRate: parseInt(coachForm.hourlyRate),
      courts: coachForm.courts.split(',').map(c => c.trim()),
      availability: coachForm.availability.split(',').map(a => a.trim()),
      approved: false
    };
    setCoaches([...coaches, newCoach]);
    setCoachForm({ name: '', email: '', phone: '', location: '', yearsExperience: '', background: '', bio: '', hourlyRate: '', courts: '', availability: '' });
    setView('coach-submitted');
  };

  const handleBookingSubmit = () => {
    if (!bookingForm.studentName || !bookingForm.email || !bookingForm.date || !bookingForm.court) return;
    const newBooking = {
      id: Date.now(),
      coachId: selectedCoach.id,
      coachName: selectedCoach.name,
      ...bookingForm
    };
    setBookings([...bookings, newBooking]);
    setBookingForm({ studentName: '', email: '', phone: '', date: '', time: '', court: '' });
    setView('booking-confirmed');
  };

  const approveCoach = (id) => setCoaches(coaches.map(c => c.id === id ? { ...c, approved: true } : c));
  const rejectCoach = (id) => setCoaches(coaches.filter(c => c.id !== id));
  const handleAdminLogin = () => { if (adminPassword === 'courtshare2025') setIsAdminAuth(true); };

  const Header = () => (
    <div className="bg-teal-600 text-white p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={handleLogoClick}>
          🎾 CourtShare
        </h1>
        <div className="flex gap-4 text-sm">
          <button onClick={() => setView('find-coach')} className="hover:underline">Find a Coach</button>
          <button onClick={() => setView('become-coach')} className="hover:underline">Become a Coach</button>
        </div>
      </div>
    </div>
  );

  if (view === 'home') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="relative overflow-hidden bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-700">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white rounded-full blur-2xl"></div>
          </div>
          <div className="relative max-w-4xl mx-auto px-8 py-20 text-center">
            <div className="inline-block bg-white text-teal-700 text-sm font-bold px-4 py-1 rounded-full mb-6">🎾 Community-Powered Tennis</div>
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">Tennis Lessons,<br />By Your Community</h2>
            <p className="text-xl text-teal-100 mb-10 max-w-2xl mx-auto">Connecting local tennis players with families looking for affordable, quality instruction at public courts.</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button onClick={() => setView('find-coach')} className="bg-white text-teal-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-teal-50 shadow-lg transform hover:scale-105 transition-all">Find a Coach</button>
              <button onClick={() => setView('become-coach')} className="bg-white/20 backdrop-blur text-white border-2 border-white/40 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/30 transition-all">Become a Coach</button>
            </div>
            <div className="mt-12 flex justify-center gap-8 text-teal-100 text-sm">
              <div><span className="text-2xl font-bold text-white">{approvedCoaches.length}+</span><br />Active Coaches</div>
              <div><span className="text-2xl font-bold text-white">{bookings.length}+</span><br />Lessons Booked</div>
              <div><span className="text-2xl font-bold text-white">100%</span><br />Vetted</div>
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-8 py-16">
          <h3 className="text-center text-2xl font-bold text-gray-800 mb-10">Why CourtShare?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center border-t-4 border-teal-400 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Affordable</h3>
              <p className="text-gray-600 text-sm">Community coaches offer quality instruction at rates families can actually afford.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center border-t-4 border-cyan-500 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Local</h3>
              <p className="text-gray-600 text-sm">Lessons at public courts in your neighborhood. No club membership needed.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center border-t-4 border-teal-600 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Vetted</h3>
              <p className="text-gray-600 text-sm">All coaches are reviewed and approved before they can offer lessons.</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 py-16">
          <div className="max-w-4xl mx-auto px-8">
            <div className="bg-white/10 backdrop-blur rounded-3xl p-10 text-center border border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Become a Coach</h3>
              <p className="text-teal-100 mb-6 max-w-xl mx-auto">Share your tennis skills, earn money, and give back to your community. Players of all ages and experience levels can apply to become coaches.</p>
              <button onClick={() => setView('become-coach')} className="bg-white text-teal-700 px-6 py-3 rounded-xl font-bold hover:bg-teal-50 transition-all">Apply to Coach →</button>
            </div>
          </div>
        </div>
        <div className="bg-gray-100 py-12">
          <div className="max-w-4xl mx-auto px-8 text-center text-gray-500 text-sm">
            <p>CourtShare — Making tennis accessible, one lesson at a time.</p>
            <p className="mt-2">Created by Jay Thakkar</p>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'find-coach') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto p-8">
          <h2 className="text-2xl font-bold mb-6">Find a Coach</h2>
          {approvedCoaches.length === 0 ? (
            <p className="text-gray-600">No coaches available yet. Check back soon!</p>
          ) : (
            <div className="grid gap-4">
              {approvedCoaches.map(coach => (
                <div key={coach.id} className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-lg">{coach.name.charAt(0)}</div>
                      <div>
                        <h3 className="font-bold text-lg">{coach.name}</h3>
                        <p className="text-sm text-gray-500">{coach.yearsExperience} years experience • {coach.location}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{coach.bio}</p>
                    <p className="text-sm text-gray-500 mb-1"><span className="font-medium">Background:</span> {coach.background}</p>
                    <p className="text-sm text-gray-500 mb-1"><span className="font-medium">Courts:</span> {coach.courts.join(', ')}</p>
                    <p className="text-sm text-gray-500"><span className="font-medium">Availability:</span> {coach.availability.join(', ')}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-teal-600">${coach.hourlyRate}<span className="text-sm font-normal text-gray-500">/hr</span></p>
                    <button onClick={() => { setSelectedCoach(coach); setView('book-lesson'); }} className="mt-3 bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700">Book Lesson</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'book-lesson' && selectedCoach) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto p-8">
          <button onClick={() => setView('find-coach')} className="text-teal-600 mb-4">← Back to coaches</button>
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
            <h2 className="text-xl font-bold mb-1">Book a Lesson with {selectedCoach.name}</h2>
            <p className="text-gray-500">${selectedCoach.hourlyRate}/hour • Pay coach directly at lesson</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Your Name (or Child's Name)</label>
              <input type="text" className="w-full border rounded-lg p-2" value={bookingForm.studentName} onChange={e => setBookingForm({...bookingForm, studentName: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full border rounded-lg p-2" value={bookingForm.email} onChange={e => setBookingForm({...bookingForm, email: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input type="tel" className="w-full border rounded-lg p-2" value={bookingForm.phone} onChange={e => setBookingForm({...bookingForm, phone: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Preferred Court</label>
              <select className="w-full border rounded-lg p-2" value={bookingForm.court} onChange={e => setBookingForm({...bookingForm, court: e.target.value})}>
                <option value="">Select a court</option>
                {selectedCoach.courts.map(court => (<option key={court} value={court}>{court}</option>))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Preferred Date</label>
                <input type="date" className="w-full border rounded-lg p-2" value={bookingForm.date} onChange={e => setBookingForm({...bookingForm, date: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Preferred Time</label>
                <input type="time" className="w-full border rounded-lg p-2" value={bookingForm.time} onChange={e => setBookingForm({...bookingForm, time: e.target.value})} />
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-4">Coach availability: {selectedCoach.availability.join(', ')}</p>
            <button onClick={handleBookingSubmit} className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700">Request Booking</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'booking-confirmed') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto p-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold mb-2">Booking Requested!</h2>
            <p className="text-gray-600 mb-6">The coach will confirm your lesson soon. Remember to pay them directly at the lesson.</p>
            <button onClick={() => { setView('home'); setSelectedCoach(null); }} className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700">Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'become-coach') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto p-8">
          <h2 className="text-2xl font-bold mb-2">Become a Coach</h2>
          <p className="text-gray-600 mb-6">Share your tennis skills and earn money while helping others learn. Applications are reviewed before approval.</p>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Full Name *</label>
              <input type="text" className="w-full border rounded-lg p-2" value={coachForm.name} onChange={e => setCoachForm({...coachForm, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input type="email" className="w-full border rounded-lg p-2" value={coachForm.email} onChange={e => setCoachForm({...coachForm, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input type="tel" className="w-full border rounded-lg p-2" value={coachForm.phone} onChange={e => setCoachForm({...coachForm, phone: e.target.value})} />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Location (City, State) *</label>
              <input type="text" placeholder="e.g., Austin, TX" className="w-full border rounded-lg p-2" value={coachForm.location} onChange={e => setCoachForm({...coachForm, location: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Years of Tennis Experience *</label>
                <input type="number" min="1" className="w-full border rounded-lg p-2" value={coachForm.yearsExperience} onChange={e => setCoachForm({...coachForm, yearsExperience: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hourly Rate ($) *</label>
                <input type="number" min="1" className="w-full border rounded-lg p-2" value={coachForm.hourlyRate} onChange={e => setCoachForm({...coachForm, hourlyRate: e.target.value})} />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Tennis Background</label>
              <input type="text" placeholder="e.g., Varsity team, USTA rating, club experience" className="w-full border rounded-lg p-2" value={coachForm.background} onChange={e => setCoachForm({...coachForm, background: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Short Bio</label>
              <textarea rows={3} placeholder="Tell families about yourself and your coaching style" className="w-full border rounded-lg p-2" value={coachForm.bio} onChange={e => setCoachForm({...coachForm, bio: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Courts Where You Can Teach *</label>
              <input type="text" placeholder="e.g., Riverside Park Courts, Lincoln Center (comma separated)" className="w-full border rounded-lg p-2" value={coachForm.courts} onChange={e => setCoachForm({...coachForm, courts: e.target.value})} />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-1">Availability</label>
              <input type="text" placeholder="e.g., Saturday mornings, Weekday evenings (comma separated)" className="w-full border rounded-lg p-2" value={coachForm.availability} onChange={e => setCoachForm({...coachForm, availability: e.target.value})} />
            </div>
            <button onClick={handleCoachSubmit} className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700">Submit Application</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'coach-submitted') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto p-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-5xl mb-4">🎾</div>
            <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">Thanks for applying! We'll review your application and get back to you soon.</p>
            <button onClick={() => setView('home')} className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700">Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'admin') {
    if (!isAdminAuth) {
      return (
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="max-w-md mx-auto p-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold mb-4">Admin Login</h2>
              <input type="password" placeholder="Enter admin password" className="w-full border rounded-lg p-2 mb-4" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} />
              <button onClick={handleAdminLogin} className="w-full bg-teal-600 text-white py-2 rounded-lg font-medium hover:bg-teal-700">Login</button>
              <p className="text-xs text-gray-400 mt-3 text-center">Demo password: courtshare2025</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Admin Dashboard</h2>
            <button onClick={() => { setIsAdminAuth(false); setAdminPassword(''); }} className="text-sm text-gray-500 hover:underline">Logout</button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
            <h3 className="font-bold text-lg mb-4">Pending Coach Applications ({pendingCoaches.length})</h3>
            {pendingCoaches.length === 0 ? (
              <p className="text-gray-500">No pending applications</p>
            ) : (
              <div className="space-y-4">
                {pendingCoaches.map(coach => (
                  <div key={coach.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold">{coach.name}</h4>
                        <p className="text-sm text-gray-500">{coach.email} • {coach.phone}</p>
                        <p className="text-sm mt-1"><span className="font-medium">Experience:</span> {coach.yearsExperience} years</p>
                        <p className="text-sm"><span className="font-medium">Background:</span> {coach.background}</p>
                        <p className="text-sm"><span className="font-medium">Bio:</span> {coach.bio}</p>
                        <p className="text-sm"><span className="font-medium">Rate:</span> ${coach.hourlyRate}/hr</p>
                        <p className="text-sm"><span className="font-medium">Courts:</span> {coach.courts.join(', ')}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => approveCoach(coach.id)} className="bg-teal-600 text-white px-4 py-1 rounded text-sm hover:bg-teal-700">Approve</button>
                        <button onClick={() => rejectCoach(coach.id)} className="bg-red-500 text-white px-4 py-1 rounded text-sm hover:bg-red-600">Reject</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
            <h3 className="font-bold text-lg mb-4">Approved Coaches ({approvedCoaches.length})</h3>
            {approvedCoaches.length === 0 ? (
              <p className="text-gray-500">No approved coaches yet</p>
            ) : (
              <div className="space-y-2">
                {approvedCoaches.map(coach => (
                  <div key={coach.id} className="flex justify-between items-center border-b pb-2">
                    <span>{coach.name} — ${coach.hourlyRate}/hr</span>
                    <span className="text-sm text-gray-500">{coach.courts.join(', ')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-4">Recent Bookings ({bookings.length})</h3>
            {bookings.length === 0 ? (
              <p className="text-gray-500">No bookings yet</p>
            ) : (
              <div className="space-y-2">
                {bookings.map(booking => (
                  <div key={booking.id} className="flex justify-between items-center border-b pb-2">
                    <span><span className="font-medium">{booking.studentName}</span> with {booking.coachName}</span>
                    <span className="text-sm text-gray-500">{booking.date} • {booking.court}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}