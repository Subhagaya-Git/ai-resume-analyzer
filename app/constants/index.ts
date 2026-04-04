export interface FeedbackCategory {
    score: number;
    tips: {
        type: "good" | "improve";
        tip: string;
        explanation?: string;
    }[];
}

export interface Resume {
    id: string;
    companyName: string;
    jobTitle: string;
    imagePath: string;
    resumePath: string;
    feedback: {
        overallScore: number;
        ATS: FeedbackCategory;
        toneAndStyle: FeedbackCategory;
        content: FeedbackCategory;
        structure: FeedbackCategory;
        skills: FeedbackCategory;
    };
}

export const resumes: Resume[] = [
    {
        id: "1",
        companyName: "Google",
        jobTitle: "Frontend Developer",
        imagePath: "/images/resume_01.png",
        resumePath: "/resumes/resume-1.pdf",
        feedback: {
            overallScore: 85,
            ATS: { score: 90, tips: [] },
            toneAndStyle: { score: 90, tips: [] },
            content: { score: 90, tips: [] },
            structure: { score: 90, tips: [] },
            skills: { score: 90, tips: [] },
        },
    },
    {
        id: "2",
        companyName: "Microsoft",
        jobTitle: "Cloud Engineer",
        imagePath: "/images/resume_02.png",
        resumePath: "/resumes/resume-2.pdf",
        feedback: {
            overallScore: 55,
            ATS: { score: 60, tips: [] },
            toneAndStyle: { score: 50, tips: [] },
            content: { score: 55, tips: [] },
            structure: { score: 60, tips: [] },
            skills: { score: 55, tips: [] },
        },
    },
    {
        id: "3",
        companyName: "Apple",
        jobTitle: "iOS Developer",
        imagePath: "/images/resume_03.png",
        resumePath: "/resumes/resume-3.pdf",
        feedback: {
            overallScore: 75,
            ATS: { score: 80, tips: [] },
            toneAndStyle: { score: 70, tips: [] },
            content: { score: 75, tips: [] },
            structure: { score: 80, tips: [] },
            skills: { score: 75, tips: [] },
        },
    },

    {
        id: "4",
        companyName: "Google",
        jobTitle: "Frontend Developer",
        imagePath: "/images/resume_01.png",
        resumePath: "/resumes/resume-1.pdf",
        feedback: {
            overallScore: 85,
            ATS: { score: 90, tips: [] },
            toneAndStyle: { score: 90, tips: [] },
            content: { score: 90, tips: [] },
            structure: { score: 90, tips: [] },
            skills: { score: 90, tips: [] },
        },
    },
    {
        id: "5",
        companyName: "Microsoft",
        jobTitle: "Cloud Engineer",
        imagePath: "/images/resume_02.png",
        resumePath: "/resumes/resume-2.pdf",
        feedback: {
            overallScore: 55,
            ATS: { score: 60, tips: [] },
            toneAndStyle: { score: 50, tips: [] },
            content: { score: 55, tips: [] },
            structure: { score: 60, tips: [] },
            skills: { score: 55, tips: [] },
        },
    },
    {
        id: "6",
        companyName: "Apple",
        jobTitle: "iOS Developer",
        imagePath: "/images/resume_03.png",
        resumePath: "/resumes/resume-3.pdf",
        feedback: {
            overallScore: 75,
            ATS: { score: 80, tips: [] },
            toneAndStyle: { score: 70, tips: [] },
            content: { score: 75, tips: [] },
            structure: { score: 80, tips: [] },
            skills: { score: 75, tips: [] },
        },
    }
];