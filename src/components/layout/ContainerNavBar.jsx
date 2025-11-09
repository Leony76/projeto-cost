import styles from './Container.module.css';

export default function ContainerNavBar(props) {
  return (
    <div className={`${styles.container} ${styles[props.customClass]}`}>
      {props.children}
    </div>
  );
}