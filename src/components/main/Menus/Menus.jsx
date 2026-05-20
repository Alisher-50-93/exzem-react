import { useEffect, useState } from 'react'

const Menus = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch('https://dummyjson.com/recipes?limit=9')
      .then(res => res.json())
      .then(data => setUsers(data.recipes));
  }, []);

  const filteredUsers = users.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5">

      <input
        type="text"
        placeholder="Search food..."
        className="border p-2 rounded-lg mb-5 w-[300px] bg-[#fff]"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        
      />

      <div className=" w-[820px] h-[56px] flex gap-[16px] mb-[30px]">
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🍔 Burger</h1>
        </div>
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🍕 Pizza</h1>
        </div>
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🍟 French Fries</h1>
        </div>
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🥤 Soda</h1>
        </div>
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🧃 Juice</h1>
        </div>
        <div className=" w-[123px] h-[56px] border-[none] rounded-[15px]  flex items-center justify-center gap-2 bg-[#fff]">
            <h1>🍗 Chicken</h1>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {filteredUsers.map(item => (
          <div
            key={item.id}
            className="w-[212px] h-[202px] border-[none] p-[8px] rounded-2xl bg-[#fff]"
          >

            <div className="flex justify-center">
              <img
                src={item.image}
                alt=""
                className="w-[196px] h-[124px] rounded-2xl"
              />
            </div>

            <div className="text-center mt-4">
              <h3 className="font-bold">{item.name}</h3>

              <span className="text-gray-500">
                {item.caloriesPerServing} $
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Menus