import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  entry: {
    app: "./src/index.html",
  },
  experiments: {
    html: true,
  },
  output: {
    module: true,
    filename: "[name].bundle.js",
    htmlFilename: "index.html",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    html: {
      meta: {
        charset: "UTF-8",
        viewport: "width=device-width, initial-scale=1",
      },
      title: "Production",
    },
  },
  devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/index.html"],
  },
  module: {
    rules: [
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
};
