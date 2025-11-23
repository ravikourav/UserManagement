function PostCard({ data }) {
  return (
    <div className="rounded-2xl bg-white max-w-[350px] shadow-md flex items-center text-center flex-col p-4 m-2">
      <h3 className="font-semibold">{data.title}</h3>
      <p className="text-sm font-mono">{data.body}</p>
    </div>
  );
}

export default PostCard;
