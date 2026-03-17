import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const SetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSetPassword = async (e: React.FormEvent) => {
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
        description: "Password must be at least 6 characters",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (!error) {
  // Mark that this user has set password
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    localStorage.setItem(`password_set_${user.id}`, 'true');
    console.log('✅ Password set flag saved for user:', user.id);
  }
  
  toast({
    title: "✅ Password set successfully!",
    description: "You can now login with email + password",
  });
  
  navigate('/dashboard');
}
    } catch (error: any) {
      toast({
        title: "❌ Failed to set password",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-6xl">🔐</span>
          <h1 className="font-pixel text-2xl mt-4 mb-2">Set Your Password</h1>
          <p className="font-retro text-muted-foreground">
            Create a password for email login
          </p>
        </div>

        <form onSubmit={handleSetPassword} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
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
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            variant="pixel"
            size="pixel"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Setting Password..." : "Set Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default SetPassword; 
