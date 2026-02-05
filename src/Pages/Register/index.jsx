import { useForm } from "react-hook-form";
import { Link} from "react-router";

export default function Register() {
    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    };

    const cardStyle = {
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '20px',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '480px',
        boxShadow: '0 15px 35px rgba(0, 0, 0, 0.5)'
    };

    const btnStyle = {
        backgroundColor: '#e50914',
        border: 'none',
        padding: '12px',
        fontWeight: '700',
        letterSpacing: '0.5px',
        transition: 'all 0.3s ease'
    };

    const { register, handleSubmit, formState: { errors }, getValues } = useForm();

    const onSubmit = (data => {
        console.log(data);
    });


    return (
        <div style={containerStyle}>
            <div style={cardStyle} className="text-white">
                <h2 className="text-center mb-2 fw-bold">Create Account</h2>
                <p className="text-center text-white-50 mb-4">Unlimited movies, TV shows, and more.</p>

                {/* Name */}
                <div className="form-floating mb-3">
                    <input
                        {...register("fullName", {
                            required: true
                        })}

                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        id="floatingName"
                        placeholder="John Doe"
                        style={{ opacity: 0.85 }}
                    />

                    <label htmlFor="floatingName" className="text-secondary">Full Name</label>
                </div>

                {(errors.fullName?.type == 'required') ? <p className="text-danger small mt-1">Full Name is required</p> : ''}


                {/* Email */}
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
                        style={{ opacity: 0.85 }}
                    />
                    <label htmlFor="floatingInput" className="text-secondary">Email address</label>
                </div>

                {(errors.email?.type == 'required') ? <p className="text-danger small mt-1">Email is required</p> : (errors.email?.type == 'pattern') ? <p className="text-danger small mt-1">Invalid email format</p> : ''}


                {/* Password */}
                <div className="form-floating mb-3">
                    <input
                        {...register("password", {
                            required: true,
                            minLength: 8
                        })}

                        type="password"
                        className="form-control bg-dark text-white border-secondary"
                        id="floatingPassword"
                        placeholder="Password"
                        style={{ opacity: 0.85 }}
                    />
                    <label htmlFor="floatingPassword" className="text-secondary">Password</label>
                </div>

                {(errors.password?.type == 'required') ? <p className="text-danger small mt-1">Password is required</p> : (errors.password?.type == 'minLength') ? <p className="text-danger small mt-1">Password must be at least 8 characters</p> : ''}

                {/* Confirm Password  */}
                <div className="form-floating mb-4">
                    <input
                        {...register("confirmPassword", {
                            required: true,
                            minLength: 8,
                            validate: value => value === getValues("password") || 'Passwords do not match'
                        })}

                        type="password"
                        className="form-control bg-dark text-white border-secondary"
                        id="floatingConfirmPassword"
                        placeholder="Confirm Password"
                        style={{ opacity: 0.85 }}
                    />
                    <label htmlFor="floatingConfirmPassword" className="text-secondary">Confirm Password</label>
                </div>

                {(errors.confirmPassword?.type == 'required') ? <p className="text-danger small mt-1">Confirm Password is required</p> : (errors.confirmPassword?.type == 'minLength') ? <p className="text-danger small mt-1">Confirm Password must be at least 8 characters</p> : (errors.confirmPassword?.type == 'validate') ? <p className="text-danger small mt-1">{errors.confirmPassword.message}</p> : ''}

                <button onClick={handleSubmit(onSubmit)} style={btnStyle} className="btn btn-danger w-100 mb-4 shadow-lg">
                    Start Your Membership
                </button>

                <div className="text-center">
                    <span className="text-secondary">Already have an account? </span>
                    <Link to="/login" className="text-white text-decoration-none fw-bold border-bottom">Sign In now.</Link>
                </div>
            </div>
        </div>
    )
}