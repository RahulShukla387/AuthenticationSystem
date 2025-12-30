import { useContextValues } from "../Context/Context";
function Header() {
    const {data} = useContextValues();
    return ( <>
     
        <div className="flex flex-col items-center mt-10 " >
            <img className=" w-[50%] " src="/authImage/authImage (2).png" alt="Auth Image" />
             <h1> {(data)? `Hey ${data.name}`:  "Hey User " }!</h1>
            <h2 className="text-3xl sm:text-5xl font" > Welcome to Our page </h2>
            <p className="mb-8 max-w-md "> Let's Start with a quick product tour and we will have you up and running in no time ! </p>
            <button className="border border-gray-500 border-2 rounded-full hover:bg-blue-300 p-1 " > Get Started </button>

        </div>
    
    </> );
}

export default Header;