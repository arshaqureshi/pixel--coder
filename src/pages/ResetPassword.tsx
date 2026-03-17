import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResetToken = async () => {
      console.log('📍 Reset page URL:', window.location.href);
      
      // Get the hash from URL
      const hash = window.location.hash;
      console.log('🔍 Hash:', hash);
      
      if (!hash || !hash.includes('access_token')) {
        console.log('❌ No access token found');
        toast({
          title: "❌ Invalid reset link",
          description: "Please request a new password reset.",
          variant: "destructive"
        });
        setTimeout(() => navigate('/auth?mode=login'), 3000);
        return;
      }

      try {
        // Parse hash parameters
        const params = new URLSearchParams(hash.substring(1));
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        const type = params.get('type');

        console.log('📋 Token type:', type);
        console.log('📋 Has access token:', !!accessToken);

        if (type === 'recovery' && accessToken) {
          // Set the session
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || ''
          });

          if (error) {
            console.error('❌ Session error:', error);
            throw error;
          }

          console.log('✅ Session set successfully');
          setIsValid(true);
          toast({
            title: "✅ Valid reset link",
            description: "Please enter your new password.",
          });
        } else {
          throw new Error('Invalid reset link');
        }
      } catch (error) {
        console.error('❌ Error:', error);
        toast({
          title: "❌ Invalid or expired link",
          description: "Please request a new password reset.",
          variant: "destructive"
        });
        setTimeout(() => navigate('/auth?mode=login'), 3000);
      }
    };

    handleResetToken();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: "❌ Passwords don't match",
        variant: "destructive"
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: "❌ Password too short",
        description: "Must be at least 6 characters",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) throw error;

      toast({
        title: "✅ Password updated!",
        description: "You can now login with your new password.",
      });

      // Clear hash and redirect
      window.location.hash = '';
      setTimeout(() => navigate('/auth?mode=login'), 2000);
    } catch (error: any) {
      toast({
        title: "❌ Update failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isValid) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">⚙️</div>
          <p className="font-retro text-xl">Verifying reset link...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-6xl">🔐</span>
          <h1 className="font-pixel text-2xl mt-4">Reset Password</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;