// TODO: get catalog PDF from client and confirm file size.
// Drop the file at public/catalog/science-publications-catalog.pdf. The download
// column on the Catalog page stays hidden until that file exists.
export const CATALOG_PDF = {
  href: "/catalog/science-publications-catalog.pdf",
  publicPath: "catalog/science-publications-catalog.pdf",
  fileInfo: "PDF, 4 MB",
} as const;
