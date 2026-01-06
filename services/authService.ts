import { UserProfile } from '../types.ts';

const USER_KEY = 'gs_neuro_user';
const USERS_DB_KEY = 'gs_neuro_users_db';

export const authService = {
  sendOtp: async (phone: string, appVerifier: any): Promise<boolean> => {
    return new Promise((resolve) => {
      console.log(`[AUTH] Sending OTP to ${phone}`);
      setTimeout(() => resolve(true), 1000);
    });
  },

  verifyOtp: async (otp: string): Promise<{ isNewUser: boolean; user?: UserProfile }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (otp === '123456') {
          const userStr = localStorage.getItem(USER_KEY);
          if (userStr) {
            resolve({ isNewUser: false, user: JSON.parse(userStr) });
          } else {
            resolve({ isNewUser: true });
          }
        } else {
          reject(new Error("Invalid verification code. Use 123456."));
        }
      }, 800);
    });
  },

  register: async (profileData: Omit<UserProfile, 'id' | 'initials'>): Promise<UserProfile> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const initials = profileData.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .substring(0, 2);

        const newUser: UserProfile = {
          ...profileData,
          id: `u_${Date.now()}`,
          initials,
          bloodType: 'O+',
          weight: '70 kg',
          height: '175 cm'
        };

        const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
        db[newUser.phone] = newUser;
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        localStorage.setItem(USER_KEY, JSON.stringify(newUser));
        
        resolve(newUser);
      }, 1000);
    });
  },

  getCurrentUser: (): UserProfile | null => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  logout: async () => {
    localStorage.removeItem(USER_KEY);
    return Promise.resolve();
  },

  updateProfile: (user: UserProfile) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
    db[user.phone] = user;
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
  }
};