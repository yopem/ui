<script lang="ts">
  import type { AbsoluteCenterProps } from "@/components/ui/absolute-center"
  import type { BoxProps } from "@/components/ui/box"
  import type { ButtonProps } from "@/components/ui/button"
  import type { SelectButtonProps } from "@/components/ui/select"
  import type { SidebarContextProps } from "@/components/ui/sidebar"
  import type { ToastPosition } from "@/components/ui/toast"
  import { onMount } from "svelte"
  import { useAutocompleteFilter } from "@/components/ui/autocomplete"
  import { Card, CardContent } from "@/components/ui/card"
  import { useComboboxFilter } from "@/components/ui/combobox"
  import { ButtonGroup, ButtonGroupText } from "@/components/ui/group"
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/menu"
  import {
    Popover,
    PopoverContent,
    PopoverTitle,
    PopoverTrigger,
  } from "@/components/ui/popover"
  import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
  import { CommandDialogPrimitive } from "@/components/ui/command"
  import { SidebarMobileContent } from "@/components/ui/sidebar"

  const modules = import.meta.glob<Record<string, unknown>>(
    "@/components/ui/{autocomplete,avatar,card,checkbox,checkbox-group,combobox,command,field,fieldset,form,group,input,menu,meter,number-field,otp-field,pagination,popover,preview-card,progress,radio-group,select,separator,sidebar,slider,switch,textarea,toast,toggle,toggle-group,toolbar,tooltip}/index.ts",
    { eager: true },
  )
  const position: ToastPosition = "bottom-end"
  const typedProps = {
    center: { "aria-label": "Centered item" },
    box: { "aria-label": "Workspace" },
    button: { size: "sm" },
    select: { disabled: true },
    sidebar: "mobileOpen",
    position,
  } satisfies {
    center: AbsoluteCenterProps
    box: BoxProps
    button: ButtonProps
    select: SelectButtonProps
    sidebar: keyof SidebarContextProps
    position: ToastPosition
  }

  const inventory = Object.fromEntries(
    Object.entries(modules).map(([path, module]) => [
      path.split("/").at(-2),
      Object.keys(module),
    ]),
  )
  let ready = $state(false)
  let query = $state("Cafe")
  const options = ["Café", "Cafeteria", "Tea"]
  const autocomplete = useAutocompleteFilter({ sensitivity: "base" })
  const combobox = useComboboxFilter({ sensitivity: "base" })
  onMount(() => {
    ready = true
  })
</script>

<main data-ready={ready}>
  <output aria-label="Installed exports">{JSON.stringify(inventory)}</output>
  <Card data-placement={typedProps.position}>
    <CardContent>Card details</CardContent>
  </Card>
  <ButtonGroup aria-label="Actions" orientation="vertical">
    <ButtonGroupText>Action group</ButtonGroupText>
  </ButtonGroup>
  <RadioGroup aria-label="Delivery" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
  <DropdownMenu>
    <DropdownMenuTrigger>Open actions</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem value="edit">Edit</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
  <Popover>
    <PopoverTrigger>Open help</PopoverTrigger>
    <PopoverContent portalled={false}>
      <PopoverTitle>Help</PopoverTitle>
    </PopoverContent>
  </Popover>
  <CommandDialogPrimitive.Root>
    <CommandDialogPrimitive.Trigger>
      Open mobile content
    </CommandDialogPrimitive.Trigger>
    <CommandDialogPrimitive.Positioner>
      <SidebarMobileContent aria-label="Mobile workspace">
        <CommandDialogPrimitive.CloseTrigger>
          Close workspace
        </CommandDialogPrimitive.CloseTrigger>
      </SidebarMobileContent>
    </CommandDialogPrimitive.Positioner>
  </CommandDialogPrimitive.Root>
  <label>Filter query <input bind:value={query} /></label>
  <output aria-label="Autocomplete matches">
    {options
      .filter((option) => autocomplete().contains(option, query))
      .join(", ")}
  </output>
  <output aria-label="Combobox matches">
    {options
      .filter((option) => combobox().startsWith(option, query))
      .join(", ")}
  </output>
</main>
