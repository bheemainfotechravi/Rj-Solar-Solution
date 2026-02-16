import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginModal from "../../pages/admin/Login";

export default function AdminRoute({ children }) {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    if (!isAdmin) {
      setShowModal(true);
    }
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <>
        {showModal && (
          <LoginModal
            onClose={() => {
              setShowModal(false);
              navigate("/", { replace: true });
            }}
            onSuccess={() => {
              setShowModal(false);
              navigate("/generate_pdf", { replace: true }); 
            }}
          />
        )}
      </>
    );
  }

  return children;
}
