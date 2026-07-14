import { useQuery } from "@tanstack/react-query";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { Post } from "../types/post";
import { graphqlRequest } from "../utils/graphql-client";

const GET_POSTS = /* GraphQL */ `
  query GetPosts {
    allPosts {
      id
      title
      body
    }
  }
`;

type PostsResponse = { allPosts: Post[] };

export default function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: () => graphqlRequest<PostsResponse>(GET_POSTS),
  });

  if (isLoading) return <ActivityIndicator className="flex-1" />;
  if (error) {
    console.log("GraphQL error:", error);
    return <Text className="flex-1 p-6 text-red-500">{String(error)}</Text>;
  }

  return (
    <ScrollView className="flex-1 bg-slate-100 px-6 pt-6">
      {data?.allPosts.map((post) => (
        <View key={post.id} className="mb-4 rounded-xl bg-white p-4 shadow-sm">
          <Text className="text-base font-semibold text-slate-800">
            {post.title}
          </Text>
          <Text className="mt-1 text-sm text-slate-500">{post.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
