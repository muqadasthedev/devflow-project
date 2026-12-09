import { DataProvider } from "@/store/DataContext";
import { AppLayout } from "@/components/layout/AppLayout";

export default function App() {
  return (
    <DataProvider>
      <AppLayout />
    </DataProvider>
  );
}
