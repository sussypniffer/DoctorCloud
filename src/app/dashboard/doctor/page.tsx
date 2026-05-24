"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  CalendarCheck, 
  FileWarning, 
  Lightbulb, 
  Clock, 
  ArrowRight,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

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

export default function DoctorDashboard() {
  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dr. Jenkins' Overview</h1>
          <p className="text-muted-foreground">You have 8 appointments today and 3 pending reports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full shadow-sm">
            <CalendarCheck className="mr-2 h-4 w-4" />
            Schedule
          </Button>
          <Button asChild className="rounded-full shadow-md shadow-primary/20">
            <Link href="/dashboard/doctor/patients">
              <Users className="mr-2 h-4 w-4" />
              Patient Index
            </Link>
          </Button>
        </div>
      </div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CalendarCheck className="h-16 w-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">
                3 completed, 5 remaining
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <FileWarning className="h-16 w-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
              <p className="text-xs text-muted-foreground mt-1 text-amber-500">
                Requires your review
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="glass border-none shadow-sm h-full relative overflow-hidden bg-rose-500/5 border-rose-500/20">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-rose-500">
              <AlertCircle className="h-16 w-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-rose-500">Critical Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-rose-500">1</div>
              <p className="text-xs text-rose-500/80 mt-1">
                Patient metrics out of bounds
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <Card className="bg-gradient-to-br from-secondary to-blue-200 dark:from-secondary/40 dark:to-blue-900/40 text-foreground border-none shadow-md h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Lightbulb className="h-16 w-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground/80">AI Diagnostic Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-foreground/70 mt-1">
                Generated in the last 24h
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 space-y-8"
        >
          <Card className="glass border-none shadow-sm">
            <CardHeader className="pb-3 border-b border-border/50">
              <div className="flex items-center justify-between">
                <CardTitle>Today's Schedule</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">View Calendar</Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {[
                  { time: "09:00 AM", name: "Michael Chen", type: "Follow-up", status: "Completed" },
                  { time: "10:30 AM", name: "Sarah Williams", type: "Initial Consult", status: "In Progress" },
                  { time: "11:45 AM", name: "James Rodriguez", type: "Report Review", status: "Waiting" },
                  { time: "02:00 PM", name: "Emma Thompson", type: "Routine Checkup", status: "Upcoming" },
                ].map((apt, i) => (
                  <div key={i} className="flex items-center p-4 hover:bg-muted/30 transition-colors">
                    <div className="w-24 shrink-0 text-sm font-medium text-muted-foreground flex items-center">
                      <Clock className="mr-1.5 h-3 w-3" />
                      {apt.time}
                    </div>
                    <div className="flex-1 min-w-0 px-4">
                      <p className="text-sm font-semibold truncate">{apt.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{apt.type}</p>
                    </div>
                    <div className="shrink-0">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                        ${apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                          apt.status === 'In Progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                          apt.status === 'Waiting' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                          'bg-muted text-muted-foreground'}`}
                      >
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-rose-200 dark:border-rose-900/50 shadow-sm bg-rose-50/50 dark:bg-rose-950/10">
            <CardHeader className="pb-3 border-b border-rose-100 dark:border-rose-900/50">
              <CardTitle className="text-rose-600 dark:text-rose-400 flex items-center">
                <AlertCircle className="mr-2 h-5 w-5" />
                Critical Patient Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex items-start space-x-4 bg-white dark:bg-background p-4 rounded-xl border border-rose-100 dark:border-rose-900/50 shadow-sm">
                <div className="bg-rose-100 dark:bg-rose-900/50 p-2 rounded-lg text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm">Robert Davis</h4>
                    <span className="text-xs text-muted-foreground">10 mins ago</span>
                  </div>
                  <p className="text-sm mt-1">Continuous abnormal heart rate detected. High risk of atrial fibrillation.</p>
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" variant="destructive" className="h-8">Review Data</Button>
                    <Button size="sm" variant="outline" className="h-8">Contact Patient</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <Card className="glass border-none shadow-sm h-full">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="flex items-center">
                <Lightbulb className="mr-2 h-5 w-5 text-amber-500" />
                AI Diagnostic Insights
              </CardTitle>
              <CardDescription>Generated from recent patient reports</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {[
                  { patient: "Emma Thompson", insight: "Blood work suggests Vitamin D deficiency.", conf: "92%" },
                  { patient: "James Rodriguez", insight: "MRI scan pattern matches early stage arthritis.", conf: "88%" },
                  { patient: "Sophia Lee", insight: "Symptom cluster indicates possible migraine trigger.", conf: "75%" }
                ].map((item, i) => (
                  <div key={i} className="p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold">{item.patient}</span>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{item.conf} Match</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{item.insight}</p>
                    <Button variant="ghost" size="sm" className="h-8 text-xs w-full justify-between border border-border/50 bg-background/50">
                      Review Findings <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
