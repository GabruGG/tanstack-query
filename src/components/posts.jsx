import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addPost, getPosts, getTags } from "../api";

const Posts = ()=> {
    const queryClient = useQueryClient();
    const {data,isLoading,error,isError} = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,
    });
    const {data: tagsData} = useQuery({
        queryKey: ['tags'],
        queryFn: getTags,
        // staleTime: Infinity,
    });

    const gender = ['male','female','other']

    const {mutate} = useMutation({
        mutationKey: ['addPost'],
        mutationFn: addPost,
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey:['posts']})
        }
    });

    const handleSubmit = (e)=>{
        e.preventDefault();
        const formData = new FormData(e.target);
        const title = formData.get('title');
         // formData only has the checked checkBox as keys
        const tags = Array.from(formData.keys()).filter((key) => formData.get(key) === 'on');

        // to get all the checkBoxes no matter whether they are clicked or not.
        // const checkboxes = e.target.querySelectorAll('input[type="checkbox"]'); 

        mutate({id: data.length + 1, title,tags});
        e.target.reset();

    }
    console.log("tags data",tagsData)
    return (
        <>
        <form onSubmit={handleSubmit}>
        <input className="bg-amber-100 w-3xs mt-2 px-2.5 ml-2" name="title" type="text" placeholder="Enter item"/>
        <div name="tag">
        {
            tagsData?.map((item) => {
                return (
                    <div key={item} className="flex">
                        <label className="m-1" htmlFor={item}>{item}</label>
                        <input name={item} id={item} type="checkbox" />
                    </div>
                )
            })
        }
        </div>

        {
            gender?.map((item) => {
                return (
                    <div key={item} className="flex">
                        <label className="m-1" htmlFor={item}>{item}</label>
                        <input name='gender' id={item} value={item} type="radio" />
                    </div>
                )
            })
        }
        
        <button className="bg-cyan-600 cursor-pointer rounded p-1 ml-2.5">Make Post</button>
        </form>
        

        {isLoading && <span>Loading posts...</span>}
        {isError && <span>{error?.message}</span>}
        <div className="bg-white">
        {
            data?.map((post)=>{
                return (
                    <div key={post.id} className="bg-green-300 my-2.5 flex justify-between items-center py-2 px-4">
                    <div>{post.title}</div>
                    <div className="flex">{post.tags.map((tag)=>{
                        return (
                            <span className="ml-2.5 p-1 bg-amber-400 rounded-2xl flex justify-center items-center w-fit " key={tag}>{tag}</span>
                        )
                    })}</div>
                    
                </div>
                )
                
            })
        }
        </div>
        
        </>
    )
}


export default Posts;