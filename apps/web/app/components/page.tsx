"use client";

import * as React from "react";
import Link from "next/link";
import { H1, H2, H3, Lead, Muted, Blockquote, InlineCode } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Field } from "@/components/ui/field";
import { InputGroup, InputAddon } from "@/components/ui/input-group";
import { InputOTP } from "@/components/ui/input-otp";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Toggle, ToggleGroup } from "@/components/ui/toggle";
import { NativeSelect, Select } from "@/components/ui/select";
import { Combobox } from "@/components/ui/combobox";
import { Calendar, DatePicker } from "@/components/ui/calendar";
import { Alert } from "@/components/ui/alert";
import { Avatar } from "@/components/ui/avatar";
import { AspectRatio, Empty, Kbd, Marker, Progress, Separator, Skeleton, Spinner } from "@/components/ui/feedback";
import { Accordion, Collapsible } from "@/components/ui/accordion";
import { Tabs } from "@/components/ui/tabs";
import { Breadcrumb, Pagination } from "@/components/ui/navigation";
import { AlertDialog, Dialog, Drawer, HoverCard, Popover, Sheet, Toast, Tooltip } from "@/components/ui/overlays";
import { Command, ContextMenu, DropdownMenu, Menubar, NavigationMenu } from "@/components/ui/menus";
import { Carousel, Chart, CodeBlock, DataTable, Resizable, ScrollArea, Sidebar, Table } from "@/components/ui/data-display";
import { Attachment, Direction, Item, Message, MessageScroller, Questionnaire, Trace } from "@/components/ui/ai-chat";
import { SiteHeader } from "@/components/site-header";

type ComponentDoc = {
  slug: string;
  name: string;
  description: string;
  cliName: string;
  code: string;
  render: () => React.ReactNode;
};

