import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function DeliveryStatusPage() {
  const navigate = useNavigate();

  // ダッシュボードにリダイレクト
  useEffect(() => {
    navigate('/corporate-dashboard', { 
      state: { scrollTo: 'delivery' }
    });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">ダッシュボードにリダイレクトしています...</p>
      </div>
    </div>
  );
}
