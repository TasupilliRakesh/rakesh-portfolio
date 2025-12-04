export function Input({ className = "", ...props }) {
    return (
      <input
        className={
          "w-full border border-gray-600 bg-gray-900 text-white rounded px-3 py-2 outline-none " +
          "focus:ring-2 focus:ring-blue-500 " +
          className
        }
        {...props}
      />
    );
  }
  