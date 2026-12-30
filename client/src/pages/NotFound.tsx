import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  const handleGoHome = () => {
    setLocation("/");
  };

  return (
    <div className="memphis-surface min-h-screen w-full flex items-center justify-center p-4">
      <Card className="w-full max-w-lg rounded-[1.6rem] border-2 border-black bg-[#fffdf9] hard-shadow">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="grid size-16 place-items-center rounded-full border-2 border-black bg-[#ffd2be] hard-shadow-sm">
              <AlertCircle className="h-8 w-8 text-black" />
            </div>
          </div>

          <h1 className="display-type text-5xl text-black mb-2">404</h1>

          <h2 className="text-xl font-bold text-black mb-3">
            페이지를 찾을 수 없습니다
          </h2>

          <p className="text-black/65 mb-8 text-sm leading-relaxed">
            요청하신 주소가 잘못되었거나 페이지가 이동되었을 수 있습니다.
            <br />
            다섯단계 학습지 스튜디오 홈으로 돌아가 작업을 계속해 보세요.
          </p>

          <div
            id="not-found-button-group"
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              type="button"
              onClick={handleGoHome}
              className="rounded-full border-2 border-black bg-black text-white px-6 py-2.5 hover:bg-black/80"
            >
              <Home className="w-4 h-4 mr-2" />
              스튜디오 홈으로 이동
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
