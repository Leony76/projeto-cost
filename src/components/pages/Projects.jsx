import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Message from "../layout/Message";
import ContainerGeneral from '../layout/ContainerGeneral';
import Loading from "../layout/Loading";
import LinkButton from '../layout/LinkButton';
import ProjectCard from "../project/ProjectCard";

import styles from './Projects.module.css';

export default function Projects() {

  const [projects, setprojects] = useState([]);
  const [removeLoading, setRemoveLoading] = useState(false);
  const [projectMessage, setProjectmessage] = useState('');

  const location = useLocation();
  let message = '';

  if (location.state) {
    message = location.state.message;
  }

  useEffect(() => {
    setTimeout(() => {
      fetch('http://localhost:5000/projects', {
        method: "GET",
        headers: {
          'Content-Type' : 'Application/json',
        },
      }).then(resp => resp.json())
      .then(data => {
        console.log(data);
        setprojects(data);
        setRemoveLoading(true);
      })
      .catch((err) => console.log(err))
    }, 300)
  }, [])

  function removeProject(id) {
    fetch(`http://localhost:5000/projects/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type' : 'Application/json',
      },
    }).then(resp => resp.json())
      .then(() => {
        setprojects(projects.filter((project) => project.id !== id))
        setProjectmessage('Projeto removido com sucesso!');
      })
      .catch(err => console.log(err))
  }

  return (
    <div className={styles.project_container}>
      <div className={styles.title_container}>
        <h1 className="text-2xl font-semibold">Meus Projetos</h1>
        <LinkButton to={'/newproject'} text={'Criar Projeto'}/>
      </div>
      {message && <Message type={'success'} msg={message}/>}
      {projectMessage && <Message type={'success'} msg={projectMessage}/>}
      <ContainerGeneral customClass={'start'}>
        {projects.length > 0 && 
          projects.map((project) => (
            <ProjectCard
              id={project.id}
              name={project.name}
              budget={project.budget}
              category={project.category.name}
              key={project.id}
              handleRemove={removeProject}
            />
          ))
        }
        {!removeLoading && <Loading/>}
        {removeLoading && projects.length === 0 && (
          <p>Não há projetos cadastrados</p>
        )}
      </ContainerGeneral>
    </div>
  );
}