import styles from './Container.module.css';
import { Outlet } from 'react-router-dom';

export default function Container(props) {
  return (
    <div className={`${styles.container} ${styles[props.customClass]}`}>
      <Outlet/>
    </div>
  );
}