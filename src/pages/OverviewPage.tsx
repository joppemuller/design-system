import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Inbox, Settings } from 'lucide-react'
import { Section } from '@/layouts/Section'
import { ComponentShowcase, ShowcaseGrid } from '@/layouts/ComponentShowcase'
import {
  Button,
  Typography,
  ColorSwatch,
  TypeSpecimen,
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
  AvatarGroup,
  Logo,
  AutoGrid,
  TwoColumnGrid,
  Hero,
  Divider,
  Tooltip,
  Dropdown,
  Accordion,
  Table,
  Skeleton,
  Progress,
  EmptyState,
  IconButton,
  TokenTable,
  StatBlock,
} from '@/components'
import { componentRegistry } from '@/config/sections'
import { getBrandAssets } from '@/config/brandAssets'
import { useBrand } from '@/hooks/useBrand'
import { BrandAssetCard } from '@/components/BrandAssetCard'
import styles from './OverviewPage.module.css'

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect fill="%23e2e8f0" width="400" height="200"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%2394a3b8" font-family="sans-serif" font-size="14">Image</text></svg>',
  )

export function OverviewPage() {
  const { activeBrand } = useBrand()
  const brandAssetList = getBrandAssets(activeBrand.id)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [page, setPage] = useState(1)
  const [toggleOn, setToggleOn] = useState(true)
  const [radioValue, setRadioValue] = useState('a')
  const [showToast, setShowToast] = useState(false)
  const [tags, setTags] = useState(['Design', 'Tokens', 'Components'])

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <Typography variant="eyebrow">Design System</Typography>
        <Typography variant="display-md" as="h1">
          Brand Asset Template
        </Typography>
        <Typography variant="body">
          A token-driven component library for building distinctive brand identities.
          Switch brands in the header to see the system transform.
        </Typography>
      </header>

      <Section id="brand-identity" title="Brand Identity" description="Color palettes and typography specimens for the active brand.">
        <ComponentShowcase label="Color Swatches" hint="brand / neutral / semantic">
          <ColorSwatch />
        </ComponentShowcase>
        <ComponentShowcase label="Type Specimen">
          <TypeSpecimen />
        </ComponentShowcase>
      </Section>

      <Section id="typography" title="Typography" description="Full type scale from eyebrow to display, plus blockquote and links.">
        <Typography variant="display-xl">Display XL</Typography>
        <Typography variant="display-lg">Display Large</Typography>
        <Typography variant="display-md">Display Medium</Typography>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="h3">Heading 3</Typography>
        <Typography variant="h4">Heading 4</Typography>
        <Typography variant="body">Body text for paragraphs and general content across the system.</Typography>
        <Typography variant="small">Small text for captions and metadata.</Typography>
        <Typography variant="eyebrow">Eyebrow Label</Typography>
        <Typography variant="blockquote">Good design is as little design as possible.</Typography>
        <Typography variant="link" href="#">Learn more about our approach</Typography>
      </Section>

      <Section id="buttons" title="Buttons" description="Four variants across three sizes with disabled and loading states.">
        <ShowcaseGrid columns={2}>
          {(['primary', 'secondary', 'outline', 'ghost'] as const).map((variant) => (
            <ComponentShowcase key={variant} label={variant} hint={`variant="${variant}"`}>
              <div className={styles.row}>
                <Button variant={variant} size="sm">Small</Button>
                <Button variant={variant} size="md">Medium</Button>
                <Button variant={variant} size="lg">Large</Button>
              </div>
            </ComponentShowcase>
          ))}
        </ShowcaseGrid>
        <ComponentShowcase label="States">
          <div className={styles.row}>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="primary" loading>Loading</Button>
          </div>
        </ComponentShowcase>
      </Section>

      <Section id="form-inputs" title="Form Inputs" description="Text inputs, select, checkboxes, radios, and toggles.">
        <ShowcaseGrid columns={2}>
          <ComponentShowcase label="Default">
            <Input label="Email" placeholder="you@example.com" hint="We'll never share your email." />
          </ComponentShowcase>
          <ComponentShowcase label="Error">
            <Input label="Email" defaultValue="invalid" error="Enter a valid email address." />
          </ComponentShowcase>
          <ComponentShowcase label="Disabled">
            <Input label="Email" placeholder="you@example.com" disabled />
          </ComponentShowcase>
          <ComponentShowcase label="Select">
            <Select label="Country" options={[
              { value: 'nl', label: 'Netherlands' },
              { value: 'be', label: 'Belgium' },
              { value: 'de', label: 'Germany' },
            ]} />
          </ComponentShowcase>
        </ShowcaseGrid>
        <ComponentShowcase label="Checkbox, Radio, Toggle">
          <div className={styles.column}>
            <Checkbox label="Accept terms and conditions" defaultChecked />
            <RadioGroup name="demo" options={[
              { value: 'a', label: 'Option A' },
              { value: 'b', label: 'Option B' },
              { value: 'c', label: 'Option C' },
            ]} value={radioValue} onChange={setRadioValue} />
            <Toggle label="Enable notifications" checked={toggleOn} onChange={setToggleOn} />
          </div>
        </ComponentShowcase>
      </Section>

      <Section id="navigation" title="Navigation" description="Navbar, tabs, breadcrumbs, and pagination.">
        <ComponentShowcase label="Navbar">
          <Navbar brand="Acme" items={[
            { label: 'Home', href: '#', active: true },
            { label: 'Products', href: '#' },
            { label: 'About', href: '#' },
            { label: 'Contact', href: '#' },
          ]} />
        </ComponentShowcase>
        <ComponentShowcase label="Tabs">
          <Tabs tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'details', label: 'Details' },
            { id: 'settings', label: 'Settings' },
          ]} activeTab={activeTab} onChange={setActiveTab} />
        </ComponentShowcase>
        <ComponentShowcase label="Breadcrumbs">
          <Breadcrumbs items={[
            { label: 'Home', href: '#' },
            { label: 'Products', href: '#' },
            { label: 'Category' },
          ]} />
        </ComponentShowcase>
        <ComponentShowcase label="Pagination">
          <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
        </ComponentShowcase>
      </Section>

      <Section id="cards" title="Cards" description="Default, highlight, horizontal, and simple card layouts.">
        <AutoGrid minWidth="18rem">
          <Card variant="default" title="Default Card" description="Image, content, and footer." image={PLACEHOLDER_IMAGE}
            footer={<Button variant="primary" size="sm">Action</Button>} />
          <Card variant="highlight" title="Highlight Card" description="Left border accent for emphasis." />
          <Card variant="horizontal" title="Horizontal Card" description="Side-by-side image and content." image={PLACEHOLDER_IMAGE} />
          <Card variant="simple" title="Simple Card" description="Minimal card without image or footer." />
        </AutoGrid>
      </Section>

      <Section id="modal" title="Modal" description="Dialog overlay pattern for confirmations and forms.">
        <ComponentShowcase label="Modal Dialog">
          <Button variant="primary" onClick={() => setModalOpen(true)}>Open modal</Button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Confirm action">
            This is a simulated dialog with overlay. Press Escape or click outside to close.
          </Modal>
        </ComponentShowcase>
      </Section>

      <Section id="badges-tags" title="Badges & Tags" description="Seven semantic badge variants and removable tags.">
        <ComponentShowcase label="Badges" hint="7 variants">
          <div className={styles.row}>
            <Badge variant="default">Default</Badge>
            <Badge variant="brand">Brand</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="neutral">Neutral</Badge>
          </div>
        </ComponentShowcase>
        <ComponentShowcase label="Removable Tags">
          <div className={styles.row}>
            {tags.map((tag) => (
              <Tag key={tag} label={tag} onRemove={() => setTags(tags.filter((t) => t !== tag))} />
            ))}
          </div>
        </ComponentShowcase>
        <ComponentShowcase label="Kids tag variants" hint="default · featured · new">
          <div className={styles.row}>
            <Tag label="Branding" variant="default" />
            <Tag label="Featured" variant="featured" />
            <Tag label="New" variant="new" />
          </div>
        </ComponentShowcase>
      </Section>

      <Section id="alerts-toast" title="Alerts & Toast" description="Inline alerts and transient toast notifications.">
        <div className={styles.column}>
          <Alert variant="info" title="Information">This is an informational message.</Alert>
          <Alert variant="success" title="Success">Your changes have been saved.</Alert>
          <Alert variant="warning" title="Warning">Your session will expire soon.</Alert>
          <Alert variant="error" title="Error">Something went wrong. Try again.</Alert>
        </div>
        <ComponentShowcase label="Toast">
          <Button variant="secondary" onClick={() => setShowToast(true)}>Show toast</Button>
          {showToast && (
            <ToastContainer>
              <Toast variant="success" message="Published successfully." onClose={() => setShowToast(false)} />
            </ToastContainer>
          )}
        </ComponentShowcase>
      </Section>

      <Section id="avatars-logo" title="Avatars & Logo" description="Four avatar sizes, avatar groups, and logo lockup.">
        <ComponentShowcase label="Avatar Sizes">
          <div className={styles.row}>
            <Avatar initials="SM" size="sm" />
            <Avatar initials="MD" size="md" />
            <Avatar initials="LG" size="lg" />
            <Avatar initials="XL" size="xl" />
          </div>
        </ComponentShowcase>
        <ComponentShowcase label="Avatar Group">
          <AvatarGroup users={[
            { initials: 'AB' }, { initials: 'CD' }, { initials: 'EF' },
            { initials: 'GH' }, { initials: 'IJ' }, { initials: 'KL' },
          ]} />
        </ComponentShowcase>
        <ComponentShowcase label="Logo Lockup">
          <Logo name="Acme" tagline="Design Studio" />
        </ComponentShowcase>
      </Section>

      <Section id="layout" title="Layout Patterns" description="Auto-grid, two-column grid, hero section, and dividers.">
        <ComponentShowcase label="Auto Grid">
          <AutoGrid>
            <Card variant="simple" title="Item 1" description="Auto-filling grid cell." />
            <Card variant="simple" title="Item 2" description="Auto-filling grid cell." />
            <Card variant="simple" title="Item 3" description="Auto-filling grid cell." />
          </AutoGrid>
        </ComponentShowcase>
        <ComponentShowcase label="Two Column Grid">
          <TwoColumnGrid ratio="2:1">
            <Card variant="simple" title="Main Column" description="Wider primary content area." />
            <Card variant="simple" title="Sidebar" description="Narrower secondary column." />
          </TwoColumnGrid>
        </ComponentShowcase>
        <ComponentShowcase label="Hero Section">
          <Hero eyebrow="Welcome" title="Build distinctive brand assets" description="Token-driven components that transform with every brand pack." />
        </ComponentShowcase>
        <Divider label="Section break" />
      </Section>

      <Section id="extras" title="Additional Components" description="Tooltip, dropdown, accordion, table, skeleton, progress, empty state, and icon button.">
        <ShowcaseGrid columns={2}>
          <ComponentShowcase label="Tooltip">
            <Tooltip content="Helpful context on hover">
              <Button variant="outline">Hover me</Button>
            </Tooltip>
          </ComponentShowcase>
          <ComponentShowcase label="Dropdown">
            <Dropdown trigger="Actions" items={[
              { label: 'Edit' }, { label: 'Duplicate' }, { label: 'Delete' },
            ]} />
          </ComponentShowcase>
        </ShowcaseGrid>
        <ComponentShowcase label="Accordion">
          <Accordion items={[
            { title: 'What is a design token?', content: 'A design token is a named variable that stores a design decision — color, spacing, typography — as data.' },
            { title: 'How do I add a new brand?', content: 'Create a folder under brands/ with tokens.css, fonts.css, and brand.json. Switch via the header dropdown.' },
            { title: 'Can I use these in production?', content: 'Yes. Import components and active brand tokens into any React project.' },
          ]} />
        </ComponentShowcase>
        <ComponentShowcase label="Table">
          <Table columns={[
            { key: 'name', header: 'Token' },
            { key: 'value', header: 'Value' },
            { key: 'category', header: 'Category' },
          ]} data={[
            { name: '--color-brand-primary', value: 'Dynamic', category: 'color' },
            { name: '--space-4', value: '1rem', category: 'spacing' },
            { name: '--radius-md', value: '0.5rem', category: 'radius' },
          ]} />
        </ComponentShowcase>
        <ShowcaseGrid columns={2}>
          <ComponentShowcase label="Skeleton">
            <Skeleton height="1rem" />
            <Skeleton height="1rem" width="80%" />
            <Skeleton height="4rem" />
          </ComponentShowcase>
          <ComponentShowcase label="Progress">
            <Progress value={65} label="Upload progress" />
          </ComponentShowcase>
        </ShowcaseGrid>
        <ComponentShowcase label="Empty State">
          <EmptyState icon={<Inbox size={40} />} title="No items yet" description="Create your first item to get started." actionLabel="Create item" />
        </ComponentShowcase>
        <ComponentShowcase label="Icon Button">
          <IconButton icon={Settings} label="Settings" variant="outline" />
        </ComponentShowcase>
        <ComponentShowcase label="Stat Blocks">
          <div className={styles.statRow}>
            <StatBlock figure="250+" label="Projects implemented" />
            <StatBlock figure="35+" label="Brands created" />
          </div>
        </ComponentShowcase>
      </Section>

      <Section id="brand-assets" title="Brand Assets" description={`Templates and deliverables for ${activeBrand.name}. Switch brands in the header to see other asset packs.`}>
        {brandAssetList.length === 0 ? (
          <p className={styles.templateDesc}>
            No assets registered for this brand yet. Add entries in{' '}
            <code>src/config/brandAssets.ts</code>.
          </p>
        ) : (
          <div className={styles.assetGrid}>
            {brandAssetList.map((asset) => (
              <BrandAssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </Section>

      <Section id="token-reference" title="Token Reference" description="All CSS custom properties for the active brand.">
        <p className={styles.tokenNote}>
          <Link to="/tokens">View full token reference page →</Link>
        </p>
        <TokenTable />
      </Section>

      <footer className={styles.footer}>
        <p>{componentRegistry.length} components · Browse individually via component detail pages</p>
        <div className={styles.componentLinks}>
          {componentRegistry.slice(0, 8).map((c) => (
            <Link key={c.id} to={`/components/${c.id}`}>{c.name}</Link>
          ))}
          <Link to="/components">View all →</Link>
        </div>
      </footer>
    </div>
  )
}
