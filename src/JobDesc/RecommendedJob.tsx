import { jobList } from "../Data/JobData";
import JobCard from "../FindJobs/JobCard";

const RecommendedJob =()=> {
    return <div>
        <div className="text-xl font-semiboldmb-5">Recommended Talent</div>
        <div className="flex flex-col flex-wrap gap-5">
            {jobList.map((job, index) => index<6 && <JobCard key={index} {...job} />)}
        </div>
    </div>
}
export default RecommendedJob;