import './UserCard.css'

export const UserCard = ({ item }) => {
    return (
        <div className='card'>
            <img className='img' src={`https://robohash.org/${item.id}`} />
            <div className='card-inf'>
                <p>Nome:{item.name}</p>
                <p>Email:{item.email}</p>
                <p>Idade:{item.age}</p>

            </div>

        </div>
    )
}