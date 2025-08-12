"use server";

import { getPost, listPostIds } from "@/asset";
import { Metadata } from "next";
import styles from "./page.module.css";

type Params = {
  postId: string;
};

type Props = {
  params: Promise<Params>;
};

export async function generateStaticParams(): Promise<Params[]> {
  return (await listPostIds()).map((postId) => ({ postId }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  return {
    title: params.postId,
  };
}

export default async function Page(props: Props) {
  const params = await props.params;
  const text = await getPost(params.postId);

  return (
    <div className={styles.page}>
      <div className={styles.postId}>{params.postId}</div>
      <div className={styles.body}>{text}</div>
    </div>
  );
}
