import { useNavigate } from "react-router";
import { Button } from "./ui/button";

export function NavigationHelper() {
  const navigate = useNavigate();

  const screens = [
    { path: "/", name: "Splash Screen", color: "blue" },
    { path: "/permissions", name: "Permissions", color: "slate" },
    { path: "/home", name: "Home Dashboard", color: "blue" },
    { path: "/accident-alert", name: "Accident Alert", color: "red" },
    { path: "/nearby-hospitals", name: "Nearby Hospitals", color: "green" },
    { path: "/processing", name: "Processing", color: "blue" },
    { path: "/confirmation", name: "Confirmation", color: "red" },
    { path: "/contacts-alert", name: "Contacts Alert", color: "purple" },
    { path: "/settings", name: "Settings", color: "slate" },
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <details className="group">
        <summary className="cursor-pointer list-none">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-xl hover:scale-110 transition-transform">
            📱
          </div>
        </summary>
        <div className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-2xl border-2 border-slate-200 p-4 w-64 max-h-96 overflow-auto">
          <h3 className="font-bold text-slate-900 mb-3 text-sm">Navigate Screens</h3>
          <div className="space-y-2">
            {screens.map((screen) => (
              <button
                key={screen.path}
                onClick={() => navigate(screen.path)}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-sm font-medium text-slate-700"
              >
                {screen.name}
              </button>
            ))}
          </div>
        </div>
      </details>
    </div>
  );
}