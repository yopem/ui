<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { DatePicker } from "@ark-ui/svelte/date-picker"

  type Props = ComponentProps<typeof DatePicker.Root> & {
    showOutsideDays?: boolean
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    focusedValue = $bindable(),
    open = $bindable(),
    view = $bindable(),
    children,
    asChild,
    showOutsideDays = true,
    ...props
  }: Props = $props()
</script>

<DatePicker.Root
  data-slot="calendar"
  {...props}
  bind:ref
  bind:value
  bind:focusedValue
  bind:open
  bind:view
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}
      <DatePicker.Context>
        {#snippet render(api)}
          <DatePicker.View view="day">
            <DatePicker.ViewControl data-slot="calendar-navigation">
              <DatePicker.PrevTrigger aria-label="Previous month">
                ‹
              </DatePicker.PrevTrigger>
              <span aria-live="polite">{api().visibleRangeText.start}</span>
              <DatePicker.NextTrigger aria-label="Next month">
                ›
              </DatePicker.NextTrigger>
            </DatePicker.ViewControl>
            <DatePicker.Table data-slot="calendar-grid">
              <DatePicker.TableHead>
                <DatePicker.TableRow>
                  {#each api().weekDays as weekday, index (index)}
                    <DatePicker.TableHeader
                      scope="col"
                      aria-label={weekday.long}
                    >
                      {weekday.short}
                    </DatePicker.TableHeader>
                  {/each}
                </DatePicker.TableRow>
              </DatePicker.TableHead>
              <DatePicker.TableBody>
                {#each api().weeks as week, index (index)}
                  <DatePicker.TableRow>
                    {#each week as date (date.toString())}
                      <DatePicker.TableCell value={date}>
                        {#if showOutsideDays || date.month === api().visibleRange.start.month}
                          <DatePicker.TableCellTrigger>
                            {date.day}
                          </DatePicker.TableCellTrigger>
                        {/if}
                      </DatePicker.TableCell>
                    {/each}
                  </DatePicker.TableRow>
                {/each}
              </DatePicker.TableBody>
            </DatePicker.Table>
          </DatePicker.View>
        {/snippet}
      </DatePicker.Context>
    {/if}
  {/if}
</DatePicker.Root>
