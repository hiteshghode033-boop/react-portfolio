import {useForm} from 'react-hook-form'
const ReactHookForm = () => {

    const {register,handleSubmit,formState:{errors}}=useForm();

    const onSubmit = (formData) => {
        alert("Registration done successfully!!"+(formData.name))
    }


    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>

                Name : <input 
                        {...register("name",{required:"Name is required"})}
                        placeholder='Enter your name'/>
                        <p style={{color:'red'}}>{errors.name?.message}</p>
                Email : <input 
                        {...register("email",{required:"Email is required",
                            pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:"Invalid email"}
                        })}
                        placeholder='Enter your email'/>
                        <p style={{color:'red'}}>{errors.email?.message}</p>
                <button type='submit'>Register</button>
                
                

            </form>


        
        </>
    )
}
export default ReactHookForm;