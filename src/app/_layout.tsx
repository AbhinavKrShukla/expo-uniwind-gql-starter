import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Tabs } from "expo-router";
import "../global.css";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#2563eb",
          tabBarInactiveTintColor: "#94a3b8",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />
        <Tabs.Screen
          name="mytab"
          options={{
            title: "MyApp",
          }}
        />
        <Tabs.Screen
          name="gql_sample"
          options={{
            title: "Graphql",
          }}
        />
      </Tabs>
    </QueryClientProvider>
  );
}
