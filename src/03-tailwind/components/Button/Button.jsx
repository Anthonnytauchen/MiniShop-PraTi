// src/03-tailwind-final/components/Button/Button.jsx

export default function Button({ children, variant = 'solid', ...props }) {
  // 1. Definimos os estilos de BASE que se aplicam a TODOS os botões
  const baseStyles = "px-6 py-3 font-semibold rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";

  // 2. Definimos os estilos para cada VARIANTE
  const variantStyles = {
    solid: "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600",
    outline: "bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-500 dark:text-blue-500 dark:hover:bg-blue-500 dark:hover:text-white",
    ghost: "bg-transparent text-blue-600 hover:bg-blue-100 dark:text-blue-500 dark:hover:bg-blue-900/50",
  };

  const buttonClassName = `${baseStyles} ${variantStyles[variant]}`;

  return (
    <button className={buttonClassName} {...props}>
      {children}
    </button>
  );
}