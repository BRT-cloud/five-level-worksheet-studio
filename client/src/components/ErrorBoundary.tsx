import { cn } from "@/lib/utils";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="memphis-surface flex items-center justify-center min-h-screen p-6">
          <div className="flex flex-col items-center w-full max-w-2xl rounded-[1.6rem] border-2 border-black bg-[#fffdf9] p-8 hard-shadow text-center">
            <div className="mb-5 grid size-14 place-items-center rounded-full border-2 border-black bg-[#ffd2be] hard-shadow-sm">
              <AlertTriangle size={28} className="text-black" />
            </div>

            <h2 className="display-type text-2xl mb-2">예기치 않은 오류가 발생했습니다</h2>
            <p className="text-sm text-black/65 mb-5">
              화면을 새로고침하면 정상적으로 작업을 이어갈 수 있습니다.
            </p>

            {this.state.error?.message && (
              <div className="p-4 w-full rounded-xl border-2 border-black bg-[#fff4ed] overflow-auto mb-6 text-left">
                <pre className="text-xs text-black/80 whitespace-break-spaces">
                  {this.state.error.message}
                </pre>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.location.reload()}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-black",
                "bg-black text-white font-bold text-sm",
                "hover:bg-black/80 cursor-pointer"
              )}
            >
              <RotateCcw size={16} />
              페이지 새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
