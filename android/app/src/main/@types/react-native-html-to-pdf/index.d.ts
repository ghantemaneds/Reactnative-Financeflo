// declare module "react-native-html-to-pdf" {
//   export interface Options {
//     html: string;
//     fileName?: string;
//     base64?: boolean;
//     directory?: string;
//     width?: number;
//     height?: number;
//     padding?: number;
//   }

//   export interface PdfResult {
//     filePath?: string;
//     base64?: string;
//   }

//   const RNHTMLtoPDF: {
//     convert(options: Options): Promise<PdfResult>;
//   };

//   export default RNHTMLtoPDF;
// }
declare module "react-native-html-to-pdf" {
  export interface ConvertOptions {
    html: string;
    fileName: string;
    directory?: string;
    base64?: boolean;
    height?: number;
    width?: number;
  }

  export function convert(
    options: ConvertOptions
  ): Promise<{ filePath: string; base64?: string }>;

  const _default: { convert: typeof convert };
  export default _default;
}

