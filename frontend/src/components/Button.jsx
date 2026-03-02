import './Button.css';

function Button({ children, variant = 'primary', size = 'md', onClick, type = 'button', ...props }) {
    return (
        <button
            className={`btn btn-${variant} btn-${size}`}
            onClick={onClick}
            type={type}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
