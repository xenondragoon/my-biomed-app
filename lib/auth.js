// lib/auth.js
export const roles = {
  HOSPITAL_STAFF: "hos-staff",
  BIOMED_STAFF: "biomed-staff",
  MANAGER: "manager",
}

// Simple mock login function
export const loginUser = (email) => {
  if (email.includes("admin")) return roles.MANAGER
  if (email.includes("biomed")) return roles.BIOMED_STAFF
  return roles.HOSPITAL_STAFF // Default role
}
