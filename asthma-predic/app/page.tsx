import { DataForm } from "@/components/data-form";
import { Brain } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full flex-col gap-6">
        <div className="flex items-center gap-2 self-center font-medium">
          <div className="items-center justify-center">
            <Brain className="size-4" />
          </div>
          <p>Dự đoán bệnh hen suyễn</p>
        </div>
        <p className="flex items-center gap-2 self-center font-medium">
          Nhập các thông tin bệnh nhân để dự doán bệnh hen suyễn
        </p>
        <DataForm />
      </div>
    </div>
  );
}
