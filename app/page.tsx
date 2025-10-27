"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Users,
  Rocket,
  Star,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ExternalLink,
  Newspaper,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { label: "Members", value: "250+" },
  { label: "Projects", value: "40+" },
  { label: "Workshops", value: "80+" },
  { label: "Partners", value: "15+" },
];

const events = [
  {
    title: "Crosslinks Orientation 2025",
    date: "Nov 05, 2025",
    venue: "NSUT Main Auditorium",
    tag: "Flagship",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Web Dev Sprint — Tailwind Deep Dive",
    date: "Nov 15, 2025",
    venue: "Block B, Lab 302",
    tag: "Workshop",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Open Source Night",
    date: "Dec 03, 2025",
    venue: "Hackerspace, NSUT",
    tag: "Hackjam",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },
];

const projects = [
  {
    title: "Placement Portal Revamp",
    desc: "Next.js + tRPC + Postgres overhaul for campus placements.",
    url: "#",
  },
  {
    title: "Campus Maps",
    desc: "Interactive 3D map of NSUT built with Three.js.",
    url: "#",
  },
  {
    title: "EventHub",
    desc: "Unified event registrations with QR-based check-in.",
    url: "#",
  },
  {
    title: "Open Data API",
    desc: "Public REST API for clubs, events, and stats.",
    url: "#",
  },
];

const team = [
  {
    name: "Aarav Mehta",
    role: "President",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Ishita Roy",
    role: "Tech Lead",
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Kabir Sharma",
    role: "Design Lead",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Zoya Khan",
    role: "Operations Lead",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1200&auto=format&fit=crop",
  },
];

