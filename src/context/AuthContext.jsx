import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn]     = useState(false)
  const [currentUser, setCurrentUser]   = useState(null)
  const [userCredits, setUserCredits]   = useState(0)
  const [creditsModalOpen, setCreditsModalOpen] = useState(false)

  /**
   * Call this after a successful login or registration.
   * @param {{ name: string, initials: string, credits: number }} user
   */
  function loginSuccess(user) {
    setIsLoggedIn(true)
    setCurrentUser(user)
    setUserCredits(user.credits)
  }

  function logout() {
    setIsLoggedIn(false)
    setCurrentUser(null)
    setUserCredits(0)
  }

  function addCredits(amount) {
    setUserCredits(prev => prev + amount)
  }

  function openCreditsModal()  { setCreditsModalOpen(true) }
  function closeCreditsModal() { setCreditsModalOpen(false) }

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      currentUser,
      userCredits,
      creditsModalOpen,
      loginSuccess,
      logout,
      addCredits,
      openCreditsModal,
      closeCreditsModal,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook – enforces context usage within the provider tree
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
