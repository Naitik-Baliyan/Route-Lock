export function loginAs(role){
  localStorage.setItem('routeLockRole', role)
}

export function getRole(){
  return localStorage.getItem('routeLockRole')
}

export function logout(){
  localStorage.removeItem('routeLockRole')
}
