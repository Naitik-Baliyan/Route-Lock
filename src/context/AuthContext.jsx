import React, {createContext, useContext, useEffect, useState} from 'react'
import { getRole as getStoredRole, loginAs as storeRole, logout as clearStoredRole } from '../mock/auth'

const AuthContext = createContext(null)

export function AuthProvider({children}){
  const [role, setRole] = useState(()=> getStoredRole() || null)

  useEffect(()=>{
    if(role) storeRole(role)
  },[role])

  function login(roleName){
    setRole(roleName)
  }

  function logout(){
    setRole(null)
    clearStoredRole()
  }

  return (
    <AuthContext.Provider value={{role, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
