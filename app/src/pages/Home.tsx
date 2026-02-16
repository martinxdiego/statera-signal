import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Activity, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  FileSearch, 
  LineChart, 
  Microscope, 
  ShieldCheck, 
  Waves 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10 px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide mb-6">
                MEDTECH SIGNAL PROCESSING EXCELLENCE
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                Clinical-Grade <br className="hidden md:block"/>
                <span className="text-primary">Signal Stability</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Transforming noisy sensor data into reliable clinical vitals. 
              We solve motion artifacts and signal drift for next-gen medical devices.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Button size="lg" className="h-14 px-8 text-lg rounded-xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all" onClick={scrollToContact}>
                Request Audit
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl bg-white/50 backdrop-blur border-border hover:bg-white" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                What we do
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- PROBLEM SECTION --- */}
      <section id="problem" className="py-24 bg-white border-y border-border">
        <div className="container px-4 md:px-6">
          <SectionHeader 
            badge="The Challenge"
            title="Why Standard Filters Fail"
            description="Real-world patient movement creates complex noise that traditional bandpass filters cannot remove without destroying the underlying signal."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Waves,
                title: "Motion Artifacts",
                desc: "Ambulatory monitoring introduces non-linear noise spikes that mimic cardiac events, causing false positives."
              },
              {
                icon: Activity,
                title: "Signal Drift",
                desc: "Sensor contact instability leads to baseline wander, making accurate DC-offset measurements impossible."
              },
              {
                icon: LineChart,
                title: "Unstable Vitals",
                desc: "Heart rate and respiratory rate variability are lost when aggressive smoothing is applied to fix noise."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-lg bg-white border border-border flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <item.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-24 bg-secondary/20">
        <div className="container px-4 md:px-6">
          <SectionHeader 
            badge="Our Expertise"
            title="Specialized Engineering Services"
          />

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-border shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileSearch className="text-primary w-6 h-6" />
                </div>
                <CardTitle className="text-2xl">Clinical Signal Audit</CardTitle>
                <CardDescription className="text-base mt-2">
                  A deep-dive analysis of your raw sensor data.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Identification of noise sources (optical vs. mechanical)</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>SNR quantification across patient demographics</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Feasibility report for clinical trial readiness</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Cpu className="text-primary w-6 h-6" />
                </div>
                <CardTitle className="text-2xl">Implementation & Optimization</CardTitle>
                <CardDescription className="text-base mt-2">
                  Custom algorithms deployed to your firmware or cloud.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Custom Kalman Filter / UKF design and tuning</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Sensor fusion (Accelerometer + PPG/ECG)</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Embedded C/C++ optimization for low-power MCUs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section id="process" className="py-24 bg-white border-y border-border">
        <div className="container px-4 md:px-6">
          <SectionHeader 
            badge="Methodology"
            title="The Statera Process"
            description="We move from raw data to validated algorithm in three structured phases."
          />

          <div className="relative max-w-4xl mx-auto mt-16">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -z-10 -translate-y-1/2" />

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { title: "Diagnose", step: "01", desc: "Ingest raw data and characterize noise profiles." },
                { title: "Model", step: "02", desc: "Design state-space models specific to your physiology." },
                { title: "Validate", step: "03", desc: "Verify against gold-standard reference devices." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-border shadow-sm text-center relative">
                  <div className="w-12 h-12 rounded-full bg-foreground text-white flex items-center justify-center text-lg font-bold mx-auto mb-4 border-4 border-white shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- ENGINEERING TARGETS (ANIMATED) --- */}
      <section id="targets" className="py-24 bg-foreground text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1f7a8c 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <SectionHeader 
            light
            badge="Impact"
            title="Typical Engineering Targets"
            description="Results we consistently achieve for FDA-cleared devices."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <AnimatedCounter value={40} suffix="%" label="Improved Signal Stability" delay={0} />
            <AnimatedCounter value={95} suffix="%" label="Beat Detection Accuracy" delay={0.2} />
            <AnimatedCounter value={60} suffix="%" label="Reduced Noise Variance" delay={0.4} />
            <AnimatedCounter value={30} suffix="ms" label="Reduced Latency" delay={0.6} />
          </div>
        </div>
      </section>

      {/* --- TECH/TRUST SECTION --- */}
      <section id="tech" className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                align="left"
                badge="Technology"
                title="Beyond Simple Filtering"
                description="We employ advanced estimation theory to separate signal from noise dynamically."
              />
              <div className="space-y-6">
                {[
                  "State-space modeling of cardiovascular dynamics",
                  "Unscented Kalman Filters (UKF) for non-linear systems",
                  "Adaptive noise cancellation using reference accelerometers",
                  "Real-time arrhythmia rejection logic"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Microscope className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-lg text-foreground/80 font-medium">{item}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 p-6 bg-secondary/30 rounded-xl border border-border flex gap-4 items-center">
                <ShieldCheck className="w-10 h-10 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">Compliance Ready</h4>
                  <p className="text-sm text-muted-foreground">Documentation support for FDA 510(k) software submission (IEC 62304).</p>
                </div>
              </div>
            </div>

            {/* Illustration / Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl transform rotate-3 scale-105 opacity-50 blur-xl" />
              <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-2xl">
                {/* Simulated Signal Graph UI */}
                <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                   <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500"/>
                     <div className="w-3 h-3 rounded-full bg-yellow-500"/>
                     <div className="w-3 h-3 rounded-full bg-green-500"/>
                   </div>
                   <div className="text-xs font-mono text-slate-400">statera_algo_v2.1.cpp</div>
                </div>
                <div className="p-8 bg-slate-950 min-h-[400px] flex items-center justify-center relative overflow-hidden">
                  {/* Grid Lines */}
                  <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.2 }}></div>
                  
                  {/* Simulated Noisy Signal (Red) */}
                  <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                     <path d="M0 50 Q 10 40, 20 60 T 40 50 T 60 70 T 80 40 T 100 50" fill="none" stroke="red" strokeWidth="0.5" />
                     <path d="M0 55 Q 15 35, 25 65 T 45 45 T 65 75 T 85 35 T 100 55" fill="none" stroke="red" strokeWidth="0.5" />
                  </svg>
                  
                  {/* Clean Signal (Teal - Primary) */}
                  <svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_10px_rgba(31,122,140,0.5)]" viewBox="0 0 400 200">
                    <path d="M0 100 L 40 100 L 50 40 L 60 160 L 70 100 L 100 100 L 140 100 L 150 40 L 160 160 L 170 100 L 200 100 L 240 100 L 250 40 L 260 160 L 270 100 L 300 100 L 340 100 L 350 40 L 360 160 L 370 100 L 400 100" 
                      fill="none" 
                      stroke="#1f7a8c" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                  
                  <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-3 py-1 rounded text-xs font-mono text-primary border border-primary/20">
                    Signal Quality Index: 98.4%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 bg-secondary/30 border-t border-border">
        <div className="container px-4 md:px-6">
          <SectionHeader 
            badge="Start a Project"
            title="Let's Stabilize Your Signal"
            description="Tell us about your sensor challenges. Our engineers will review your requirements and propose a technical roadmap."
          />
          
          <div className="max-w-2xl mx-auto">
             <ContactForm />
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-foreground text-white py-12 md:py-16 border-t border-white/10">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Statera Signal</h3>
              <p className="text-white/60 max-w-sm leading-relaxed">
                We bridge the gap between raw sensor outputs and clinical truth. Advanced signal processing for the future of MedTech.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/90">Services</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Signal Audits</li>
                <li>Algorithm Design</li>
                <li>Validation Studies</li>
                <li>Embedded Implementation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/90">Contact</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>info@staterasignal.com</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>&copy; {new Date().getFullYear()} Statera Signal. All rights reserved.</p>
            <p className="text-center md:text-right max-w-md">
              DISCLAIMER: Statera Signal provides engineering services and software components. We do not manufacture medical devices. Our software must be validated within your specific device quality management system.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
