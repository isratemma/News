import React, { createContext, useState } from 'react';
const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [user, setUser] = useState({
    name: 'Ema Pakhi',
    email:'emapakhi@gmail.com'
  });
  const authData = {
    user,
    setUser,
  }
  return (
    <AuthContext value={authData}>
      {children}
    </AuthContext>
  );
};

export default AuthProvider;