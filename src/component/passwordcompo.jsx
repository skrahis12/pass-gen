import { useState, useCallback, useEffect,useRef } from "react";

function Passwordcompo() {

    const [length, setLength] = useState(8)
    const [num, setNum] = useState(false)
    const [char, setChar] = useState(false)
    const [pass, setPass] = useState("")


    const passGen = useCallback(() => {
        let pass = ""
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if (num) {
            str += "0123456789"
        }
        if (char) {
            str += ",./;']\[=-`<>?:"
        }

        for (let i = 1; i <= length; i++) {
            let value = Math.floor(Math.random() * str.length)
            pass += str.charAt(value)
        }
        setPass(pass)



    }, [length, num, char, setPass])

    useEffect(()=>{
        passGen()

    },[length, num, char,setPass])


    const copyPass=useCallback(()=>{
        passRef.current?.select()
        passRef.current?.setSelectionRange(0,50)
        window.navigator.clipboard.writeText(pass)

    },[pass])

    const passRef=useRef(null)





    return (


        <>

            <div className="w-full   h-auto flex-col flex wrap max-w-md bg-gray-600 m-auto px-4 py-6 rounded-lg mt-6">
                <h1 className="text-center flex justify-center text-2xl lg:text-4xl">Password Generator</h1>

                <div className="flex rounded-lg my-4 ">
                    <input type="text"

                        className="outline-none bg-white rounded-l-lg p-2 w-full"
                        placeholder="password"
                        value={pass}
                        readOnly
                        ref={passRef}
                    />

                    <button
                        className="bg-blue-500 rounded-r-lg p-2 text-white cursor-pointer"
                        onClick={copyPass}
                    >Copy</button>
                </div>

                <div className="flex  wrap p-2 gap-2 ">
                    <input type="range"
                        className="outline-none"
                        min={8}
                        max={50}
                        value={length}
                        onChange={(e) => setLength(e.target.value)}

                    />
                    <label className="text-white w-15">length:{length}</label>


                    <div>
                        <input type="checkbox"
                            defaultChecked={num}
                            onChange={() => { setNum((num) => !num) }}
                        />
                        <label className="text-white">Numbers{num}</label>

                    </div>
                    <div>
                        <input type="checkbox"
                            defaultChecked={char}
                            onChange={() => {
                                setChar((char) => !char)
                            }}
                        />
                        <label className="text-white">Characters{char}</label>



                    </div>
                </div>


            </div>




        </>
    )
}

export default Passwordcompo;