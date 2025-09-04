import { useQuery } from "@tanstack/react-query";
import { fetchInvPost } from "../../api/api";
import { NavLink, useParams } from "react-router-dom";

export const FetchIndv = () => {
   
    const {id} = useParams();

    const {data , isPending , isError , error} = useQuery({
        queryKey:['post' , id],  //useState ka kam kra h 
        queryFn: () => fetchInvPost(id), //useEffect ka kam kra h 
        
        
    });

        // Conditional rendering based on loading, error, and posts data
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p> Error : {error.message ||"Something went wrong!"}</p>;


    return(
<div className="section-accordion">
   <h1>Post Id Number - {id}</h1>
     <div>
        <p>Id: {data.id}</p>
        <p>Title: {data.title}</p>
        <p>Body: {data.body}</p>
     </div>
     <NavLink to="/rq">
    <button>Go Back</button>

     </NavLink>
</div>
);

};