import styles from "./Skeleton.module.css"
export default function Skeleton() {
      
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonImage}></div>
      <div className={styles.skeletonContent}>
        <div className={styles.skeletonTitle}></div>
        <div className={styles.skeletonFooter}>
          <div className={styles.skeletonPrice}></div>
          <div className={styles.skeletonRating}></div>
        </div>
        <div className={styles.skeletonButton}></div>
      </div>
    </div>
  );
}