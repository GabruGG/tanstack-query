import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getRandomUser } from "../api";

const Query = () => {
//   const queryClient = useQueryClient();

  const { data,isLoading, error, isError } = useQuery({
    queryKey: ["randomUser"],
    queryFn: getRandomUser,
  });
  // for creating errors 
  // const arr = [1,2,3,4,5];

  // const find = a[3];

  // console.log("data", data,find);

  if (isLoading) return <span>Loading....</span>;

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <>
      <span>Query Works.</span>
      <div>
        {data?.data?.name?.first}
      </div>
      
    </>
  );
};

export default Query;
