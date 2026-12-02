<script
  lang="ts"
  generics="TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue"
>
  import { untrack } from "svelte"
  import type {
    ChartInteractionController,
    ChartPoint,
    ChartRenderContext,
    ChartValue,
  } from "@tanstack/charts"
  import { Chart, type ChartProps } from "@tanstack/charts/svelte"

  let {
    defaultIndex,
    onRender,
    onFocusChange,
    ...props
  }: ChartProps<TDatum, TXValue, TYValue> & {
    defaultIndex?: number
  } = $props()

  const initialIndex = untrack(() => defaultIndex)

  let interaction:
    ChartInteractionController<TDatum, TXValue, TYValue> | undefined

  let container: HTMLElement | undefined

  let initialFocusApplied = false

  let initialFocusActive = false

  let applyingFocus = false

  let focusTrigger: Element | null = null

  function handleKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      !event.defaultPrevented &&
      ((container && event.composedPath().includes(container)) ||
        (initialFocusActive && event.target === focusTrigger))
    ) {
      initialFocusActive = false
      interaction?.setControlledFocus(null)
    }
  }

  function handleFocusChange(
    point: ChartPoint<TDatum, TXValue, TYValue> | null,
  ) {
    if (point) initialFocusApplied = true
    initialFocusActive = applyingFocus && point !== null
    onFocusChange?.(point)
  }

  function handleRender(
    context: ChartRenderContext<TDatum, TXValue, TYValue>,
  ) {
    const recreated =
      interaction !== undefined && interaction !== context.interaction

    interaction = context.interaction
    container = context.container

    if (
      (!initialFocusApplied || (recreated && initialFocusActive)) &&
      initialIndex !== undefined &&
      Number.isInteger(initialIndex) &&
      initialIndex >= 0
    ) {
      const point = context.scene.points[initialIndex]

      if (point) {
        if (!initialFocusApplied)
          focusTrigger = container.ownerDocument.activeElement
        applyingFocus = true

        try {
          interaction.setControlledFocus(point, { source: "programmatic" })
        } finally {
          applyingFocus = false
        }
      }
    }

    onRender?.(context)
  }
</script>

<svelte:document onkeydown={handleKeydown} />
<Chart {...props} onRender={handleRender} onFocusChange={handleFocusChange} />
