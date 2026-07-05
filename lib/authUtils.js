// lib/authUtils.js
export const updateUserState = (setUser, setUserRole, setCurrentUser, userType, username) => {
  // Update localStorage
  localStorage.setItem('userType', userType)
  localStorage.setItem('username', username)
  
  // Update React state immediately for UI update
  setUser({ uid: 'local' }) // Set a mock user object
  setUserRole(userType)
  setCurrentUser({ 
    name: username,
    role: userType 
  })
}

export const clearUserState = (setUser, setUserRole, setCurrentUser) => {
  // Clear localStorage
  localStorage.removeItem('userType')
  localStorage.removeItem('username')
  
  // Clear React state immediately for UI update
  setUser(null)
  setUserRole(null)
  setCurrentUser(null)
}

/**
 * Hashes a password using SHA-256 for secure storage in localStorage.
 * Uses the Web Crypto API.
 * @param {string} password - The plaintext password to hash
 * @returns {Promise<string>} - The hex string representation of the hash
 */
export const hashPassword = async (password) => {
  if (!password) return "";

  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return hashHex;
}
