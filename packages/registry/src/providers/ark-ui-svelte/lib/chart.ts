import { createContext } from "svelte"

export type ChartConfig = Record<string, { label?: string; color?: string }>

export const [useChart, setChart] = createContext<() => ChartConfig>()
