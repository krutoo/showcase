declare module 'css-loader' {
  export const defaultGetLocalIdent: (
    context: object,
    localIdentName: string,
    localName: string,
    options: object,
  ) => string;
}
