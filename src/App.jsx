const App = () => {
  const name = 'Guilherme';
  const listOfNames = ['Maria', 'José', 'Ribas', 'Almir']

  return (
    <>
      <div className="text-5xl">App</div>
      <p>Hello {name}</p>
      <ul>
        { listOfNames.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </>
  )
}

export default App