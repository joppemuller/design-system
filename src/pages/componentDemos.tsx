import { useState } from 'react'
import { Settings } from 'lucide-react'
import {
  Button,
  Typography,
  ColorSwatch,
  Input,
  Select,
  Checkbox,
  RadioGroup,
  Toggle,
  Navbar,
  Tabs,
  Breadcrumbs,
  Pagination,
  Card,
  Modal,
  Badge,
  Tag,
  Alert,
  Toast,
  ToastContainer,
  Avatar,
  Logo,
  Hero,
  Tooltip,
  Dropdown,
  Accordion,
  Table,
  Skeleton,
  Progress,
  EmptyState,
  IconButton,
  StatBlock,
} from '@/components'
import { ComponentShowcase } from '@/layouts/ComponentShowcase'
import type { ButtonVariant, ButtonSize } from '@/components/Button'

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect fill="%23e2e8f0" width="400" height="200"/></svg>',
  )

export function ButtonDemo() {
  const [loading, setLoading] = useState(false)
  const variants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost']
  const sizes: ButtonSize[] = ['sm', 'md', 'lg']

  return (
    <>
      {variants.map((variant) => (
        <ComponentShowcase key={variant} label={variant}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>{size}</Button>
            ))}
          </div>
        </ComponentShowcase>
      ))}
      <ComponentShowcase label="States">
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Button disabled>Disabled</Button>
          <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000) }}>
            {loading ? 'Loading' : 'Click to load'}
          </Button>
          <Button variant="accent">Accent</Button>
        </div>
      </ComponentShowcase>
    </>
  )
}

export function TypographyDemo() {
  return (
    <>
      <Typography variant="display-xl">Display XL</Typography>
      <Typography variant="display-lg">Display LG</Typography>
      <Typography variant="display-md">Display MD</Typography>
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="h4">Heading 4</Typography>
      <Typography variant="body">Body text</Typography>
      <Typography variant="small">Small text</Typography>
      <Typography variant="eyebrow">Eyebrow</Typography>
      <Typography variant="blockquote">Blockquote text</Typography>
      <Typography variant="link" href="#">Link text</Typography>
    </>
  )
}

export function InputDemo() {
  return (
    <>
      <Input label="Default" placeholder="Enter text" hint="Helper text" />
      <Input label="Error" error="This field is required." />
      <Input label="Disabled" disabled placeholder="Disabled" />
    </>
  )
}

export function SelectDemo() {
  return (
    <Select label="Choose option" options={[
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' },
    ]} />
  )
}

export function CheckboxDemo() {
  return <Checkbox label="I agree to the terms" defaultChecked />
}

export function RadioDemo() {
  const [val, setVal] = useState('a')
  return (
    <RadioGroup name="demo-radio" options={[
      { value: 'a', label: 'Option A' },
      { value: 'b', label: 'Option B' },
    ]} value={val} onChange={setVal} />
  )
}

export function ToggleDemo() {
  const [on, setOn] = useState(true)
  return <Toggle label="Notifications" checked={on} onChange={setOn} />
}

export function NavbarDemo() {
  return (
    <Navbar items={[
      { label: 'Home', href: '#', active: true },
      { label: 'About', href: '#' },
    ]} />
  )
}

export function TabsDemo() {
  const [tab, setTab] = useState('one')
  return (
    <Tabs tabs={[
      { id: 'one', label: 'Tab One' },
      { id: 'two', label: 'Tab Two' },
    ]} activeTab={tab} onChange={setTab} />
  )
}

export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs items={[
      { label: 'Home', href: '#' },
      { label: 'Page' },
    ]} />
  )
}

export function PaginationDemo() {
  const [page, setPage] = useState(1)
  return <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
}

export function CardDemo() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Card variant="default" title="Default" description="With image and footer." image={PLACEHOLDER_IMAGE}
        footer={<Button size="sm">Action</Button>} />
      <Card variant="highlight" title="Highlight" description="Left border accent." />
      <Card variant="horizontal" title="Horizontal" description="Side layout." image={PLACEHOLDER_IMAGE} />
      <Card variant="simple" title="Simple" description="Minimal card." />
    </div>
  )
}

