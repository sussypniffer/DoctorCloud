"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BrainCircuit, Send, Mic, Paperclip, AlertTriangle, CheckCircle2, User, ActivitySquare, ArrowRight } from "lucide-react";

type Message = {
  role: "user" | "ai";
  content: React.ReactNode;
};

export default function AIDiagnose() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content: (
        <div className="space-y-2">
          <p>Hello John. I'm your AI Medical Assistant.</p>
          <p>Please describe your symptoms, or upload a recent medical report for analysis. How can I help you today?</p>
        </div>
      )
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = input;
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: "ai",
        content: (
          <div className="space-y-4">
            <p>Based on your symptoms: <span className="font-semibold">"{userMsg}"</span></p>
            
            <div className="bg-background rounded-lg p-4 border border-border mt-2">
              <h4 className="text-sm font-semibold flex items-center text-primary mb-2">
                <ActivitySquare className="mr-2 h-4 w-4" /> AI Preliminary Analysis
              </h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Confidence Score</span>
                <span className="text-sm font-bold text-primary">85%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                <div className="h-full bg-primary w-[85%] rounded-full"></div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-start">
                  <AlertTriangle className="h-4 w-4 text-amber-500 mr-2 mt-0.5 shrink-0" />
                  <p className="text-sm">Possible conditions: Migraine, Tension Headache.</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2 mt-0.5 shrink-0" />
                  <p className="text-sm">Suggested precautions: Rest in a dark, quiet room. Stay hydrated.</p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm mb-2 font-medium">Recommended Next Steps:</p>
              <Button variant="outline" size="sm" className="w-full justify-between">
                <span>Book consultation with Dr. Sarah Jenkins (Neurologist)</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-2 italic">
              Disclaimer: This AI analysis is for informational purposes only and does not replace professional medical advice.
            </p>
          </div>
        )
      }]);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight flex items-center">
          <BrainCircuit className="mr-3 h-8 w-8 text-primary" />
          AI Diagnose
        </h1>
        <p className="text-muted-foreground mt-1">Chat with our advanced AI to analyze your symptoms.</p>
      </div>

      <Card className="flex-1 flex flex-col glass border-none shadow-md overflow-hidden">
        {/* Chat Area */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-6">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                    msg.role === "user" ? "bg-primary text-primary-foreground ml-3" : "bg-secondary text-secondary-foreground mr-3"
                  }`}>
                    {msg.role === "user" ? <User className="h-4 w-4" /> : <BrainCircuit className="h-4 w-4" />}
                  </div>
                  <div className={`rounded-2xl p-4 text-sm ${
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : "bg-muted/50 text-foreground rounded-tl-none border border-border/50"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="flex flex-row max-w-[85%]">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary text-secondary-foreground mr-3 flex items-center justify-center">
                    <BrainCircuit className="h-4 w-4" />
                  </div>
                  <div className="bg-muted/50 rounded-2xl rounded-tl-none p-4 flex items-center space-x-2 border border-border/50">
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                    <span className="text-xs text-muted-foreground ml-2">Analyzing...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        {/* Input Area */}
        <div className="p-4 bg-background/50 border-t border-border/50">
          <form onSubmit={handleSend} className="relative flex items-center space-x-2">
            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground shrink-0 rounded-full">
              <Paperclip className="h-5 w-5" />
            </Button>
            
            <div className="relative flex-1">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your symptoms here..." 
                className="w-full pr-10 rounded-full border-border/50 bg-background h-12"
                disabled={isTyping}
              />
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                className="absolute right-1 top-1 text-muted-foreground hover:text-primary rounded-full h-10 w-10"
              >
                <Mic className="h-4 w-4" />
              </Button>
            </div>

            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isTyping} 
              className="rounded-full h-12 w-12 shrink-0 shadow-md"
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
