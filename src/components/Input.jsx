const Input = ({ todo, handleInput }) => {
  return (
    <input type='text' value={todo} onChange={(e) => handleInput(e.target.value)} className="bg-white rounded-l-lg px-4 py-2 text-black" />
  )
}

export default Input