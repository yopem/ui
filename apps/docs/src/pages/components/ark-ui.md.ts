import type { APIRoute } from "astro"

import { catalog } from "@/catalog/components"
import { createComponentIndexText, markdownResponse } from "@/lib/plain-text"

export const GET: APIRoute = () =>
  markdownResponse(createComponentIndexText(catalog, "ark-ui"))
