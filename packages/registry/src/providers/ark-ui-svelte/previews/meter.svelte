<script lang="ts">
  import {
    Meter,
    MeterIndicator,
    MeterLabel,
    MeterTrack,
    MeterValue,
  } from "@registry/providers/ark-ui-svelte/components/ui/meter"

  const labelId = $props.id()

  const value = 64
</script>

<Meter {value} aria-labelledby={labelId} aria-valuenow={value}>
  <MeterLabel id={labelId}>Completed</MeterLabel>
  <MeterTrack>
    <MeterIndicator />
  </MeterTrack>
  <MeterValue />
</Meter>
