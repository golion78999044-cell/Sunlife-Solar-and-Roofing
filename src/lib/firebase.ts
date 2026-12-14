import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAIL = 'golion78999044@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity verification
export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

// Shared validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[0-9()+\-.\s]{7,25}$/,
  zip: /^[0-9]{5}(-[0-9]{4})?$/,
  date: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
} as const;

export const VALIDATION_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  phoneMin: 7,
  phoneMax: 25,
  emailMin: 5,
  emailMax: 120,
  streetAddressMin: 4,
  streetAddressMax: 160,
  zipMin: 5,
  zipMax: 10,
  notesMax: 500,
} as const;

export type HomeType = 'single_family' | 'townhome_hoa' | 'commercial';
export type RoofStyle = 'tile' | 'shingle' | 'flat';
export type ProjectScope = 'solar_battery' | 'roof_only' | 'bundle';
export type QuoteStatus = 'new' | 'contacted' | 'scheduled';
export type AuditProjectType =
  | 'solar_battery'
  | 'roof_replacement'
  | 'solar_roof_bundle'
  | 'cool_roof_restoration';
export type AuditTimeSlot =
  | '7:00 AM - 9:00 AM'
  | '9:00 AM - 11:00 AM'
  | '11:00 AM - 1:00 PM'
  | '1:30 PM - 3:30 PM'
  | '3:30 PM - 5:30 PM';
export type AuditStatus = 'requested' | 'confirmed' | 'completed';

export interface SolarQuotePayload {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  zipCode: string;
  homeType: HomeType;
  roofStyle: RoofStyle;
  scope: ProjectScope;
  homeSqFt: number;
  monthlyBill: number;
  includeBattery: boolean;
  estimatedSystemKw: number;
  grossInvestment: number;
  bundleDiscount: number;
  federalTaxCredit: number;
  netInvestment: number;
  estimatedMonthlyPayment: number;
  estimated25YrSavings: number;
  annualOffsetPercent: number;
}

export interface SolarQuoteRecord extends SolarQuotePayload {
  id: string;
  status: QuoteStatus;
  createdAt?: Timestamp | null;
}

export interface AuditBookingPayload {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  zipCode: string;
  projectType: AuditProjectType;
  preferredDate: string;
  timeSlot: AuditTimeSlot;
  notes: string;
}

export interface AuditBookingRecord extends AuditBookingPayload {
  id: string;
  status: AuditStatus;
  createdAt?: Timestamp | null;
}

function generateSafeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function clampNumber(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(val) ? Math.round(val * 10) / 10 : min));
}

export async function submitSolarQuote(payload: SolarQuotePayload): Promise<string> {
  const quoteId = generateSafeDocId('sq');
  const path = `solar_quotes/${quoteId}`;
  try {
    const cleanData = {
      fullName: payload.fullName.trim().slice(0, VALIDATION_LIMITS.fullNameMax),
      phone: payload.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
      email: payload.email.trim().slice(0, VALIDATION_LIMITS.emailMax),
      streetAddress: payload.streetAddress.trim().slice(0, VALIDATION_LIMITS.streetAddressMax),
      zipCode: payload.zipCode.trim().slice(0, VALIDATION_LIMITS.zipMax),
      homeType: payload.homeType,
      roofStyle: payload.roofStyle,
      scope: payload.scope,
      homeSqFt: clampNumber(payload.homeSqFt, 1000, 10000),
      monthlyBill: clampNumber(payload.monthlyBill, 50, 2500),
      includeBattery: Boolean(payload.includeBattery),
      estimatedSystemKw: clampNumber(payload.estimatedSystemKw, 0, 100),
      grossInvestment: clampNumber(payload.grossInvestment, 1000, 500000),
      bundleDiscount: clampNumber(payload.bundleDiscount, 0, 100000),
      federalTaxCredit: clampNumber(payload.federalTaxCredit, 0, 150000),
      netInvestment: clampNumber(payload.netInvestment, 0, 500000),
      estimatedMonthlyPayment: clampNumber(payload.estimatedMonthlyPayment, 0, 10000),
      estimated25YrSavings: clampNumber(payload.estimated25YrSavings, 0, 1000000),
      annualOffsetPercent: clampNumber(payload.annualOffsetPercent, 0, 100),
      status: 'new' as const,
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'solar_quotes', quoteId), cleanData);
    return quoteId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitAuditBooking(payload: AuditBookingPayload): Promise<string> {
  const bookingId = generateSafeDocId('ab');
  const path = `audit_bookings/${bookingId}`;
  try {
    const cleanData = {
      fullName: payload.fullName.trim().slice(0, VALIDATION_LIMITS.fullNameMax),
      phone: payload.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
      email: payload.email.trim().slice(0, VALIDATION_LIMITS.emailMax),
      streetAddress: payload.streetAddress.trim().slice(0, VALIDATION_LIMITS.streetAddressMax),
      zipCode: payload.zipCode.trim().slice(0, VALIDATION_LIMITS.zipMax),
      projectType: payload.projectType,
      preferredDate: payload.preferredDate.trim().slice(0, 10),
      timeSlot: payload.timeSlot,
      notes: payload.notes.trim().slice(0, VALIDATION_LIMITS.notesMax),
      status: 'requested' as const,
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'audit_bookings', bookingId), cleanData);
    return bookingId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function signInStaffWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutStaff(): Promise<void> {
  await signOut(auth);
}

export async function fetchAdminLeads(): Promise<{
  quotes: SolarQuoteRecord[];
  bookings: AuditBookingRecord[];
}> {
  try {
    const quotesSnap = await getDocs(
      query(collection(db, 'solar_quotes'), orderBy('createdAt', 'desc'), limit(50))
    );
    const bookingsSnap = await getDocs(
      query(collection(db, 'audit_bookings'), orderBy('createdAt', 'desc'), limit(50))
    );

    const quotes: SolarQuoteRecord[] = quotesSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<SolarQuoteRecord, 'id'>),
    }));
    const bookings: AuditBookingRecord[] = bookingsSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AuditBookingRecord, 'id'>),
    }));

    return { quotes, bookings };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'solar_quotes');
  }
}

export async function updateQuoteStatus(id: string, status: QuoteStatus): Promise<void> {
  const path = `solar_quotes/${id}`;
  try {
    await updateDoc(doc(db, 'solar_quotes', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateBookingStatus(id: string, status: AuditStatus): Promise<void> {
  const path = `audit_bookings/${id}`;
  try {
    await updateDoc(doc(db, 'audit_bookings', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
