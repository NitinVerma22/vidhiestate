"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { categories, blocks } from "@/lib/site";
import { SelectField } from "./select-field";

export function HomeSearch() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  return (
    <div className="container search-wrap">
      <form
        className="home-search"
        onSubmit={(e) => {
          e.preventDefault();
          const params = new URLSearchParams();
          if (category) params.set("category", category);
          if (type) params.set("type", type);
          if (budget) params.set("max", budget);
          const query = params.toString();
          router.push(query ? `/properties?${query}` : "/properties");
        }}
      >
        <SelectField
          label="Plot Type"
          value={category}
          onChange={setCategory}
          options={categories}
        />
        <SelectField label="Block" value={type} onChange={setType} options={blocks} />
        <div className="budget-select">
          <SelectField
            label="Budget"
            value={budget}
            onChange={setBudget}
            options={["2500000", "4000000", "6000000", "10000000"]}
          />
          <span className="budget-hint">Maximum budget in ₹</span>
        </div>
        <button className="button" disabled={!ready}>
          <Search size={17} />
          Search Plots
        </button>
      </form>
    </div>
  );
}