export function ModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Demo Modal">
        Modal content goes here.
      </Modal>
    </>
  )
}

export function BadgeDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {(['default', 'brand', 'info', 'success', 'warning', 'error', 'neutral'] as const).map((v) => (
        <Badge key={v} variant={v}>{v}</Badge>
      ))}
    </div>
  )
}

export function TagDemo() {
  const [tags, setTags] = useState(['React', 'Tokens'])
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {tags.map((t) => <Tag key={t} label={t} onRemove={() => setTags(tags.filter((x) => x !== t))} />)}
      <Tag label="Featured" variant="featured" />
      <Tag label="New" variant="new" />
    </div>
  )
}

export function AlertDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Alert variant="info">Info message</Alert>
      <Alert variant="success">Success message</Alert>
      <Alert variant="warning">Warning message</Alert>
      <Alert variant="error">Error message</Alert>
    </div>
  )
}

export function ToastDemo() {
  const [show, setShow] = useState(false)
  return (
    <>
      <Button onClick={() => setShow(true)}>Show toast</Button>
      {show && (
        <ToastContainer>
          <Toast variant="info" message="Toast notification" onClose={() => setShow(false)} />
        </ToastContainer>
      )}
    </>
  )
}

export function AvatarDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Avatar initials="SM" size="sm" />
      <Avatar initials="MD" size="md" />
      <Avatar initials="LG" size="lg" />
      <Avatar initials="XL" size="xl" />
    </div>
  )
}

export function LogoDemo() {
  return <Logo name="Brand" tagline="Tagline" />
}

export function HeroDemo() {
  return <Hero title="Hero Title" description="Hero description text." />
}

export function TooltipDemo() {
  return (
    <Tooltip content="Tooltip text">
      <Button variant="outline">Hover</Button>
    </Tooltip>
  )
}

export function DropdownDemo() {
  return <Dropdown trigger="Menu" items={[{ label: 'Item 1' }, { label: 'Item 2' }]} />
}

export function AccordionDemo() {
  return (
    <Accordion items={[
      { title: 'Section 1', content: 'Content for section 1.' },
      { title: 'Section 2', content: 'Content for section 2.' },
    ]} />
  )
}

export function TableDemo() {
  return (
    <Table columns={[
      { key: 'name', header: 'Name' },
      { key: 'role', header: 'Role' },
    ]} data={[
      { name: 'Alice', role: 'Designer' },
      { name: 'Bob', role: 'Developer' },
    ]} />
  )
}

export function SkeletonDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Skeleton height="1rem" />
      <Skeleton height="3rem" />
    </div>
  )
}

export function ProgressDemo() {
  return <Progress value={72} label="Progress" />
}

export function EmptyStateDemo() {
  return <EmptyState title="Nothing here" description="Add your first item." actionLabel="Add" />
}

export function IconButtonDemo() {
  return <IconButton icon={Settings} label="Settings" variant="outline" />
}

export function StatBlockDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem', maxWidth: '32rem' }}>
      <StatBlock figure="10+" label="Years in business" />
      <StatBlock figure="250+" label="Projects implemented" />
    </div>
  )
}

export function ColorSwatchDemo() {
  return <ColorSwatch />
}

export const componentDemos: Record<string, () => React.ReactNode> = {
  button: ButtonDemo,
  typography: TypographyDemo,
  'color-swatch': ColorSwatchDemo,
  input: InputDemo,
  select: SelectDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  toggle: ToggleDemo,
  navbar: NavbarDemo,
  tabs: TabsDemo,
  breadcrumbs: BreadcrumbsDemo,
  pagination: PaginationDemo,
  card: CardDemo,
  modal: ModalDemo,
  badge: BadgeDemo,
  tag: TagDemo,
  alert: AlertDemo,
  toast: ToastDemo,
  avatar: AvatarDemo,
  logo: LogoDemo,
  hero: HeroDemo,
  tooltip: TooltipDemo,
  dropdown: DropdownDemo,
  accordion: AccordionDemo,
  table: TableDemo,
  skeleton: SkeletonDemo,
  progress: ProgressDemo,
  'empty-state': EmptyStateDemo,
  'icon-button': IconButtonDemo,
  'stat-block': StatBlockDemo,
}
