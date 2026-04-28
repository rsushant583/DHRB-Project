import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useState } from "react";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Records from "./pages/Records";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Features from "./pages/Features";
import Contact from "./pages/Contact";
import { generateResponse } from "@/utils/openai"; // Ensure this exists in `src/utils/openai.ts`

function App() {
  const [queryClient] = useState(() => new QueryClient());
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleGenerate = async () => {
    const result = await generateResponse(input);
    setOutput(result || "No response generated.");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/records" element={<Records />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>

          {/* OpenAI Chat UI */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <h2>AI Chat</h2>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your prompt"
              style={{ padding: "5px", marginRight: "5px" }}
            />
            <button onClick={handleGenerate} style={{ padding: "5px 10px" }}>
              Generate
            </button>
            <p>Response: {output}</p>
          </div>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
console.log("API Key:", import.meta.env.VITE_OPENAI_API_KEY);

export default App;
