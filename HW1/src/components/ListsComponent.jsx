function ListsComponent() {
  return (
    <section>
      <h2>Lists</h2>

      <h3>Ordered list</h3>
      <ol>
        <li>Choose a project template</li>
        <li>
          Create a project
          <ol>
            <li>Run npm create vite</li>
            <li>Run npm install</li>
          </ol>
        </li>
        <li>Run the application</li>
      </ol>

      <h3>Unordered list</h3>
      <ul>
        <li>Frontend
          <ul>
            <li>React</li>
            <li>Vite</li>
          </ul>
        </li>
        <li>Backend</li>
      </ul>
    </section>
  )
}

export default ListsComponent