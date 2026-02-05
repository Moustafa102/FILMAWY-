import { useForm } from "react-hook-form";
import { Link } from "react-router";

export default function Login() {
    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    };

    const cardStyle = {
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(15px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '15px',
        padding: '3rem',
        width: '100%',
        maxWidth: '450px',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)'
    };

    const btnStyle = {
        backgroundColor: '#e50914',
        border: 'none',
        padding: '12px',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        transition: '0.3s'
    };


    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data => {
        console.log(data);
    });



    return (
        <div style={containerStyle}>
            <div style={cardStyle} className="text-white">
                <h2 className="text-center mb-4 fw-bold">Ready for the Show?</h2>
                <p className="text-center text-secondary mb-5">Sign in to start your marathon.</p>

                <div className="form-floating mb-3">
                    <input

                        {...register("email", {
                            required: true,
                            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
                        })}

                        type="email"
                        className="form-control bg-dark text-white border-secondary"
                        id="floatingInput"
                        placeholder="name@example.com"
                        style={{ opacity: 0.9 }}
                    />
                    <label htmlFor="floatingInput" className="text-secondary">Email address</label>
                </div>

                {(errors.email?.type == 'required') ? <p className="text-danger small mt-1">Email is required</p> : (errors.email?.type == 'pattern') ? <p className="text-danger small mt-1">Invalid email format</p> : ''}


                <div className="form-floating mb-4">
                    <input

                        {...register("password", {
                            required: true,
                            minLength: 8
                        })}
                        type="password"
                        className="form-control bg-dark text-white border-secondary"
                        id="floatingPassword"
                        placeholder="Password"
                        style={{ opacity: 0.9 }}
                    />
                    <label htmlFor="floatingPassword" className="text-secondary">Password</label>
                </div>
                {(errors.password?.type == 'required') ? <p className="text-danger small mt-1">Password is required</p> : (errors.password?.type == 'minLength') ? <p className="text-danger small mt-1">Password must be at least 8 characters</p> : ''}

                <button onClick={handleSubmit(onSubmit)} style={btnStyle} className="btn btn-danger w-100 mb-3 shadow">
                    Sign In
                </button>

                <div className="d-flex justify-content-between small text-secondary">
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" value="" id="rememberMe" />
                        <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
                    </div>
                    <Link to="/register" className="text-decoration-none text-white-50">Don't have an account?</Link>
                </div>
            </div>
        </div>
    )
}