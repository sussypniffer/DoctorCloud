"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter,
  UserCircle2,
  ChevronRight,
  X,
  FileText,
  Activity,
  History,
  BrainCircuit
} from "lucide-react";

// Dummy data
const patients = [
  { id: 1, name: "Robert Davis", age: 58, condition: "Hypertension", lastVisit: "Oct 15, 2024", risk: "High" },
  { id: 2, name: "Sarah Williams", age: 34, condition: "Migraine", lastVisit: "Today", risk: "Low" },
  { id: 3, name: "Michael Chen", age: 45, condition: "Type 2 Diabetes", lastVisit: "Oct 10, 2024", risk: "Medium" },
  { id: 4, name: "Emma Thompson", age: 29, condition: "Vitamin D Deficiency", lastVisit: "Oct 05, 2024", risk: "Low" },
  { id: 5, name: "James Rodriguez", age: 62, condition: "Arthritis", lastVisit: "Sep 28, 2024", risk: "Medium" },
];

export default function PatientIndex() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-8rem)] flex relative">
      <div className={`flex-1 flex flex-col space-y-4 transition-all duration-300 ${selectedPatient ? 'pr-0 lg:pr-96' : ''}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Patient Index</h1>
            <p className="text-muted-foreground">Manage and view all your patients.</p>
          </div>
          <Button className="rounded-full">Add New Patient</Button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or condition..." 
              className="pl-9 glass border-none shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="glass border-none shadow-sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden flex-1 overflow-y-auto glass">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 sticky top-0 z-10 backdrop-blur-md">
              <tr>
                <th className="px-6 py-4 font-medium">Patient</th>
                <th className="px-6 py-4 font-medium">Condition</th>
                <th className="px-6 py-4 font-medium">Last Visit</th>
                <th className="px-6 py-4 font-medium">Risk Level</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr 
                  key={patient.id} 
                  className={`border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer ${selectedPatient?.id === patient.id ? 'bg-muted/50' : ''}`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <UserCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{patient.name}</div>
                        <div className="text-xs text-muted-foreground">{patient.age} yrs</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{patient.condition}</td>
                  <td className="px-6 py-4 text-muted-foreground">{patient.lastVisit}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                      ${patient.risk === 'High' ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400' : 
                        patient.risk === 'Medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'}`}
                    >
                      {patient.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <ChevronRight className="h-4 w-4 text-muted-foreground ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-out Panel */}
      <AnimatePresence>
        {selectedPatient && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setSelectedPatient(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full md:w-[450px] lg:w-96 bg-card border-l border-border shadow-2xl z-50 overflow-y-auto flex flex-col"
            >
              <div className="sticky top-0 z-10 bg-card/80 backdrop-blur-xl border-b border-border/50 p-4 flex items-center justify-between">
                <h3 className="font-semibold text-lg">Patient Details</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedPatient(null)} className="rounded-full">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="p-6 space-y-6 flex-1">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <UserCircle2 className="h-10 w-10" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedPatient.name}</h2>
                    <p className="text-muted-foreground">{selectedPatient.age} years old • Male</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 p-3 rounded-lg border border-border/50">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center"><Activity className="mr-1 h-3 w-3" /> Condition</div>
                    <div className="font-semibold">{selectedPatient.condition}</div>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg border border-border/50">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center"><History className="mr-1 h-3 w-3" /> Last Visit</div>
                    <div className="font-semibold">{selectedPatient.lastVisit}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm flex items-center text-primary">
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    AI Health Summary
                  </h4>
                  <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-sm leading-relaxed">
                    Patient has a history of {selectedPatient.condition}. Recent vitals show slight irregularities. Recommended to monitor blood pressure closely and schedule a follow-up lab test within 2 weeks.
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Recent Reports</h4>
                  <div className="space-y-2">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Lab Result #{2048 + i}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8">View</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-border/50 bg-muted/20 mt-auto">
                <Button className="w-full mb-2">View Full Medical History</Button>
                <Button variant="outline" className="w-full">Prescribe Medication</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