function Nav() {
  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-black" />
            <span className="font-semibold tracking-tight">Crosslinks NSUT</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((n) => (
              <a key={n.label} href={n.href} className="text-sm hover:opacity-80">
                {n.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button asChild>
              <a href="#contact">Join Us</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white" />
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-indigo-200 blur-3xl opacity-40" />
      <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-violet-200 blur-3xl opacity-40" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <Badge className="mb-4" variant="secondary">
              NSUT • Student Tech Community
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Build. Learn. Ship. Together.
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl">
              Crosslinks connects builders, designers, and leaders at NSUT to
              learn by doing, run real projects, and host events that level up
              the campus tech culture.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#events">Explore Events</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#projects" className="inline-flex items-center gap-2">
                  Our Projects <ArrowRight size={18} />
                </a>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <Card key={s.label} className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-2xl font-semibold">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-slate-100 shadow-inner overflow-hidden">
                <img
                  alt="Crosslinks collage"
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border">
                <div className="h-10 w-10 rounded-xl bg-black grid place-items-center">
                  <Rocket size={18} color="white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Launch Week</p>
                  <p className="text-xs text-slate-500">Nov–Dec 2025</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PartnersMarquee() {
  const logos = ["GitHub", "Figma", "Vercel", "GSOC", "JetBrains", "Postman"];
  return (
    <div className="py-8 border-y bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 overflow-hidden">
          <div className="shrink-0 text-xs tracking-wider text-slate-500">
            Trusted by our partners
          </div>
          <div className="flex gap-10 animate-[scroll_35s_linear_infinite] whitespace-nowrap">
            {logos.concat(logos).map((l, i) => (
              <span key={i} className="text-slate-400 text-sm">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Badge variant="outline" className="mb-3">About</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Who we are</h2>
            <p className="mt-4 text-slate-600">
              Crosslinks is the official networking and tech community of NSUT. We
              host hands-on workshops, ship college-wide products, mentor junior
              members, and collaborate with industry partners.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3"><Star size={16} className="mt-1"/> Merit-first, welcoming culture</li>
              <li className="flex items-start gap-3"><Users size={16} className="mt-1"/> Peer-led learning and mentorship</li>
              <li className="flex items-start gap-3"><CalendarDays size={16} className="mt-1"/> Consistent events and sprints</li>
            </ul>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {["Product", "Design", "Open Source", "DevRel"].map((t) => (
              <Card key={t} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg">{t}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">
                    We run tracks where members build portfolio-grade work with
                    real mentorship and clear outcomes.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="py-16 lg:py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <Badge variant="outline" className="mb-3">Events</Badge>
            <h2 className="text-3xl font-bold tracking-tight">What’s coming up</h2>
          </div>
          <Button variant="outline" asChild>
            <a href="#" className="inline-flex gap-2">All Events <ExternalLink size={16}/></a>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {events.map((e) => (
            <Card key={e.title} className="overflow-hidden rounded-2xl">
              <div className="aspect-[16/9] bg-slate-100">
                <img src={e.img} alt={e.title} className="h-full w-full object-cover"/>
              </div>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{e.tag}</Badge>
                  <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                    <CalendarDays size={14}/> {e.date}
                  </span>
                </div>
                <CardTitle className="text-lg">{e.title}</CardTitle>
                <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1">
                  <MapPin size={14}/> {e.venue}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <Badge variant="outline" className="mb-3">Projects</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Things we’ve shipped</h2>
          </div>
          <Button variant="outline" asChild>
            <a href="#">GitHub <Github size={16} className="ml-2"/></a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4">
          {projects.map((p) => (
            <Card key={p.title} className="rounded-2xl h-full">
              <CardHeader>
                <CardTitle className="text-lg">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 min-h-[48px]">{p.desc}</p>
                <Button className="mt-4 w-full" asChild>
                  <a href={p.url}>
                    View <ArrowRight size={16} className="ml-2"/>
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 text-xs text-slate-500">
          Want to contribute? Check out issues tagged “good first issue.”
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="py-16 lg:py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Badge variant="outline" className="mb-3">Team</Badge>
        <h2 className="text-3xl font-bold tracking-tight">Meet the core</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <Card key={m.name} className="overflow-hidden rounded-2xl">
              <div className="aspect-square bg-slate-100">
                <img src={m.img} alt={m.name} className="h-full w-full object-cover"/>
              </div>
              <CardContent className="p-4">
                <p className="font-medium">{m.name}</p>
                <p className="text-xs text-slate-500">{m.role}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="icon" variant="outline" className="h-8 w-8" asChild>
                    <a href="#"><Github size={16}/></a>
                  </Button>
                  <Button size="icon" variant="outline" className="h-8 w-8" asChild>
                    <a href="#"><Linkedin size={16}/></a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section id="contact" className="py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="outline" className="mb-3">Stay in the loop</Badge>
        <h2 className="text-3xl font-bold tracking-tight">Subscribe for event drops</h2>
        <p className="mt-3 text-slate-600">
          No spam. Only event announcements, workshops, and project openings.
        </p>
        <form className="mt-6 flex gap-3" onSubmit={(e) => e.preventDefault()}>
          <Input type="email" placeholder="nsut.rollno@nsut.ac.in" className="h-11" />
          <Button type="submit" className="h-11">Subscribe</Button>
        </form>
        <p className="mt-2 text-xs text-slate-500">By subscribing, you agree to our updates.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-black" />
              <span className="font-semibold">Crosslinks NSUT</span>
            </div>
            <p className="text-sm text-slate-500 mt-3">
              Student-led tech community at Netaji Subhas University of Technology.
            </p>
          </div>
          <div>
            <p className="font-medium mb-2">Navigate</p>
            <ul className="text-sm space-y-2">
              {navItems.map((n) => (
                <li key={n.label}><a href={n.href} className="hover:opacity-80">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Resources</p>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:opacity-80 inline-flex items-center gap-2"><Newspaper size={14}/> Blog</a></li>
              <li><a href="#" className="hover:opacity-80">Community Guidelines</a></li>
              <li><a href="#" className="hover:opacity-80">Brand Kit</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Get in touch</p>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" asChild>
                <a href="mailto:hello@crosslinksnsut.in"><Mail size={16}/></a>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <a href="#"><Github size={16}/></a>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <a href="#"><Linkedin size={16}/></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-10 text-xs text-slate-400">© {new Date().getFullYear()} Crosslinks NSUT. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Nav />
      <Hero />
      <PartnersMarquee />
      <About />
      <Events />
      <Projects />
      <Team />
      <Newsletter />
      <Footer />
    </div>
  );
}
