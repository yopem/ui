<script lang="ts">
  import { Progress, ProgressLabel, ProgressTrack, ProgressIndicator, ProgressValue } from "@registry/providers/ark-ui-svelte/components/ui/progress"
</script>

<Progress value={64}>
<ProgressLabel>Completed</ProgressLabel>
<ProgressTrack>
<ProgressIndicator />
</ProgressTrack>
<ProgressValue />
</Progress>
