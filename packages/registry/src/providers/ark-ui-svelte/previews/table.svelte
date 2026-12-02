<script lang="ts">
  import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@registry/providers/ark-ui-svelte/components/ui/table"
</script>

<Table variant="card" rowBorders>
<TableCaption>Orders</TableCaption>
<TableHeader>
<TableRow>
<TableHead>Item</TableHead>
<TableHead>Quantity</TableHead>
</TableRow>
</TableHeader>
<TableBody>
<TableRow>
<TableCell>Pencils</TableCell>
<TableCell>12</TableCell>
</TableRow>
</TableBody>
</Table>
