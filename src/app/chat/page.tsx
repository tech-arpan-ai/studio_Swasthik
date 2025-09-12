'use client';

import {useState, useEffect, useRef} from 'react';
import Image from 'next/image';
import {Header} from '@/components/layout/header';
import {Footer} from '@/components/layout/footer';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {chat} from '@/ai/flows/chat';
import { type ChatInput } from '@/lib/schemas/chat';
import {cn} from '@/lib/utils';
import {Loader2, Mic, MicOff} from 'lucide-react';
import {Logo} from '@/components/logo';
import { useToast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'model';
  parts: {
    text?: string;
    imageUrl?: string;
  };
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();
  const chatContainerRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
    // Scroll to the bottom of the chat container when messages change
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    // A global SpeechRecognition instance
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast({
        variant: "destructive",
        title: "Browser Not Supported",
        description: "Your browser does not support voice recognition.",
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      stopRecording();
      // Automatically submit the form after voice input
      handleSendMessage(null, transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      toast({
        variant: "destructive",
        title: "Voice Recognition Error",
        description: "Something went wrong with voice recognition. Please try again.",
      });
      stopRecording();
    };
    
    recognition.onend = () => {
        stopRecording();
    };

    recognitionRef.current = recognition;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast]);

  const startRecording = () => {
    if (recognitionRef.current && !isRecording) {
      try {
        setInput('');
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Could not start recording:", error);
        toast({
            variant: "destructive",
            title: "Could not start recording",
            description: "Please check your microphone permissions and try again."
        });
      }
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };
  
  const toggleRecording = () => {
      if (isRecording) {
          stopRecording();
      } else {
          startRecording();
      }
  }


  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement> | null, voiceInput: string = '') => {
    if (e) e.preventDefault();
    const messageToSend = voiceInput || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMessage: Message = {role: 'user', parts: { text: messageToSend }};
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Create a simplified history for the AI
      const simplifiedHistory = messages.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.parts.text }], // Only send text parts in history
      }));

      const chatInput: ChatInput = {
        history: simplifiedHistory,
        message: messageToSend,
      };
      
      const response = await chat(chatInput);

      const modelMessage: Message = {
        role: 'model',
        parts: {
          text: response.text,
          imageUrl: response.imageUrl
        },
      };
      setMessages(prev => [...prev, modelMessage]);

    } catch (error) {
      console.error('Error getting response from AI:', error);
      const errorMessage: Message = {
        role: 'model',
        parts: { text: 'Sorry, I encountered an error. Please try again.' },
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-2xl mx-4 h-[70vh] flex flex-col">
          <CardHeader>
            <CardTitle>Chat with SATHI AI</CardTitle>
          </CardHeader>
          <CardContent ref={chatContainerRef} className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-3',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'model' && (
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        <Logo className="w-6 h-6" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'p-3 rounded-lg max-w-[80%]',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {message.parts.text && <p className="text-sm">{message.parts.text}</p>}
                    {message.parts.imageUrl && (
                        <div className="mt-2">
                           <Image 
                                src={message.parts.imageUrl} 
                                alt="Generated by AI"
                                width={300}
                                height={300}
                                className="rounded-md" 
                            />
                        </div>
                    )}
                  </div>
                   {message.role === 'user' && (
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
               {isLoading && (
                <div className="flex items-start gap-3 justify-start">
                   <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        <Logo className="w-6 h-6" />
                      </AvatarFallback>
                    </Avatar>
                  <div className="p-3 rounded-lg bg-muted flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
              <Input
                id="message"
                placeholder={isRecording ? "Listening..." : "Type or say something..."}
                className="flex-1"
                autoComplete="off"
                value={input}
                onChange={e => setInput(e.target.value)}
                disabled={isLoading}
              />
              <Button type="button" size="icon" onClick={toggleRecording} variant={isRecording ? "destructive" : "ghost"} disabled={recognitionRef.current === null || isLoading}>
                {isRecording ? <MicOff /> : <Mic />}
                <span className="sr-only">{isRecording ? "Stop recording" : "Start recording"}</span>
              </Button>
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send-horizontal"><path d="m3 3 3 9-3 9 19-9Z"/><path d="M6 12h16"/></svg>
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
