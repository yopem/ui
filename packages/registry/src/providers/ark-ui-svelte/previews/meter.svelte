<script lang="ts">
  import { Meter, MeterLabel, MeterTrack, MeterIndicator, MeterValue } from "@registry/providers/ark-ui-svelte/components/ui/meter"
</script>

<Meter value={64}>
<MeterLabel>Completed</MeterLabel>
<MeterTrack>
<MeterIndicator />
</MeterTrack>
<MeterValue />
</Meter>
