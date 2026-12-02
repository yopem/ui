import { expect, test } from "@playwright/test"

const aliases = {
  autocomplete: ["AutocompletePrimitive", "useAutocompleteFilter"],
  avatar: ["AvatarPrimitive"],
  card: ["CardContent"],
  checkbox: ["CheckboxPrimitive"],
  "checkbox-group": ["CheckboxGroupPrimitive"],
  combobox: ["ComboboxPrimitive", "useComboboxFilter"],
  command: ["CommandDialogPrimitive"],
  field: ["FieldPrimitive"],
  fieldset: ["FieldsetPrimitive"],
  group: ["ButtonGroup", "ButtonGroupText", "ButtonGroupSeparator"],
  input: ["InputPrimitive"],
  menu: [
    "MenuPrimitive",
    "DropdownMenu",
    "DropdownMenuCheckboxItem",
    "DropdownMenuContent",
    "DropdownMenuGroup",
    "DropdownMenuItem",
    "DropdownMenuLabel",
    "DropdownMenuPortal",
    "DropdownMenuRadioGroup",
    "DropdownMenuRadioItem",
    "DropdownMenuSeparator",
    "DropdownMenuShortcut",
    "DropdownMenuSub",
    "DropdownMenuSubContent",
    "DropdownMenuSubTrigger",
    "DropdownMenuTrigger",
  ],
  meter: ["MeterPrimitive"],
  "number-field": ["NumberFieldPrimitive"],
  "otp-field": ["OTPFieldPrimitive"],
  pagination: ["PaginationPrimitive"],
  popover: ["PopoverPrimitive", "PopoverContent"],
  "preview-card": [
    "PreviewCardPrimitive",
    "HoverCard",
    "HoverCardTrigger",
    "HoverCardContent",
  ],
  progress: ["ProgressPrimitive"],
  "radio-group": ["RadioGroupPrimitive", "RadioPrimitive", "RadioGroupItem"],
  select: ["SelectPrimitive", "SelectContent"],
  sidebar: ["SidebarMobileContent"],
  slider: ["SliderPrimitive"],
  switch: ["SwitchPrimitive"],
  textarea: ["FieldPrimitive"],
  toast: ["ToastPrimitive"],
  toggle: ["TogglePrimitive"],
  "toggle-group": ["ToggleGroupPrimitive"],
  tooltip: ["TooltipPrimitive", "TooltipContent"],
}

test.beforeEach(async ({ page }) => {
  await page.goto("http://127.0.0.1:4179/?parity=installed")
  await expect(page.locator("main")).toHaveAttribute("data-ready", "true")
})

test("installed modules expose the public aliases", async ({ page }) => {
  const output = await page.getByLabel("Installed exports").innerText()
  const inventory: unknown = JSON.parse(output)
  expect(inventory).toMatchObject(
    Object.fromEntries(
      Object.entries(aliases).map(([name, exports]) => [
        name,
        expect.arrayContaining(exports),
      ]),
    ),
  )
})

test("installed aliases keep native composition, interaction, and filtering", async ({
  page,
}) => {
  await expect(page.getByText("Card details")).toBeVisible()
  await expect(page.getByRole("group", { name: "Actions" })).toContainText(
    "Action group",
  )

  const standard = page.getByRole("radio", { name: "Standard" })
  await expect(standard).toBeChecked()
  await standard.press("ArrowRight")
  await expect(page.getByRole("radio", { name: "Express" })).toBeChecked()

  const menu = page.getByRole("button", { name: "Open actions" })
  await menu.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Edit" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(menu).toBeFocused()

  const help = page.getByRole("button", { name: "Open help" })
  await help.click()
  await expect(page.getByRole("dialog", { name: "Help" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(help).toBeFocused()

  const sidebar = page.getByRole("button", { name: "Open mobile content" })
  await sidebar.click()
  await page
    .getByRole("dialog", { name: "Mobile workspace" })
    .getByRole("button", { name: "Close workspace" })
    .click()
  await expect(sidebar).toBeFocused()

  await expect(page.getByLabel("Autocomplete matches")).toHaveText(
    "Café, Cafeteria",
  )
  await expect(page.getByLabel("Combobox matches")).toHaveText(
    "Café, Cafeteria",
  )
  await page.getByRole("textbox", { name: "Filter query" }).fill("teria")
  await expect(page.getByLabel("Autocomplete matches")).toHaveText("Cafeteria")
  await expect(page.getByLabel("Combobox matches")).toBeEmpty()
})
