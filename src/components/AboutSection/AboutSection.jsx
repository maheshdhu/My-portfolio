import './AboutSection.css';

function AboutSection() {
  return (
    <section id='about' className='about-section'>
      <div className='about-wrapper container'>
        <div className='about-image'>
          <img src='/Photo.jpeg' alt='mahesh portfolio image' />
        </div>
        <div className='about-copy'>
          <h1>About Me</h1>
          <p>Hi! I'm MAHESH DHULABHA, a developer based in India intrested in computers.Currently an under-graduate at RAMAIAH UNIVERSITY OF APPLIED SCIENCES</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
