"use client";

import { price } from "@/lib/properties";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="select-field">
      <span className="field-label">{label}</span>
      <Select value={value || "all"} onValueChange={(v) => onChange(v === "all" ? "" : v)}>
        <SelectTrigger aria-label={label}>
          <SelectValue placeholder="Any" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any {label.toLowerCase()}</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {label === "Budget"
                ? `Up to ${price(Number(o))}`
                : o === "low"
                  ? "Price: Low to High"
                  : o === "high"
                    ? "Price: High to Low"
                    : o === "latest"
                      ? "Latest"
                      : label === "Bedrooms"
                        ? `${o}+ Bedrooms`
                        : o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
