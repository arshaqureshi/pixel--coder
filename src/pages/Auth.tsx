import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(searchParams.get("mode") !== "signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  useEffect(() => {
    setIsLogin(searchParams.get("mode") !== "signup");
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        // ========== LOGIN ==========
        console.log('🔍 Logging in:', email);
        
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast({
              title: "❌ Invalid email or password",
              description: "Please try again or use Google login.",
              variant: "destructive"
            });
          } else {
            toast({
              title: "❌ Login failed",
              description: error.message,
              variant: "destructive"
            });
          }
          setIsLoading(false);
          return;
        }
        
        // Success - store user and redirect
        if (data.user) {
          localStorage.setItem("user", JSON.stringify({ 
            email: data.user.email, 
            name: data.user.email?.split("@")[0],
            id: data.user.id 
          }));
        }
        
        toast({
          title: "🎉 Welcome back!",
          description: "Redirecting to dashboard...",
        });
        
        navigate("/dashboard");
        return;
        
      } else {
        // ========== SIGNUP ==========
        console.log('🔍 Signing up:', email);
        
        // Validate passwords match
        if (password !== confirmPassword) {
          toast({
            title: "❌ Passwords don't match",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }

        // Validate password length
        if (password.length < 6) {
          toast({
            title: "❌ Password too short",
            description: "Password must be at least 6 characters",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }
        
        // Sign up with Supabase
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + '/dashboard',
            data: {
              signup_method: 'email'
            }
          }
        });
        
        if (error) {
          // Handle specific errors
          if (error.message.includes('User already registered')) {
            toast({
              title: "❌ Email already registered",
              description: "Please login instead.",
              variant: "destructive"
            });
          } else {
            toast({
              title: "❌ Signup failed",
              description: error.message,
              variant: "destructive"
            });
          }
          setIsLoading(false);
          return;
        }
        
        // Check if user was created
        if (data?.user?.identities?.length === 0) {
          toast({
            title: "❌ Email already registered",
            description: "Please login instead.",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }
        
        // Success - verification email sent
        toast({
          title: "✅ Verification email sent!",
          description: "Please check your inbox to verify your account.",
        });
        
        // Clear form
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (error: any) {
      console.error('❌ Auth error:', error);
      toast({
        title: "❌ Something went wrong",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + '/auth/v1/callback'
        }
      });
      
      if (error) {
        toast({
          title: "❌ Google Sign In Failed",
          description: error.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Google auth error:', error);
      toast({
        title: "❌ Error",
        description: "Could not connect to authentication service",
        variant: "destructive"
      });
    }
  };
    
  const handleForgotPassword = async () => {
    if (!resetEmail) {
      toast({
        title: "❌ Email required",
        description: "Please enter your email address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: window.location.origin + '/reset-password'
      });

      if (error) throw error;

      toast({
        title: "✅ Reset email sent!",
        description: "Check your inbox (including spam folder).",
      });
      
      setShowForgotPassword(false);
      setResetEmail('');
      
    } catch (error: any) {
      toast({
        title: "❌ Failed to send reset email",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col starfield">
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🎮</span>
          <span className="font-pixel text-primary text-sm md:text-base">CodeQuest</span>
        </Link>
      </nav>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Character Speech Bubble */}
          <div className="flex items-start gap-4 mb-8">
            <div className="text-5xl animate-float">🤖</div>
            <div className="flex-1 bg-card rounded-lg p-4 relative retro-card">
              <div className="absolute left-0 top-4 -translate-x-2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-card" />
              <p className="font-retro text-foreground text-xl">
                {isLogin 
                  ? "Welcome back, coder! Ready to continue your adventure?" 
                  : "Create an account to save your progress :)"
                }
              </p>
            </div>
          </div>

          <div className="retro-card p-8">
            {/* Google Button */}
            <Button
              variant="pixel-outline"
              size="pixel"
              className="w-full mb-6"
              onClick={handleGoogleAuth}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="font-retro text-muted-foreground text-lg">OR</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-retro text-lg">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="coder@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="font-retro text-lg h-12 bg-input border-2 border-border focus:border-primary"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="font-retro text-lg">
                  {isLogin ? "Password" : "Create Password"}
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required={!showForgotPassword}
                  className="font-retro text-lg h-12 bg-input border-2 border-border focus:border-primary"
                />
              </div>

              {/* Confirm Password - ONLY for Signup */}
              {!isLogin && !showForgotPassword && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="font-retro text-lg">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="font-retro text-lg h-12 bg-input border-2 border-border focus:border-primary"
                  />
                </div>
              )}
                
              {/* Forgot Password Link - ONLY for Login */}
              {isLogin && !showForgotPassword && (
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-primary hover:underline mt-2"
                >
                  Forgot password?
                </button>
              )}

              {/* Password Reset Form */}
              {showForgotPassword && (
                <div className="mt-4 p-4 border border-border rounded-lg bg-card/50">
                  <h3 className="font-retro text-lg mb-2">Reset Password</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Enter your email to receive a reset link.
                  </p>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="mb-3 font-retro"
                  />
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="pixel"
                      size="sm"
                      onClick={handleForgotPassword}
                      disabled={isLoading}
                    >
                      {isLoading ? "Sending..." : "Send Reset Link"}
                    </Button>
                    <Button
                      type="button"
                      variant="pixel-ghost"
                      size="sm"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setResetEmail('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              {!showForgotPassword && (
                <Button
                  type="submit"
                  variant="pixel-cyan"
                  size="pixel"
                  className="w-full mt-6"
                  disabled={isLoading}
                >
                  {isLoading ? "Please wait..." : isLogin ? "Log In" : "Create Account"}
                </Button>
              )}
            </form>

            {/* Toggle between Login/Signup */}
            {!showForgotPassword && (
              <p className="font-retro text-center text-muted-foreground text-lg mt-6">
                {isLogin ? "New to CodeQuest? " : "Already have an account? "}
                <Link
                  to={isLogin ? "/auth?mode=signup" : "/auth?mode=login"}
                  className="text-primary hover:underline"
                >
                  {isLogin ? "Create account" : "Log in"}
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;