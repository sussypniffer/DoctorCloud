"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, Variants } from "framer-motion";
import { Activity, ShieldCheck, Stethoscope, ArrowRight, ActivitySquare, Shield, BrainCircuit, HeartPulse, UserCircle2 } from "lucide-react";
import Link from "next/link";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const floatingAnimation: any = {
  y: ["-10px", "10px"],
  transition: {
    y: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-36 md:pb-48 px-4 sm:px-8">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-secondary/20 blur-[120px]" />
        </div>

        <div className="container mx-auto max-w-screen-xl grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full w-fit">
              <BrainCircuit className="h-4 w-4" />
              <span className="text-sm font-medium">AI-Powered Healthcare</span>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                The Future of <br/>
                <span className="text-primary relative">
                  Clinical Care
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/20 -z-10 -rotate-1"></span>
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Experience seamless healthcare with AI diagnostics, secure medical records, and unified dashboards for both patients and doctors.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all text-base px-8 h-14">
                <Link href="/auth">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full text-base px-8 h-14 bg-background/50 backdrop-blur-sm border-2">
                <Link href="/dashboard/patient">
                  AI Diagnosis
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center space-x-4 pt-6 text-sm text-muted-foreground">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center z-10">
                    <UserCircle2 className="h-6 w-6 text-secondary-foreground" />
                  </div>
                ))}
              </div>
              <p>Trusted by <span className="font-semibold text-foreground">10,000+</span> users</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px] w-full"
          >
            {/* Abstract floating UI representation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div animate={floatingAnimation} className="relative z-20 glass rounded-2xl p-6 shadow-2xl w-80 mb-20 ml-20 border border-white/20 dark:border-white/10">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-primary/20 p-3 rounded-xl text-primary">
                    <HeartPulse className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Heart Rate</h3>
                    <p className="text-sm text-muted-foreground">Normal</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-3/4 rounded-full"></div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-foreground w-1/2 rounded-full"></div>
                  </div>
                </div>
              </motion.div>

              <motion.div animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1 } }} className="absolute z-10 glass rounded-2xl p-6 shadow-2xl w-72 -mt-32 -ml-32 border border-white/20 dark:border-white/10">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-muted-foreground">AI Diagnosis</span>
                    <BrainCircuit className="h-5 w-5 text-primary" />
                 </div>
                 <div className="space-y-2">
                    <div className="h-3 bg-muted rounded w-full"></div>
                    <div className="h-3 bg-muted rounded w-5/6"></div>
                    <div className="h-3 bg-primary/20 rounded w-4/6 mt-4"></div>
                 </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works / Benefits Section */}
      <section id="features" className="py-24 bg-muted/50 px-4 sm:px-8">
        <div className="container mx-auto max-w-screen-xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-4">Seamless Healthcare Journey</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Designed to connect patients and doctors effortlessly with advanced AI tools and secure infrastructure.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <BrainCircuit className="h-8 w-8 text-primary" />,
                title: "AI-Powered Diagnostics",
                desc: "Get instant preliminary analysis of your symptoms before you even see a doctor."
              },
              {
                icon: <ActivitySquare className="h-8 w-8 text-secondary-foreground" />,
                title: "Smart Dashboards",
                desc: "Role-specific interfaces for patients to track health and doctors to manage appointments."
              },
              {
                icon: <ShieldCheck className="h-8 w-8 text-primary" />,
                title: "Bank-Grade Security",
                desc: "Your medical records are encrypted and safely stored, accessible only to authorized personnel."
              }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Card className="h-full border-none shadow-lg bg-background/50 backdrop-blur hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="mb-6 inline-block p-4 bg-primary/10 rounded-2xl">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-4 sm:px-8 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto max-w-screen-md text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to transform your healthcare?</h2>
          <p className="text-primary-foreground/80 text-xl mb-10 max-w-xl mx-auto">
            Join thousands of patients and doctors who are already experiencing the future of medicine.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base px-8 h-14">
              <Link href="/auth">Create Free Account</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
