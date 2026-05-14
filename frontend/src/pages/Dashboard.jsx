import {
 useEffect,
 useState
} from "react";

import api from "../api/axios";
import KPIcard from "../components/KPIcard";

export default function Dashboard(){

 const [data,setData]=useState({});

 useEffect(()=>{
   api.get("/dashboard")
   .then(res=>setData(res.data))
 },[]);

 return(
   <div className="grid grid-cols-3 gap-6 p-10">

    <KPIcard
      title="Total Sales"
      value={data.total_sales}
    />

    <KPIcard
      title="Products"
      value={
        Object.keys(
          data.top_products||{}
        ).length
      }
    />

    <KPIcard
      title="Monthly Trends"
      value={
        Object.keys(
          data.monthly_sales||{}
        ).length
      }
    />

   </div>
 )
}