import { useEffect, useState } from "react";
import useToast from "./hooks/use-toast";

function App() {
  const { showToast } = useToast();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex flex-col sm:flex-row gap-5 min-h-screen justify-center items-center bg-background">
      <Button
        onClick={() =>
          showToast({
            title: "Default Toast",
            message: "This is a default toast message.",
            type: "default",
          })
        }
      >
        Show Default Toast
      </Button>
      <Button
        onClick={() =>
          showToast({
            title: "Success Toast",
            message: "This is a success toast message.",
            type: "success",
          })
        }
      >
        Show Success Toast
      </Button>
      <Button
        onClick={() =>
          showToast({
            title: "Error Toast",
            message: "This is an error toast message.",
            type: "error",
          })
        }
      >
        Show Error Toast
      </Button>
      <Button
        onClick={() =>
          showToast({
            title: "Info Toast",
            message: "This is an info toast message.",
            type: "info",
          })
        }
      >
        {" "}
        Show Info Toast
      </Button>
      <div className="mt-6 sm:mt-0 absolute bottom-8 sm:right-8">
        <Button
          onClick={() =>
            setTheme((prev) => (prev === "light" ? "dark" : "light"))
          }
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </Button>
      </div>
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  onClick?: () => void;
}

function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-3 rounded cursor-pointer text-sm font-semibold bg-transparent border-2 border-zinc-800 text-zinc-800 dark:border-zinc-200 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
    >
      {children}
    </button>
  );
}

export default App;
