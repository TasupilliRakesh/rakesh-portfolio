export function Badge({ children, className = "", ...props }) {
    return (
      <span
        className={
          "px-3 py-1 rounded-full text-xs bg-gray-800 text-gray-200 " +
          className
        }
        {...props}
      >
        {children}
      </span>
    );
  }
  