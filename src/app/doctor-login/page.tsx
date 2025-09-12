"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type FormMode = 'login' | 'signup';

export default function DoctorLoginPage() {
  const [mode, setMode] = useState<FormMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const isLogin = mode === 'login';
    const url = isLogin ? '/api/doctor-login' : '/api/doctor-signup';
    const body = isLogin ? { email, password } : { fullName, email, password };
    const successTitle = isLogin ? "Login Successful" : "Signup Successful";
    const successDescription = isLogin ? "Redirecting to your dashboard..." : "Please log in with your new account.";
    const errorTitle = isLogin ? "Login Failed" : "Signup Failed";
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const responseData = await response.json();

      if (response.ok) {
        toast({
          title: successTitle,
          description: successDescription,
        });
        if (isLogin) {
            router.push('/doctor-dashboard');
        } else {
            // Switch to login mode after successful signup
            setMode('login');
            setPassword(''); // Clear password field
        }
      } else {
        toast({
          variant: "destructive",
          title: errorTitle,
          description: responseData.message || "An error occurred. Please try again.",
        });
      }
    } catch (error) {
      console.error(`${mode} error:`, error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: `Could not connect to the ${mode} service. Please check your connection and try again.`,
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleMode = () => {
    setMode(prev => prev === 'login' ? 'signup' : 'login');
    // Clear fields on mode toggle
    setFullName('');
    setEmail('');
    setPassword('');
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-sm mx-4">
          <CardHeader>
            <CardTitle className="text-2xl">{mode === 'login' ? 'Doctor Login' : 'Create Doctor Account'}</CardTitle>
            <CardDescription>
                {mode === 'login' ? 'Enter your credentials to access the secure portal.' : 'Fill in your details to create a new account.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
               {mode === 'signup' && (
                 <div className="grid gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input 
                      id="fullName" 
                      placeholder="Dr. John Doe" 
                      required 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
               )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="m@example.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...</> : (mode === 'login' ? 'Login' : 'Create Account')}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm">
                {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
                <Button variant="link" onClick={toggleMode} className="p-1">
                    {mode === 'login' ? 'Sign up' : 'Log in'}
                </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
