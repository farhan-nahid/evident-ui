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
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/feedback";
import { Accordion } from "@/components/ui/accordion";
import { Chart, DataTable, Table } from "@/components/ui/data-display";
import { Dialog } from "@/components/ui/overlays";
import { Item } from "@/components/ui/ai-chat";

type Page = "home" | "employees" | "leave" | "payroll" | "profile" | "contact";

export function HrmSite({ onNotify }: { onNotify: (msg: string) => void }) {
  const [page, setPage] = React.useState<Page>("home");
  const [addOpen, setAddOpen] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [newRole, setNewRole] = React.useState("");
  const [employees, setEmployees] = React.useState([
    ["Sarah Jenkins", "Staff Engineer", "Engineering", "Remote"],
    ["David Kim", "Product Designer", "Design", "New York"],
    ["Amina Patel", "Product Manager", "Product", "London"],
    ["Marcus Reed", "Account Executive", "Sales", "Chicago"],
  ]);
  const [leaves, setLeaves] = React.useState([
    { id: 1, name: "Sarah Jenkins", dept: "Engineering", days: "3 days", status: "Pending" },
    { id: 2, name: "David Kim", dept: "Design", days: "1 day", status: "Pending" },
    { id: 3, name: "Amina Patel", dept: "Product", days: "5 days", status: "Approved" },
  ]);

  function handleAddEmployee(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setEmployees((prev) => [[newName.trim(), newRole.trim() || "Specialist", "Operations", "Remote"], ...prev]);
    setNewName("");
    setNewRole("");
    setAddOpen(false);
    onNotify("New employee added to directory!");
  }

  return (
    <div style={{ border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-lg)", overflow: "hidden", background: "var(--ev-background)" }}>
      <header style={{ borderBottom: "1px solid var(--ev-border)", padding: "0.85rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <button type="button" onClick={() => setPage("home")} style={{ background: "none", border: 0, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", color: "var(--ev-foreground)" }}>
          PEOPLEOPS HR
        </button>
        <nav style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
          {(["home", "employees", "leave", "payroll", "profile", "contact"] as Page[]).map((p) => (
            <Button key={p} size="sm" variant={page === p ? "secondary" : "ghost"} onClick={() => setPage(p)}>
              {p === "contact" ? "HR Desk" : p.charAt(0).toUpperCase() + p.slice(1)}
            </Button>
          ))}
        </nav>
      </header>

      <div style={{ padding: "2rem 1.5rem", display: "grid", gap: "2rem" }}>
        {page === "home" && (
          <>
            <section style={{ padding: "2.25rem 1.5rem", borderRadius: "var(--ev-radius-lg)", background: "var(--ev-secondary)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <Badge variant="primary">PeopleOps Portal</Badge>
                <H2 style={{ marginTop: "0.5rem" }}>Good afternoon, Sarah</H2>
                <Lead style={{ fontSize: "1rem", marginTop: "0.25rem" }}>Manage your team, time off, performance reviews, and payroll.</Lead>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <Button onClick={() => setPage("leave")}>Request Leave</Button>
                <Button variant="outline" onClick={() => setPage("payroll")}>View Payslips</Button>
              </div>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Total Headcount</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>{144 + employees.length}</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Attendance Today</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>94.2%</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Pending Leave</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>{leaves.filter((l) => l.status === "Pending").length}</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Open Positions</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>7</CardTitle></CardHeader></Card>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.25rem" }}>
              <Card>
                <CardHeader><CardTitle>Company Announcements</CardTitle></CardHeader>
                <CardContent>
                  <Item title="Annual Health Benefits Enrollment" subtitle="Deadline: Dec 15, 2026" right={<Badge variant="secondary">HR</Badge>} />
                  <Item title="Winter Holiday Schedule" subtitle="Offices closed Dec 25 – Jan 1" right={<Badge variant="outline">Notice</Badge>} />
                  <Item title="Q4 Performance Reviews Open" subtitle="Self-reviews due Dec 20" right={<Badge variant="primary">Action</Badge>} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Celebrations &amp; Holidays</CardTitle></CardHeader>
                <CardContent>
                  <Item title="David Kim — 3 Year Anniversary" subtitle="Dec 06 • Design Team" right={<Badge variant="secondary">🎉</Badge>} />
                  <Item title="Christmas Day (Public Holiday)" subtitle="Dec 25, 2026 • All Offices" right={<Badge variant="outline">Holiday</Badge>} />
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {page === "employees" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
              <div><H3>Employee Directory</H3><Muted>Searchable company-wide roster.</Muted></div>
              <Button onClick={() => setAddOpen(true)}>+ Add Employee</Button>
            </div>
            <Card>
              <CardContent style={{ paddingTop: "1.5rem" }}>
                <DataTable headers={["Name", "Title", "Department", "Location"]} rows={employees} />
              </CardContent>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardTitle style={{ fontSize: "1rem" }}>Engineering</CardTitle><CardDescription>64 members • Lead: Sarah J.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle style={{ fontSize: "1rem" }}>Design</CardTitle><CardDescription>18 members • Lead: David K.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle style={{ fontSize: "1rem" }}>Product</CardTitle><CardDescription>22 members • Lead: Amina P.</CardDescription></CardHeader></Card>
            </div>
          </div>
        )}

        {page === "leave" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Annual Leave Balance</CardDescription><CardTitle>14 / 20 days</CardTitle></CardHeader><CardContent><Progress value={70} /></CardContent></Card>
              <Card><CardHeader><CardDescription>Sick Leave Balance</CardDescription><CardTitle>6 / 8 days</CardTitle></CardHeader><CardContent><Progress value={75} /></CardContent></Card>
              <Card><CardHeader><CardDescription>Remote Work Days</CardDescription><CardTitle>3 / 5 days</CardTitle></CardHeader><CardContent><Progress value={60} /></CardContent></Card>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              <Card>
                <CardHeader><CardTitle>Apply for Leave</CardTitle></CardHeader>
                <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                  <Field label="Leave Type">
                    <Select defaultValue="annual"><option value="annual">Annual Leave</option><option value="sick">Sick Leave</option><option value="remote">Work From Home</option></Select>
                  </Field>
                  <Field label="Duration"><Input placeholder="e.g. Dec 12 - Dec 14" /></Field>
                  <Field label="Reason"><Textarea placeholder="Optional note for your manager..." /></Field>
                </CardContent>
                <CardFooter><Button onClick={() => onNotify("Leave request submitted!")}>Submit Request</Button></CardFooter>
              </Card>

              <div style={{ display: "grid", gap: "1.25rem" }}>
                <Card>
                  <CardHeader><CardTitle>Team Leave Queue</CardTitle></CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.75rem" }}>
                    {leaves.map((l) => (
                      <Item
                        key={l.id}
                        title={`${l.name} (${l.days})`}
                        subtitle={l.dept}
                        right={
                          l.status === "Pending" ? (
                            <div style={{ display: "flex", gap: "0.35rem" }}>
                              <Button size="sm" onClick={() => { setLeaves((p) => p.map((x) => (x.id === l.id ? { ...x, status: "Approved" } : x))); onNotify(`Approved ${l.name}`); }}>Approve</Button>
                              <Button size="sm" variant="outline" onClick={() => setLeaves((p) => p.map((x) => (x.id === l.id ? { ...x, status: "Rejected" } : x)))}>Reject</Button>
                            </div>
                          ) : (
                            <Badge variant={l.status === "Approved" ? "secondary" : "destructive"}>{l.status}</Badge>
                          )
                        }
                      />
                    ))}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Department Attendance (%)</CardTitle></CardHeader>
                  <CardContent><Chart data={[{ label: "Eng", value: 96 }, { label: "Design", value: 92 }, { label: "Product", value: 95 }, { label: "Sales", value: 89 }]} /></CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {page === "payroll" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>Next Payday</CardDescription><CardTitle>Dec 31, 2026</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>YTD Gross Earnings</CardDescription><CardTitle>$93,500.00</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Direct Deposit</CardDescription><CardTitle>Chase •••• 8821</CardTitle></CardHeader></Card>
            </div>
            <Card>
              <CardHeader><CardTitle>Payslip History</CardTitle><CardDescription>Download monthly salary statements.</CardDescription></CardHeader>
              <CardContent>
                <Table
                  headers={["Month", "Gross Pay", "Deductions", "Net Pay", "Action"]}
                  rows={[
                    ["November 2026", "$8,500.00", "$1,720.00", "$6,780.00", <Button key="1" size="sm" variant="outline" onClick={() => onNotify("Downloaded Nov 2026 payslip")}>Download PDF</Button>],
                    ["October 2026", "$8,500.00", "$1,720.00", "$6,780.00", <Button key="2" size="sm" variant="outline" onClick={() => onNotify("Downloaded Oct 2026 payslip")}>Download PDF</Button>],
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <Avatar fallback="SJ" />
                  <div><CardTitle>Sarah Jenkins</CardTitle><CardDescription>EMP-1042 • Staff Software Engineer</CardDescription></div>
                </div>
              </CardHeader>
              <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                <Field label="Work Email"><Input defaultValue="sarah.jenkins@company.com" /></Field>
                <Field label="Emergency Contact"><Input defaultValue="+1 (555) 234-8891" /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("HR profile updated!")}>Save Profile</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Skills &amp; Assigned Equipment</CardTitle></CardHeader>
              <CardContent style={{ display: "grid", gap: "1rem" }}>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <Badge variant="secondary">TypeScript</Badge><Badge variant="secondary">Next.js</Badge><Badge variant="secondary">Flutter</Badge><Badge variant="outline">AWS</Badge>
                </div>
                <Item title="MacBook Pro 16&quot; M4" subtitle="Asset #IT-4092" right={<Badge variant="outline">Active</Badge>} />
                <Item title="27&quot; Studio Display" subtitle="Asset #IT-4110" right={<Badge variant="outline">Active</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "contact" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Open HR Ticket</CardTitle><CardDescription>Confidentially reach People Operations.</CardDescription></CardHeader>
              <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                <Field label="Topic"><Select defaultValue="benefits"><option value="benefits">Benefits &amp; Insurance</option><option value="payroll">Payroll</option><option value="policy">Policy</option></Select></Field>
                <Field label="Details"><Textarea placeholder="Describe your question..." /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("HR ticket created!")}>Submit Ticket</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>HR Policy FAQ</CardTitle></CardHeader>
              <CardContent>
                <Accordion items={[{ id: "1", title: "How many PTO days do I get?", content: "Full-time employees receive 20 PTO days per year." }, { id: "2", title: "When is payroll processed?", content: "On the last business day of every month." }, { id: "3", title: "How do I expense home office gear?", content: "Submit receipts under $500 via HR Desk." }]} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} title="Add New Employee" description="Add a team member to the company directory.">
        <form onSubmit={handleAddEmployee} style={{ display: "grid", gap: "0.9rem" }}>
          <Field label="Full Name"><Input required placeholder="e.g. Priya Sharma" value={newName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewName(e.target.value)} /></Field>
          <Field label="Role / Title"><Input placeholder="e.g. Frontend Engineer" value={newRole} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewRole(e.target.value)} /></Field>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button type="submit">Add Employee</Button>
          </div>
        </form>
      </Dialog>

      <footer style={{ borderTop: "1px solid var(--ev-border)", padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", background: "var(--ev-secondary)" }}>
        <Muted>© 2026 PeopleOps HRM — Built with Evident UI</Muted>
        <H3 style={{ fontSize: "0.85rem", fontWeight: 500 }}>Internal Employee Portal</H3>
      </footer>
    </div>
  );
}
