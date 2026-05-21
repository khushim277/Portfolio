// We're importing the CSS file that contains all the styles (colours, fonts, 
// layout etc.) for this component. Without this, the page would have no styling.
import './App.css'

// This is a React component. Think of it as a reusable chunk of UI.
// Every React app is made of components. This one is called "App"
// and it's the root — everything starts here.

function App() {

  // Every React component must RETURN what it wants to display on screen.
  // What's inside the return() is JSX — it looks like HTML 
  // but lives inside JavaScript.
  return (
    <>
    {/* ------------------------------------------------------------------ */}
      {/* NAVIGATION BAR                                                       */}
      {/* ------------------------------------------------------------------ */}

      {/* This is a JSX comment — wrapped in  unlike HTML <!-- --> comments */}
      {/* <nav> is a semantic HTML tag that tells the browser "this is a navigation bar" */}
      <nav>
        {/* <span> is an inline element — used here to display the site/brand name */}
        <span>Khushi Mistry</span>
        {/* <div> is a generic container — grouping the nav links together */}
        <div> 
          <a href = "#about">About</a>
          <a href = "#skills">Skills</a>
          <a href = "#projects">Projects</a>
          <a href = "#contact">Contacts</a>
        </div>
      </nav>
      {/*End of navigation bar*/}
       {/* ------------------------------------------------------------------ */}
      {/* HERO SECTION                                                         */}
      {/* ------------------------------------------------------------------ */}

      {/* <section> is a semantic HTML tag — it represents a standalone section of content */}
      {/* id="hero" gives this section a unique name so the nav link href="#hero" can find it */}
      <section id = "hero">
        <h1>Hi I'm
          <span className="highlight"> Khushi Mistry</span>
        </h1>
        <p>I'm a Software Engineering and Commerce student at UNSW. I enjoy building things with JavaScript, TypeScript, Python and C!</p>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* ABOUT SECTION                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section id = "about">
        <h2>About Me</h2>
        <p>
          A few fun facts about me: 
          ⭐ I love learning new things - like how to create web pages!
          ⭐ I like to read, eat and go on walks
          ⭐ My all time favourite movie is 'The Lion King'
        </p>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SKILLS SECTION                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section id = "skills">
        <h2>Skills</h2>
          <ul>
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>Python</li>
            <li>C</li>
            <li>MIPS Assembly</li>

          </ul>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* PROJECTS SECTION                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section id = "projects">
        <h2>Projects</h2>
        <div className = "card">
          <h3>About Me Portfolio</h3>
          <p>This is my very first project!</p>
        </div>
      </section>

       {/* ------------------------------------------------------------------ */}
      {/* CONTACT SECTION                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section id = "contact"> 
        <h2>Lets Connect</h2>
        <p>Feel free to reach out.</p>
        <a href = "mailto: khushi.mistry8786@gmail.com">Email Me.</a>
      </section>
    </>
  )
}

// This line makes the component available to the rest of the app.
// main.tsx imports App and renders it into the browser.
export default App