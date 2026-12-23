function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  leftIcon,
  rightIcon,
  disabled = false,
  ...props
}) {
  const variants = {
    primary: "btn-primary border-primary hover:bg-[#1e46b0] hover:border-[#1e46b0]",
    accent: "bg-accent border-accent text-white hover:bg-[#d8541b] hover:border-[#d8541b]",
    secondary: "btn-outline border-base-300 text-secondary hover:bg-base-200 hover:border-base-300 hover:text-secondary",
    ghost: "btn-ghost text-base-content/80 hover:bg-base-200 hover:text-secondary",
    danger: "btn-ghost text-error hover:bg-error/10",
    success: "btn-success",
  };

  const sizes = {
    sm: "btn-sm",
    md: "",
    lg: "btn-lg",
  };

  return (
    <button
      className={`
        btn
        ${variants[variant] || variants.primary}
        ${sizes[size]}
        rounded-lg
        font-semibold
        shadow-none
        transition-all
        duration-200
        active:scale-[0.98]
        ${className}
      `}
      disabled={loading || disabled}
      {...props}
    >
      {loading && (
        <span className="loading loading-spinner loading-sm"></span>
      )}

      {!loading && leftIcon}

      {children}

      {!loading && rightIcon}
    </button>
  );
}

export default Button;