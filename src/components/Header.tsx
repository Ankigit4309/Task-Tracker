import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to={user ? "/dashboard" : "/"} className="text-xl font-bold tracking-wider">
            TASKTRACKR
          </Link>
          
          <nav className="flex items-center gap-6">
            {user ? (
              <>
                <Link 
                  to="/dashboard" 
                  className={`hover:text-muted-foreground transition-colors ${ 
                    location.pathname === '/dashboard' ? 'text-muted-foreground' : ''
                  }`}
                >
                  HOME
                </Link>
                <Link 
                  to="/profile" 
                  className={`hover:text-muted-foreground transition-colors ${
                    location.pathname === '/profile' ? 'text-muted-foreground' : ''
                  }`}
                >
                  PROFILE
                </Link>
                <Button 
                  variant="ghost" 
                  onClick={logout}
                  className="text-primary-foreground hover:text-muted-foreground"
                >
                  LOGOUT
                </Button>
              </>
            ) : (
              <>
                <Link 
                  to="/register" 
                  className={`hover:text-muted-foreground transition-colors ${
                    location.pathname === '/register' ? 'text-muted-foreground' : ''
                  }`}
                >
                  REGISTER
                </Link>
                <Link 
                  to="/" 
                  className={`hover:text-muted-foreground transition-colors ${
                    location.pathname === '/' ? 'text-muted-foreground' : ''
                  }`}
                >
                  LOGIN
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;