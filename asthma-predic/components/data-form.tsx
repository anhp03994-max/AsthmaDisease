"use client";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface FormValues {
  bmi: string;
  smoking: string;
  pollutionExposure: string;
  dustExposure: string;
  familyHistoryAsthma: string;
  wheezing: string;
  shortnessOfBreath: string;
  coughing: string;
}
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DataForm() {
  const { control, register, handleSubmit, setValue } = useForm<FormValues>();

  async function onSubmit(values: FormValues) {
    try {
      // Hiện toast loading
      toast.loading("Đang phân tích...", { id: "prediction" });

      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Coughing: Number(values.coughing),
          Wheezing: Number(values.wheezing),
          ShortnessOfBreath: Number(values.shortnessOfBreath),
          FamilyHistoryAsthma: Number(values.familyHistoryAsthma),
          PollutionExposure: parseFloat(values.pollutionExposure),
          DustExposure: parseFloat(values.dustExposure),
          Smoking: Number(values.smoking),
          BMI: parseFloat(values.bmi),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error("Có lỗi xảy ra: " + (data.error || "Không xác định"), { id: "prediction" });
        return;
      }

      const result = data.prediction === 1 ? "Mắc bệnh hen suyễn" : "Không mắc bệnh hen suyễn";
      const confidence = data.confidence;

      toast.success(
        <div className="flex flex-col gap-2">
          <div className="font-medium">Kết quả phân tích</div>
          <div className="space-y-1 text-sm">
            <p>Chẩn đoán: <span className={data.prediction === 1 ? "text-red-500 font-medium" : "text-green-500 font-medium"}>{result}</span></p>
            <p>Độ tin cậy: <span className="font-medium">{confidence}%</span></p>
          </div>
        </div>,
        {
          id: "prediction",
          duration: 5000,
        }
      );
    } catch (error) {
      toast.error("Không thể kết nối đến máy chủ", { id: "prediction" });
      console.error(error);
    }
  }

  function dataExample() {
    setValue("bmi", "15.848744398517509");
    setValue("smoking", "0");
    setValue("pollutionExposure", "7.388480566727442");
    setValue("dustExposure", "0.9743393830919789");
    setValue("familyHistoryAsthma", "1");
    setValue("wheezing", "0");
    setValue("shortnessOfBreath", "0");
    setValue("coughing", "0");
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="gap-5 space-y-6">
            <FieldGroup className="flex-row justify-center items-center gap-6">
              <Field>
                <FieldLabel htmlFor="bmi">BMI</FieldLabel>
                <Input
                  id="bmi"
                  type="number"
                  step="any"
                  placeholder="Ví dụ: 7.5"
                  {...register("bmi", { required: true })}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="smoking">Hút thuốc</FieldLabel>
                <Controller
                  name="smoking"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Chọn" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Có</SelectItem>
                        <SelectItem value="0">Không</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="flex-row justify-center items-center gap-6">
              <Field>
                <FieldLabel htmlFor="dustExposure">
                  Mức độ tiếp xúc với bụi
                </FieldLabel>
                <Input
                  id="dustExposure"
                  type="number"
                  step="any"
                  placeholder="Ví dụ: 7.5"
                  {...register("dustExposure", { required: true })}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="pollutionExposure">
                  Mức độ tiếp xúc với ô nhiễm
                </FieldLabel>
                <Input
                  id="pollutionExposure"
                  type="number"
                  step="any"
                  placeholder="Ví dụ: 7.5"
                  {...register("pollutionExposure", { required: true })}
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="flex-row justify-center items-center gap-6">
              <Field>
                <FieldLabel htmlFor="familyHistoryAsthma">
                  Gia đình có người mắc bệnh
                </FieldLabel>
                <Controller
                  name="familyHistoryAsthma"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Chọn" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Có</SelectItem>
                        <SelectItem value="0">Không</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="shortnessOfBreath">Khó thở </FieldLabel>
                <Controller
                  name="shortnessOfBreath"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Chọn" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Có</SelectItem>
                        <SelectItem value="0">Không</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="flex-row justify-center items-center gap-6">
              <Field>
                <FieldLabel htmlFor="wheezing">Thở khò khè</FieldLabel>
                <Controller
                  name="wheezing"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Chọn" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Có</SelectItem>
                        <SelectItem value="0">Không</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="coughing">Ho</FieldLabel>
                <Controller
                  name="coughing"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Chọn" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Có</SelectItem>
                        <SelectItem value="0">Không</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="flex-row ">
              <Button type="button" onClick={dataExample}>
                Dữ liệu mẫu
              </Button>
              <Button type="submit">Dự đoán</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
