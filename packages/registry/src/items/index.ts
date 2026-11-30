import { blockItems } from "@registry/items/blocks"
import { displayFormItems } from "@registry/items/display-form"
import { foundationItems } from "@registry/items/foundation"
import { hookItems } from "@registry/items/hooks"
import { layoutItems } from "@registry/items/layout"
import { remainingItems } from "@registry/items/remaining"

export const sourceItems = [
  ...foundationItems,
  ...blockItems,
  ...hookItems,
  ...layoutItems,
  ...displayFormItems,
  ...remainingItems,
]
