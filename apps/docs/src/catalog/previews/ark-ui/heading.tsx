import { Heading } from "@registry/providers/ark-ui/components/ui/heading"

export function Preview() {
  return (
    <>
      <Heading asChild>
        <h1>Field station</h1>
      </Heading>
      <Heading>Wetland survey</Heading>
      <Heading asChild>
        <h3>Bird observations</h3>
      </Heading>
      <Heading asChild>
        <h4>Reed bed</h4>
      </Heading>
      <Heading asChild>
        <h5>Morning count</h5>
      </Heading>
      <Heading asChild>
        <h6>Observer notes</h6>
      </Heading>
    </>
  )
}
