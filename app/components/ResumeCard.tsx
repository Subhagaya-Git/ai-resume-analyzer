import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import type { Resume } from "~/constants";

const ResumeCard = ({ resume }: { resume: Resume }) => {
    const { id, companyName, jobTitle, imagePath, feedback } = resume;

    return (
        <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-700">
            {/* නම සහ ලකුණු ප්‍රමාණය පෙන්වන Header එක */}
            <div className="flex flex-row justify-between items-start w-full px-2">
                <div className="flex flex-col gap-1">
                    <h2 className="!text-black font-bold text-2xl tracking-tight">{companyName}</h2>
                    <h3 className="text-lg text-gray-500 font-medium">{jobTitle}</h3>
                </div>

                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            {/* Resume Preview එක පෙන්වන කොටස */}
            <div className="gradient-border mt-auto w-full">
                <div className="w-full h-[350px] max-sm:h-[200px] overflow-hidden rounded-xl bg-white">
                    <img
                        src={imagePath}
                        alt={`${companyName} Resume`}
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                </div>
            </div>
        </Link>
    );
};

export default ResumeCard;