export default function ComponentsDocsPage() {
  const [selected, setSelected] = React.useState<string>("overview");
  const [search, setSearch] = React.useState("");

  // Interactive states for previews
  const [otp, setOtp] = React.useState("123456");
  const [switched, setSwitched] = React.useState(true);
  const [sliderVal, setSliderVal] = React.useState(60);
  const [radio, setRadio] = React.useState("react");
  const [toggleOn, setToggleOn] = React.useState(false);
  const [toggleGrp, setToggleGrp] = React.useState("center");
  const [combo, setCombo] = React.useState("next");
  const [date, setDate] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [alertOpen, setAlertOpen] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [toastOpen, setToastOpen] = React.useState(false);

  const docs: ComponentDoc[] = [
    {
      slug: "accordion",
      name: "Accordion",
      description: "A vertically stacked set of interactive headings that reveal content.",
      cliName: "accordion",
      code: `<Accordion items={[{ id: "1", title: "Is it accessible?", content: "Yes. WAI-ARIA compliant." }]} />`,
      render: () => (
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Accordion
            items={[
              { id: "1", title: "Is it accessible?", content: "Yes. It adheres to the WAI-ARIA design pattern." },
              { id: "2", title: "Is it styled?", content: "Yes. Styled with ~3.3 KB gzipped CSS variables." },
              { id: "3", title: "Does it work in Flutter?", content: "Yes. Tokens compile directly to Dart." },
            ]}
          />
        </div>
      ),
    },
    {
      slug: "alert",
      name: "Alert",
      description: "Displays a callout for user attention.",
      cliName: "alert",
      code: `<Alert title="Heads up!" description="You can add components using the CLI." />`,
      render: () => (
        <div style={{ width: "100%", maxWidth: 460, display: "grid", gap: "0.75rem" }}>
          <Alert title="Heads up!" description="You can add components to your app using the CLI." />
          <Alert variant="destructive" title="Error" description="Your session has expired. Please log in again." />
        </div>
      ),
    },
    {
      slug: "alert-dialog",
      name: "Alert Dialog",
      description: "A modal dialog that interrupts the user with important content.",
      cliName: "overlays",
      code: `<AlertDialog open={open} onClose={() => setOpen(false)} title="Are you absolutely sure?" />`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => setAlertOpen(true)}>Show Dialog</Button>
          <AlertDialog
            open={alertOpen}
            onClose={() => setAlertOpen(false)}
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your account."
            footer={
              <>
                <Button variant="outline" onClick={() => setAlertOpen(false)}>Cancel</Button>
                <Button variant="destructive" onClick={() => setAlertOpen(false)}>Continue</Button>
              </>
            }
          />
        </>
      ),
    },
    {
      slug: "aspect-ratio",
      name: "Aspect Ratio",
      description: "Displays content within a desired ratio.",
      cliName: "feedback",
      code: `<AspectRatio ratio={16 / 9}>...</AspectRatio>`,
      render: () => (
        <div style={{ width: 320 }}>
          <AspectRatio ratio={16 / 9}>
            <div style={{ width: "100%", height: "100%", background: "var(--ev-muted)", borderRadius: "var(--ev-radius-md)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Muted>16 : 9</Muted>
            </div>
          </AspectRatio>
        </div>
      ),
    },
    {
      slug: "attachment",
      name: "Attachment",
      description: "Displays an attached file chip with size metadata.",
      cliName: "ai-chat",
      code: `<Attachment name="design-tokens.json" size="2.4 KB" />`,
      render: () => <Attachment name="design-tokens.json" size="2.4 KB" />,
    },
    {
      slug: "avatar",
      name: "Avatar",
      description: "An image element with a fallback for representing the user.",
      cliName: "avatar",
      code: `<Avatar fallback="CN" />`,
      render: () => (
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Avatar fallback="CN" />
          <Avatar fallback="EV" />
        </div>
      ),
    },
    {
      slug: "badge",
      name: "Badge",
      description: "Displays a badge or a component that looks like a badge.",
      cliName: "badge",
      code: `<Badge variant="secondary">Badge</Badge>`,
      render: () => (
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      ),
    },
    {
      slug: "breadcrumb",
      name: "Breadcrumb",
      description: "Displays the path to the current resource using a hierarchy of links.",
      cliName: "navigation",
      code: `<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Components" }]} />`,
      render: () => <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs", href: "#docs" }, { label: "Breadcrumb" }]} />,
    },
    {
      slug: "bubble",
      name: "Bubble",
      description: "Chat message bubble for conversational interfaces.",
      cliName: "ai-chat",
      code: `<Message author="Evident" role="bot" text="Hello!" />`,
      render: () => (
        <div style={{ width: "100%", maxWidth: 400 }}>
          <MessageScroller>
            <Message author="You" role="user" text="How big is the CSS?" />
            <Message author="Evident AI" role="bot" text="Only ~3.3 KB gzipped!" />
          </MessageScroller>
        </div>
      ),
    },
    {
      slug: "button",
      name: "Button",
      description: "Displays a button or a component that looks like a button.",
      cliName: "button",
      code: `<Button variant="outline">Button</Button>`,
      render: () => (
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      ),
    },
    {
      slug: "button-group",
      name: "Button Group",
      description: "Groups related buttons together with shared borders.",
      cliName: "button-group",
      code: `<ButtonGroup><Button variant="outline">Left</Button><Button variant="outline">Right</Button></ButtonGroup>`,
      render: () => (
        <ButtonGroup>
          <Button variant="outline">Left</Button>
          <Button variant="outline">Center</Button>
          <Button variant="outline">Right</Button>
        </ButtonGroup>
      ),
    },
    {
      slug: "calendar",
      name: "Calendar",
      description: "A date field component that allows users to enter and edit date.",
      cliName: "calendar",
      code: `<Calendar value={date} onChange={setDate} />`,
      render: () => <Calendar value={date} onChange={setDate} />,
    },
    {
      slug: "card",
      name: "Card",
      description: "Displays a card with header, content, and footer.",
      cliName: "card",
      code: `<Card><CardHeader><CardTitle>Card Title</CardTitle></CardHeader></Card>`,
      render: () => (
        <Card style={{ width: 340 }}>
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>Deploy your new project in one-click.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Name"><Input placeholder="Name of your project" /></Field>
          </CardContent>
          <CardFooter style={{ justifyContent: "space-between" }}>
            <Button variant="outline">Cancel</Button>
            <Button>Deploy</Button>
          </CardFooter>
        </Card>
      ),
    },
    {
      slug: "carousel",
      name: "Carousel",
      description: "A carousel with motion and swipe built using clean state.",
      cliName: "data-display",
      code: `<Carousel slides={[<div>Slide 1</div>, <div>Slide 2</div>]} />`,
      render: () => (
        <div style={{ width: 320 }}>
          <Carousel slides={[<div key="1" style={{ padding: "2rem", textAlign: "center" }}>1</div>, <div key="2" style={{ padding: "2rem", textAlign: "center" }}>2</div>, <div key="3" style={{ padding: "2rem", textAlign: "center" }}>3</div>]} />
        </div>
      ),
    },
    {
      slug: "chart",
      name: "Chart",
      description: "Lightweight bar chart powered by CSS variables.",
      cliName: "data-display",
      code: `<Chart data={[{ label: "Jan", value: 40 }, { label: "Feb", value: 80 }]} />`,
      render: () => (
        <div style={{ width: 340 }}>
          <Chart data={[{ label: "Jan", value: 40 }, { label: "Feb", value: 75 }, { label: "Mar", value: 55 }, { label: "Apr", value: 95 }]} />
        </div>
      ),
    },
    {
      slug: "checkbox",
      name: "Checkbox",
      description: "A control that allows the user to toggle between checked and not checked.",
      cliName: "checkbox",
      code: `<Checkbox defaultChecked />`,
      render: () => (
        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Checkbox defaultChecked /> <Label>Accept terms and conditions</Label>
        </label>
      ),
    },
    {
      slug: "code-block",
      name: "Code Block",
      description: "Displays formatted source code in a styled block.",
      cliName: "data-display",
      code: `<CodeBlock code={"bunx evident-ui add button"} />`,
      render: () => <CodeBlock code={`bunx evident-ui init\nbunx evident-ui add button`} />,
    },
    {
      slug: "collapsible",
      name: "Collapsible",
      description: "An interactive component which expands/collapses a panel.",
      cliName: "accordion",
      code: `<Collapsible trigger="Toggle">Hidden content</Collapsible>`,
      render: () => (
        <Collapsible trigger="@peduarte starred 3 repositories">
          <div style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-md)" }}>
            @radix-ui/primitives
          </div>
        </Collapsible>
      ),
    },
    {
      slug: "combobox",
      name: "Combobox",
      description: "Autocomplete input and command palette with a list of suggestions.",
      cliName: "combobox",
      code: `<Combobox options={[{ label: "Next.js", value: "next" }]} />`,
      render: () => (
        <div style={{ width: 240 }}>
          <Combobox
            value={combo}
            onChange={setCombo}
            options={[{ label: "Next.js", value: "next" }, { label: "SvelteKit", value: "svelte" }, { label: "Nuxt.js", value: "nuxt" }, { label: "Flutter", value: "flutter" }]}
          />
        </div>
      ),
    },
    {
      slug: "command",
      name: "Command",
      description: "Fast, composable, unstyled command menu for React.",
      cliName: "menus",
      code: `<Command items={[{ label: "Calendar", group: "Suggestions" }]} />`,
      render: () => (
        <div style={{ width: 340 }}>
          <Command items={[{ label: "Calendar", group: "Suggestions" }, { label: "Search Emoji", group: "Suggestions" }, { label: "Settings", group: "Settings" }]} />
        </div>
      ),
    },
    {
      slug: "context-menu",
      name: "Context Menu",
      description: "Displays a menu to the user — triggered by right click.",
      cliName: "menus",
      code: `<ContextMenu items={[{ label: "Back" }, { label: "Reload" }]}>Right click here</ContextMenu>`,
      render: () => (
        <ContextMenu items={[{ label: "Back" }, { label: "Forward" }, { label: "Reload" }]}>
          <div className="ev-empty" style={{ width: 280, padding: "2rem" }}>Right click here</div>
        </ContextMenu>
      ),
    },
    {
      slug: "data-table",
      name: "Data Table",
      description: "Powerful table with client-side filtering.",
      cliName: "data-display",
      code: `<DataTable headers={["Name", "Role"]} rows={[["Alice", "Admin"]]} />`,
      render: () => (
        <div style={{ width: "100%", maxWidth: 480 }}>
          <DataTable headers={["Status", "Email", "Amount"]} rows={[["Success", "ken99@yahoo.com", "$316.00"], ["Processing", "abe45@gmail.com", "$242.00"]]} />
        </div>
      ),
    },
    {
      slug: "date-picker",
      name: "Date Picker",
      description: "A date picker component with native calendar support.",
      cliName: "calendar",
      code: `<DatePicker value={date} onChange={setDate} />`,
      render: () => <div style={{ width: 220 }}><DatePicker value={date} onChange={setDate} /></div>,
    },
    {
      slug: "dialog",
      name: "Dialog",
      description: "A window overlaid on either the primary window or another dialog window.",
      cliName: "overlays",
      code: `<Dialog open={open} onClose={() => setOpen(false)} title="Edit profile">...</Dialog>`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => setDialogOpen(true)}>Edit Profile</Button>
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            title="Edit profile"
            description="Make changes to your profile here. Click save when you're done."
            footer={<Button onClick={() => setDialogOpen(false)}>Save changes</Button>}
          >
            <Field label="Name"><Input defaultValue="Pedro Duarte" /></Field>
          </Dialog>
        </>
      ),
    },
    {
      slug: "direction",
      name: "Direction",
      description: "Sets text direction (LTR / RTL) for localized layouts.",
      cliName: "ai-chat",
      code: `<Direction dir="rtl">...</Direction>`,
      render: () => <Direction dir="rtl"><Badge variant="outline">مرحبا بالعالم (RTL)</Badge></Direction>,
    },
    {
      slug: "drawer",
      name: "Drawer",
      description: "A drawer component that slides up from the bottom of the screen.",
      cliName: "overlays",
      code: `<Drawer open={open} onClose={() => setOpen(false)} title="Move Goal">...</Drawer>`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
          <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Move Goal">
            <Muted>Set your daily activity goal.</Muted>
          </Drawer>
        </>
      ),
    },
    {
      slug: "dropdown-menu",
      name: "Dropdown Menu",
      description: "Displays a menu to the user — such as a set of actions or functions.",
      cliName: "menus",
      code: `<DropdownMenu trigger={<Button>Open</Button>} items={[{ label: "Profile" }]} />`,
      render: () => (
        <DropdownMenu
          trigger={<Button variant="outline">Open Menu ▾</Button>}
          items={[
            { type: "label", label: "My Account" },
            { type: "separator" },
            { label: "Profile", shortcut: "⇧⌘P" },
            { label: "Billing", shortcut: "⌘B" },
            { label: "Settings", shortcut: "⌘S" },
            { type: "separator" },
            { label: "Log out", shortcut: "⇧⌘Q", destructive: true },
          ]}
        />
      ),
    },
    {
      slug: "empty",
      name: "Empty",
      description: "Empty state placeholder with optional action.",
      cliName: "feedback",
      code: `<Empty title="No results" description="Try adjusting your search." />`,
      render: () => <Empty title="No Projects Yet" description="You haven't created any projects yet." action={<Button size="sm">Create Project</Button>} />,
    },
    {
      slug: "field",
      name: "Field",
      description: "Form field wrapper with label, hint, and error message.",
      cliName: "field",
      code: `<Field label="Username" hint="Public display name."><Input /></Field>`,
      render: () => <div style={{ width: 280 }}><Field label="Username" hint="This is your public display name."><Input placeholder="shadcn" /></Field></div>,
    },
    {
      slug: "hover-card",
      name: "Hover Card",
      description: "For sighted users to preview content available behind a link.",
      cliName: "overlays",
      code: `<HoverCard trigger={<Button variant="link">@nextjs</Button>}>...</HoverCard>`,
      render: () => (
        <HoverCard trigger={<Button variant="link">@nextjs</Button>}>
          <div style={{ fontWeight: 600 }}>@nextjs</div>
          <Muted>The React Framework – created and maintained by @vercel.</Muted>
        </HoverCard>
      ),
    },
    {
      slug: "input",
      name: "Input",
      description: "Displays a form input field or a component that looks like an input field.",
      cliName: "input",
      code: `<Input type="email" placeholder="Email" />`,
      render: () => <div style={{ width: 280 }}><Input type="email" placeholder="Email" /></div>,
    },
    {
      slug: "input-group",
      name: "Input Group",
      description: "Combines an input with prefix or suffix addons.",
      cliName: "input-group",
      code: `<InputGroup><InputAddon>https://</InputAddon><Input /></InputGroup>`,
      render: () => (
        <div style={{ width: 300 }}>
          <InputGroup><InputAddon>https://</InputAddon><Input placeholder="ui.shadcn.com" /></InputGroup>
        </div>
      ),
    },
    {
      slug: "input-otp",
      name: "Input OTP",
      description: "Accessible one-time password component with copy paste functionality.",
      cliName: "input-otp",
      code: `<InputOTP value={otp} onChange={setOtp} />`,
      render: () => <InputOTP value={otp} onChange={setOtp} />,
    },
    {
      slug: "item",
      name: "Item",
      description: "List item row with title, subtitle, and trailing slot.",
      cliName: "ai-chat",
      code: `<Item title="Account" subtitle="Manage settings" />`,
      render: () => <div style={{ width: 320 }}><Item title="Account" subtitle="Manage your account settings" right={<Badge variant="outline">Active</Badge>} /></div>,
    },
    {
      slug: "kbd",
      name: "Kbd",
      description: "Displays keyboard shortcut keys.",
      cliName: "feedback",
      code: `<Kbd>⌘K</Kbd>`,
      render: () => <div style={{ display: "flex", gap: "0.25rem" }}><Kbd>⌘</Kbd><Kbd>K</Kbd></div>,
    },
    {
      slug: "label",
      name: "Label",
      description: "Renders an accessible label associated with controls.",
      cliName: "label",
      code: `<Label htmlFor="email">Your email address</Label>`,
      render: () => <Label htmlFor="email">Your email address</Label>,
    },
    {
      slug: "marker",
      name: "Marker",
      description: "Status indicator dot.",
      cliName: "feedback",
      code: `<Marker />`,
      render: () => <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}><Marker /><span className="ev-muted">Online</span></div>,
    },
    {
      slug: "menubar",
      name: "Menubar",
      description: "A visually persistent menu common in desktop applications.",
      cliName: "menus",
      code: `<Menubar menus={[{ label: "File", items: [{ label: "New Tab" }] }]} />`,
      render: () => <Menubar menus={[{ label: "File", items: [{ label: "New Tab" }, { label: "New Window" }] }, { label: "Edit", items: [{ label: "Undo" }, { label: "Redo" }] }]} />,
    },
    {
      slug: "native-select",
      name: "Native Select",
      description: "Styled native HTML select element.",
      cliName: "select",
      code: `<NativeSelect><option>Apple</option></NativeSelect>`,
      render: () => <div style={{ width: 220 }}><NativeSelect><option>Apple</option><option>Banana</option><option>Orange</option></NativeSelect></div>,
    },
    {
      slug: "navigation-menu",
      name: "Navigation Menu",
      description: "A collection of links for navigating websites.",
      cliName: "menus",
      code: `<NavigationMenu links={[{ label: "Docs", href: "#docs" }]} />`,
      render: () => <NavigationMenu links={[{ label: "Getting Started", href: "#start" }, { label: "Components", href: "#components" }, { label: "Docs", href: "#docs" }]} />,
    },
    {
      slug: "pagination",
      name: "Pagination",
      description: "Pagination with page navigation, next and previous links.",
      cliName: "navigation",
      code: `<Pagination page={page} totalPages={3} onPageChange={setPage} />`,
      render: () => <Pagination page={page} totalPages={4} onPageChange={setPage} />,
    },
    {
      slug: "popover",
      name: "Popover",
      description: "Displays rich content in a portal, triggered by a button.",
      cliName: "overlays",
      code: `<Popover trigger={<Button variant="outline">Open popover</Button>}>Content</Popover>`,
      render: () => (
        <Popover trigger={<Button variant="outline">Open popover</Button>}>
          <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>Dimensions</div>
          <Muted>Set the dimensions for the layer.</Muted>
        </Popover>
      ),
    },
    {
      slug: "progress",
      name: "Progress",
      description: "Displays an indicator showing the completion progress of a task.",
      cliName: "feedback",
      code: `<Progress value={60} />`,
      render: () => <div style={{ width: 280 }}><Progress value={sliderVal} /></div>,
    },
    {
      slug: "questionnaire",
      name: "Questionnaire",
      description: "Interactive prompt card for quick user choices.",
      cliName: "ai-chat",
      code: `<Questionnaire question="Pick framework" options={["Next.js", "Flutter"]} />`,
      render: () => <Questionnaire question="Which framework do you use?" options={["Next.js", "Vue", "Svelte", "Flutter"]} />,
    },
    {
      slug: "radio-group",
      name: "Radio Group",
      description: "A set of checkable buttons where no more than one can be checked.",
      cliName: "radio-group",
      code: `<RadioGroup name="r" options={[{ label: "Default", value: "default" }]} />`,
      render: () => <RadioGroup name="demo-radio" value={radio} onChange={setRadio} options={[{ label: "Default", value: "react" }, { label: "Comfortable", value: "vue" }, { label: "Compact", value: "flutter" }]} />,
    },
    {
      slug: "resizable",
      name: "Resizable",
      description: "Accessible resizable panel groups and layouts.",
      cliName: "data-display",
      code: `<Resizable left={<div>One</div>} right={<div>Two</div>} />`,
      render: () => <div style={{ width: 360 }}><Resizable left={<div>One</div>} right={<div>Two</div>} /></div>,
    },
    {
      slug: "scroll-area",
      name: "Scroll Area",
      description: "Augments native scroll functionality for custom styling.",
      cliName: "data-display",
      code: `<ScrollArea height={140}>...</ScrollArea>`,
      render: () => (
        <div style={{ width: 220 }}>
          <ScrollArea height={140}>
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} style={{ padding: "0.35rem 0", borderBottom: "1px solid var(--ev-border)", fontSize: "0.85rem" }}>
                v1.2.0-beta.{i + 1}
              </div>
            ))}
          </ScrollArea>
        </div>
      ),
    },
    {
      slug: "select",
      name: "Select",
      description: "Displays a list of options for the user to pick from—triggered by a button.",
      cliName: "select",
      code: `<Select defaultValue="light"><option value="light">Light</option></Select>`,
      render: () => <div style={{ width: 220 }}><Select defaultValue="light"><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></Select></div>,
    },
    {
      slug: "separator",
      name: "Separator",
      description: "Visually or semantically separates content.",
      cliName: "feedback",
      code: `<Separator />`,
      render: () => (
        <div style={{ width: 260 }}>
          <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>Radix Primitives</div>
          <Muted>An open-source UI component library.</Muted>
          <div style={{ margin: "0.75rem 0" }}><Separator /></div>
          <div style={{ display: "flex", gap: "0.75rem", fontSize: "0.875rem" }}>
            <span>Blog</span><Separator orientation="vertical" /><span>Docs</span><Separator orientation="vertical" /><span>Source</span>
          </div>
        </div>
      ),
    },
    {
      slug: "sheet",
      name: "Sheet",
      description: "Extends the Dialog component to display content that complements the main content.",
      cliName: "overlays",
      code: `<Sheet open={open} onClose={() => setOpen(false)} title="Edit profile">...</Sheet>`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => setSheetOpen(true)}>Open Sheet</Button>
          <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Edit profile">
            <Muted>Make changes to your profile here.</Muted>
          </Sheet>
        </>
      ),
    },
    {
      slug: "sidebar",
      name: "Sidebar",
      description: "A composable, themeable and customizable sidebar component.",
      cliName: "data-display",
      code: `<Sidebar items={[{ label: "Home", active: true }]} />`,
      render: () => <div style={{ border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-md)", overflow: "hidden" }}><Sidebar items={[{ label: "Home", active: true }, { label: "Inbox" }, { label: "Settings" }]} /></div>,
    },
    {
      slug: "skeleton",
      name: "Skeleton",
      description: "Use to show a placeholder while content is loading.",
      cliName: "feedback",
      code: `<Skeleton width={200} height={20} />`,
      render: () => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Skeleton width={48} height={48} />
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <Skeleton width={200} height={14} />
            <Skeleton width={150} height={14} />
          </div>
        </div>
      ),
    },
    {
      slug: "slider",
      name: "Slider",
      description: "An input where the user selects a value from within a given range.",
      cliName: "slider",
      code: `<Slider value={val} onChange={...} />`,
      render: () => <div style={{ width: 240 }}><Slider value={sliderVal} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSliderVal(Number(e.target.value))} /></div>,
    },
    {
      slug: "spinner",
      name: "Spinner",
      description: "Animated loading spinner.",
      cliName: "feedback",
      code: `<Spinner />`,
      render: () => <Spinner />,
    },
    {
      slug: "switch",
      name: "Switch",
      description: "A control that allows the user to toggle between checked and not checked.",
      cliName: "switch",
      code: `<Switch checked={checked} onCheckedChange={setChecked} />`,
      render: () => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Switch checked={switched} onCheckedChange={setSwitched} />
          <Label>Airplane Mode</Label>
        </div>
      ),
    },
    {
      slug: "table",
      name: "Table",
      description: "A responsive table component.",
      cliName: "data-display",
      code: `<Table headers={["Invoice", "Status"]} rows={[["INV001", "Paid"]]} />`,
      render: () => <div style={{ width: 380 }}><Table headers={["Invoice", "Status", "Amount"]} rows={[["INV001", "Paid", "$250.00"], ["INV002", "Pending", "$150.00"]]} /></div>,
    },
    {
      slug: "tabs",
      name: "Tabs",
      description: "A set of layered sections of content—known as tab panels.",
      cliName: "tabs",
      code: `<Tabs tabs={[{ value: "account", label: "Account", content: "..." }]} />`,
      render: () => (
        <div style={{ width: 360 }}>
          <Tabs tabs={[{ value: "account", label: "Account", content: <Muted>Make changes to your account here.</Muted> }, { value: "password", label: "Password", content: <Muted>Change your password here.</Muted> }]} />
        </div>
      ),
    },
    {
      slug: "textarea",
      name: "Textarea",
      description: "Displays a form textarea or a component that looks like a textarea.",
      cliName: "textarea",
      code: `<Textarea placeholder="Type your message here." />`,
      render: () => <div style={{ width: 300 }}><Textarea placeholder="Type your message here." /></div>,
    },
    {
      slug: "toast",
      name: "Toast",
      description: "A succinct message that is displayed temporarily.",
      cliName: "overlays",
      code: `<Toast open={open} title="Scheduled" onClose={() => setOpen(false)} />`,
      render: () => (
        <>
          <Button variant="outline" onClick={() => setToastOpen(true)}>Show Toast</Button>
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title="Scheduled: Catch up" description="Friday, February 10, 2026 at 5:57 PM" />
        </>
      ),
    },
    {
      slug: "toggle",
      name: "Toggle",
      description: "A two-state button that can be either on or off.",
      cliName: "toggle",
      code: `<Toggle pressed={on} onPressedChange={setOn}>B</Toggle>`,
      render: () => <Toggle pressed={toggleOn} onPressedChange={setToggleOn}>B</Toggle>,
    },
    {
      slug: "toggle-group",
      name: "Toggle Group",
      description: "A set of two-state buttons that can be toggled on or off.",
      cliName: "toggle",
      code: `<ToggleGroup value={val} onChange={setVal} options={[...]} />`,
      render: () => <ToggleGroup value={toggleGrp} onChange={setToggleGrp} options={[{ label: "Left", value: "left" }, { label: "Center", value: "center" }, { label: "Right", value: "right" }]} />,
    },
    {
      slug: "tooltip",
      name: "Tooltip",
      description: "A popup that displays information related to an element when hovered.",
      cliName: "overlays",
      code: `<Tooltip text="Add to library"><Button variant="outline">Hover</Button></Tooltip>`,
      render: () => <Tooltip text="Add to library"><Button variant="outline">Hover</Button></Tooltip>,
    },
    {
      slug: "trace",
      name: "Trace",
      description: "Step-by-step execution trace indicator.",
      cliName: "ai-chat",
      code: `<Trace steps={[{ label: "Built tokens", status: "done" }]} />`,
      render: () => <Trace steps={[{ label: "Compiled tokens.css", status: "done" }, { label: "Compiled evident_tokens.dart", status: "done" }]} />,
    },
    {
      slug: "typography",
      name: "Typography",
      description: "Styles for headings, paragraphs, blockquotes, and inline code.",
      cliName: "typography",
      code: `<H2>Heading</H2><Lead>Lead text</Lead><InlineCode>code</InlineCode>`,
      render: () => (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <H3>The Joke Tax Chronicles</H3>
          <Blockquote>&ldquo;After all,&rdquo; he said, &ldquo;everyone enjoys a good joke.&rdquo;</Blockquote>
          <div>Install with <InlineCode>bunx evident-ui init</InlineCode></div>
        </div>
      ),
    },
  ];

  const filteredDocs = docs.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()));
  const activeIdx = docs.findIndex((d) => d.slug === selected);
  const activeDoc = activeIdx >= 0 ? docs[activeIdx] : null;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteHeader
        rightSlot={
          <Input
            placeholder="Search components..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            style={{ width: 220, height: "2rem" }}
          />
        }
      />

      {/* Main Docs Shell */}
      <div style={{ maxWidth: 1360, width: "100%", margin: "0 auto", display: "flex", flex: 1 }}>
        {/* Left Sidebar */}
        <aside style={{ width: 240, flexShrink: 0, borderRight: "1px solid var(--ev-border)", padding: "1.25rem 0.75rem", height: "calc(100vh - 57px)", position: "sticky", top: 57, overflowY: "auto" }}>
          <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--ev-muted-foreground)", padding: "0 0.75rem 0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Components ({filteredDocs.length})
          </div>
          <div style={{ display: "grid", gap: "0.15rem" }}>
            <button
              type="button"
              onClick={() => setSelected("overview")}
              className={`ev-btn ev-btn-sm ${selected === "overview" ? "ev-btn-secondary" : "ev-btn-ghost"}`}
              style={{ justifyContent: "flex-start" }}
            >
              All Components
            </button>
            {filteredDocs.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setSelected(d.slug)}
                className={`ev-btn ev-btn-sm ${selected === d.slug ? "ev-btn-secondary" : "ev-btn-ghost"}`}
                style={{ justifyContent: "flex-start", fontWeight: selected === d.slug ? 600 : 400 }}
              >
                {d.name}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <main style={{ flex: 1, padding: "2rem 2.5rem", maxWidth: 920 }}>
          {selected === "overview" || !activeDoc ? (
            <div style={{ display: "grid", gap: "1.75rem" }}>
              <div>
                <Breadcrumb items={[{ label: "Docs", href: "/" }, { label: "Components" }]} />
                <H1 style={{ marginTop: "0.75rem" }}>Components</H1>
                <Lead style={{ marginTop: "0.5rem" }}>
                  Here you can find all {docs.length} components available in Evident UI. Click any component for live preview, code, and CLI install.
                </Lead>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "0.75rem" }}>
                {filteredDocs.map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => setSelected(d.slug)}
                    className="ev-card"
                    style={{ padding: "1rem 1.25rem", textAlign: "left", cursor: "pointer", transition: "background-color 150ms ease" }}
                  >
                    <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{d.name}</div>
                    <div className="ev-muted" style={{ marginTop: "0.25rem", fontSize: "0.8rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {d.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "2rem" }}>
              <div>
                <Breadcrumb items={[{ label: "Docs", href: "/" }, { label: "Components", href: "/components" }, { label: activeDoc.name }]} />
                <H1 style={{ marginTop: "0.75rem" }}>{activeDoc.name}</H1>
                <Lead style={{ marginTop: "0.5rem" }}>{activeDoc.description}</Lead>
              </div>

              <Tabs
                tabs={[
                  {
                    value: "preview",
                    label: "Preview",
                    content: (
                      <div
                        style={{
                          minHeight: 280,
                          border: "1px solid var(--ev-border)",
                          borderRadius: "var(--ev-radius-lg)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "2rem",
                          background: "var(--ev-background)",
                        }}
                      >
                        {activeDoc.render()}
                      </div>
                    ),
                  },
                  {
                    value: "code",
                    label: "Code",
                    content: <CodeBlock code={activeDoc.code} />,
                  },
                ]}
              />

              <div style={{ display: "grid", gap: "0.75rem" }}>
                <H2 style={{ fontSize: "1.25rem" }}>Installation</H2>
                <Tabs
                  tabs={[
                    { value: "bun", label: "bun", content: <CodeBlock code={`bunx evident-ui add ${activeDoc.cliName}`} /> },
                    { value: "npm", label: "npm", content: <CodeBlock code={`npx evident-ui add ${activeDoc.cliName}`} /> },
                  ]}
                />
              </div>

              <Separator />

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                {activeIdx > 0 ? (
                  <Button variant="outline" size="sm" onClick={() => setSelected(docs[activeIdx - 1].slug)}>
                    ← {docs[activeIdx - 1].name}
                  </Button>
                ) : <span />}
                {activeIdx < docs.length - 1 ? (
                  <Button variant="outline" size="sm" onClick={() => setSelected(docs[activeIdx + 1].slug)}>
                    {docs[activeIdx + 1].name} →
                  </Button>
                ) : <span />}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
