'use client';

import { useForm  } from "react-hook-form";
import { useRouter  } from "next/navigation";
import { useGlobalContext } from "@/app/context/globalContext";

interface LoginFormData {
    username: string;
    password: string;
}

export default function Login () {
    const router = useRouter();
    const { setUsername } = useGlobalContext();

    // set up react-hook-form
    const { register, handleSubmit, setError, formState: { errors }} =
        useForm<LoginFormData>({
            defaultValues: {
                username: '',
                password: ''
            }
        });

    const onSubmit = async (data: LoginFormData) => {
        // console.log(`Submitted: `, data);

       // try {
            // create json payload from form values
            const payload = {
                username: data.username,
                password: data.password
            };

            // make POST request to server API to log in
            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(`${apiDomain}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                credentials: 'include' // include cookies in req/res so we get jwt
            });


            //console.log(apiResponse);
             if (!res.ok) {
                 setError('username', { message: 'Invalid Login' }); //throw new Error(apiResponse);
             }
             else {
                 const apiResponse = await res.json();
                 console.log('login ok');
                 setUsername(apiResponse);
                router.push('/exercises');
                //return;
            }
        // }
        // catch (error:unknown) {
        //      console.log(error);
        //     setError('username', { message: 'Login Failed' });
        // }
    }

    return (
        <main>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="username">Username:</label>
                    <input {...register("username", { required: true})} type="email" />
                    {errors.username && <span className="error">{errors.username.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="password">Password:</label>
                    <input type="password" {...register("password", { required: true })} />
                    {errors.password && <span className="error">{errors.password.message}</span>}
                </fieldset>
                <button>Login</button>
            </form>
        </main>
    );
}