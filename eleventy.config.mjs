export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "md-posts/img": "info/img" });

  return {
    dir: {
      input: "md-posts",
      output: "GCU",
      includes: "_includes"
    }
  };
}