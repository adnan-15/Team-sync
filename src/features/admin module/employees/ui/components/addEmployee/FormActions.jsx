import { UserPlus } from "lucide-react";
import { useNavigate } from "react-router";

const FormActions = () => {
  let navigate = useNavigate()
  return (
    <div className="flex items-center justify-end gap-5 mt-10">

      <button
        type="button"
        className="px-8 h-16 rounded-2xl border border-[var(--border-color)]"
        onClick={()=>navigate("/home/employee")}
      >
        Cancel
      </button>

      <button
        type="submit"
        className="px-8 h-16 rounded-2xl bg-[var(--primary)] text-white flex items-center gap-3"
      >
        <UserPlus size={20} />

        Create Employee
      </button>

    </div>
  );
};

export default FormActions;