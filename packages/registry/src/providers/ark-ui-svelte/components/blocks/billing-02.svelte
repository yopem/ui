<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@registry/providers/ark-ui-svelte/components/ui/table/index"

  const filters = ["All", "Paid", "Due"] as const

  const invoices = [
    { number: "INV-104", month: "July", amount: "$32.00", status: "Due" },
    { number: "INV-103", month: "June", amount: "$32.00", status: "Paid" },
    { number: "INV-102", month: "May", amount: "$24.00", status: "Paid" },
  ]

  const styles = {
    layout: "yp-block-billing-02-layout",
    amount: "yp-block-billing-02-amount",
  }
</script>

<script lang="ts">
  let filter = $state<(typeof filters)[number]>("All")

  const visibleInvoices = $derived(
    invoices.filter(({ status }) => filter === "All" || status === filter),
  )

  const selectFilter = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = filters.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setFilter(option)
  }

  function setFilter(value: typeof filter) {
    filter = value
  }
</script>

<Stack class={styles.layout}>
  <Heading>Invoice history</Heading><Fieldset aria-label="Filter invoices">
    <Wrap>
      {#each filters as option (option)}
        <Button
          data-block-hover="control"
          size="sm"
          variant={filter === option ? "default" : "outline"}
          aria-pressed={filter === option}
          value={option}
          onclick={selectFilter}
        >
          {option}
        </Button>
      {/each}
    </Wrap>
  </Fieldset><output>
    {visibleInvoices.length}{" "}{#if visibleInvoices.length === 1}{"invoice"}{:else}{"invoices"}{/if}
  </output><Table aria-label="Example invoices" rowBorders>
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Invoice</TableHead><TableHead scope="col">
          Period
        </TableHead><TableHead scope="col" class={styles.amount}>
          Total
        </TableHead><TableHead scope="col">Status</TableHead>
      </TableRow>
    </TableHeader><TableBody>
      {#each visibleInvoices as { number, month, amount, status } (number)}
        <TableRow>
          <TableCell>{number}</TableCell><TableCell>
            {month}
          </TableCell><TableCell class={styles.amount}>
            {amount}
          </TableCell><TableCell>{status}</TableCell>
        </TableRow>
      {/each}
    </TableBody>
  </Table>
</Stack>

<style>
  :global(.yp-block-billing-02-layout) {
    margin-inline: auto;
    max-inline-size: 44rem;
  }

  :global(.yp-block-billing-02-amount) {
    font-variant-numeric: tabular-nums;
    text-align: end;
  }
</style>
