import { useEffect, useState } from 'react'



const Categories = () => {
      const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch('https://dummyjson.com/recipes?limit=3')
      .then(res => res.json())
      .then(data => setUsers(data.recipes));
  }, []);

  const filteredUsers = users.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const [count, setCount] = useState(2);

    useEffect(() => {
        document.title = `Count: ${count}`;
        document.body.style.background = 'lightgray';
    }, []);
  return (
    <div className="w-[319px] h-[804px] bg-[#F5F5F5] rounded-[20px] p-5 flex flex-col justify-between bg-[#fff] mt-[18px]">

  <div>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] text-gray-500">Current Order</p>
        <h1 className="text-[24px] font-bold">#69420DI</h1>
      </div>

      <div className="text-right">
        <p className="text-[10px] text-gray-500">Table Number</p>
        <h1 className="text-[24px] font-bold">36</h1>
      </div>
    </div>

    <div className="flex gap-3 mt-5">
      <button className="w-[92px] h-[32px] rounded-[6px] bg-[#1E2A44] text-[#00E5E5] font-semibold">
        Dine In
      </button>

      <button className="w-[112px] h-[32px] rounded-[6px] bg-[#E5E5E5] text-[#A0A0A0] font-semibold">
        Takeaway
      </button>
    </div>


  </div>

    <div className="w-full h-[404px] gap-20 flex flex-col overflow-y-auto">
        {filteredUsers.map(item => (
          <div key={item.id} className="w-[100%] h-[56px] border-[none] p-[8px] flex">

            <div>
              <img
                src={item.image}
                alt=""
                className="w-[56px] h-[56px] rounded-2xl"
              />
            </div>

            <div className="ml-3">
              <h3 className="font-bold">{item.name}</h3>

              <span className="text-[#1E2A44]">
                {item.caloriesPerServing} $
              </span>
              <p>{item.cuisine}</p>
              <div className="flex items-center mt-2">
            <button className='w-[20px] h-[20px] bg-[#DEDEDE] flex flex-col items-center justify-center  font-semibold'  onClick={ () => setCount(count - 1)}>-</button>
            <span className="mx-2">{count}</span>
            <button className='w-[20px] h-[20px] bg-[#DEDEDE] flex flex-col items-center justify-center font-semibold' onClick={ () => setCount(count + 1)}>+</button>
             </div>
            </div><hr />
            
          </div>
        ))}
      </div>

  <div>
    <h2 className="text-[20px] font-semibold mb-5">
      Summary
    </h2>

    <div className=" text-[14px]">
      <div className="flex justify-between">
        <p>Subtotal</p>
        <p>$ 58.42</p>
      </div>

      <div className="flex justify-between">
        <p>Tax</p>
        <p>$ 5.84</p>
      </div>

      <div className="border-t border-dashed pt-4 mt-4 flex justify-between font-semibold">
        <p>Total</p>
        <p>$ 64.94</p>
      </div>
    </div>

    <button className="w-[287px] h-[48px] rounded-[8px] bg-[#1E2A44] text-[#00E5E5] text-[24px] font-semibold mt-8">
      Print bill
    </button>
  </div>
</div>
  )
}

export default Categories
