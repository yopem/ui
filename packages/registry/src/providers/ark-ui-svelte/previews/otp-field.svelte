<script lang="ts">
  import { OTPField, OTPFieldInput } from "@registry/providers/ark-ui-svelte/components/ui/otp-field"
</script>

<OTPField count={4}>{#each [0, 1, 2, 3] as index (index)}<OTPFieldInput {index} aria-label={`Digit ${index + 1}`} />{/each}</OTPField>
