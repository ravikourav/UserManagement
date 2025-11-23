function UserCard({ id, name, email, handleClick }) {
  return (
    <div
      className="shadow-lg rounded-2xl p-4 m-2 flex flex-col items-center justify-center bg-white hover:bg-gray-200 focus:bg-gray-500 cursor-default"
      onClick={() => handleClick(id)}
    >
      <p className="p2 font-semibold">{name}</p>
      <p>{email}</p>
    </div>
  );
}

export default UserCard;
