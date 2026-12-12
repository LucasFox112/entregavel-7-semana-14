import React from "react";
const skills = ["HTML", "CSS", "JavaScript", "UX/UI", "Python", "React — iniciando"];
const projects = [
  { number: "01", title: "Interfaces e UX/UI", description: "Estudos de organização visual, experiência e construção de interfaces.", tag: "Design de interfaces" },
  { number: "02", title: "Lógica e programação", description: "Exercícios e pequenos desafios feitos durante os estudos.", tag: "JavaScript · Python" },
  { number: "03", title: "Projetos em desenvolvimento", description: "Experimentos acadêmicos e aplicações que estou construindo aos poucos.", tag: "React · Web" }
];
function App() {
  return <main>
    <header className="topbar">
      <a className="brand" href="#inicio">LB<span>.</span></a>
      <nav><a href="#sobre">Sobre</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a></nav>
      <span className="period">PORTFÓLIO / 2026</span>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"></span> ESTUDANTE · 1º PERÍODO</p>
        <h1>Lucas<br/><em>Barbosa.</em></h1>
        <p className="intro">Engenharia de Software.<br/>Aprendendo, testando e criando projetos.</p>
        <a className="text-link" href="#projetos">VER PROJETOS <span>↘</span></a>
      </div>
      <div className="portrait-wrap">
        <div className="portrait-frame"><img src="/lucas.jpg" alt="Foto de Lucas Barbosa"/></div>
        <span className="portrait-note">SÃO LUÍS, BR</span><span className="portrait-index">01 / 03</span>
      </div>
      <div className="hero-side-label">DESENVOLVIMENTO &amp; CRIATIVIDADE</div>
    </section>
    <section className="about section" id="sobre">
      <div className="section-heading"><span className="section-number">01</span><h2>Um pouco<br/><em>sobre mim.</em></h2></div>
      <div className="about-content">
        <p className="about-text">Sou estudante de Engenharia de Software e estou no início da minha jornada na programação. Tenho explorado desenvolvimento web, interfaces e novas ferramentas.</p>
        <div className="skills"><span className="small-label">NO MOMENTO, ESTUDANDO</span><div className="skill-list">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div></div>
      </div>
    </section>
    <section className="projects section" id="projetos">
      <div className="section-heading"><span className="section-number">02</span><h2>Coisas que<br/><em>estou fazendo.</em></h2></div>
      <div className="project-list">{projects.map(project => <article className="project" key={project.number}>
        <span className="project-number">{project.number}</span><div className="project-main"><h3>{project.title}</h3><p>{project.description}</p><span className="project-tag">{project.tag}</span></div><span className="project-arrow">↗</span>
      </article>)}</div>
    </section>
    <section className="contact section" id="contato">
      <span className="section-number">03</span><div><p className="eyebrow">FIM DA PÁGINA, NÃO DOS PROJETOS</p><h2>Vamos trocar<br/><em>uma ideia?</em></h2><p className="contact-note">Meus contatos e novos projetos serão adicionados aqui.</p></div>
      <a className="back-top" href="#inicio">VOLTAR AO TOPO ↑</a>
    </section>
    <footer><span>© 2026 Lucas Barbosa</span><span>Feito por Lucas.</span></footer>
  </main>;
}
export default App;