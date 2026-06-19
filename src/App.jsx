import { useState } from 'react'
import './App.css'
import { UserCard } from './components/UserCard'

const App = () => {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [age, setAge] = useState()
	const [users, setUsers] = useState([])

	const handleSubmit = (e) => {

		e.preventDefault()
		if (name.trim() === '' || email.trim() === '' || age.trim() === '') {
			return;
		}

		const newUser = {
			id: Date.now(),
			name,
			email,
			age
		}

		setUsers([...users, newUser])

	}

	return (
		<div className='app'>
			<h1>Cadastro de Usuario</h1>

			<form onSubmit={handleSubmit}>
				<input type='text' placeholder='Nome' value={name}
					onChange={e => setName(e.target.value)}
				/>

				<input type='email' placeholder='Email' value={email}
					onChange={e => setEmail(e.target.value)}
				/>
				
				<input type='number' placeholder='Idade' value={age}
					onChange={e => setAge(e.target.value)}
				/>

				<button type='submit'>Cadastrar</button>
			</form>

			<div className='user-list'>
				{users.map((user) => (
					<UserCard key={user.id} item={user} />

				))}
			</div>

		</div>
	)
}

export default App
