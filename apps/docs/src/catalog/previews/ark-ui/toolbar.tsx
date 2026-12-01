"use client"

import { createListCollection } from "@ark-ui/react/select"
import { useEventCallback } from "@registry/hooks/use-event-callback"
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
import { useId, useState } from "react"

const styles = stylex.create({
  toggleGroup: {
    borderStyle: "none",
    paddingBlock: "0px",
    paddingInline: "0px",
  },
  formatGroup: { backgroundColor: "transparent" },
  toggle: {
    backgroundColor: {
      default: null,
      ':is(button[aria-checked="true"], button[aria-pressed="true"])':
        tokens["--accent-solid"],
    },
    color: {
      default: null,
      ':is(button[aria-checked="true"], button[aria-pressed="true"])':
        tokens["--accent-solid-foreground"],
    },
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
  { icon: DollarSignIcon, label: "Format as currency", value: "currency" },
  { icon: PercentIcon, label: "Format as percent", value: "percent" },
]

const tooltipPosition = { gutter: 8 }

const defaultFont = ["geist"]

export function Preview() {
  const fontTriggerId = useId()
  const [fontTriggerIds] = useState(() => ({ trigger: fontTriggerId }))
  const [format, setFormat] = useState<string[]>([])

  const handleFormatChange = useEventCallback(
    ({ value }: { value: string[] }) => {
      setFormat(value.slice(-1))
    },
  )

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
                <ToggleGroupItem
                  aria-label={label}
                  value={value}
                  xstyle={styles.toggle}
                >
                  <Icon {...stylex.props(previewStyles.icon)} />
                </ToggleGroupItem>
              </TooltipTrigger>
            </ToolbarButton>
            <TooltipPopup>{label}</TooltipPopup>
          </Tooltip>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToggleGroup
        aria-label="Number format"
        multiple
        onValueChange={handleFormatChange}
        rovingFocus={false}
        tabIndex={-1}
        value={format}
        xstyle={[styles.toggleGroup, styles.formatGroup]}
      >
        {formatActions.map(({ icon: Icon, label, value }) => (
          <Tooltip key={label} positioning={tooltipPosition}>
            <ToolbarButton asChild>
              <TooltipTrigger asChild>
                <ToggleGroupItem
                  aria-label={label}
                  value={value}
                  xstyle={styles.toggle}
                >
                  <Icon
                    {...stylex.props(
                      previewStyles.icon,
                      previewStyles.formatIcon,
                    )}
                  />
                </ToggleGroupItem>
              </TooltipTrigger>
            </ToolbarButton>
            <TooltipPopup>{label}</TooltipPopup>
          </Tooltip>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <Select
          collection={fonts}
          defaultValue={defaultFont}
          ids={fontTriggerIds}
          lazyMount
          unmountOnExit
        >
          <Tooltip ids={fontTriggerIds} positioning={tooltipPosition}>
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
