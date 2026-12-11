
import { useState } from 'react';
import { marked } from 'marked';
import './App.css';

marked.setOptions({
  breaks: true,
  gfm: true,
});

const textoInicial = `# ¡Bienvenido a Markdown Previewer!

## Un editor de Markdown en tiempo real

Podés escribir **texto en negrita**, *cursiva* y también visitar [Google](https://www.google.com).

### Código en línea

Podés utilizar \`console.log("Hola mundo")\` para mostrar un mensaje.

### Bloque de código

\`\`\`javascript
function saludar() {
  return "¡Hola, mundo!";
}

console.log(saludar());
\`\`\`

### Una lista

- Aprender Markdown
- Practicar React
- Crear proyectos increíbles

### Una cita

> La mejor manera de aprender a programar es programando.

### Una imagen

![Paisaje](https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800)

**¡Empecemos a crear!**
`;

function App() {
  const [texto, setTexto] = useState(textoInicial);

  return (
    <main className="app">
      <header className="header">
        <h1>Markdown Previewer</h1>
        <p>Escribí Markdown y mirá cómo cobra vida.</p>
      </header>

      <div className="contenedor">
        <section className="panel">
          <h2>Editor</h2>
          <textarea
            id="editor"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribí tu Markdown aquí..."
          />
        </section>

        <section className="panel">
          <h2>Vista previa</h2>
          <div
            id="preview"
            dangerouslySetInnerHTML={{
              __html: marked.parse(texto),
            }}
          />
        </section>
      </div>

      <footer>
        Creado con React y Marked
      </footer>
    </main>
  );
}

export default App;
