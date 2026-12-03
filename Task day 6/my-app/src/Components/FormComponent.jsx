import { useForm } from "react-hook-form"
useForm
function FormComponent(){
    // const[name,setName]=useState("");
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");
    // return(
    
    //     <form>
    //         <input
    //         placeholder="Enter your name:"
    //         value={name}
    //         onChange={(e) => setName(e.target.value)}
    //         />

    //         <input
    //         placeholder="Enter your Email:"
    //         value={email}
    //         onChange={(e) => setEmail(e.target.value)}
    //         />

    //         <input
    //         placeholder="Enter your Password:"
    //         value={password}
    //         onChange={(e) => setPassword(e.target.value)}
    //         />

    //     </form>

const {
    register,
    handleSubmit,
    formState: { errors },
} = useForm({
    defaultValues: { email: "" },
})

const onSubmit = (data) => console.log(data)

return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <label htmlFor="email">Email</label>
    <input
        id="email"
        type="email"
        aria-invalid={errors.email ? "true" : "false"}
        {...register("email", { required: "Email is required" })}
/>
{errors.email && <p role="alert">{errors.email.message}</p>}

    <button type="submit">Submit</button>
    </form>
)

    
}
export default FormComponent