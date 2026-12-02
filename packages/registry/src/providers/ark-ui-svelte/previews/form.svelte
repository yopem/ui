<script lang="ts">
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form"
</script>

<Form onsubmit={(event) => event.preventDefault()}>
<label>Email <input type="email" required />
</label>
<button type="submit">Subscribe</button>
</Form>
