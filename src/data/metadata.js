export function pageMetadata(path, fields) {
  return {
    ...fields,
    alternates: { canonical: path },
    openGraph: { ...fields, url: path, siteName: "HUSNIX", type: path.startsWith("/insights/") ? "article" : "website" }
  };
}
