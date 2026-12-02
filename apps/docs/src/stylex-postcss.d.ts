declare module "@stylexjs/postcss-plugin" {
  interface StylexPostcssOptions {
    cwd: string
    include: string[]
    babelConfig: {
      babelrc: boolean
      parserOpts: { plugins: string[] }
      plugins: [string, object][]
    }
    useCSSLayers: boolean
  }

  export default function stylexPostcss(options: StylexPostcssOptions): {
    postcssPlugin: string
  }
}
