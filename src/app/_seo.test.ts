import { expect, it } from "vitest";
import { home, library, metadataFor, origin, structuredData } from "./_seo";

it("publishes absolute canonical and social URLs on the public domain", () => {
  for (const item of [home, library, { ...library, path: "/lessons?page=2" }]) {
    const tags = metadataFor(item);
    expect(tags.alternates?.canonical).toBe(origin + item.path);
    expect(tags.openGraph?.url).toBe(origin + item.path);
    expect(tags.twitter?.images).toEqual(tags.openGraph?.images);
    expect(tags.openGraph?.images).toEqual([expect.objectContaining({
      url: origin + "/share" + item.path.split("?")[0], width: 1200, height: 630,
    })]);
  }
});

it("keeps Studio text inside JSON and orders the public breadcrumb trail", () => {
  const title = "Arrays </script><script>example</script>";
  const json = structuredData({ title, path: "/docs/im1/arrays", description: "Test",
    breadcrumbs: [{ title: "IM1", path: "im1" }] });
  expect(json).not.toContain("<");
  const [crumbs, resource] = JSON.parse(json)["@graph"];
  expect(resource.name).toBe(title);
  expect(crumbs.itemListElement).toEqual(["/lessons", "/docs/im1", "/docs/im1/arrays"].map((path, i) =>
    expect.objectContaining({ item: origin + path, position: i + 1 })));
  expect(resource.breadcrumb["@id"]).toBe(crumbs["@id"]);
});
