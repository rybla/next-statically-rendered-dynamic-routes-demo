"use server";

import { listPostIds } from "@/asset";
import Link from "next/link";
import styles from "./PostList.module.css";

export default async function PostList() {
  const postIds = await listPostIds();

  return (
    <div className={styles.PostList}>
      <div className={styles.title}>Posts</div>
      <div className={styles.postIds}>
        {postIds.map((postId, i) => (
          <div className={styles.postId} key={i}>
            <Link href={`/post/${postId}`}>{postId}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
