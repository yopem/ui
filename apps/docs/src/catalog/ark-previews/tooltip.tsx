import { Button } from "@registry/ark/components/ui/button"
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@registry/ark/components/ui/tooltip"

export function Preview() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipPopup>Keep this note in your field notebook.</TooltipPopup>
    </Tooltip>
  )
}
