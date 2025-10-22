import React, { createContext, useState, useContext, useEffect } from 'react';
import { useUser, useClerk } from '@clerk/clerk-react';
import { useAuth as useClerkAuth } from '@clerk/clerk-react';
import api from '../services/api';
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const { user, isLoaded } = useUser();
  const { getToken } = useClerkAuth();
  const { signOut } = useClerk();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTrialExpiredModal, setShowTrialExpiredModal] = useState(false);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [waitingListUser, setWaitingListUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user && user.primaryEmailAddress) {
        const token = await getToken();
        localStorage.setItem('authToken', token);

        const profile = user.publicMetadata || {};
        setProfileData(profile);

        // Handle trial expiration check
        if (profile.userType === 'student' && profile.trial_ends) {
          const trialEndDate = new Date(profile.trial_ends);
          const now = new Date();
          if (now > trialEndDate && profile.subscription_status === 'trial') {
            const updatedProfile = {
              ...profile,
              subscription_status: 'expired',
              trial_expired: true
            };
            setProfileData(updatedProfile);
          }
        }

        // Check if user exists in waiting list
        try {
          let email = user.primaryEmailAddress;
          if (typeof email === 'object' && email?.emailAddress) {
            email = email.emailAddress;
          }
          const result = await api.waitingList.checkProfile("adedayoisreal28@gmail.com");
          setWaitingListUser(result);
        } catch (err) {
          setWaitingListUser(null);
        }
      } else {
        setProfileData(null);
        setWaitingListUser(null);
      }
      setLoading(false);
    };

    if (isLoaded) {
      fetchProfile();
    }
  }, [user, isLoaded, getToken]);

  const logout = async () => {
    await signOut();
    setProfileData(null);
    setShowTrialExpiredModal(false);
    setShowSubscriptionPopup(false);
  };

  const hasPremiumAccess = () => {
    if (!profileData) return false;
    return (
      profileData.subscription_status === 'active' ||
      profileData.subscription_tier === 'premium' ||
      (profileData.subscription_status === 'trial' && !profileData.trial_expired)
    );
  };

  const isTrialExpired = () => {
    if (!profileData || profileData.userType !== 'student') return false;

    if (profileData.trial_expired) return true;

    if (profileData.trial_ends) {
      const trialEndDate = new Date(profileData.trial_ends);
      const now = new Date();
      return now > trialEndDate && profileData.subscription_status === 'trial';
    }

    return false;
  };

  const value = {
    user,
    profileData,
    loading,
    showTrialExpiredModal,
    showSubscriptionPopup,
    logout,
    closeTrialModal: () => setShowTrialExpiredModal(false),
    showSubscriptionOffer: () => setShowSubscriptionPopup(true),
    closeSubscriptionPopup: () => setShowSubscriptionPopup(false),
    setShowTrialExpiredModal,
    hasPremiumAccess,
    isTrialExpired,
    waitingListUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
