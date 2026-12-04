"use client";

import * as React from "react";
import { H2, H3, Lead, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/ui/avatar";
import { Alert } from "@/components/ui/alert";
import { Accordion } from "@/components/ui/accordion";
import { Table } from "@/components/ui/data-display";
import { Item } from "@/components/ui/ai-chat";

type Page = "home" | "doctors" | "book" | "visits" | "profile" | "contact";

const DOCTORS = [
  { name: "Dr. Elena Chen", dept: "Cardiology", exp: "12 yrs", fee: "$120", status: "Available" },
  { name: "Dr. Raj Patel", dept: "General Medicine", exp: "9 yrs", fee: "$85", status: "Available" },
  { name: "Dr. Hannah Kim", dept: "Pediatrics", exp: "14 yrs", fee: "$95", status: "In Surgery" },
];

export function ClinicSite({ onNotify }: { onNotify: (msg: string) => void }) {
  const [page, setPage] = React.useState<Page>("home");
  const [specialty, setSpecialty] = React.useState("all");
  const [visitType, setVisitType] = React.useState("in-person");
  const [smsReminder, setSmsReminder] = React.useState(true);
  const [patientName, setPatientName] = React.useState("");
  const [selectedDoc, setSelectedDoc] = React.useState("Dr. Elena Chen");
  const [visits, setVisits] = React.useState([
    { id: "APT-201", patient: "Liam Carter", doctor: "Dr. Elena Chen", date: "Dec 05, 2026 • 10:00 AM", status: "Confirmed" },
    { id: "APT-198", patient: "Liam Carter", doctor: "Dr. Raj Patel", date: "Nov 12, 2026 • 02:30 PM", status: "Completed" },
  ]);

  function bookAppointment(e: React.FormEvent) {
    e.preventDefault();
    const next = {
      id: `APT-${Math.floor(202 + Math.random() * 700)}`,
      patient: patientName || "Liam Carter",
      doctor: selectedDoc,
      date: `Dec 08, 2026 • 11:00 AM (${visitType})`,
      status: "Confirmed",
    };
    setVisits((prev) => [next, ...prev]);
    setPatientName("");
    setPage("visits");
    onNotify(`Booked appointment ${next.id} with ${selectedDoc}`);
  }

  const filteredDoctors = DOCTORS.filter((d) => specialty === "all" || d.dept.toLowerCase().includes(specialty));

  return (
    <div style={{ border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-lg)", overflow: "hidden", background: "var(--ev-background)" }}>
      <header style={{ borderBottom: "1px solid var(--ev-border)", padding: "0.85rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <button type="button" onClick={() => setPage("home")} style={{ background: "none", border: 0, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", color: "var(--ev-foreground)" }}>
          CAREPLUS CLINIC
        </button>
        <nav style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
          {(["home", "doctors", "book", "visits", "profile", "contact"] as Page[]).map((p) => (
            <Button key={p} size="sm" variant={page === p ? "secondary" : "ghost"} onClick={() => setPage(p)}>
              {p === "book" ? "Book Visit" : p.charAt(0).toUpperCase() + p.slice(1)}
            </Button>
          ))}
        </nav>
      </header>

      <div style={{ padding: "2rem 1.5rem", display: "grid", gap: "2rem" }}>
        {page === "home" && (
          <>
            <Alert title="24/7 Emergency &amp; Urgent Care Open" description="Need immediate medical help? Call +1 (555) 911-0000 or visit our Main Campus ER." />

            <section style={{ padding: "2.25rem 1.5rem", borderRadius: "var(--ev-radius-lg)", background: "var(--ev-secondary)", display: "grid", gap: "0.85rem", justifyItems: "start" }}>
              <Badge variant="primary">Patient-First Healthcare</Badge>
              <H2 style={{ fontSize: "2rem" }}>Compassionate Healthcare, Simplified</H2>
              <Lead style={{ maxWidth: 580 }}>Book appointments online, view lab results, and connect with board-certified specialists.</Lead>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Button onClick={() => setPage("book")}>Book Appointment</Button>
                <Button variant="outline" onClick={() => setPage("doctors")}>Find a Doctor</Button>
              </div>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Specialists</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>45+</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Patients / Year</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>28,000</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Patient Rating</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>4.9 / 5</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Lab Turnaround</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>24 hrs</CardTitle></CardHeader></Card>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardTitle>Cardiology</CardTitle><CardDescription>Heart diagnostics &amp; preventive care.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>General Medicine</CardTitle><CardDescription>Same-day primary care visits.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Pediatrics</CardTitle><CardDescription>Specialized care for infants &amp; teens.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Diagnostics &amp; Lab</CardTitle><CardDescription>Digital bloodwork, MRI &amp; X-Ray.</CardDescription></CardHeader></Card>
            </div>
          </>
        )}

        {page === "doctors" && (
          <div style={{ display: "grid", gap: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
              <div><H3>Our Specialists</H3><Muted>Filter by specialty and book directly.</Muted></div>
              <div style={{ width: 200 }}>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <option value="all">All Specialties</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="general">General Medicine</option>
                  <option value="pediatrics">Pediatrics</option>
                </Select>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
              {filteredDoctors.map((d) => (
                <Card key={d.name}>
                  <CardHeader>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Avatar fallback={d.name.split(" ")[1].slice(0, 2).toUpperCase()} />
                      <Badge variant={d.status === "Available" ? "secondary" : "outline"}>{d.status}</Badge>
                    </div>
                    <CardTitle style={{ marginTop: "0.5rem" }}>{d.name}</CardTitle>
                    <CardDescription>{d.dept} • {d.exp} • {d.fee}/visit</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button style={{ width: "100%" }} onClick={() => { setSelectedDoc(d.name); setPage("book"); }}>Book Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {page === "book" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Book an Appointment</CardTitle><CardDescription>Schedule an in-person or video consultation.</CardDescription></CardHeader>
              <form onSubmit={bookAppointment}>
                <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                  <Field label="Consultation Type">
                    <Select value={visitType} onValueChange={setVisitType}>
                      <option value="in-person">In-Person Clinic Visit</option>
                      <option value="video">Video Telehealth</option>
                    </Select>
                  </Field>
                  <Field label="Patient Name"><Input required placeholder="Full name" value={patientName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPatientName(e.target.value)} /></Field>
                  <Field label="Doctor">
                    <Select value={selectedDoc} onValueChange={setSelectedDoc}>
                      {DOCTORS.map((d) => <option key={d.name} value={d.name}>{d.name} ({d.dept})</option>)}
                    </Select>
                  </Field>
                  <Field label="Symptoms / Reason"><Textarea placeholder="Briefly describe your symptoms..." /></Field>
                </CardContent>
                <CardFooter><Button type="submit" style={{ width: "100%" }}>Confirm Booking</Button></CardFooter>
              </form>
            </Card>
            <Card>
              <CardHeader><CardTitle>Before Your Visit</CardTitle></CardHeader>
              <CardContent>
                <Item title="1. Bring Photo ID &amp; Insurance" subtitle="Required at check-in" right={<Badge variant="outline">Step 1</Badge>} />
                <Item title="2. Arrive 10 Minutes Early" subtitle="For vitals and intake" right={<Badge variant="outline">Step 2</Badge>} />
                <Item title="3. Digital Prescriptions" subtitle="Sent directly to your pharmacy" right={<Badge variant="secondary">Step 3</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "visits" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>My Appointments &amp; Visits</CardTitle></CardHeader>
              <CardContent>
                <Table
                  headers={["Booking ID", "Patient", "Doctor", "Date & Time", "Status"]}
                  rows={visits.map((v) => [
                    v.id,
                    v.patient,
                    v.doctor,
                    v.date,
                    <Badge key={v.id} variant={v.status === "Confirmed" ? "primary" : "secondary"}>{v.status}</Badge>,
                  ])}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Lab Reports &amp; Prescriptions</CardTitle></CardHeader>
              <CardContent>
                <Item title="Complete Blood Count (CBC)" subtitle="Nov 14, 2026 • Normal Range" right={<Button size="sm" variant="outline" onClick={() => onNotify("Downloaded CBC Lab Report")}>Download PDF</Button>} />
                <Item title="Annual Lipid Panel" subtitle="Nov 14, 2026 • Reviewed by Dr. Patel" right={<Button size="sm" variant="outline" onClick={() => onNotify("Downloaded Lipid Panel")}>Download PDF</Button>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <Avatar fallback="LC" />
                  <div><CardTitle>Liam Carter</CardTitle><CardDescription>Patient ID: PT-8841 • Blood Group: O+</CardDescription></div>
                </div>
              </CardHeader>
              <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                <Field label="Insurance Provider"><Input defaultValue="BlueCross Health #99210" /></Field>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Muted>SMS Appointment Reminders</Muted>
                  <Switch checked={smsReminder} onCheckedChange={setSmsReminder} />
                </div>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Patient profile updated!")}>Save Profile</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Medical Summary</CardTitle></CardHeader>
              <CardContent style={{ display: "grid", gap: "0.75rem" }}>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <Badge variant="outline">Blood: O+</Badge><Badge variant="secondary">No Known Allergies</Badge>
                </div>
                <Item title="Emergency Contact" subtitle="Emma Carter • +1 (555) 774-2209" right={<Badge variant="outline">Primary</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "contact" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Contact Clinic Desk</CardTitle><CardDescription>Emergency Hotline: +1 (555) 911-0000</CardDescription></CardHeader>
              <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                <Field label="Your Name"><Input placeholder="Full name" /></Field>
                <Field label="Message"><Textarea placeholder="Ask about lab reports or billing..." /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Message sent to clinic desk!")}>Send</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Patient FAQ</CardTitle></CardHeader>
              <CardContent>
                <Accordion items={[{ id: "1", title: "Do you accept walk-ins?", content: "Yes, urgent care walk-ins are open 24/7." }, { id: "2", title: "How do I get lab results?", content: "Results appear in My Visits within 24 hours." }, { id: "3", title: "Do you offer video consultations?", content: "Yes, select Video Telehealth when booking." }]} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <footer style={{ borderTop: "1px solid var(--ev-border)", padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", background: "var(--ev-secondary)" }}>
        <Muted>© 2026 CarePlus Clinic — Built with Evident UI</Muted>
        <Muted>Open 24/7 • Emergency Care</Muted>
      </footer>
    </div>
  );
}
