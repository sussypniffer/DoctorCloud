"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  HeartPulse, 
  Thermometer, 
  Droplets, 
  Moon, 
  Calendar, 
  Clock, 
  FileText, 
  BrainCircuit,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const healthData = [
  { time: "00:00", value: 65 },
  { time: "04:00", value: 62 },
  { time: "08:00", value: 75 },
  { time: "12:00", value: 85 },
  { time: "16:00", value: 80 },
  { time: "20:00", value: 72 },
  { time: "24:00", value: 68 },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function PatientDashboard() {
  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, John</h1>
          <p className="text-muted-foreground">Here is your daily health summary</p>
        </div>
        <Button asChild className="rounded-full shadow-md shadow-primary/20">
          <Link href="/dashboard/patient/ai-diagnose">
            <BrainCircuit className="mr-2 h-4 w-4" />
            AI Symptom Check
          </Link>
        </Button>
      </div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Heart Rate</CardTitle>
              <div className="p-2 bg-rose-100 dark:bg-rose-900/30 rounded-full text-rose-500">
                <HeartPulse className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">72 bpm</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-emerald-500">Normal</span> · 2h ago
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Blood Pressure</CardTitle>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-500">
                <Activity className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">120/80</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-emerald-500">Optimal</span> · Yesterday
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Body Temp</CardTitle>
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-full text-amber-500">
                <Thermometer className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.6°F</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-emerald-500">Normal</span> · 5h ago
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="bg-gradient-to-br from-primary/80 to-primary text-primary-foreground border-none shadow-md h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-primary-foreground/80">Overall Wellness</CardTitle>
              <div className="p-2 bg-white/20 rounded-full text-white">
                <Shield className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">92%</div>
              <p className="text-xs text-primary-foreground/80 mt-1">
                +4% from last week
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-7">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-4"
        >
          <Card className="h-full glass border-none shadow-sm">
            <CardHeader>
              <CardTitle>Heart Rate Activity</CardTitle>
              <CardDescription>Your resting heart rate over the last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "var(--card)", borderRadius: "8px", border: "1px solid var(--border)" }}
                      itemStyle={{ color: "var(--foreground)" }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="md:col-span-3 space-y-4"
        >
          <Card className="glass border-none shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Upcoming Appointments</span>
                <Button variant="ghost" size="sm" className="text-xs text-primary">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-4 p-3 bg-background rounded-xl border border-border/50 transition-all hover:border-primary/30">
                <div className="bg-primary/10 p-3 rounded-lg text-primary flex flex-col items-center justify-center min-w-[60px]">
                  <span className="text-xs font-bold uppercase">Oct</span>
                  <span className="text-xl font-bold">24</span>
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="font-semibold text-sm">Dr. Sarah Jenkins</h4>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <Clock className="h-3 w-3 mr-1" /> 10:00 AM - Cardiologist
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-none shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Recent Reports</span>
                <Button variant="ghost" size="sm" className="text-xs text-primary">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="bg-secondary p-2 rounded-md text-secondary-foreground">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Blood Test Results</h4>
                    <p className="text-xs text-muted-foreground">Oct 15, 2024</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="bg-secondary p-2 rounded-md text-secondary-foreground">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">X-Ray Scan</h4>
                    <p className="text-xs text-muted-foreground">Sep 28, 2024</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

// Temporary icon for Wellness card since I missed importing it initially
function Shield(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
}
