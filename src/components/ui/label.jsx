export function Label({ children, htmlFor, className = "" }) {
    return (
      <label
        htmlFor={htmlFor}
        className={
          "block mb-1 text-sm font-medium text-gray-300 " + className
        }
      >
        {children}
      </label>
    );
  }
  