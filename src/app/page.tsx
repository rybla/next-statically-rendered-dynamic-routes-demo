import PostList from "@/component/PostList";
import styles from "./page.module.css";

export default function Page() {
  return (
    <div className={styles.page}>
      <div className={styles.title}>{"next-statically-rendered-dynamic-routes"}</div>
      <PostList />
    </div>
  );
}
