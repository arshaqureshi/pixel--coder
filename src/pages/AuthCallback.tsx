import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log('🚀 AuthCallback: Processing...');
        console.log('📍 Current URL:', window.location.href);
        
        // Check for password reset
        const hashParams = new URLSearchParams(window.location.hash.substring(1));
        const type = hashParams.get('type');
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');

        // Password reset flow
        if (type === 'recovery' && accessToken) {
          console.log('🔐 Password reset callback detected');
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || ''
          });
          navigate('/reset-password');
          return;
        }

        // Normal authentication flow
        const hash = window.location.hash;
        console.log('🔍 URL Hash:', hash ? '✅ Present' : '❌ Empty');
        
        if (hash && hash.includes('access_token')) {
          console.log('✅ Access token found in URL!');
          
          // Try getSession first
          const { data, error } = await supabase.auth.getSession();
          
          if (error) {
            console.error('❌ Auth callback error:', error);
            navigate('/auth?mode=login');
            return;
          }

          if (data?.session) {
  console.log('✅ User authenticated!', {
    id: data.session.user.id,
    email: data.session.user.email,
    provider: data.session.user.app_metadata?.provider
  });
  
  // Check if user has password
  const hasPassword = data.session.user.app_metadata?.provider === 'email' || 
                      data.session.user.app_metadata?.has_password === true ||
                      data.session.user.email_confirmed_at ? true : false;
  
  // Check if this Google user already set password before
  const passwordSetFlag = localStorage.getItem(`password_set_${data.session.user.id}`);
  
  console.log('🔍 Has password?', hasPassword);
  console.log('🔍 Password set flag?', passwordSetFlag);
  
  // Store user in localStorage
  const userData = {
    id: data.session.user.id,
    email: data.session.user.email || '',
    name: data.session.user.user_metadata?.full_name || 
          data.session.user.email?.split('@')[0] || 
          'Player'
  };
  
  localStorage.setItem('user', JSON.stringify(userData));
  
  // If Google user and hasn't set password yet
  if (!hasPassword && !passwordSetFlag) {
    console.log('👤 First time Google user - needs password');
    navigate('/set-password');
  } else {
    console.log('➡️ Returning user - redirecting to dashboard');
    navigate('/dashboard');
  }
  return;
}
        }
        
        // Try setSession as fallback
        if (hash && hash.includes('access_token')) {
          console.log('🔄 Attempting setSession...');
          const params = new URLSearchParams(hash.substring(1));
          const accessToken = params.get('access_token');
          const refreshToken = params.get('refresh_token');
          
          if (accessToken) {
            const { data, error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken || ''
            });
            
            if (!error && data.session) {
              const hasPassword = data.session.user.app_metadata?.provider === 'email' || 
                                  data.session.user.app_metadata?.has_password === true;
              
              const userData = {
                id: data.session.user.id,
                email: data.session.user.email || '',
                name: data.session.user.user_metadata?.full_name || 
                      data.session.user.email?.split('@')[0] || 
                      'Player'
              };
              
              localStorage.setItem('user', JSON.stringify(userData));
              
              if (!hasPassword) {
                navigate('/set-password');
              } else {
                navigate('/dashboard');
              }
              return;
            }
          }
        }
        
        console.log('❌ No session established');
        navigate('/auth?mode=login');
        
      } catch (err) {
        console.error('💥 Error:', err);
        navigate('/auth?mode=login');
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-spin">⚙️</div>
        <p className="font-retro text-xl">Completing sign in...</p>
      </div>
    </div>
  );
};

export default AuthCallback;