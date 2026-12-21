import { FaLongArrowAltLeft } from "react-icons/fa";
function Button({ backBtn }) {
  return (
    <button
      onClick={backBtn}
      className="border border-gray-200 mb-6 shadow-lg py-1 px-4 flex items-center gap-x-3 
      bg-light-grey-50 dark:bg-dark-blue-900 dark:text-light-grey-50"
    >
      <FaLongArrowAltLeft />
      <span>Back</span>
    </button>
  );
}

export default Button;
