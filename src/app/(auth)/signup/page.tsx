
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartBackground } from '@/components/HeartBackground';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <HeartBackground />
      <div className="absolute top-8 left-8 z-10">
        <Link href="/">
          <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
            <ArrowLeft size={16} /> Back to Home
          </Button>
        </Link>
      </div>
      
      <Card className="w-full max-w-md relative z-10 shadow-2xl border-primary/20 bg-white/90 backdrop-blur-sm">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-2">
            <Heart className="text-primary fill-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Join the Romance</CardTitle>
          <CardDescription>Create an account to start your magical proposal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input id="name" placeholder="Valentine Lover" className="bg-white/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="romantic@example.com" className="bg-white/50" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" className="bg-white/50" />
          </div>
          <Link href="/dashboard" className="block w-full">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 font-headline">
              Create Account
            </Button>
          </Link>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 text-center">
          <div className="text-sm text-muted-foreground">
            Already have an account? <Link href="/login" className="text-primary font-medium hover:underline">Login</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
