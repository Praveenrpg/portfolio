/** Static export. BASE_PATH is set by the deploy workflow when the repo is not a *.github.io user site. */
export default { output: "export", images: { unoptimized: true }, trailingSlash: true, basePath: process.env.BASE_PATH || "" };
