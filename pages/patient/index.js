import AuthCheck from '@components/Auth/AuthCheck';
import Dashboard from './dashboard';

export default function Patient(){
    return (
      <AuthCheck requiredRole="patient">
        <Dashboard />
      </AuthCheck>
    )
}

