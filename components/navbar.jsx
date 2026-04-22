export default function Navbar() {
    return (
        <>
        <div className="flex justify-between bg-slate-900 text-white p-4 items-center">
            <div>
                <h1 className="text-2xl font-bold text-purple-700 ml-10">Hubhopper</h1>
            </div>
            <div>
                <ul className="flex justify-around gap-10 items-center">
           
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Services</li>
                    <li>Products</li>
                    <li><button className="bg-purple-800 text-white px-4 py-2 rounded-md w-[120px] h-[40px]">Book a Call</button></li>
                </ul>
            </div>
        </div>
        </>
    )
}