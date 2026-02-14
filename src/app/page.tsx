
import Link from 'next/link';
import { Heart, Stars, Gift, Sparkles, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeartBackground } from '@/components/HeartBackground';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <HeartBackground />
      
      {/* Navigation */}
      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 group">
          <div className="p-2 bg-primary/20 rounded-full group-hover:bg-primary/30 transition-colors">
            <Heart className="text-primary w-6 h-6 fill-primary" />
          </div>
          <span className="font-headline text-2xl tracking-wide text-primary-foreground font-bold">
            Heartfelt Proposal
          </span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">Login</Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto py-12">
        <div className="mb-6 inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-primary/20 text-sm font-medium text-primary">
          <Stars className="w-4 h-4" />
          Make this Valentine's unforgettable
        </div>
        <h1 className="font-headline text-5xl md:text-7xl mb-6 text-foreground leading-tight">
          Create a <span className="text-primary italic">Magical</span> Proposal Page
        </h1>
        <p className="font-body text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          Express your love through a beautiful, personalized experience. Upload photos, write heartfelt letters, and choose the perfect romantic background music.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/signup">
            <Button size="lg" className="h-14 px-8 text-lg font-headline bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl hover:-translate-y-1 transition-all rounded-full">
              Create My Proposal
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-headline rounded-full border-primary/50 text-primary hover:bg-primary/10">
              See How It Works
            </Button>
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/60 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-4">
              <Gift className="text-primary w-7 h-7" />
            </div>
            <h3 className="font-headline text-xl mb-2">Personalized Touch</h3>
            <p className="text-muted-foreground text-sm">Add your own photos and special romantic messages.</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/60 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
              <Music className="text-accent w-7 h-7" />
            </div>
            <h3 className="font-headline text-xl mb-2">Atmospheric Music</h3>
            <p className="text-muted-foreground text-sm">Pick the perfect melody to set the romantic mood.</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/60 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <Sparkles className="text-blue-400 w-7 h-7" />
            </div>
            <h3 className="font-headline text-xl mb-2">Instant Response</h3>
            <p className="text-muted-foreground text-sm">Get notified the moment they say "Yes!"</p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 py-10 text-center border-t border-primary/10 bg-white/20 backdrop-blur-sm">
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 fill-primary text-primary" /> for romantic souls.
        </p>
      </footer>
    </div>
  );
}
