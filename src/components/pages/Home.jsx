import styles from './Home.module.css';
import savings from './../../img/savings.svg';
import LinkButton from '../layout/LinkButton';

export default function Home() {
  return (
    <section className={styles.home_container}>
      <h1 className='text-3xl'>Bem-vindo ao <span>Costs</span></h1>
      <p>Comece a gerenciar seus projetos agora mesmo!</p>
      <LinkButton to={'/newproject'} text={'Cirar Projeto'}/>
      <figure>
        <img src={savings} alt="Costs" />
      </figure>
    </section>
  )
}