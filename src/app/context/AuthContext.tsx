import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

export type UserRole = 'admin' | 'client' | null;

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'client';
  points?: number;
}

interface AuthResult {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, phone: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
  addPoints: (amount: number) => Promise<void>;
  getUserPoints: () => number;
  redeemPoints: (amount: number) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS = [
  {
    id: '1',
    name: 'Administrador',
    email: 'admin@corazonroto.com',
    password: 'admin123',
    phone: '+57 300 123 4567',
    role: 'admin' as const,
  },
  {
    id: '2',
    name: 'Cliente Demo',
    email: 'cliente@demo.com',
    password: 'cliente123',
    phone: '+57 310 987 6543',
    role: 'client' as const,
    points: 416,
  },
];

function mapFirebaseError(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'Este email ya está registrado';
    case 'auth/invalid-email':
      return 'El email no es válido';
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Email o contraseña incorrectos';
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Intenta de nuevo en unos minutos';
    default:
      return 'Ocurrió un error al conectar con Firebase';
  }
}

async function buildUserFromFirebase(firebaseUser: FirebaseUser): Promise<User> {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const snapshot = await getDoc(userRef);

  if (snapshot.exists()) {
    const data = snapshot.data();
    return {
      id: firebaseUser.uid,
      name: String(data.name ?? firebaseUser.displayName ?? 'Cliente'),
      email: String(data.email ?? firebaseUser.email ?? ''),
      phone: String(data.phone ?? ''),
      role: data.role === 'admin' ? 'admin' : 'client',
      points: Number(data.points ?? 0),
    };
  }

  const fallbackUser: User = {
    id: firebaseUser.uid,
    name: firebaseUser.displayName ?? 'Cliente',
    email: firebaseUser.email ?? '',
    phone: '',
    role: 'client',
    points: 0,
  };

  await setDoc(
    userRef,
    {
      ...fallbackUser,
      createdAt: serverTimestamp(),
    },
    { merge: true },
  );

  return fallbackUser;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) {
          const savedAdmin = localStorage.getItem('currentAdminUser');
          setUser(savedAdmin ? JSON.parse(savedAdmin) : null);
          return;
        }

        const resolvedUser = await buildUserFromFirebase(firebaseUser);
        setUser(resolvedUser);
        localStorage.removeItem('currentAdminUser');
      } catch (error) {
        console.error('Error loading authenticated user', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<AuthResult> => {
    const mockUser = MOCK_USERS.find((candidate) => candidate.email === email && candidate.password === password);

    if (mockUser) {
      const { password: _password, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      localStorage.setItem('currentAdminUser', JSON.stringify(userWithoutPassword));
      return { success: true };
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const resolvedUser = await buildUserFromFirebase(credential.user);
      setUser(resolvedUser);
      return { success: true };
    } catch (error) {
      return { success: false, error: mapFirebaseError(error) };
    }
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    password: string,
  ): Promise<AuthResult> => {
    if (MOCK_USERS.some((candidate) => candidate.email === email)) {
      return { success: false, error: 'Este email ya está registrado' };
    }

    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser: User = {
        id: credential.user.uid,
        name,
        email,
        phone,
        role: 'client',
        points: 0,
      };

      await setDoc(doc(db, 'users', credential.user.uid), {
        ...newUser,
        createdAt: serverTimestamp(),
      });

      setUser(newUser);
      return { success: true };
    } catch (error) {
      return { success: false, error: mapFirebaseError(error) };
    }
  };

  const logout = async () => {
    localStorage.removeItem('currentAdminUser');

    if (user?.role === 'admin') {
      setUser(null);
      return;
    }

    await signOut(auth);
    setUser(null);
  };

  const addPoints = async (amount: number) => {
    if (!user || user.role !== 'client') {
      return;
    }

    const updatedUser = { ...user, points: (user.points || 0) + amount };
    setUser(updatedUser);
    await updateDoc(doc(db, 'users', user.id), { points: updatedUser.points });
  };

  const getUserPoints = () => user?.points || 0;

  const redeemPoints = async (amount: number): Promise<boolean> => {
    if (!user || user.role !== 'client' || (user.points || 0) < amount) {
      return false;
    }

    const updatedUser = { ...user, points: (user.points || 0) - amount };
    setUser(updatedUser);
    await updateDoc(doc(db, 'users', user.id), { points: updatedUser.points });
    return true;
  };

  const isAuthenticated = user !== null;
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated,
        isAdmin,
        addPoints,
        getUserPoints,
        redeemPoints,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
