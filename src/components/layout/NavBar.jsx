import { Link } from 'react-router-dom';
import ContainerNavBar from './ContainerNavBar';
import styles from './NavBar.module.css';
import logo from '../../img/costs_logo.png';

export default function NavBar() {
  return (
    <nav className={styles.navbar}>
      <ContainerNavBar>
        <Link to='/'>
            <img src={logo} alt={'Costs'}/>
        </Link>
        <ul className={styles.list}>
          <li className={styles.item}><Link to='/'>Home</Link></li>
          <li className={styles.item}><Link to='/projects'>Projetos</Link></li>
          <li className={styles.item}><Link to='/contact'>Contato</Link></li>
          <li className={styles.item}><Link to='/company'>Empresa</Link></li>
        </ul>
      </ContainerNavBar>
    </nav>
  );
}