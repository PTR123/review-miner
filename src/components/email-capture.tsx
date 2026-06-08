'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Send } from 'lucide-react';

export function EmailCapture() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const waitlist = JSON.parse(localStorage.getItem('reviewminer_waitlist') || '[]');
    waitlist.push({
      email,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('reviewminer_waitlist', JSON.stringify(waitlist));

    alert(`Thanks for joining the waitlist! We'll be in touch soon at ${email}.`);
    setEmail('');
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-2xl mx-auto text-center">
        <Card className="border-2 border-slate-200 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" />
              Join the Waitlist
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Get early access when we launch. We'll notify you first.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <Send className="w-4 h-4" />
                  Join
                </Button>
              </div>

              <p className="text-xs text-slate-500">
                We respect your privacy. No spam, just product updates.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}