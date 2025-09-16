import styles from './Button.module.css';

 export default function Button({ children, variant = 'solid', ...props }) {

    const buttonClassName = `${styles.btn} ${styles[variant]}`
  return (
    <button className={buttonClassName} {...props}>
      {children}
    </button>
  );
}