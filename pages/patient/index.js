import { UserContext } from '@lib/context';
import { useContext } from 'react'
import Dashboard from './dashboard';
import dynamic from 'next/dynamic';

const AuthCheck = dynamic(() => import("@components/Auth/AuthCheck"), { ssr: false });

export default function Patient() {
  const { isUserLoading } = useContext(UserContext);
  return (
    <>
      {!isUserLoading ? (
        <AuthCheck requiredRole="patient">
          <Dashboard />
        </AuthCheck>
      ) : (
        <div className="h-full w-full flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
        </div>
      )}
    </>
  )
}
