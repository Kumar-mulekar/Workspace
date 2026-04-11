import { useState } from "react";

function SignUp() {

    const [name, setName] = useState("");
    const [about, setAbout] = useState("");
    const [gender, setGender] = useState("");
    const [version, setVersion] = useState("select");
    const [food,setFood] = useState({veg:false,nonveg:false});

    const onDropChnage=(e)=>{
        setFood({...food,[e.target.name]:e.target.checked})
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(name);
        console.log(about);
        console.log(gender);
        console.log(version);
        console.log(food);
    }

    return (<>

        <form onSubmit={handleSubmit}>
            <input
                className="mb-5"
                name="Name"
                label="Name"
                type="text"
                placeholder="Enter Your name"
                value={name}
                onChange={(e) => {
                    setName(e.target.value);
                }} />
            <br />
            <input
                name="about"
                label="about"
                type="text"
                value={about}
                placeholder="Enter about"
                onChange={(e) => {
                    setAbout(e.target.value)
                }}
            />
            <br />
            Male
            <input
                type="radio"
                name="male"
                label="male"
                checked={gender == "male"}
                value={"male"}
                onChange={(e) => {
                    setGender(e.target.value);
                }} />
            Female
            <input
                type="radio"
                name="female"
                label="female"
                value={"female"}
                checked={gender == "female"}
                onChange={(e) => {
                    setGender(e.target.value)
                }}
            />
            <br />
            <select
                value={version}
                onChange={(e) => {
                    setVersion(e.target.value);
                }}
            >
                <option value={"select"}>Select option</option>
                <option value={"v1"}>V1</option>
                <option value={"v2"}>V2</option>
            </select>
            <br />
            Veg <input
                type="checkbox"
                name={"veg"}
                checked={food.veg} 
                onChange={onDropChnage}
                />
            Non-Veg <input
                type="checkbox"
                name={"nonveg"}
                checked={food.nonveg}
                onChange={onDropChnage}
                />
                 <br />
                <input type="submit" ></input>
        </form>
    </>);
}
export default SignUp;