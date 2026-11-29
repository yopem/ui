"use client"

import { createListCollection } from "@ark-ui/react/select"
import { Stack } from "@registry/components/ui/stack"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/ark-ui/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@registry/providers/ark-ui/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@registry/providers/ark-ui/components/ui/toolbar"
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@registry/providers/ark-ui/components/ui/tooltip"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  DollarSignIcon,
  PercentIcon,
} from "lucide-react"

const styles = stylex.create({
  preview: { alignItems: "center" },
  summary: { cursor: "pointer", fontSize: "0.875rem" },
  examples: { marginBlockStart: `calc(${tokens["--spacing"]} * 4)` },
  actions: { alignItems: "center", flexWrap: "wrap" },
  input: { maxInlineSize: "100%" },
  toggleGroup: {
    borderStyle: "none",
    paddingBlock: "0px",
    paddingInline: "0px",
  },
})

const fonts = createListCollection({
  items: [
    { label: "Geist Sans", value: "geist" },
    { label: "Geist Mono", value: "geist-mono" },
    { label: "Georgia", value: "georgia" },
  ],
})

const previewDefaultValue = ["left"]

const alignmentActions = [
  { icon: AlignLeftIcon, label: "Align left", value: "left" },
  { icon: AlignCenterIcon, label: "Align center", value: "center" },
  { icon: AlignRightIcon, label: "Align right", value: "right" },
]

const formatActions = [
  { icon: DollarSignIcon, label: "Format as currency" },
  { icon: PercentIcon, label: "Format as percent" },
]

const tooltipPosition = { gutter: 8 }

const defaultFont = ["geist"]

export function Preview() {
  return (
    <Stack xstyle={styles.preview}>
      <FormattingToolbar />
      <details>
        <summary {...stylex.props(styles.summary)}>
          More toolbar examples
        </summary>
        <RecordToolbars />
      </details>
    </Stack>
  )
}

function RecordToolbars() {
  return (
    <Stack xstyle={styles.examples}>
      <Toolbar
        id="record-actions"
        aria-label="Record actions"
        xstyle={styles.actions}
      >
        <ToolbarGroup aria-label="Edit">
          <ToolbarButton>Undo</ToolbarButton>
          <ToolbarButton disabled>Redo</ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarButton>Save</ToolbarButton>
        <ToolbarLink aria-disabled="true" href="#record-views">
          Publish
        </ToolbarLink>
        <ToolbarLink href="#record-actions">Record shortcut</ToolbarLink>
        <ToolbarInput aria-label="Record name" xstyle={styles.input} />
      </Toolbar>
      <Toolbar
        id="record-views"
        aria-label="Record views"
        orientation="vertical"
      >
        <ToolbarButton>List view</ToolbarButton>
        <ToolbarButton>Grid view</ToolbarButton>
      </Toolbar>
    </Stack>
  )
}

function FormattingToolbar() {
  return (
    <Toolbar aria-label="Format table cells">
      <ToggleGroup
        aria-label="Alignment"
        defaultValue={previewDefaultValue}
        rovingFocus={false}
        tabIndex={-1}
        xstyle={styles.toggleGroup}
      >
        {alignmentActions.map(({ icon: Icon, label, value }) => (
          <Tooltip key={value} positioning={tooltipPosition}>
            <ToolbarButton asChild>
              <TooltipTrigger asChild>
                <ToggleGroupItem aria-label={label} value={value}>
                  <Icon {...stylex.props(previewStyles.icon)} />
                </ToggleGroupItem>
              </TooltipTrigger>
            </ToolbarButton>
            <TooltipPopup>{label}</TooltipPopup>
          </Tooltip>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        {formatActions.map(({ icon: Icon, label }) => (
          <Tooltip key={label} positioning={tooltipPosition}>
            <ToolbarButton asChild>
              <TooltipTrigger asChild>
                <Button aria-label={label} size="icon" variant="ghost">
                  <Icon
                    {...stylex.props(
                      previewStyles.icon,
                      previewStyles.formatIcon,
                    )}
                  />
                </Button>
              </TooltipTrigger>
            </ToolbarButton>
            <TooltipPopup>{label}</TooltipPopup>
          </Tooltip>
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <Select
          collection={fonts}
          defaultValue={defaultFont}
          lazyMount
          unmountOnExit
        >
          <Tooltip positioning={tooltipPosition}>
            <ToolbarButton asChild>
              <TooltipTrigger asChild>
                <SelectTrigger aria-label="Select font">
                  <SelectValue />
                </SelectTrigger>
              </TooltipTrigger>
            </ToolbarButton>
            <TooltipPopup>Select a different font</TooltipPopup>
          </Tooltip>
          <SelectPopup>
            {fonts.items.map((font) => (
              <SelectItem item={font} key={font.value}>
                {font.label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton asChild>
          <Button>Save</Button>
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  )
}

const previewStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
  },
  formatIcon: {
    marginInline: "-0.125rem",
  },
})
