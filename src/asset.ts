import * as fs from "fs/promises";
import path from "path";

const dirpath_post = "input/post";

export async function listPostIds(): Promise<string[]> {
  return (await fs.readdir(dirpath_post)).flatMap((filename) =>
    filename.endsWith(".md") ? [path.basename(filename, ".md")] : [],
  );
}

export async function getPost(postId: string): Promise<string> {
  return fs.readFile(path.join(dirpath_post, `${postId}.md`), "utf8");
}
