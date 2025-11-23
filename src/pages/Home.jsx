import React, { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import PostCard from "../components/PostCard";

import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Loading from "../components/Loading";

function Home() {
  const [userData, setUserData] = useState();
  const [filteredData, setFilteredData] = useState();
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState();
  const [posts, setPosts] = useState();

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log(data);
      setUserData(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async (_id) => {
    setLoading(true);
    try {
      console.log(_id);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${_id}/posts`
      );
      const data = await res.json();
      console.log("Posts : ", data);
      setPosts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const HandleSearchInput = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filterData = userData.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filterData);
  };

  const handleClick = (_id) => {
    const selectedUser = userData.filter((user) => user.id === _id);
    setSelectedUser(selectedUser[0]);
    fetchUserPosts(selectedUser[0].id);
  };

  return (
    <div className="flex flex-col bg-amber-50 h-full min-h-screen">
      {/* Header */}
      <div className="sticky top-0 flex w-auto h-[65px] items-center px-5 z-10 backdrop-blur-lg bg-white/40">
        {selectedUser && (
          <div className="hover:bg-amber-100 rounded-2xl p-2">
            <ArrowLeftIcon
              className="w-6 h-6"
              onClick={() => {
                setSelectedUser(null);
              }}
            />
          </div>
        )}
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={HandleSearchInput}
          className="p-1 pl-2 mx-2 rounded-md bg-amber-50 flex-1"
        />
        <div className="hover:bg-amber-100 rounded-2xl p-2">
          <MagnifyingGlassIcon
            className="w-6 h-6"
            onClick={() => setSelectedUser(null)}
          />
        </div>
      </div>
      {loading ? (
        <Loading />
      ) : selectedUser ? (
        <div className="flex flex-col">
          <div className="max-w-md min-w-[350px] mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center items-center mt-10 shadow-lg">
            <h2 className="text-2xl font-bold mb-1">
              {selectedUser?.name || "N/A"}
            </h2>
            <p className="text-sm mb-4">@{selectedUser?.username || "N/A"}</p>

            <div className="mb-4">
              <h3 className="font-semibold mb-1">Contact</h3>
              <p>Email: {selectedUser?.email || "N/A"}</p>
              <p>Phone: {selectedUser?.phone || "N/A"}</p>
              <p>Website: {selectedUser?.website || "N/A"}</p>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold mb-1">Address</h3>
              <p>
                {selectedUser?.address?.street || "N/A"},{" "}
                {selectedUser?.address?.suite || "N/A"}
              </p>
              <p>
                {selectedUser?.address?.city || "N/A"} -{" "}
                {selectedUser?.address?.zipcode || "N/A"}
              </p>
              <p>
                Geo: {selectedUser?.address?.geo?.lat || "N/A"},{" "}
                {selectedUser?.address?.geo?.lng || "N/A"}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Company</h3>
              <p>{selectedUser?.company?.name || "N/A"}</p>
              <p className="text-sm italic">
                {selectedUser?.company?.catchPhrase || "N/A"}
              </p>
              <p className="text-sm">{selectedUser?.company?.bs || "N/A"}</p>
            </div>
          </div>
          <p className="text-xl font-semibold px-5">Posts : </p>
          {posts && (
            <div className="flex justify-evenly flex-wrap">
              {posts.map((post) => (
                <PostCard key={post.id} data={post} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex justify-evenly flex-wrap ">
          {filteredData
            ? filteredData.map((user) => (
                <UserCard
                  key={user.id}
                  id={user.id}
                  name={user.name}
                  email={user.email}
                  handleClick={handleClick}
                />
              ))
            : userData.map((user) => (
                <UserCard
                  key={user.id}
                  id={user.id}
                  name={user.name}
                  email={user.email}
                  handleClick={handleClick}
                />
              ))}
        </div>
      )}
    </div>
  );
}

export default Home;
