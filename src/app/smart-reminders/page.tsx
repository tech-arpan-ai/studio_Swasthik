
"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2, BellRing, User, Clock, Languages, MessageSquare, Phone, Calendar as CalendarIcon } from 'lucide-react';
import { smartReminder, type SmartReminderOutput } from '@/ai/flows/smart-reminder';
import { type Worker } from '../database-viewer/page';
import { useToast } from '@/hooks/use-toast';
import { format, setHours, setMinutes } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// Helper to generate time options
const timeOptions = Array.from({ length: 24 * 2 }, (_, i) => {
  const hours = Math.floor(i / 2);
  const minutes = (i % 2) * 30;
  const date = setMinutes(setHours(new Date(), hours), minutes);
  const formatted12Hour = format(date, 'hh:mm a'); // 12-hour format (e.g., 01:30 PM)
  const formatted24Hour = format(date, 'HH:mm'); // 24-hour value for input
  return { label: formatted12Hour, value: formatted24Hour };
});


export default function SmartRemindersPage() {
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [reminderType, setReminderType] = useState<'vaccination' | 'follow-up' | ''>('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("09:00");
  const [result, setResult] = useState<SmartReminderOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Set the initial date only on the client to avoid hydration mismatch
    setSelectedDate(new Date());

    async function fetchWorkers() {
      try {
        const res = await fetch('/api/workers');
        if (res.ok) {
          const data = await res.json();
          setWorkers(data);
        } else {
          console.error("Failed to fetch workers");
        }
      } catch (error) {
        console.error("Error fetching workers", error);
      }
    }
    fetchWorkers();
  }, []);
  
  const selectedUser = useMemo(() => workers.find(w => w.health_id === selectedUserId), [selectedUserId, workers]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedUserId || !reminderType || !selectedDate || !selectedTime) {
        setError("Please select a user, reminder type, date, and time.");
        return;
    }
    
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const sendAtDate = setMinutes(setHours(selectedDate, hours), minutes);

      const output = await smartReminder({ 
        userId: selectedUserId, 
        reminderType,
        sendAt: sendAtDate.toISOString() 
      });
      setResult(output);
      toast({
        title: "Reminder Scheduled!",
        description: `A notification will be sent to ${output.sentTo} at the scheduled time.`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <div className="container">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <BellRing className="w-6 h-6 text-primary" />
                Smart Notifications & Adaptive Reminders
              </CardTitle>
              <CardDescription>
                Select a user and schedule a time to send them a personalized notification.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="user-select">Select User</Label>
                    <Select onValueChange={setSelectedUserId} value={selectedUserId}>
                      <SelectTrigger id="user-select">
                        <SelectValue placeholder="Select a user..." />
                      </SelectTrigger>
                      <SelectContent>
                        {workers.map(user => (
                          <SelectItem key={user.health_id} value={user.health_id}>
                            {user.full_name} ({user.phone})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="reminder-type">Reminder Type</Label>
                    <Select onValueChange={(value) => setReminderType(value as any)} value={reminderType}>
                       <SelectTrigger id="reminder-type">
                        <SelectValue placeholder="Select a type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vaccination">Vaccination</SelectItem>
                        <SelectItem value="follow-up">Follow-up</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="reminder-date">Date</Label>
                         <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                id="reminder-date"
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
                                !selectedDate && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="reminder-time">Time</Label>
                        <Select onValueChange={setSelectedTime} value={selectedTime}>
                           <SelectTrigger id="reminder-time">
                            <SelectValue placeholder="Select a time..." />
                          </SelectTrigger>
                          <SelectContent>
                            {timeOptions.map(option => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                    </div>
                </div>

                <Button type="submit" disabled={isLoading || !selectedUserId || !reminderType} className="w-full md:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Scheduling...
                    </>
                  ) : (
                    'Schedule Reminder'
                  )}
                </Button>
              </form>

              {result && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-2">Reminder Scheduled Successfully</h3>
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                       <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Notification Will Be Sent To</p>
                          <p className="text-sm font-mono">{result.sentTo}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Scheduled Time</p>
                          <p className="text-sm">{format(new Date(result.scheduledAt), "PPP 'at' p")}</p>
                        </div>
                      </div>
                       <div className="flex items-center gap-3">
                        <Languages className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Language</p>
                          <p className="text-sm">{result.language}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MessageSquare className="w-5 h-5 text-muted-foreground mt-1" />
                        <div>
                           <p className="font-semibold">Scheduled Message</p>
                           <p className="text-sm bg-secondary p-3 rounded-md">{result.message}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {error && (
                <div className="mt-6">
                   <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
           <Alert className="mt-8">
              <BellRing className="h-4 w-4" />
              <AlertTitle>How It Works</AlertTitle>
              <AlertDescription>
                This system uses a cron job to send reminders. A background task runs periodically to check for scheduled notifications that are due. To make this work in production, you need to set up a service (like Vercel Cron Jobs or a similar scheduler) to send a POST request to the `/api/cron` endpoint every minute.
              </AlertDescription>
            </Alert>
        </div>
      </main>
      <Footer />
    </div>
  );
}
