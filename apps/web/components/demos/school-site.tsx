"use client";

import * as React from "react";
import { Blockquote, H2, H3, Lead, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/feedback";
import { Accordion } from "@/components/ui/accordion";
import { DataTable, Table } from "@/components/ui/data-display";
import { Item } from "@/components/ui/ai-chat";

type Page = "home" | "courses" | "students" | "grades" | "profile" | "contact";

export function SchoolSite({ onNotify }: { onNotify: (msg: string) => void }) {
  const [page, setPage] = React.useState<Page>("home");
  const [dept, setDept] = React.useState("all");

  const courses = [
    { title: "Computer Science AP", dept: "stem", grade: "Grades 10–12", teacher: "Prof. Alan T.", seats: "Open" },
    { title: "Applied Physics", dept: "stem", grade: "Grades 10–12", teacher: "Dr. Marie C.", seats: "Open" },
    { title: "Mathematics Honors", dept: "stem", grade: "Grades 9–12", teacher: "Ms. Ada L.", seats: "Limited" },
    { title: "Studio Fine Arts", dept: "arts", grade: "Grades 9–12", teacher: "Mr. Leo V.", seats: "Open" },
  ].filter((c) => dept === "all" || c.dept === dept);

  return (
    <div style={{ border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-lg)", overflow: "hidden", background: "var(--ev-background)" }}>
      <header style={{ borderBottom: "1px solid var(--ev-border)", padding: "0.85rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <button type="button" onClick={() => setPage("home")} style={{ background: "none", border: 0, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", color: "var(--ev-foreground)" }}>
          OAKRIDGE ACADEMY
        </button>
        <nav style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
          {(["home", "courses", "students", "grades", "profile", "contact"] as Page[]).map((p) => (
            <Button key={p} size="sm" variant={page === p ? "secondary" : "ghost"} onClick={() => setPage(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Button>
          ))}
        </nav>
      </header>

      <div style={{ padding: "2rem 1.5rem", display: "grid", gap: "2rem" }}>
        {page === "home" && (
          <>
            <section style={{ padding: "2.5rem 1.5rem", borderRadius: "var(--ev-radius-lg)", background: "var(--ev-secondary)", display: "grid", gap: "0.85rem", justifyItems: "start" }}>
              <Badge variant="primary">Academic Year 2026–2027</Badge>
              <H2 style={{ fontSize: "2rem" }}>Empowering Future Innovators</H2>
              <Lead style={{ maxWidth: 600 }}>Unified campus portal for students, parents, and faculty — courses, grades, attendance, and admissions.</Lead>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Button onClick={() => setPage("courses")}>Explore Courses</Button>
                <Button variant="outline" onClick={() => setPage("grades")}>View Report Card</Button>
                <Button variant="ghost" onClick={() => setPage("contact")}>Book Campus Tour</Button>
              </div>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Enrolled Students</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>1,240</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Faculty Members</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>86</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Avg Attendance</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>95.4%</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>College Acceptance</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>99.1%</CardTitle></CardHeader></Card>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardTitle>STEM &amp; Robotics</CardTitle><CardDescription>Award-winning labs and coding clubs.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Visual &amp; Performing Arts</CardTitle><CardDescription>Orchestra, theater, and digital design.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Varsity Athletics</CardTitle><CardDescription>14 competitive sports teams.</CardDescription></CardHeader></Card>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.25rem" }}>
              <Card>
                <CardHeader><CardTitle>Principal&apos;s Message</CardTitle></CardHeader>
                <CardContent>
                  <Blockquote>&ldquo;Our mission is to nurture curiosity, character, and lifelong learning in every student.&rdquo;</Blockquote>
                  <Muted style={{ marginTop: "0.75rem" }}>— Dr. Evelyn Foster, Principal</Muted>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Notice Board &amp; Events</CardTitle></CardHeader>
                <CardContent>
                  <Item title="Annual Science Fair" subtitle="Dec 18, 2026 • Main Auditorium" right={<Badge variant="secondary">Event</Badge>} />
                  <Item title="Winter Term Exams Schedule" subtitle="Published for Grades 9–12" right={<Badge variant="outline">Academic</Badge>} />
                  <Item title="Parent-Teacher Conference" subtitle="Dec 22, 2026 • Online &amp; Campus" right={<Badge variant="primary">RSVP</Badge>} />
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {page === "courses" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
              <div><H3>Departments &amp; Courses</H3><Muted>Browse curriculum by department.</Muted></div>
              <div style={{ width: 180 }}>
                <Select value={dept} onValueChange={setDept}>
                  <option value="all">All Departments</option>
                  <option value="stem">STEM</option>
                  <option value="arts">Arts</option>
                </Select>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1rem" }}>
              {courses.map((c) => (
                <Card key={c.title}>
                  <CardHeader>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <Badge variant="outline">{c.grade}</Badge>
                      <Badge variant={c.seats === "Open" ? "secondary" : "primary"}>{c.seats}</Badge>
                    </div>
                    <CardTitle style={{ marginTop: "0.5rem" }}>{c.title}</CardTitle>
                    <CardDescription>Instructor: {c.teacher}</CardDescription>
                  </CardHeader>
                  <CardFooter><Button variant="outline" style={{ width: "100%" }} onClick={() => onNotify(`Requested syllabus for ${c.title}`)}>View Syllabus</Button></CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {page === "students" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Student Directory</CardTitle><CardDescription>Filter students by name, grade, or house.</CardDescription></CardHeader>
              <CardContent>
                <DataTable
                  headers={["ID", "Student", "Grade", "House"]}
                  rows={[
                    ["ST-101", "Ethan Brooks", "Grade 10A", "Orion"],
                    ["ST-102", "Zara Ali", "Grade 11B", "Phoenix"],
                    ["ST-103", "Noah Sato", "Grade 12A", "Orion"],
                    ["ST-104", "Chloe Wang", "Grade 10B", "Lyra"],
                  ]}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Honor Roll &amp; Clubs</CardTitle></CardHeader>
              <CardContent>
                <Item title="Robotics Club" subtitle="34 active members • Meets Thursdays" right={<Badge variant="secondary">STEM</Badge>} />
                <Item title="Debate Society" subtitle="22 active members • Regional Champions" right={<Badge variant="outline">Humanities</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "grades" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Cumulative GPA</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>3.92 / 4.0</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Term Attendance</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>98%</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Credits Completed</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>18 / 24</CardTitle></CardHeader></Card>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              <Card>
                <CardHeader><CardTitle>Today&apos;s Timetable</CardTitle></CardHeader>
                <CardContent>
                  <Item title="Mathematics" subtitle="09:00 AM • Room 204 • Ms. Ada L." right={<Badge variant="secondary">Done</Badge>} />
                  <Item title="Physics Lab" subtitle="10:30 AM • Lab 2 • Dr. Marie C." right={<Badge variant="primary">Now</Badge>} />
                  <Item title="Computer Science" subtitle="01:00 PM • Room 108 • Prof. Alan T." right={<Badge variant="outline">Next</Badge>} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Term Report Card</CardTitle></CardHeader>
                <CardContent>
                  <Table
                    headers={["Subject", "Progress", "Grade"]}
                    rows={[
                      ["Mathematics", <Progress key="1" value={92} />, "A"],
                      ["Physics", <Progress key="2" value={85} />, "B+"],
                      ["Computer Science", <Progress key="3" value={97} />, "A+"],
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {page === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <Avatar fallback="EB" />
                  <div><CardTitle>Ethan Brooks</CardTitle><CardDescription>Student ID: ST-101 • Grade 10A</CardDescription></div>
                </div>
              </CardHeader>
              <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                <Field label="Guardian Name"><Input defaultValue="Claire Brooks" /></Field>
                <Field label="Guardian Phone"><Input defaultValue="+1 (555) 892-1120" /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Student profile saved!")}>Update Details</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Tuition &amp; Library</CardTitle></CardHeader>
              <CardContent>
                <Item title="Fall 2026 Tuition" subtitle="Paid in full on Sep 01, 2026" right={<Badge variant="secondary">Paid</Badge>} />
                <Item title="Borrowed: Clean Code" subtitle="Due back: Dec 14, 2026" right={<Badge variant="outline">Library</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "contact" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Admissions &amp; Campus Inquiry</CardTitle><CardDescription>Office hours: Mon–Fri, 8:00 AM – 4:30 PM</CardDescription></CardHeader>
              <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                <Field label="Parent Name"><Input placeholder="Full name" /></Field>
                <Field label="Applying For"><Select defaultValue="g9"><option value="g9">Grade 9</option><option value="g10">Grade 10</option><option value="g11">Grade 11</option></Select></Field>
                <Field label="Message"><Textarea placeholder="Ask about campus tours or admissions..." /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Admission inquiry sent!")}>Send Inquiry</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Admissions FAQ</CardTitle></CardHeader>
              <CardContent>
                <Accordion items={[{ id: "1", title: "When do applications open?", content: "Applications open every January for the fall term." }, { id: "2", title: "Are scholarships available?", content: "Yes, merit and need-based financial aid is offered." }, { id: "3", title: "Can we schedule a campus tour?", content: "Tours run every Tuesday and Thursday morning." }]} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <footer style={{ borderTop: "1px solid var(--ev-border)", padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", background: "var(--ev-secondary)" }}>
        <Muted>© 2026 Oakridge Academy — Built with Evident UI</Muted>
        <Muted>Campus: 400 University Ave</Muted>
      </footer>
    </div>
  );
}
