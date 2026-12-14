import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Calendar, FileText, Loader2, LogOut, ShieldCheck, X } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  fetchAdminLeads,
  signInStaffWithGoogle,
  signOutStaff,
  updateBookingStatus,
  updateQuoteStatus,
  type AuditBookingRecord,
  type AuditStatus,
  type QuoteStatus,
  type SolarQuoteRecord,
} from '../lib/firebase';
import { formatCurrency } from '../lib/estimatorMath';

interface StaffLeadPortalModalProps {
  open: boolean;
  onClose: () => void;
}

export function StaffLeadPortalModal({ open, onClose }: StaffLeadPortalModalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [tab, setTab] = useState<'quotes' | 'bookings'>('quotes');
  const [quotes, setQuotes] = useState<SolarQuoteRecord[]>([]);
  const [bookings, setBookings] = useState<AuditBookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminLeads();
      setQuotes(data.quotes);
      setBookings(data.bookings);
    } catch {
      setError(
        `Unable to load leads. Confirm you are signed in with an authorized Sunlife staff account (${ADMIN_EMAIL}).`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authReady && user) {
      void loadData();
    }
  }, [open, authReady, user]);

  if (!open) return null;

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInStaffWithGoogle();
    } catch {
      setError('Sign-in was canceled or blocked. Please try again.');
    }
  };

  const handleQuoteStatusChange = async (id: string, status: QuoteStatus) => {
    try {
      await updateQuoteStatus(id, status);
      setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    } catch {
      setError('Failed to update quote status.');
    }
  };

  const handleBookingStatusChange = async (id: string, status: AuditStatus) => {
    try {
      await updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    } catch {
      setError('Failed to update appointment status.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sunlife Staff Lead Portal"
    >
      <div className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#10B981]" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Sunlife Staff Lead Portal</h2>
              <p className="text-xs text-slate-500">Protected Firestore viewer for quotes &amp; drone audit bookings</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close staff portal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="mx-auto max-w-md py-10 text-center">
              <p className="text-sm text-slate-600">
                Sign in with your authorized Sunlife Google account to review submitted homeowner quotes and site audit
                appointments.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0B1120] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Sign in with Google
              </button>
              {error && <p className="mt-4 text-xs text-red-600">{error}</p>}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setTab('quotes')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      tab === 'quotes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Quotes ({quotes.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('bookings')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      tab === 'bookings' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Site Audits ({bookings.length})
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-500">{user.email}</span>
                  <button
                    type="button"
                    onClick={() => void signOutStaff()}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">{error}</div>
              )}

              {loading ? (
                <div className="flex items-center justify-center py-12 text-slate-500">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Loading records…
                </div>
              ) : tab === 'quotes' ? (
                quotes.length === 0 ? (
                  <p className="py-10 text-center text-sm text-slate-500">No solar quote submissions yet.</p>
                ) : (
                  <div className="space-y-3">
                    {quotes.map((q) => (
                      <div
                        key={q.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-slate-900">
                            {q.fullName}{' '}
                            <span className="font-mono text-xs font-normal text-slate-500">· {q.zipCode}</span>
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {q.streetAddress} · {q.phone} · {q.email}
                          </p>
                          <p className="mt-1 font-mono text-xs text-[#059669]">
                            {q.scope} · {q.estimatedSystemKw} kW · Net {formatCurrency(q.netInvestment)}
                          </p>
                        </div>
                        <select
                          value={q.status}
                          onChange={(e) => void handleQuoteStatusChange(q.id, e.target.value as QuoteStatus)}
                          aria-label={`Status for ${q.fullName}`}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="scheduled">Scheduled</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )
              ) : bookings.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">No site audit bookings yet.</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-slate-900">
                          {b.fullName}{' '}
                          <span className="font-mono text-xs font-normal text-slate-500">
                            · {b.preferredDate} ({b.timeSlot})
                          </span>
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {b.streetAddress}, {b.zipCode} · {b.phone} · {b.email}
                        </p>
                        {b.notes && <p className="mt-1 text-xs text-slate-500">Notes: {b.notes}</p>}
                      </div>
                      <select
                        value={b.status}
                        onChange={(e) => void handleBookingStatusChange(b.id, e.target.value as AuditStatus)}
                        aria-label={`Status for ${b.fullName}`}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                      >
                        <option value="requested">Requested</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
