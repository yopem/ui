"use client"

import type { ComponentProps, FormEvent } from "react"

import { AbsoluteCenter } from "@registry/components/ui/absolute-center"
import { Bleed } from "@registry/components/ui/bleed"
import { Center } from "@registry/components/ui/center"
import { Container } from "@registry/components/ui/container"
import { Flex } from "@registry/components/ui/flex"
import { Float } from "@registry/components/ui/float"
import { Grid } from "@registry/components/ui/grid"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { VStack } from "@registry/components/ui/vstack"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { Link } from "@registry/providers/base-ui/components/ui/link"
import * as stylex from "@stylexjs/stylex"
import { Link as RouterLink } from "@tanstack/react-router"
import { useRef, useState } from "react"

const styles = stylex.create({
  layoutRoot: {
    gap: "calc(var(--spacing) * 4)",
    paddingBlock: "calc(var(--spacing) * 4)",
    paddingInline: "calc(var(--spacing) * 4)",
  },
  box: {
    paddingBlock: "calc(var(--spacing) * 2)",
    paddingInline: "calc(var(--spacing) * 2)",
  },
  flex: {
    alignItems: "center",
    flexDirection: "row",
    gap: "calc(var(--spacing) * 3)",
  },
  rtlFlex: { flexDirection: "row", gap: "calc(var(--spacing) * 2)" },
  responsiveTag: {
    display: { default: "block", "@media (min-width: 768px)": "flex" },
  },
  overrideHstack: {
    gap: "5px",
    justifyContent: "flex-end",
    boxSizing: "content-box",
    minInlineSize: "32px",
  },
  textOverride: {
    fontSize: "0.875rem",
    lineHeight: 2,
    marginBlock: "0.5rem",
    color: "var(--muted-foreground)",
  },
  headingOverride: { fontSize: "1.375rem", fontWeight: 500 },
  grid: {
    gap: "calc(var(--spacing) * 4)",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  center: { minBlockSize: "4rem" },
  container: { maxInlineSize: "60rem", paddingInline: "24px" },
  positioned: { position: "relative", minBlockSize: "6rem" },
  padded: { paddingInline: "1rem" },
})

function CustomHeading(props: ComponentProps<"h5">) {
  return <Heading render={<h5>{props.children}</h5>} {...props} />
}

function renderFourthHeading(props: ComponentProps<"h2">) {
  return <Heading render={<h4>{props.children}</h4>} {...props} />
}

export function LayoutExamples() {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const [textTag, setTextTag] = useState("Not inspected")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  })

  const focusName = useEventCallback(() => {
    return nameRef.current?.focus()
  })

  const inspectRefs = useEventCallback(() => {
    return setTextTag(
      `${textRef.current?.tagName ?? "missing"} ${linkRef.current?.tagName ?? "missing"}`,
    )
  })

  return (
    <Stack data-testid="layout-root" xstyle={styles.layoutRoot}>
      <Box render={<section />} data-testid="box" xstyle={styles.box}>
        <Heading
          render={<h1>Layout primitives</h1>}
          data-testid="heading-h1"
          id="page-title"
        />
        <Heading data-testid="preserved-heading">Semantic content</Heading>
        <Heading
          render={<h3>Third-level heading</h3>}
          data-testid="heading-h3"
          xstyle={styles.headingOverride}
        />
        <Heading
          render={<h4>Fourth-level heading</h4>}
          data-testid="heading-h4"
        />
        <Heading
          render={<h5>Fifth-level heading</h5>}
          data-testid="heading-h5"
        />
        <Heading
          render={<h6>Sixth-level heading</h6>}
          data-testid="heading-h6"
        />
        <Heading
          render={<h3>Default third level</h3>}
          data-testid="heading-default-h3"
        >
          Default third level
        </Heading>
        <Heading render={renderFourthHeading} data-testid="heading-callback">
          Callback heading
        </Heading>
        <Heading render={<CustomHeading />} data-testid="heading-custom">
          Custom heading
        </Heading>
        <Heading render={<Box />} data-testid="heading-fallback">
          Non-heading render
        </Heading>
        <Text ref={textRef} data-testid="text-ref">
          Text content keeps its native p element.
        </Text>
        <Text data-testid="text-secondary" xstyle={styles.textOverride}>
          Layout primitives keep document semantics explicit.
        </Text>
        <Link ref={linkRef} data-testid="native-link" href="#destination">
          Go to destination
        </Link>
        <Link
          render={<RouterLink to="/docs/installation" />}
          data-testid="router-link"
        >
          Read docs
        </Link>
      </Box>
      <Flex xstyle={styles.flex} data-testid="flex">
        <Box render={<span />}>One</Box>
        <Box render={<span />}>Two</Box>
      </Flex>
      <Flex data-testid="rtl-flex" dir="rtl" xstyle={styles.rtlFlex}>
        <Box render={<span />}>يمين</Box>
        <Box render={<span />}>يسار</Box>
      </Flex>
      <Box data-testid="responsive-tag" xstyle={styles.responsiveTag}>
        Responsive layout
      </Box>
      <VStack data-testid="vstack">
        <Box render={<span />}>Vertical one</Box>
        <Box render={<span />}>Vertical two</Box>
      </VStack>
      <HStack data-testid="hstack">
        <Box render={<span />}>Horizontal one</Box>
        <Box render={<span />}>Horizontal two</Box>
      </HStack>
      <HStack data-testid="override-hstack" xstyle={styles.overrideHstack}>
        <Box render={<span />}>Overridden layout</Box>
      </HStack>
      <Stack data-testid="stack">
        <Box render={<span />}>Stack one</Box>
        <Box render={<span />}>Stack two</Box>
      </Stack>
      <Grid data-testid="grid" xstyle={styles.grid}>
        <Box render={<span />}>Grid one</Box>
        <Box render={<span />}>Grid two</Box>
      </Grid>
      <Center data-testid="center" xstyle={styles.center}>
        <Box render={<span />}>Centered</Box>
      </Center>
      <Container data-testid="container" xstyle={styles.container}>
        Constrained content
      </Container>
      <Container data-testid="fluid-container" fluid>
        Fluid content
      </Container>
      <Box data-testid="positioned-layout" xstyle={styles.positioned}>
        <AbsoluteCenter data-testid="absolute-center">Middle</AbsoluteCenter>
        <Float data-testid="float" placement="top-end">
          Corner
        </Float>
      </Box>
      <Box
        data-testid="rtl-positioned-layout"
        dir="rtl"
        xstyle={styles.positioned}
      >
        <AbsoluteCenter data-testid="rtl-absolute-center">
          RTL middle
        </AbsoluteCenter>
        <Float data-testid="rtl-float" placement="top-center">
          RTL top
        </Float>
      </Box>
      <Box data-testid="padded-layout" xstyle={styles.padded}>
        <Bleed data-testid="bleed">Bleeding content</Bleed>
      </Box>
      <Wrap data-testid="wrap">
        <Box render={<span />}>One</Box>
        <Box render={<span />}>Two</Box>
        <Box render={<span />}>Three</Box>
      </Wrap>
      <Box render={<form onSubmit={handleSubmit} />} data-testid="native-form">
        <Label htmlFor="layout-name">Name</Label>
        <Box
          render={
            <input
              id="layout-name"
              name="name"
              ref={nameRef}
              required
              type="text"
            />
          }
        />
        <Button data-testid="focus-name" onClick={focusName} type="button">
          Focus name
        </Button>
        <Button data-testid="inspect-refs" onClick={inspectRefs} type="button">
          Inspect refs
        </Button>
        <Button data-testid="submit-form" type="submit">
          Submit
        </Button>
      </Box>
      <Text aria-live="polite" data-testid="submit-status">
        {submitted ? "Submitted" : "Not submitted"}
      </Text>
      <Text data-testid="text-ref-status">{textTag}</Text>
      <Box
        render={<div />}
        data-testid="destination"
        id="destination"
        tabIndex={-1}
      >
        Destination
      </Box>
    </Stack>
  )
}
