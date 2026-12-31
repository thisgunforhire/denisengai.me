import { config, fields, collection } from "@keystatic/core";

export default config({
  storage:
    process.env.NODE_ENV === "production"
      ? { kind: "github", repo: "thisgunforhire/denisengai.me" }
      : { kind: "local" },
  collections: {
    blog: collection({
      label: "Blog posts",
      slugField: "title",
      path: "src/content/blog/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({
          label: "Description",
          multiline: true,
          validation: { isRequired: true },
        }),
        pubDate: fields.date({
          label: "Publish date",
          validation: { isRequired: true },
        }),
        updatedDate: fields.date({ label: "Updated date" }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        draft: fields.checkbox({ label: "Draft (not published)", defaultValue: false }),
        content: fields.mdx({ label: "Content" }),
      },
    }),
  },
});
