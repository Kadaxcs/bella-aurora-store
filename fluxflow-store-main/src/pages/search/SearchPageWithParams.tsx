import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchPage as BaseSearchPage } from "./SearchPage";

export const SearchPageWithParams = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const query = searchParams.get('q') || "";
    setSearchQuery(query);
  }, [searchParams]);

  return <BaseSearchPage searchQuery={searchQuery} />;
};